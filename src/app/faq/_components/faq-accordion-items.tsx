import { FAQItem } from "@/app/faq/_constants/faq.constant";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function AccordionItem({ item }: { item: FAQItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-border rounded-xl overflow-hidden transition-shadow duration-200 hover:shadow-md">
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 bg-card px-5 py-4 text-left text-sm font-medium text-card-foreground transition-colors duration-200 hover:bg-muted sm:text-base"
      >
        <span>{item.question}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Answer panel */}
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="border-t border-border bg-card px-5 py-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}