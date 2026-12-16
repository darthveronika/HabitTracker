import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Habit {
  id: string;
  title: string;
  desc: string;
  completedDates: string[];
  icon: string;
  color: string;
}

interface HabitContextType {
  habits: Habit[];
  addHabit: (title: string, desc: string, icon: string, color: string) => void;
  toggleHabit: (id: string, date: string) => void;
}

const initialHabits: Habit[] = [
  { id: '1', title: 'Выпить воды', desc: '1 стакан после пробуждения', completedDates: [], icon: 'water', color: '#3B82F6' },
  { id: '2', title: 'Утренняя разминка', desc: '5 минут', completedDates: [], icon: 'flash', color: '#4ADE80' },
  { id: '3', title: 'Почитать книгу', desc: '10 страниц', completedDates: [], icon: 'book', color: '#A78BFA' },
  { id: '4', title: 'Прогуляться', desc: '20 минут на свежем воздухе', completedDates: [], icon: 'checkmark', color: '#FBBF24' },
  { id: '5', title: 'Запись в дневнике', desc: 'Одна строка о дне', completedDates: [], icon: 'sunny', color: '#F472B6' },
];

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export function HabitProvider({ children }: { children: ReactNode }) {
  const [habits, setHabits] = useState<Habit[]>(initialHabits);

  const addHabit = (title: string, desc: string, icon: string, color: string) => {
    setHabits(prev => [
      ...prev,
      { id: Date.now().toString(), title, desc, completedDates: [], icon, color },
    ]);
  };

  const toggleHabit = (id: string, date: string) => {
    setHabits(prev =>
      prev.map(h => {
        if (h.id !== id) return h;
        const isCompleted = h.completedDates.includes(date);
        return {
          ...h,
          completedDates: isCompleted
            ? h.completedDates.filter(d => d !== date)
            : [...h.completedDates, date],
        };
      })
    );
  };

  return (
    <HabitContext.Provider value={{ habits, addHabit, toggleHabit }}>
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  const context = useContext(HabitContext);
  if (!context) throw new Error('useHabits must be used within HabitProvider');
  return context;
}