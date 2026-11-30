import Link from "next/link";

export const metadata = {
  title: "Student access | EngineerAI Technologies",
  description: "Explore the EngineerAI student engineering workspace.",
};

export default function StudentPage() {
  return (
    <main className="portal-shell">
      <header className="portal-header">
        <Link className="portal-brand" href="/"> <span className="portal-brand-mark">E</span> Engineer<span>AI</span> </Link>
        <Link className="portal-back" href="/account/">Account portal</Link>
      </header>
      <section className="audience-hero student-hero">
        <div className="portal-eyebrow">ENGINEERAI / STUDENT ACCESS</div>
        <h1>Learn the method.<br /><em>Understand the engineering.</em></h1>
        <p>A learning-focused workspace for students who want to explore engineering calculations, visualise results and understand the steps behind them.</p>
        <div className="portal-actions">
          <Link className="portal-button portal-button-primary" href="/dashboard/student/">Open student dashboard <span>→</span></Link>
          <a className="portal-button portal-button-outline" href="https://engineerai-roda.streamlit.app" target="_blank" rel="noreferrer">Launch current prototype ↗</a>
        </div>
      </section>
      <section className="portal-feature-grid">
        <article><span>01 / ANALYSE</span><h2>Explore beam behaviour</h2><p>Set up a beam, supports and loading conditions in the current engineering prototype.</p></article>
        <article><span>02 / VISUALISE</span><h2>Read the diagrams</h2><p>Connect shear-force and bending-moment diagrams to the calculations behind them.</p></article>
        <article><span>03 / UNDERSTAND</span><h2>Follow the reasoning</h2><p>Work through equilibrium and calculation steps, rather than viewing only a final number.</p></article>
      </section>
      <section className="portal-next-step">
        <div><div className="portal-eyebrow">STUDENT ACCOUNT</div><h2>Your learning workspace is being prepared.</h2><p>Student registration, verification and subscription access will be connected to the shared EngineerAI account system. The current prototype can be explored separately in the meantime.</p></div>
        <Link className="portal-button portal-button-dark" href="/account/">Go to account portal <span>→</span></Link>
      </section>
      <footer className="portal-footer"><span>© 2026 EngineerAI Technologies (Pty) Ltd.</span><Link href="/">Back to homepage</Link></footer>
    </main>
  );
}
