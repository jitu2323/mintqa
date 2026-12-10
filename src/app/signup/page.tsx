import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, Container, Logo } from "@/components/ui";
import { AuthForm } from "@/components/auth-form";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "Create account" };

export default function SignupPage() {
  const configured = isSupabaseConfigured();

  return (
    <main className="min-h-screen bg-paper">
      <Container className="py-8"><Logo /></Container>
      <Container className="flex min-h-[calc(100vh-88px)] max-w-[480px] items-center justify-center py-12">
        <section className="w-full rounded-3xl border border-line bg-white p-7 shadow-[0_18px_50px_rgba(29,54,39,.06)] sm:p-10">
          <p className="eyebrow">A better quality routine</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-.05em]">Create your MintQA account</h1>
          <p className="mt-3 text-sm leading-6 text-ink-500">Use your email to create a secure workspace.</p>
          <AuthForm mode="signup" configured={configured} />
          <p className="mt-6 text-center text-sm text-ink-500">Already have an account? <Link href="/login" className="focus-ring font-semibold text-mint-700 hover:text-mint-900">Log in</Link></p>
          <Link href="/" className="focus-ring mt-7 flex items-center justify-center gap-2 text-xs font-medium text-ink-500 hover:text-ink-950"><ArrowIcon className="size-3 rotate-180"/> Back to home</Link>
        </section>
      </Container>
    </main>
  );
}
