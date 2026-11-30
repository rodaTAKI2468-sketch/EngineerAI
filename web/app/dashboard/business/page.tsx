import Link from "next/link";
import ProtectedWorkspace from "../../../components/protected-workspace";

export const metadata = {
  title: "Business dashboard | EngineerAI Technologies",
  description: "Preview of the EngineerAI business workspace.",
};

export default function BusinessDashboardPage() {
  return (
    <ProtectedWorkspace requiredRole="business">
    <main className="portal-shell dashboard-shell">
      <header className="portal-header">
        <Link className="portal-brand" href="/"> <span className="portal-brand-mark">E</span> Engineer<span>AI</span> </Link>
        <Link className="portal-back" href="/account/">Switch workspace</Link>
      </header>
      <section className="dashboard-welcome">
        <div className="portal-eyebrow">BUSINESS WORKSPACE / PREVIEW</div>
        <h1>Your engineering<br /><em>work environment.</em></h1>
        <p>Your business workspace. Business verification and team permissions will be added before private company projects are enabled.</p>
        <div className="preview-banner"><strong>Preview mode</strong><span>You are signed in. Your workspace access is checked against your account profile.</span></div>
      </section>
      <section className="dashboard-cards">
        <article className="dashboard-card">
          <div className="portal-eyebrow">PLANNED BUSINESS TOOL</div>
          <h2>Project workspace</h2>
          <p>Organise projects, engineering inputs and calculation records in one business environment.</p>
          <span className="feature-status">Coming later</span>
        </article>
        <article className="dashboard-card">
          <div className="portal-eyebrow">PLANNED BUSINESS TOOL</div>
          <h2>Calculation library</h2>
          <p>Keep a searchable record of reviewed calculation workflows and their supporting assumptions.</p>
          <span className="feature-status">Coming later</span>
        </article>
        <article className="dashboard-card">
          <div className="portal-eyebrow">PLANNED BUSINESS SERVICE</div>
          <h2>Team access</h2>
          <p>Manage business users and permissions through a shared company account.</p>
          <span className="feature-status">Not active yet</span>
        </article>
      </section>
      <div className="dashboard-bottom"><Link href="/business/">← Business access details</Link><Link href="/account/">Account portal →</Link></div>
      <footer className="portal-footer"><span>© 2026 EngineerAI Technologies (Pty) Ltd.</span><Link href="/">Back to homepage</Link></footer>
    </main>
    </ProtectedWorkspace>
  );
}

