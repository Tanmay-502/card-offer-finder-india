"use client";
import { createClient } from "@/lib/supabase/client";

export function SignInButton({ signedIn, email }: { signedIn: boolean; email: string | null }) {
  async function signIn() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/auth/callback` } });
  }
  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.reload();
  }
  return signedIn
    ? <button onClick={signOut} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold">Sign out{email ? ` · ${email}` : ""}</button>
    : <button onClick={signIn} className="rounded-full bg-blue-950 px-4 py-2 text-sm font-semibold text-white">Sign in with Google</button>;
}
