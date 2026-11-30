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
        <p>Choose the workspace that matches how you use EngineerAI. The planned account system will use one secure sign-in, with access and tools based on your account type.</p>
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
          <Link className="portal-button portal-button-primary" href="/dashboard/student/">Preview student dashboard <span>→</span></Link>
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
          <Link className="portal-button portal-button-dark" href="/dashboard/business/">Preview business dashboard <span>→</span></Link>
          <Link className="portal-text-link" href="/business/">Explore business access</Link>
        </article>
      </section>
      <section className="account-status">
        <div className="status-indicator"><span /> ACCOUNT SYSTEM IN DEVELOPMENT</div>
        <h2>Secure sign-in is the next connection.</h2>
        <p>This portal currently lets you explore the two workspace previews. Registration, password sign-in, student verification and account permissions are not active yet. No passwords or payment details are requested or stored on this page.</p>
      </section>
      <footer className="portal-footer"><span>© 2026 EngineerAI Technologies (Pty) Ltd.</span><Link href="/">EngineerAI public website</Link></footer>
    </main>
  );
}
