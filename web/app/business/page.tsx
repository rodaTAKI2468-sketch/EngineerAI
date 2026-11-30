import Link from "next/link";

export const metadata = {
  title: "Business access | EngineerAI Technologies",
  description: "Explore the EngineerAI business engineering workspace.",
};

export default function BusinessPage() {
  return (
    <main className="portal-shell">
      <header className="portal-header">
        <Link className="portal-brand" href="/"> <span className="portal-brand-mark">E</span> Engineer<span>AI</span> </Link>
        <Link className="portal-back" href="/account/">Account portal</Link>
      </header>
      <section className="audience-hero business-hero">
        <div className="portal-eyebrow">ENGINEERAI / BUSINESS ACCESS</div>
        <h1>Engineering workflows.<br /><em>Built for professional work.</em></h1>
        <p>A developing workspace for engineering businesses and teams looking for more structured calculation workflows and practical digital tools.</p>
        <div className="portal-actions">
          <Link className="portal-button portal-button-dark" href="/dashboard/business/">Open business dashboard <span>→</span></Link>
          <Link className="portal-button portal-button-outline" href="/account/">Shared account portal</Link>
        </div>
      </section>
      <section className="portal-feature-grid">
        <article><span>01 / WORKFLOW</span><h2>Structured calculations</h2><p>Build repeatable processes around engineering inputs, methods and reviewed outputs.</p></article>
        <article><span>02 / PROJECTS</span><h2>Project-oriented tools</h2><p>Project records, calculation history and report exports are planned capabilities, not active services yet.</p></article>
        <article><span>03 / TEAMS</span><h2>Business access</h2><p>Future business plans will be shaped around the tools, team size and workflows required.</p></article>
      </section>
      <section className="portal-next-step">
        <div><div className="portal-eyebrow">BUSINESS WORKSPACE</div><h2>A professional workspace is in development.</h2><p>The dashboard is currently a preview. Business registration, team permissions, project storage and paid subscriptions are not active yet.</p></div>
        <Link className="portal-button portal-button-primary" href="/dashboard/business/">Preview the dashboard <span>→</span></Link>
      </section>
      <footer className="portal-footer"><span>© 2026 EngineerAI Technologies (Pty) Ltd.</span><Link href="/">Back to homepage</Link></footer>
    </main>
  );
}
