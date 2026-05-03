import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function AccordionItem({
  item,
  index,
}: {
  item: FAQItem;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-border overflow-hidden rounded-xl border transition-shadow duration-200 hover:shadow-md">
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="bg-card text-card-foreground hover:bg-muted flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium transition-colors duration-200 sm:text-base"
      >
        <span className="flex items-center gap-3">
          {/* Numbered circle */}
          <span className="bg-sidebar-primary text-primary-foreground flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold">
            {index + 1}
          </span>
          {item.question}
        </span>
        <ChevronDown
          className={`text-muted-foreground h-5 w-5 shrink-0 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Answer panel */}
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p className="border-border bg-card text-muted-foreground border-t px-5 py-4 text-sm leading-relaxed sm:text-base">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
