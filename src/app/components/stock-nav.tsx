import { LinkTabs } from "./link-tabs";

export type StockSection = "overview" | "financials" | "forecast" | "news" | "transcripts" | "filings" | "insiders" | "valuation";

const SECTIONS: { id: StockSection; label: string; path: string }[] = [
  { id: "overview", label: "Overview", path: "/stock" },
  { id: "financials", label: "Financials", path: "/stock/financials" },
  { id: "forecast", label: "Forecast", path: "/stock/forecast" },
  { id: "news", label: "News", path: "/news" },
  { id: "transcripts", label: "Transcripts", path: "/stock/transcripts" },
  { id: "filings", label: "Filings", path: "/stock/filings" },
  { id: "insiders", label: "Insiders", path: "/stock/insiders" },
  // Opens the first valuation tool; the others are its sub-tabs.
  { id: "valuation", label: "Valuation", path: "/valuation/intrinsic-value" },
];

// The same tabs on every page about one company, like a quote site's stock header.
export function StockNav({ symbol, active }: { symbol: string; active: StockSection }) {
  return (
    <LinkTabs
      ariaLabel={`${symbol} sections`}
      className="stock-nav"
      items={SECTIONS.map((section) => ({
        href: `${section.path}?symbol=${encodeURIComponent(symbol)}`,
        label: section.label,
        active: section.id === active,
      }))}
    />
  );
}
