'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import type { Article } from '@/lib/types';

const allArticles: Article[] = [
  { id: '1', title: 'Managing Rice Blast Disease', content: 'Detailed guide on identifying and managing rice blast disease with organic and chemical treatments...', tags: ['rice', 'disease'] },
  { id: '2', title: 'Optimal Irrigation for Coconut Palms', content: 'Learn the best practices for water management for coconut trees, especially during dry seasons...', tags: ['coconut', 'irrigation', 'water'] },
  { id: '3', title: 'Rubber Tapping Techniques', content: 'A comprehensive overview of proper rubber tapping methods to maximize yield and tree health...', tags: ['rubber', 'tapping'] },
  { id: '4', title: 'Black Pepper Post-Harvest Processing', content: 'From harvesting to drying, this article covers the essential post-harvest steps for black pepper...', tags: ['black pepper', 'harvest'] },
  { id: '5', title: 'Soil Health for Cardamom Cultivation', content: 'Everything you need to know about soil preparation and nutrition for a healthy cardamom crop...', tags: ['cardamom', 'soil'] },
  { id: '6', title: 'Drought Mitigation Strategies', content: 'Proactive steps to protect your crops during periods of low rainfall...', tags: ['drought', 'water conservation'] },
];

export default function KnowledgeHubPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredArticles = allArticles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.tags.some(tag => tag.includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="container mx-auto max-w-2xl space-y-4 p-4">
      <h1 className="text-2xl font-bold font-headline text-foreground">Knowledge Hub</h1>
      <p className="text-muted-foreground">Search for articles and guides to help you with your crops.</p>
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search articles (e.g., rice, drought...)"
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filteredArticles.map((article) => (
          <Card key={article.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="font-headline">{article.title}</CardTitle>
              <CardDescription>{article.content.substring(0, 100)}...</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="link" className="p-0">Read More</Button>
            </CardFooter>
          </Card>
        ))}
        {filteredArticles.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <p>No articles found for "{searchTerm}".</p>
            <p>Try the "Ask the Expert" button for AI-powered help!</p>
          </div>
        )}
      </div>
    </div>
  );
}
