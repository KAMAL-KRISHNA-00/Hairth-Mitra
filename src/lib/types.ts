import type { LucideIcon } from "lucide-react";

export interface Task {
  id: string;
  text: string;
  status: 'Recommended' | 'Warning';
  icon: LucideIcon;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  tags: string[];
}

export interface DailyForecast {
  date: string;
  icon: LucideIcon;
  high: number;
  low: number;
}
