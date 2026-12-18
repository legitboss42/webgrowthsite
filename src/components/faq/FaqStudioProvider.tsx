"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { faqItems, type FaqCategory, type FaqItem } from "@/lib/faq-data";

/* Shared state for the FAQ search studio and the accordion list, which
   live in different sections of the page but must stay in sync (count
   badge, category filter, search text, expand all, open set). The
   provider SSRs the comp's frozen state: no query, All Topics, items
   0, 8, and 9 open. */

export interface VisibleFaq {
  item: FaqItem;
  idx: number;
}

interface FaqStudioContextValue {
  query: string;
  setQuery: (query: string) => void;
  category: FaqCategory | "all";
  setCategory: (category: FaqCategory | "all") => void;
  allExpanded: boolean;
  toggleAllExpanded: () => void;
  isOpen: (idx: number) => boolean;
  toggle: (idx: number) => void;
  visible: VisibleFaq[];
}

const FaqStudioContext = createContext<FaqStudioContextValue | null>(null);

export function FaqStudioProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FaqCategory | "all">("all");
  const [allExpanded, setAllExpanded] = useState(false);
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set([0, 8, 9]));

  const value = useMemo<FaqStudioContextValue>(() => {
    const q = query.trim().toLowerCase();
    const visible = faqItems
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        const catMatch = category === "all" || item.cat === category;
        const textMatch =
          !q ||
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q) ||
          item.catLabel.toLowerCase().includes(q);
        return catMatch && textMatch;
      });

    return {
      query,
      setQuery,
      category,
      setCategory,
      allExpanded,
      toggleAllExpanded: () => {
        if (allExpanded) {
          /* Collapse All clears the open set, matching the comp engine. */
          setOpen(new Set());
          setAllExpanded(false);
        } else {
          setAllExpanded(true);
        }
      },
      isOpen: (idx: number) => allExpanded || open.has(idx),
      toggle: (idx: number) => {
        setAllExpanded(false);
        setOpen((prev) => {
          const next = new Set(prev);
          if (next.has(idx)) next.delete(idx);
          else next.add(idx);
          return next;
        });
      },
      visible,
    };
  }, [query, category, allExpanded, open]);

  return (
    <FaqStudioContext.Provider value={value}>
      {children}
    </FaqStudioContext.Provider>
  );
}

export function useFaqStudio(): FaqStudioContextValue {
  const context = useContext(FaqStudioContext);
  if (!context) {
    throw new Error("useFaqStudio must be used inside FaqStudioProvider");
  }
  return context;
}