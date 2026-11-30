import Link from "next/link";

export const metadata = {
  title: "Account portal | EngineerAI Technologies",
  description: "Choose the EngineerAI student or business workspace.",
};

export default function AccountPage() {
  return (
    <main className="portal-shell">
      <header className="portal-header">
        <Link className="portal-brand" href="/"> <span className="portal-brand-mark">E</span> Engineer<span>AI</span> </Link>
        <Link className="portal-back" href="/">← Back to website</Link>
      </header>
      <section className="portal-hero">
        <div className="portal-eyebrow">ENGINEERAI ACCOUNT PORTAL</div>
        <h1>One account.<br /><em>Two workspaces.</em></h1>
        <p>Use one EngineerAI account to sign in to the workspace that matches how you use the platform.</p>
        <div className="portal-actions"><Link className="portal-button portal-button-primary" href="/register/">Create account <span>→</span></Link><Link className="portal-button portal-button-outline" href="/login/">Sign in</Link></div>
      </section>
      <section className="workspace-grid" aria-label="Choose your workspace">
        <article className="workspace-card">
          <div className="workspace-icon">01</div>
          <div className="portal-eyebrow">FOR INDIVIDUAL LEARNERS</div>
          <h2>Student workspace</h2>
          <p>Explore engineering learning tools, worked examples and calculation explanations designed to support your studies.</p>
          <ul>
            <li>Learning-focused engineering tools</li>
            <li>Student verification before paid access</li>
            <li>Personal learning workspace</li>
          </ul>
          <Link className="portal-button portal-button-primary" href="/register/">Create student account <span>→</span></Link>
          <Link className="portal-text-link" href="/student/">Explore student access</Link>
        </article>
        <article className="workspace-card workspace-business">
          <div className="workspace-icon">02</div>
          <div className="portal-eyebrow">FOR ENGINEERING TEAMS</div>
          <h2>Business workspace</h2>
          <p>Explore the planned professional workspace for engineering calculations, project workflows and team-oriented tools.</p>
          <ul>
            <li>Professional engineering workflows</li>
            <li>Business and team access options</li>
            <li>Project tools as they become available</li>
          </ul>
          <Link className="portal-button portal-button-dark" href="/register/">Create business account <span>→</span></Link>
          <Link className="portal-text-link" href="/business/">Explore business access</Link>
        </article>
      </section>
      <section className="account-status">
        <div className="status-indicator"><span /> SHARED ACCOUNT SYSTEM</div>
        <h2>One login, separate workspaces.</h2>
        <p>Create an account and choose Student or Business during registration. Your workspace role is stored in your EngineerAI profile. Student verification, business verification and subscriptions are separate steps and are not active yet.</p>
      </section>
      <footer className="portal-footer"><span>© 2026 EngineerAI Technologies (Pty) Ltd.</span><Link href="/">EngineerAI public website</Link></footer>
    </main>
  );
}
