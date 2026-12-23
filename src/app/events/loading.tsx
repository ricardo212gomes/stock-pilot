import { AppShell } from "../components/app-shell";

export default function Loading() {
  return (
    <AppShell contentClassName="dashboard-content" activeSection="events" dataSource="Federal Reserve, FRED, BLS, BEA, Census Bureau and Wikipedia">
      <section className="company-heading">
        <div>
          <p className="section-label">MARKETS</p>
          <div className="company-title-row">
            <h1>Market events</h1>
          </div>
          <p className="company-subtitle">Loading the market events calendar…</p>
        </div>
      </section>

      <p className="events-loading" role="status">Loading market events…</p>
    </AppShell>
  );
}
