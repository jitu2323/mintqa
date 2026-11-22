import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, ButtonLink, Container, Logo } from "@/components/ui";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return <main className="min-h-screen bg-paper"><Container className="py-8"><Logo /></Container><Container className="flex min-h-[calc(100vh-88px)] max-w-[480px] items-center justify-center py-12"><section className="w-full rounded-3xl border border-line bg-white p-7 shadow-[0_18px_50px_rgba(29,54,39,.06)] sm:p-10"><p className="eyebrow">Welcome back</p><h1 className="mt-3 text-3xl font-semibold tracking-[-.05em]">Log in to MintQA</h1><p className="mt-3 text-sm leading-6 text-ink-500">Authentication is not enabled in this preview phase. No account data is collected.</p><div className="mt-7 rounded-xl border border-mint-100 bg-mint-50 p-4 text-sm leading-6 text-ink-700">Login will be available after the authentication service is configured in a later phase.</div><button type="button" disabled className="mt-6 min-h-12 w-full cursor-not-allowed rounded-xl bg-ink-950/40 px-4 text-sm font-semibold text-white/80">Authentication unavailable</button><p className="mt-6 text-center text-sm text-ink-500">New to MintQA? <Link href="/signup" className="focus-ring font-semibold text-mint-700 hover:text-mint-900">Create an account</Link></p><Link href="/" className="focus-ring mt-7 flex items-center justify-center gap-2 text-xs font-medium text-ink-500 hover:text-ink-950"><ArrowIcon className="size-3 rotate-180"/> Back to home</Link></section></Container></main>;
}
