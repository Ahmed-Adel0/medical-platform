'use client';

import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';

import { CategoryBadge } from './faq-category-badge';
import { AccordionItem } from './faq-accordion-items';
import Empty from '@/components/shared/empty';
import { FAQ_CATEGORIES, faqItem } from '@/lib/constants/faq.constant';

export default function FaqList() {
  // State
  const [activeCategory, setActiveCategory] = useState<FAQCategory | 'All'>(
    'All',
  );

  const [search, setSearch] = useState('');

  //   Function
  const filtered = useMemo(() => {
    return faqItem.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        search.trim() === '' ||
        item.question.toLowerCase().includes(search.toLowerCase()) ||
        item.answer.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <section className="via-background to-sidebar-primary relative overflow-hidden bg-linear-to-br from-blue-50 py-12 sm:py-16">
      <div className="container mx-auto max-w-3xl px-4">
        {/* Search bar */}
        <div className="relative mb-8">
          <Search className="text-muted-foreground absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions…"
            className="border-border bg-card text-foreground placeholder:text-muted-foreground focus:ring-ring w-full rounded-xl border py-3 pr-11 pl-11 text-sm transition-shadow duration-200 focus:ring-2 focus:outline-none"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-4 -translate-y-1/2 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          <CategoryBadge
            label="All"
            active={activeCategory === 'All'}
            onClick={() => setActiveCategory('All')}
          />
          {FAQ_CATEGORIES.map((cat) => (
            <CategoryBadge
              key={cat}
              label={cat}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            />
          ))}
        </div>

        {/* Results count */}
        <p className="text-muted-foreground mb-4 text-xs">
          {filtered.length} question{filtered.length !== 1 ? 's' : ''} found
        </p>

        {/* FAQ accordion */}
        {filtered.length > 0 ? (
          <div className="flex flex-col gap-3">
            {filtered.map((item) => (
              <AccordionItem key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <Empty
            icon={Search}
            message="No questions match your search. Try different keywords or clear the filters."
            showAction
            actionLabel="Reset filters"
            onAction={() => {
              setSearch('');
              setActiveCategory('All');
            }}
          />
        )}
      </div>
    </section>
  );
}
