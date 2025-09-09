'use server';

/**
 * @fileOverview An AI agent that answers farmer's questions about their crops using voice input.
 *
 * - voiceBasedKnowledgeQuery - A function that handles the voice-based knowledge query process.
 * - VoiceBasedKnowledgeQueryInput - The input type for the voiceBasedKnowledgeQuery function.
 * - VoiceBasedKnowledgeQueryOutput - The return type for the voiceBasedKnowledgeQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { speakText } from '../../services/tts';

const VoiceBasedKnowledgeQueryInputSchema = z.object({
  voiceQueryDataUri: z
    .string()
    .describe(
      'The voice query from the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'      
    ),
  farmerLocation: z.string().describe('The location of the farmer.'),
  farmerCrops: z.array(z.string()).describe('The crops grown by the farmer.'),
  activeWeatherAlerts: z.string().optional().describe('Any active weather alerts for the farmer\'s location.'),
});

export type VoiceBasedKnowledgeQueryInput = z.infer<typeof VoiceBasedKnowledgeQueryInputSchema>;

const VoiceBasedKnowledgeQueryOutputSchema = z.object({
  responseText: z.string().describe('The response to the user\'s query.'),
  responseAudioDataUri: z.string().describe('The audio data URI of the response in Malayalam.'),
  relevantArticles: z.array(z.object({
    title: z.string(),
    link: z.string()
  })).describe('List of relevant articles from the knowledge hub.')
});

export type VoiceBasedKnowledgeQueryOutput = z.infer<typeof VoiceBasedKnowledgeQueryOutputSchema>;

export async function voiceBasedKnowledgeQuery(input: VoiceBasedKnowledgeQueryInput): Promise<VoiceBasedKnowledgeQueryOutput> {
  return voiceBasedKnowledgeQueryFlow(input);
}

const knowledgeQueryPrompt = ai.definePrompt({
  name: 'knowledgeQueryPrompt',
  input: {schema: VoiceBasedKnowledgeQueryInputSchema},
  output: {schema: z.object({
    responseText: z.string().describe('The response to the user\'s query.'),
    relevantArticles: z.array(z.object({
      title: z.string(),
      link: z.string()
    })).describe('List of relevant articles from the knowledge hub.')
  })},
  prompt: `You are an agricultural expert assisting a farmer in Kerala, India.  The farmer will ask a question via voice, and you must respond with helpful information, and include relevant articles from the knowledge hub.

  The farmer's location is: {{{farmerLocation}}}
The farmer grows the following crops: {{#each farmerCrops}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{#if activeWeatherAlerts}}  There is an active weather alert: {{{activeWeatherAlerts}}}{{/if}}

Voice Query: {{media url=voiceQueryDataUri}}

Consider the farmer's location, crops, and any active weather alerts when answering the question. Summarize the most relevant articles from the knowledge hub and provide links to the full articles.

Make the response concise and easy to understand for a non-technical audience.

Output the response in text and also list the relevant articles with titles and links.
`,
});

const voiceBasedKnowledgeQueryFlow = ai.defineFlow(
  {
    name: 'voiceBasedKnowledgeQueryFlow',
    inputSchema: VoiceBasedKnowledgeQueryInputSchema,
    outputSchema: VoiceBasedKnowledgeQueryOutputSchema,
  },
  async input => {
    const {output} = await knowledgeQueryPrompt(input);

    if (!output) {
      throw new Error('No output from prompt');
    }

    // Convert the response text to speech in Malayalam
    const responseAudioDataUri = await speakText(output.responseText ?? 'Sorry, I cannot provide an answer at the moment.');

    return {
      ...output,
      responseAudioDataUri: responseAudioDataUri,
    };
  }
);
