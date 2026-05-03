'use client';

import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import React, { useState } from 'react'

export default function FaqList() {
    // State
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [search, setSearch] = useState('');

  // Variables
  const items: FaqItem[] = Array.from({ length: 6 }, (_, i) => ({
    question: (`items.${i}.question`),
    answer: (`items.${i}.answer`),
  }));

    const filtered = items.filter(
    (item) =>
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <section className="container mx-auto px-4 py-12 sm:py-16 lg:px-20">
       {/* Search */}
      <div className="relative mx-auto mb-10 md:max-w-3xl">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder='Search questions...'
          className="h-12 w-full rounded-xl border-zinc-200 bg-white/90 pl-10 text-sm shadow-sm focus-visible:ring-maroon-400 dark:border-zinc-700 dark:bg-zinc-900/80"
        />
      </div>
    </section>
  )
}
