"use client";

import { useState, useMemo } from "react";
import {  Search, X } from "lucide-react";
import {
  FAQ_ITEMS,
  FAQ_CATEGORIES,
  type FAQCategory,
} from "../_constants/faq.constant";
import { CategoryBadge } from "./faq-category-badge";
import { AccordionItem } from "./faq-accordion-items";



export default function FaqList() {
    // State
  const [activeCategory, setActiveCategory] = useState<FAQCategory | "All">(
    "All"
  );

  const [search, setSearch] = useState("");

//   Function
  const filtered = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesSearch =
        search.trim() === "" ||
        item.question.toLowerCase().includes(search.toLowerCase()) ||
        item.answer.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <section className="bg-background py-12 sm:py-16">
      <div className="container mx-auto max-w-3xl px-4">

        {/* Search bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions…"
            className="w-full rounded-xl border border-border bg-card py-3 pl-11 pr-11 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          <CategoryBadge
            label="All"
            active={activeCategory === "All"}
            onClick={() => setActiveCategory("All")}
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
        <p className="mb-4 text-xs text-muted-foreground">
          {filtered.length} question{filtered.length !== 1 ? "s" : ""} found
        </p>

        {/* FAQ accordion */}
        {filtered.length > 0 ? (
          <div className="flex flex-col gap-3">
            {filtered.map((item) => (
              <AccordionItem key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <Search className="h-10 w-10 text-muted-foreground opacity-40" />
            <p className="text-sm text-muted-foreground">
              No questions match your search. Try different keywords or clear
              the filters.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-2 rounded-full border border-border bg-secondary px-5 py-2 text-xs font-semibold text-secondary-foreground hover:bg-muted transition-colors"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
