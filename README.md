# StockPilot

StockPilot is a free US stock research app with AI built in. Look up any US company's financials, earnings calls, SEC filings and news, estimate what it's worth, and follow the wider market.

- **Research a company:** quote, financial statements and ratios, earnings call transcripts, SEC filings, insider trades and news.
- **Value it:** four valuation tools, with assumptions you can change and save.
- **Follow the market:** market maps, market valuation (P/E and CAPE against history), the VIX, events, and earnings and dividend calendars.
- **Track your own:** favorites, a portfolio and notifications.
- **AI:** Gemini-powered chat, earnings-call and filing summaries, financial-statement reviews, valuation autofill and a shared paper portfolio; separate opt-in TradingAgents reviews for a signed-in user's holdings.

The chat and in-app Gemini features use data fetched by StockPilot. TradingAgents reviews also fetch market and news data from their configured sources. Nothing here is investment advice. StockPilot uses provider free tiers and public data from Financial Modeling Prep, SEC EDGAR, Finnhub, Tiingo, Alpha Vantage, FRED, Cboe, FINVIZ, Robert Shiller's dataset, Siblis Research and official calendars, with euro rates from Frankfurter. See [`docs/data-sources.md`](./docs/data-sources.md) for details.

## Run locally

Use Node.js 22 and npm. Copy the example environment file, add the provider keys for the features you want, then start the app:

```bash
npm install
cp .env.example .env.local
# Edit .env.local and add the keys for the features you want to use.
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without a provider key, the app still starts, but pages that depend on that provider show missing-data states. Restart the dev server after changing `.env.local`.

## Configure services

| Variable(s) | Used for |
| --- | --- |
| `FMP_API_KEY` | Primary stock fundamentals, valuation inputs and dividend data. Coverage and request limits depend on the FMP plan. |
| `FINNHUB_API_KEY` | Market and company news, earnings data, analyst ratings and selected quote fallbacks. |
| `GEMINI_API_KEY` or `GOOGLE_GENERATIVE_AI_API_KEY` | AI chat, financial reviews, transcript summaries, valuation autofill, event news scans, notification digests and the AI portfolio. `GEMINI_MODEL` optionally selects a model. |
| `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | Google sign-in. Set `AUTH_TRUST_HOST=true` for local or self-hosted use; see [`docs/auth.md`](./docs/auth.md). |
| `DATABASE_URL` | Postgres storage for favorites, portfolios, saved projections, notifications, transcripts and market valuation. Run `npm run db:setup` after setting it. |
| `TIINGO_API_KEY`, `ALPHAVANTAGE_API_KEY` | Adjusted daily prices and portfolio history; earnings call transcripts, respectively. |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_BOT_USERNAME` | Optional Telegram delivery for notifications. |
| `ALPACA_API_KEY`, `ALPACA_SECRET_KEY` | The shared AI portfolio's Alpaca paper account. Order placement stays off unless `AI_PORTFOLIO_TRADING_ENABLED=true`. |
| `AGENTS_GOOGLE_API_KEY` | Separate Gemini project key for the optional TradingAgents portfolio reviews. |
| `FRED_API_KEY`, `SEC_USER_AGENT`, `APP_URL` | Optional macro data, SEC contact identity and links in notifications. |

The keys are read by server code and are not sent to the browser. Environment files are ignored by Git; do not commit your local file. For deployment and GitHub Actions configuration, see [`docs/deploy.md`](./docs/deploy.md).

FMP is the primary stock-data provider. Finnhub, SEC EDGAR and Tiingo supply selected fallbacks when FMP coverage or limits apply. See [`docs/data-sources.md`](./docs/data-sources.md) and [`docs/data-fallbacks.md`](./docs/data-fallbacks.md) for provider behavior and caching.

## Pages

### Company research

`/stock` shows stock leaderboards. Searching for a company opens its Overview; the company tabs share the same `symbol` query parameter:

| Tab | Route | Includes |
| --- | --- | --- |
| Overview | `/stock?symbol=AAPL` | Quote, key figures, price history and company profile |
| Financials | `/stock/financials?symbol=AAPL` | Statements, ratios, charts and optional AI reviews |
| Forecast | `/stock/forecast?symbol=AAPL` | Price targets, ratings, estimates, earnings surprises and rating changes |
| News | `/news?symbol=AAPL` | Recent company headlines |
| Transcripts | `/stock/transcripts?symbol=AAPL` | Earnings calls and optional AI summaries |
| Filings | `/stock/filings?symbol=AAPL` | SEC reports, earnings releases and other filings |
| Insiders | `/stock/insiders?symbol=AAPL` | Insider transactions, roles and 10b5-1 plan information |
| Valuation | See the tools below | Four valuation tools, available as company tabs |

### Valuation tools

| Tool | Route | Summary |
| --- | --- | --- |
| Intrinsic Value | `/valuation/intrinsic-value?symbol=AAPL` | Several valuation models selected for the company; Detailed DCF is available at `/valuation/intrinsic-value?symbol=AAPL&model=dcf#detailed-dcf`. |
| Jeremy's Projection | `/valuation/jeremy-projection?symbol=AAPL` | Bull, base and bear price projections. |
| Plumas Projection | `/valuation/plumas-projection?symbol=AAPL` | Editable five-year projections with three or five scenarios. |
| Parkev DCF | `/valuation/parkev-dcf?symbol=AAPL` | Ten-year discounted cash flow model. |

