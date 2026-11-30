import Link from "next/link";
import ProtectedWorkspace from "../../../components/protected-workspace";

export const metadata = {
  title: "Student dashboard | EngineerAI Technologies",
  description: "Preview of the EngineerAI student workspace.",
};

export default function StudentDashboardPage() {
  return (
    <ProtectedWorkspace requiredRole="student">
    <main className="portal-shell dashboard-shell">
      <header className="portal-header">
        <Link className="portal-brand" href="/"> <span className="portal-brand-mark">E</span> Engineer<span>AI</span> </Link>
        <Link className="portal-back" href="/account/">Switch workspace</Link>
      </header>
      <section className="dashboard-welcome">
        <div className="portal-eyebrow">STUDENT WORKSPACE / PREVIEW</div>
        <h1>Your engineering<br /><em>learning space.</em></h1>
        <p>Your student workspace. Student verification will be required before student subscription benefits are activated.</p>
        <div className="preview-banner"><strong>Preview mode</strong><span>You are signed in. Your workspace access is checked against your account profile.</span></div>
      </section>
      <section className="dashboard-cards">
        <article className="dashboard-card dashboard-card-featured">
          <div className="portal-eyebrow">AVAILABLE PROTOTYPE</div>
          <h2>Beam analysis</h2>
          <p>Explore beam supports, loading cases, reactions, shear-force diagrams, bending-moment diagrams and stress calculations in the current prototype.</p>
          <a className="portal-button portal-button-primary" href="https://engineerai-roda.streamlit.app" target="_blank" rel="noreferrer">Launch engineering app <span>↗</span></a>
        </article>
        <article className="dashboard-card">
          <div className="portal-eyebrow">PLANNED LEARNING TOOL</div>
          <h2>My learning history</h2>
          <p>Saved calculations, recent activity and learning progress will appear here after account and database integration.</p>
          <span className="feature-status">Coming later</span>
        </article>
        <article className="dashboard-card">
          <div className="portal-eyebrow">PLANNED STUDENT SERVICE</div>
          <h2>Student verification</h2>
          <p>Student status will be checked before student subscription access is enabled.</p>
          <span className="feature-status">Not active yet</span>
        </article>
      </section>
      <div className="dashboard-bottom"><Link href="/student/">← Student access details</Link><Link href="/account/">Account portal →</Link></div>
      <footer className="portal-footer"><span>© 2026 EngineerAI Technologies (Pty) Ltd.</span><Link href="/">Back to homepage</Link></footer>
    </main>
    </ProtectedWorkspace>
  );
}

