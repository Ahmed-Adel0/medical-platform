'use client';

import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { CategoryBadge } from './faq-category-badge';
import { AccordionItem } from './faq-accordion-items';
import Empty from '@/components/shared/empty';
import { FAQ_CATEGORIES, faqItem } from '@/lib/constants/faq.constant';
import { container, itemVar } from '@/lib/constants/faq-animation.constant';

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
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden py-12 sm:py-16"
    >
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

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mb-8 flex flex-wrap gap-2"
        >
          <motion.div variants={itemVar}>
            <CategoryBadge
              label="All"
              active={activeCategory === 'All'}
              onClick={() => setActiveCategory('All')}
            />
          </motion.div>

          {FAQ_CATEGORIES.map((cat) => (
            <motion.div key={cat} variants={itemVar}>
              <CategoryBadge
                label={cat}
                active={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Results count */}
        <p className="text-muted-foreground mb-4 text-xs">
          {filtered.length} question{filtered.length !== 1 ? 's' : ''} found
        </p>

        {/* FAQ accordion */}
        {filtered.length > 0 ? (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-3"
          >
            {filtered.map((item, index) => (
              <motion.div key={item.id} variants={itemVar}>
                <AccordionItem item={item} index={index} />
              </motion.div>
            ))}
          </motion.div>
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
    </motion.section>
  );
}
