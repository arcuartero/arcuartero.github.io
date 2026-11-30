import { Plus } from "lucide-react";

// Accordion built on <details>: answers stay in the HTML for crawlers.
const FaqList = ({ items }: { items: { q: string; a: string }[] }) => (
  <div className="space-y-3">
    {items.map((item) => (
      <details key={item.q} className="glass-card group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
          <h3 className="text-base md:text-lg font-bold text-primary">{item.q}</h3>
          <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent text-navy transition-transform group-open:rotate-45" aria-hidden="true">
            <Plus className="h-4 w-4" />
          </span>
        </summary>
        <p className="px-5 pb-5 md:px-6 md:pb-6 -mt-1 text-foreground/80 leading-relaxed">{item.a}</p>
      </details>
    ))}
  </div>
);

export default FaqList;
