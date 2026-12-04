import { Plus } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

export function FaqList({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <details key={item.question} className="group" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-base font-semibold tracking-tight text-fg transition-colors hover:text-accent-text [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <span className="flex size-7 shrink-0 items-center justify-center text-fg-muted transition-transform duration-200 group-open:rotate-45 group-open:text-accent-text">
              <Plus className="size-4" />
            </span>
          </summary>
          <div className="pb-5 pr-10 text-sm leading-relaxed text-fg-muted sm:text-[15px]">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
