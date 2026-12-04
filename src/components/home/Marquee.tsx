import { MARQUEE_ITEMS } from "@/lib/site";
import {
  NikeIcon,
  AdidasIcon,
  JordanIcon,
  NewBalanceIcon,
  StockXIcon,
} from "@/components/BrandIcons";

const svgMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "Nike SNKRS": NikeIcon,
  "Adidas Confirmed": AdidasIcon,
  StockX: StockXIcon,
  Jordan: JordanIcon,
  "New Balance": NewBalanceIcon,
};

function Row() {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14">
      {MARQUEE_ITEMS.map((item) => {
        const Icon = svgMap[item];
        return (
          <div key={item} className="flex items-center gap-2.5 text-fg-muted">
            {Icon ? (
              <Icon className="size-5 md:size-6 opacity-80" />
            ) : (
              <span className="size-1 rounded-full bg-fg/25" />
            )}
            <span className="text-xs font-medium tracking-wide whitespace-nowrap md:text-sm">
              {item}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-line bg-bg-inverse py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg-inverse to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg-inverse to-transparent" />
      <div className="flex animate-marquee hover:[animation-play-state:paused]">
        <Row />
        <Row />
      </div>
    </div>
  );
}
