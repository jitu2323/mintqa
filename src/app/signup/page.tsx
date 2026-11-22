import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, Container, Logo } from "@/components/ui";

export const metadata: Metadata = { title: "Create account" };

export default function SignupPage() {
  return <main className="min-h-screen bg-paper"><Container className="py-8"><Logo /></Container><Container className="flex min-h-[calc(100vh-88px)] max-w-[480px] items-center justify-center py-12"><section className="w-full rounded-3xl border border-line bg-white p-7 shadow-[0_18px_50px_rgba(29,54,39,.06)] sm:p-10"><p className="eyebrow">A better quality routine</p><h1 className="mt-3 text-3xl font-semibold tracking-[-.05em]">Get started with MintQA</h1><p className="mt-3 text-sm leading-6 text-ink-500">Create your workspace when account services are ready. This preview does not submit or store personal information.</p><div className="mt-7 rounded-xl border border-mint-100 bg-mint-50 p-4 text-sm leading-6 text-ink-700">Sign up is not available in Phase 1. Authentication will be added only after the backend service is configured.</div><button type="button" disabled className="mt-6 min-h-12 w-full cursor-not-allowed rounded-xl bg-ink-950/40 px-4 text-sm font-semibold text-white/80">Sign up unavailable</button><p className="mt-6 text-center text-sm text-ink-500">Already have an account? <Link href="/login" className="focus-ring font-semibold text-mint-700 hover:text-mint-900">Log in</Link></p><Link href="/" className="focus-ring mt-7 flex items-center justify-center gap-2 text-xs font-medium text-ink-500 hover:text-ink-950"><ArrowIcon className="size-3 rotate-180"/> Back to home</Link></section></Container></main>;
}
