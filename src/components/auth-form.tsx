"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type AuthFormProps = {
  mode: "login" | "signup";
  configured: boolean;
};

export function AuthForm({ mode, configured }: AuthFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsError(false);
    setBusy(true);

    try {
      const supabase = createClient();

      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });

        if (error) throw error;

        if (data.session) {
          router.replace("/dashboard");
          router.refresh();
          return;
        }

        setMessage("Account request received. Check your email to confirm your address before logging in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;
        router.replace("/dashboard");
        router.refresh();
        return;
      }
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "Authentication failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!configured) {
    return (
      <div className="mt-7 rounded-xl border border-[#ead9b2] bg-[#fff9eb] p-4 text-sm leading-6 text-ink-700">
        Account services are not connected yet. A dedicated MintQA Supabase project and its environment variables are required before you can create an account or log in.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-7 space-y-4">
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink-800">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="min-h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink-950 outline-none transition focus:border-mint-600 focus:ring-2 focus:ring-mint-100" />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-medium text-ink-800">Password</label>
        <input id="password" name="password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} className="min-h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink-950 outline-none transition focus:border-mint-600 focus:ring-2 focus:ring-mint-100" />
        {mode === "signup" && <p className="mt-2 text-xs text-ink-500">Use at least 8 characters.</p>}
      </div>
      {message && <p role="status" aria-live="polite" className={`rounded-xl border p-3 text-sm leading-6 ${isError ? "border-red-200 bg-red-50 text-red-800" : "border-mint-100 bg-mint-50 text-ink-700"}`}>{message}</p>}
      <button type="submit" disabled={busy} className="min-h-12 w-full rounded-xl bg-ink-950 px-4 text-sm font-semibold text-white transition hover:bg-ink-800 disabled:cursor-wait disabled:opacity-60">
        {busy ? "Please wait…" : mode === "signup" ? "Create account" : "Log in"}
      </button>
    </form>
  );
}
