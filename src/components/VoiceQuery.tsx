'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Mic, Loader, Bot, User, Play, FileText, Link as LinkIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { cn } from '@/lib/utils';
import { voiceBasedKnowledgeQuery } from '@/ai/flows/voice-based-knowledge-query';
import type { VoiceBasedKnowledgeQueryOutput } from '@/ai/flows/voice-based-knowledge-query';

type Message = {
  id: number;
  type: 'user' | 'bot';
  text: string;
  audioUri?: string;
  articles?: VoiceBasedKnowledgeQueryOutput['relevantArticles'];
};

export default function VoiceQuery() {
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [isRecording, setRecording] = useState(false);
  const [isProcessing, setProcessing] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

  const handleStartRecording = async () => {
    if (isRecording) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        setProcessing(true);
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          
          setMessages(prev => [...prev, { id: Date.now(), type: 'user', text: 'You asked a question...' }]);

          try {
            const result = await voiceBasedKnowledgeQuery({
              voiceQueryDataUri: base64Audio,
              farmerLocation: "Kochi, Kerala",
              farmerCrops: ["Rice", "Coconut"],
              activeWeatherAlerts: "Heavy Rainfall Warning",
            });
            
            const botMessage: Message = {
              id: Date.now() + 1,
              type: 'bot',
              text: result.responseText,
              audioUri: result.responseAudioDataUri,
              articles: result.relevantArticles,
            };
            setMessages(prev => [...prev, botMessage]);

            if (result.responseAudioDataUri) {
                if (audioPlayerRef.current) {
                    audioPlayerRef.current.src = result.responseAudioDataUri;
                    audioPlayerRef.current.play();
                }
            }

          } catch (error) {
            console.error('AI query failed:', error);
            const errorMessage: Message = {
              id: Date.now() + 1,
              type: 'bot',
              text: 'Sorry, I had trouble understanding. Please try again.',
            };
            setMessages(prev => [...prev, errorMessage]);
          } finally {
            setProcessing(false);
          }
        };
      };

      mediaRecorderRef.current.start();
      setRecording(true);
    } catch (err) {
      console.error('Error accessing microphone:', err);
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  useEffect(() => {
    // Create audio element on mount
    audioPlayerRef.current = new Audio();
    return () => {
      // Cleanup
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
        audioPlayerRef.current = null;
      }
    }
  }, []);

  return (
    <>
      <Button
        className="fixed bottom-20 right-4 z-50 h-16 w-16 rounded-full shadow-lg"
        size="icon"
        onClick={() => setDialogOpen(true)}
      >
        <Mic className="h-8 w-8" />
        <span className="sr-only">Ask the Expert</span>
      </Button>
      <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md mx-auto h-[80svh] flex flex-col p-0">
          <DialogHeader className="p-4 border-b">
            <DialogTitle className="font-headline">Ask the Expert</DialogTitle>
            <DialogDescription>Press and hold the button to ask a question.</DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.length === 0 && (
                  <div className="text-center text-muted-foreground py-16">
                    <Bot size={48} className="mx-auto mb-2"/>
                    <p>I am your agricultural assistant. Ask me anything about your crops!</p>
                  </div>
              )}
              {messages.map((msg) => (
                <div key={msg.id} className={cn('flex items-end gap-2', msg.type === 'user' ? 'justify-end' : 'justify-start')}>
                  {msg.type === 'bot' && <Bot className="h-6 w-6 text-primary shrink-0"/>}
                  <div className={cn('max-w-[80%] rounded-lg p-3', msg.type === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary')}>
                    <p>{msg.text}</p>
                    {msg.articles && msg.articles.length > 0 && (
                      <Card className="mt-3 bg-background/70">
                        <CardHeader className="p-3">
                          <CardTitle className="text-sm flex items-center gap-2"><FileText size={16}/> Relevant Articles</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 pt-0 space-y-2">
                          {msg.articles.map(article => (
                            <a key={article.link} href={article.link} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline flex items-center gap-2">
                              <LinkIcon size={14} /> {article.title}
                            </a>
                          ))}
                        </CardContent>
                      </Card>
                    )}
                  </div>
                  {msg.type === 'user' && <User className="h-6 w-6 text-muted-foreground shrink-0"/>}
                </div>
              ))}
              {isProcessing && (
                  <div className="flex justify-start items-end gap-2">
                      <Bot className="h-6 w-6 text-primary shrink-0" />
                      <div className="bg-secondary rounded-lg p-3 inline-flex items-center gap-2">
                          <Loader className="h-4 w-4 animate-spin"/>
                          <span>Thinking...</span>
                      </div>
                  </div>
              )}
            </div>
          </ScrollArea>
          <DialogFooter className="p-4 border-t bg-background">
            <Button
              size="icon"
              className={cn('h-20 w-20 rounded-full transition-all duration-300 transform scale-100', isRecording && 'bg-destructive scale-110')}
              onMouseDown={handleStartRecording}
              onMouseUp={handleStopRecording}
              onTouchStart={(e) => {e.preventDefault(); handleStartRecording();}}
              onTouchEnd={(e) => {e.preventDefault(); handleStopRecording();}}
            >
              <Mic className="h-10 w-10" />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
