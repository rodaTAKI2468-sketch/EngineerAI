"use client";

import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "../lib/supabase/client";

type AccountType = "student" | "business";

export default function ProtectedWorkspace({ requiredRole, children }: { requiredRole: AccountType; children: ReactNode }) {
  const [status, setStatus] = useState<"checking" | "ready" | "error">("checking");
  const [message, setMessage] = useState("Checking your EngineerAI account…");

  useEffect(() => {
    let active = true;
    async function checkAccess() {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) {
          window.location.replace("/login/?next=" + encodeURIComponent("/dashboard/" + requiredRole + "/"));
          return;
        }
        const { data: profile, error: profileError } = await supabase.from("profiles").select("account_type").eq("id", user.id).single();
        if (profileError || !profile) throw new Error("We couldn't load your workspace profile. Please sign out and in again.");
        if (profile.account_type !== requiredRole) {
          window.location.replace(profile.account_type === "business" ? "/dashboard/business/" : "/dashboard/student/");
          return;
        }
        if (active) setStatus("ready");
      } catch (e) {
        if (active) {
          setMessage(e instanceof Error ? e.message : "We couldn't verify your account.");
          setStatus("error");
        }
      }
    }
    checkAccess();
    return () => { active = false; };
  }, [requiredRole]);

  async function signOut() {
    await getSupabaseBrowserClient().auth.signOut();
    window.location.assign("/login/");
  }

  if (status !== "ready") {
    return (
      <main className="portal-shell auth-shell">
        <section className="auth-panel">
          <div className="portal-eyebrow">ENGINEERAI ACCOUNT SECURITY</div>
          <h1>{status === "checking" ? "Checking access…" : "Workspace unavailable."}</h1>
          <p>{message}</p>
          {status === "error" && <div className="auth-actions"><Link className="portal-button portal-button-primary" href="/login/">Sign in again</Link><Link className="portal-text-link" href="/account/">Account portal</Link></div>}
        </section>
      </main>
    );
  }

  return <><div className="workspace-session-bar"><span>Signed in · {requiredRole === "student" ? "Student workspace" : "Business workspace"}</span><button type="button" onClick={signOut}>Sign out</button></div>{children}</>;
}
