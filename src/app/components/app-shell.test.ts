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

vi.mock("./notification-bell", () => ({ NotificationBell: () => null }));
vi.mock("./sidebar-toggle", () => ({ SidebarToggle: () => null }));
vi.mock("./theme-toggle", () => ({ ThemeToggle: () => null }));
vi.mock("./ticker-search", () => ({ TickerSearch: () => null }));
vi.mock("./user-menu", () => ({ UserMenu: () => null }));

import { AppShell } from "./app-shell";

describe("AppShell navigation", () => {
  it("links Events to its route and marks it active on the events page", () => {
    const appShellProps = {
      activeSection: "events" as const,
      contentClassName: "dashboard-content",
      children: createElement("h1", null, "Market events"),
    };
    const markup = renderToStaticMarkup(createElement(AppShell, appShellProps));

    expect(markup).toContain('<a href="/events" class="sidebar-link sidebar-link-active" title="Market events" aria-current="page">');
    expect(markup).toContain("<span>Events</span>");
    expect(markup).toContain("Market events");
  });
});
