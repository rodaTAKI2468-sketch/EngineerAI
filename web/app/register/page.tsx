"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";

type AccountType = "student" | "business";

export default function RegisterPage() {
  const params = useSearchParams();
  const initialRole = params.get("role") === "business" ? "business" : "student";
  const [accountType, setAccountType] = useState<AccountType>(initialRole);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage(""); setError("");
    try {
      const supabase = getSupabaseBrowserClient();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { full_name: fullName.trim(), account_type: accountType },
          emailRedirectTo: window.location.origin + "/account/",
        },
      });
      if (signUpError) throw signUpError;
      if (data.session) {
        window.location.assign(accountType === "student" ? "/dashboard/student/" : "/dashboard/business/");
      } else {
        setMessage("Your account request has been received. Check your email for the confirmation link before signing in.");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "We couldn't create your account. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <main className="portal-shell auth-shell">
      <header className="portal-header">
        <Link className="portal-brand" href="/"><span className="portal-brand-mark">E</span> Engineer<span>AI</span></Link>
        <Link className="portal-back" href="/account/">← Account portal</Link>
      </header>
      <section className="auth-panel">
        <div className="portal-eyebrow">CREATE YOUR ENGINEERAI ACCOUNT</div>
        <h1>Start with <em>one account.</em></h1>
        <p>Choose your workspace. You will use the same sign-in page for student and business access.</p>
        <div className="role-switch" role="group" aria-label="Account type">
          <button type="button" className={accountType === "student" ? "selected" : ""} onClick={() => setAccountType("student")}>Student</button>
          <button type="button" className={accountType === "business" ? "selected" : ""} onClick={() => setAccountType("business")}>Business</button>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Full name<input autoComplete="name" required value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Your full name" /></label>
          <label>Email address<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
          <label>Password<input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" /></label>
          <button className="portal-button portal-button-primary auth-submit" disabled={busy}>{busy ? "Creating account…" : "Create account"} <span>→</span></button>
        </form>
        {message && <p className="auth-message" role="status">{message}</p>}
        {error && <p className="auth-error" role="alert">{error}</p>}
        <p className="auth-switch">Already registered? <Link href="/login/">Sign in</Link></p>
        <p className="auth-note">Student status checks, business verification and subscriptions will be added separately. Do not submit identity documents here.</p>
      </section>
      <footer className="portal-footer"><span>© 2026 EngineerAI Technologies (Pty) Ltd.</span><Link href="/">Back to homepage</Link></footer>
    </main>
  );
}
