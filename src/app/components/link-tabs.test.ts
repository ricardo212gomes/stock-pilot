import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", async () => {
  const react = await import("react");

  return {
    default: ({ href, children, ...attributes }: { href: string; children?: ReactNode; [key: string]: unknown }) =>
      react.createElement("a", { href, ...attributes } as React.AnchorHTMLAttributes<HTMLAnchorElement>, children),
  };
});

import { LinkTabs } from "./link-tabs";

describe("LinkTabs", () => {
  it("renders each destination and marks only the active tab", () => {
    const markup = renderToStaticMarkup(createElement(LinkTabs, {
      ariaLabel: "Market valuation indexes",
      items: [
        { href: "/market-valuation?index=sp500", label: "S&P 500", active: true },
        { href: "/market-valuation?index=nasdaq100", label: "Nasdaq 100" },
      ],
    }));

    expect(markup).toContain('<nav class="statement-tabs" aria-label="Market valuation indexes">');
    expect(markup).toContain('<a href="/market-valuation?index=sp500" class="statement-tab-active" aria-current="page">S&amp;P 500</a>');
    expect(markup).toContain('<a href="/market-valuation?index=nasdaq100">Nasdaq 100</a>');
    expect(markup.match(/aria-current="page"/g)).toHaveLength(1);
  });

  it("keeps per-tab titles and classes", () => {
    const markup = renderToStaticMarkup(createElement(LinkTabs, {
      ariaLabel: "News categories",
      className: "news-tabs",
      items: [{ href: "/news?category=markets", label: "Markets", className: "news-tab", title: "Market news" }],
    }));

    expect(markup).toContain('class="statement-tabs news-tabs"');
    expect(markup).toContain('class="news-tab"');
    expect(markup).toContain('title="Market news"');
  });

  it("applies the shared eight pixel gap to every tab group", () => {
    const cssPath = fileURLToPath(new URL("../globals.css", import.meta.url));
    const css = readFileSync(cssPath, "utf8");

    expect(css).toMatch(/\.statement-tabs\s*\{[^}]*\bgap:\s*8px\s*;/);
  });
});
