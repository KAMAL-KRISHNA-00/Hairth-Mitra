'use client';

import React, { useState } from 'react';
import { format, addDays, startOfMonth, parse } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { Task } from '@/lib/types';
import { CircleCheck, CircleAlert } from 'lucide-react';

const today = new Date(2025, 8, 9);
const startOfThisMonth = startOfMonth(today);

const tasksByDate: Record<string, Task[]> = {
  [format(addDays(startOfThisMonth, 8), 'yyyy-MM-dd')]: [
    { id: '1', text: 'Postpone fertilizing Rice due to rain', status: 'Warning', icon: CircleAlert },
    { id: '2', text: 'Check for pests on Black Pepper vines', status: 'Recommended', icon: CircleCheck },
  ],
  [format(addDays(startOfThisMonth, 9), 'yyyy-MM-dd')]: [
    { id: '3', text: 'Apply fungicide to Rubber trees if needed', status: 'Recommended', icon: CircleCheck },
  ],
  [format(addDays(startOfThisMonth, 12), 'yyyy-MM-dd')]: [
    { id: '4', text: 'Begin land preparation for next Cardamom planting', status: 'Recommended', icon: CircleCheck },
    { id: '5', text: 'Irrigate Coconut palms, dry spell expected', status: 'Warning', icon: CircleAlert },
  ],
};

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(today);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(today);
  const [isSheetOpen, setSheetOpen] = useState(true);

  const handleDateSelect = (selectedDay: Date | undefined) => {
    if (selectedDay) {
      setDate(selectedDay);
      setSelectedDate(selectedDay);
      setSheetOpen(true);
    }
  };

  const tasksForSelectedDate = selectedDate
    ? tasksByDate[format(selectedDate, 'yyyy-MM-dd')] || []
    : [];

  const taskDays = Object.keys(tasksByDate).map(dateStr => parse(dateStr, 'yyyy-MM-dd', new Date()));

  return (
    <div className="container mx-auto max-w-2xl space-y-4 p-4">
      <h1 className="text-2xl font-bold font-headline text-foreground">Crop Calendar</h1>
      <Card>
        <CardContent className="p-0">
          <Calendar
            mode="single"
            selected={date}
            onSelect={handleDateSelect}
            defaultMonth={today}
            className="w-full"
            modifiers={{
              hasTask: taskDays,
            }}
            modifiersClassNames={{
              hasTask: 'bg-primary/20 rounded-full',
            }}
          />
        </CardContent>
      </Card>
      
      <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="bottom" className="rounded-t-lg">
          <SheetHeader>
            <SheetTitle className="font-headline">
              Tasks for {selectedDate ? format(selectedDate, 'MMMM d, yyyy') : ''}
            </SheetTitle>
            <SheetDescription>
              Based on your crops and the weather forecast.
            </SheetDescription>
          </SheetHeader>
          <div className="py-4">
            {tasksForSelectedDate.length > 0 ? (
              <ul className="space-y-4">
                {tasksForSelectedDate.map((task) => (
                  <li key={task.id} className="flex items-start gap-4 p-3 bg-secondary rounded-lg">
                    <task.icon
                      className={cn('h-6 w-6 mt-1 shrink-0', task.status === 'Warning' ? 'text-accent' : 'text-primary')}
                    />
                    <div>
                      <p className="font-semibold">{task.text}</p>
                      <p className={cn('text-sm', task.status === 'Warning' ? 'text-accent' : 'text-primary')}>{task.status}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-muted-foreground py-8">No specific tasks recommended for this day.</p>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