### Markets

| Page | Route | Summary |
| --- | --- | --- |
| Market maps | `/maps` | FINVIZ maps for the S&P 500, Nasdaq 100 and cryptocurrencies. |
| Market valuation | `/market-valuation` | S&P 500 and Nasdaq-100 valuation history, indicators and AI summary; requires Postgres data populated by `npm run market-valuation:update`. |
| Fear gauge | `/vix` | VIX reading, historical comparisons and daily chart. |
| Events | `/events` | Market calendar. Open **Events** under **Markets** in the sidebar or visit the route directly. |
| News | `/news` | Market, deals, forex and crypto headlines. |
| Earnings | `/earnings` | Weekly reports, estimates, results and surprises. |
| Dividends | `/dividends` | Monthly ex-dividend or payment-date calendar. |

### Workspace and account

| Page | Route | Summary |
| --- | --- | --- |
| Home | `/` | Entry point with cards linking to the main research and market pages. |
| Compare | `/compare?symbols=AAPL,MSFT` | Compare up to five companies. |
| Recommendations | `/recommendations` | Screen large US stocks using analyst targets, ratings and price signals. |
| Portfolio | `/portfolio` | Record trades or preview and import Trading 212 and Trade Republic PDF statements; requires Google sign-in and Postgres. |
| Portfolio review | `/portfolio/review?symbol=NVDA` | Optional TradingAgents report on a holding; see [`docs/portfolio-reviews.md`](./docs/portfolio-reviews.md). |
| AI portfolio | `/ai-portfolio` | Read-only view of one shared paper portfolio managed by Gemini and Alpaca. |
| Favorites | `/favorites` | Saved companies and their latest prices; requires Google sign-in and Postgres. |
| Saved projections | `/valuation/saved` | Saved valuation inputs and results; requires Google sign-in and Postgres. |
| Notifications | `/notifications` | Notification history and alert settings; delivery jobs and data-provider keys are configured separately. |
| Data sources | `/settings` | Provider status, linked from the account menu. |

Favorites, portfolios, saved projections and notifications use the signed-in Google account. Notifications can also be sent to Telegram when configured. Portfolio AI reviews are opt-in and use TradingAgents; see [`docs/portfolio-reviews.md`](./docs/portfolio-reviews.md). The shared AI portfolio only places paper orders when its trading switch is enabled.

When Gemini is configured, the floating AI chat can answer questions using the data loaded by StockPilot and links back to the pages it used. It is not investment advice. Intraday price charts and a dedicated dividend-history page are not included.

## Documentation

