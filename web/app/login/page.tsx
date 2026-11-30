"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const supabase = getSupabaseBrowserClient();
      const { data, error: loginError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (loginError) throw loginError;
      const { data: profile, error: profileError } = await supabase.from("profiles").select("account_type").eq("id", data.user.id).single();
      if (profileError) throw new Error("Your account is signed in, but its workspace profile is not ready. Contact EngineerAI support.");
      window.location.assign(profile.account_type === "business" ? "/dashboard/business/" : "/dashboard/student/");
    } catch (e) {
      setError(e instanceof Error ? e.message : "We couldn't sign you in. Check your details and try again.");
    } finally { setBusy(false); }
  }

  return (
    <main className="portal-shell auth-shell">
      <header className="portal-header">
        <Link className="portal-brand" href="/"><span className="portal-brand-mark">E</span> Engineer<span>AI</span></Link>
        <Link className="portal-back" href="/account/">← Account portal</Link>
      </header>
      <section className="auth-panel">
        <div className="portal-eyebrow">WELCOME BACK</div>
        <h1>Sign in to <em>EngineerAI.</em></h1>
        <p>One secure sign-in for your student or business workspace.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Email address<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
          <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Your password" /></label>
          <button className="portal-button portal-button-primary auth-submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"} <span>→</span></button>
        </form>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <p className="auth-switch">New to EngineerAI? <Link href="/register/">Create an account</Link></p>
        <p className="auth-note">Use the same email and password for either workspace. Your account type determines your dashboard.</p>
      </section>
      <footer className="portal-footer"><span>© 2026 EngineerAI Technologies (Pty) Ltd.</span><Link href="/">Back to homepage</Link></footer>
    </main>
  );
}
