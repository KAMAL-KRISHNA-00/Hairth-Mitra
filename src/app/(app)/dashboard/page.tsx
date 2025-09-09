'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Thermometer,
  CloudSun,
  Droplets,
  Umbrella,
  Wind,
  X,
  AlertTriangle,
  Sun,
  Cloudy,
  CloudRain,
  CircleCheck,
  CircleAlert,
} from 'lucide-react';
import type { DailyForecast, Task } from '@/lib/types';
import { cn } from '@/lib/utils';

const today = new Date(2025, 8, 9);

const forecastData: DailyForecast[] = [
  { date: 'Tue', icon: CloudRain, high: 29, low: 24 },
  { date: 'Wed', icon: Cloudy, high: 30, low: 25 },
  { date: 'Thu', icon: CloudSun, high: 31, low: 25 },
  { date: 'Fri', icon: Sun, high: 32, low: 26 },
  { date: 'Sat', icon: Sun, high: 32, low: 26 },
  { date: 'Sun', icon: CloudSun, high: 31, low: 25 },
  { date: 'Mon', icon: Cloudy, high: 30, low: 25 },
];

const tasksData: Task[] = [
  { id: '1', text: 'Check for pests on Black Pepper vines', status: 'Recommended', icon: CircleCheck },
  { id: '2', text: 'Postpone fertilizing Rice due to rain', status: 'Warning', icon: CircleAlert },
  { id: '3', text: 'Ensure proper drainage for Coconut palms', status: 'Recommended', icon: CircleCheck },
];

export default function DashboardPage() {
  const [isAlertVisible, setAlertVisible] = useState(true);

  return (
    <div className="container mx-auto max-w-2xl space-y-4 p-4 font-body">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-headline text-foreground">
            Hello, Farmer!
          </h1>
          <p className="text-muted-foreground">
            {today.toLocaleDateString('en-IN', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
      </header>

      {isAlertVisible && (
        <Alert variant="destructive" className="bg-accent/20 border-accent/50 text-accent-foreground">
          <AlertTriangle className="h-4 w-4 !text-accent" />
          <AlertTitle className="font-bold text-accent">Heavy Rainfall Warning</AlertTitle>
          <AlertDescription>
            Expected heavy rainfall in the next 48 hours. Secure equipment and check drainage.
          </AlertDescription>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 h-6 w-6"
            onClick={() => setAlertVisible(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Kochi, Kerala</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] w-full bg-muted rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">Map will be here</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Current Weather</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-4 col-span-2">
            <CloudRain className="h-16 w-16 text-primary" />
            <div>
              <p className="text-5xl font-bold">28°C</p>
              <p className="text-muted-foreground">Light Rain</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Droplets className="h-5 w-5 text-primary" />
            <div>
              <p className="font-semibold">Humidity</p>
              <p className="text-muted-foreground">85%</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Umbrella className="h-5 w-5 text-primary" />
            <div>
              <p className="font-semibold">Chance of Rain</p>
              <p className="text-muted-foreground">90%</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">7-Day Forecast</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {forecastData.map((day) => (
              <div key={day.date} className="flex flex-col items-center gap-2 rounded-lg border p-3 min-w-[70px]">
                <p className="font-semibold text-sm">{day.date}</p>
                <day.icon className="h-8 w-8 text-primary" />
                <div className="text-sm text-center">
                  <p className="font-bold">{day.high}°</p>
                  <p className="text-muted-foreground">{day.low}°</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Today's Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {tasksData.map((task) => (
              <li key={task.id} className="flex items-center gap-3">
                <task.icon
                  className={cn('h-5 w-5 shrink-0', task.status === 'Warning' ? 'text-accent' : 'text-primary')}
                />
                <span className="text-sm">{task.text}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
