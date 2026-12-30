import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/types";

interface AccordionListProps {
  items: readonly FaqItem[];
  defaultOpenId?: string;
}

export function AccordionList({ items, defaultOpenId }: AccordionListProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);
  const prefersReduced = useReducedMotion();

  return (
    <div className="divide-y divide-[#C9A227]/25 overflow-hidden rounded-2xl border border-[#C9A227]/30 bg-[#FFFFFF] shadow-[0_18px_40px_-24px_rgba(8,27,51,0.12)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id} className="transition-colors hover:bg-[#FAF8F3]/60">
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7 sm:py-6"
              >
                <span className="font-display text-lg font-semibold leading-snug text-[#081B33] sm:text-xl">
                  {item.question}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-[#081B33] bg-[#081B33] text-[#E8D4A2]"
                      : "border-[#C9A227]/45 bg-[#FAF8F3] text-[#081B33]"
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-6 pt-0 text-sm leading-relaxed text-[#4B5563] sm:px-7 sm:text-[15.5px]">
                    <div className="mb-3 h-px w-12 bg-[#C9A227]/60" />
                    <p>{item.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