| Doc | Covers |
| --- | --- |
| [`docs/data-sources.md`](./docs/data-sources.md) | Which API is used when: each provider's free plan, the rules for choosing, caching and failures, and what each page costs |
| [`docs/fmp-data.md`](./docs/fmp-data.md) | FMP endpoints, response caching, error reasons and troubleshooting |
| [`docs/data-fallbacks.md`](./docs/data-fallbacks.md) | SEC filings and Finnhub when FMP can't provide a company: what's covered and how filings become statements |
| [`docs/financials.md`](./docs/financials.md) | Income statement, balance sheet, cash flow and ratios: columns, TTM, growth and the chart |
| [`docs/stock-overview.md`](./docs/stock-overview.md) | The stock overview page, company tabs, and where each statistic comes from |
| [`docs/recommendations.md`](./docs/recommendations.md) | The Recommendations screen: its signals, data sources, request budget and limits |
| [`docs/compare.md`](./docs/compare.md) | The Compare page: each metric's calculation and source, fiscal-year matching and free-plan gaps |
| [`docs/valuation.md`](./docs/valuation.md) | The four valuation tools: intrinsic value models, the Detailed DCF, stock types, default assumptions, scenarios, AI autofill, Jeremy's and the Plumas projections (their differences and which stocks each suits), Parkev DCF (his formulas, timing and defaults) and the DCF calculator |
| [`docs/ai-analysis.md`](./docs/ai-analysis.md) | The AI review buttons on financial sections: configuration, what's sent, prompt rules and errors |
| [`docs/chat.md`](./docs/chat.md) | The AI chat: the button and panel, how answers look data up, what's sent to Gemini, limits and errors |
| [`docs/earnings.md`](./docs/earnings.md) | The earnings calendar: data, company names, filters and surprises |
| [`docs/dividends.md`](./docs/dividends.md) | The dividend calendar: data, free-plan limits and the two date views |
| [`docs/news.md`](./docs/news.md) | Finnhub news feeds, categories, and how headlines are cleaned and filtered |
| [`docs/events.md`](./docs/events.md) | The market events timeline: each source, how events are worked out, the AI news scan and its checks |
| [`docs/market-valuation.md`](./docs/market-valuation.md) | Market valuation: the sources, the table, the daily job, the zones and today's estimates |
| [`docs/vix.md`](./docs/vix.md) | The VIX fear gauge: zones, the dial, data sources and fallbacks |
| [`docs/market-maps.md`](./docs/market-maps.md) | The FINVIZ market map embed and its limits |
| [`docs/auth.md`](./docs/auth.md) | Google sign-in: setup, session cookie and the top bar menu |
| [`docs/deploy.md`](./docs/deploy.md) | Deploying to Vercel: the project and region, which variables live in Vercel and which in GitHub, sign-in and previews, the shared database, the limits that shaped the code, CI and the Vercel MCP server |
| [`docs/forecast.md`](./docs/forecast.md) | The Forecast tab: price targets and their trend, ratings by month, estimates, earnings surprises and rating changes, and where each comes from |
| [`docs/insiders.md`](./docs/insiders.md) | The Insiders tab: Finnhub's Form 4 trades, roles and 10b5-1 plans from the SEC filings, and what each figure counts |
| [`docs/filings.md`](./docs/filings.md) | The Filings tab: SEC EDGAR filings, filters, 8-K descriptions and press releases |
| [`docs/transcripts.md`](./docs/transcripts.md) | Earnings call transcripts: Alpha Vantage, fiscal quarters, saving them in Postgres and the free-key limits |
| [`docs/notifications.md`](./docs/notifications.md) | Notifications: the bell and the Notifications page, Telegram (the bot and linking a chat), the commands, the schedule and pruning old notifications |
| [`docs/portfolio.md`](./docs/portfolio.md) | The Portfolio: recording trades and importing statements, the profit, dollars or euros, how splits, average cost, dividends and returns are worked out, its data and limits |
| [`docs/portfolio-reviews.md`](./docs/portfolio-reviews.md) | The Portfolio's AI reviews: TradingAgents on your holdings, the daily job and the command line, setup, the page and the Gemini limits |
| [`docs/ai-portfolio.md`](./docs/ai-portfolio.md) | The AI portfolio: the weekly run, its rules, the Alpaca paper account and MCP server, the page and its requests |
| [`docs/favorites.md`](./docs/favorites.md) | Favorites: the Postgres database, schema setup, the star button and the list |
| [`grapgs.md`](./grapgs.md) | Company charts and price history: data sources and FMP coverage |
| [`DESIGN.md`](./DESIGN.md) | Design tokens and component rules |

## Check the project

```bash
npm run lint
npm run typecheck
npm test
python -m unittest discover agents
npm run build
```

GitHub Actions runs lint, type checking, Vitest and the Python unit tests for pull requests and pushes to `develop` and `main`. Vercel also builds pull request previews.

## Design system

See [`DESIGN.md`](./DESIGN.md) for the project tokens and component rules. The sidebar groups the pages into Workspace and Markets and can collapse to an icon rail. The light/dark theme switch is in the top bar; it follows the system preference until a choice is saved.

On Financials, a spark button beside each section title asks Gemini to explain that section's figures in plain language. Intraday prices and a dedicated dividend-history page are not included.
