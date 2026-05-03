'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function AccordionItem({
  item,
  index,
}: {
  item: FAQItem;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-border overflow-hidden rounded-xl border transition-shadow hover:shadow-md">
      {/* Header */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="bg-card hover:bg-muted flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium"
      >
        <span className="flex items-center gap-3">
          <span className="bg-sidebar-primary flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white">
            {index + 1}
          </span>
          {item.question}
        </span>

        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <ChevronDown className="text-muted-foreground h-5 w-5" />
        </motion.div>
      </button>

      {/* Body */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="border-border bg-card text-muted-foreground border-t px-5 py-4 text-sm">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
