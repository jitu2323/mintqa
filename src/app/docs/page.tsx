import type { Metadata } from "next";
import { ButtonLink, Container } from "@/components/ui";
import { Footer, Header } from "@/components/site-shell";

export const metadata: Metadata = { title: "Documentation" };
const topics = [
  { title: "Getting started", text: "MintQA is being prepared as a service for reviewing website quality across key areas. Account setup and test execution are not yet available." },
  { title: "What MintQA is designed to check", text: "The product direction includes browser functionality, accessibility, responsive behavior, and performance signals. These are roadmap capabilities, not active checks in this Phase 1 preview." },
  { title: "Test reports", text: "Future reports are intended to explain findings with supporting evidence and practical next steps. This preview contains no generated test data." },
  { title: "Security and responsible testing", text: "Testing will be restricted to appropriate public websites. URL validation, network restrictions, rate limits, and isolated browser workers are planned before running tests." },
];

export default function DocsPage() {
  return <><Header /><main><section className="border-b border-line bg-[#f5f8f5] py-14 sm:py-18"><Container><p className="eyebrow">Help center</p><h1 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-5xl">MintQA product notes.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-ink-500">An honest guide to what MintQA is designed to do and what is currently available in this foundation phase.</p></Container></section><Container className="grid gap-12 py-14 lg:grid-cols-[230px_1fr]"><aside className="h-fit rounded-2xl border border-line bg-white p-5"><p className="text-xs font-bold uppercase tracking-[.12em] text-ink-500">On this page</p><nav aria-label="Documentation sections" className="mt-4 space-y-3">{topics.map((topic, index) => <a key={topic.title} className="focus-ring block text-sm text-ink-700 hover:text-mint-700" href={`#topic-${index + 1}`}>{topic.title}</a>)}</nav></aside><div className="max-w-3xl space-y-10">{topics.map((topic, index) => <section id={`topic-${index + 1}`} key={topic.title} className="scroll-mt-8"><p className="eyebrow">Section {String(index + 1).padStart(2, "0")}</p><h2 className="mt-3 text-2xl font-semibold tracking-[-.04em]">{topic.title}</h2><p className="mt-3 text-sm leading-7 text-ink-500">{topic.text}</p></section>)}<div className="rounded-2xl bg-mint-50 p-6"><h2 className="font-semibold">Need a hand?</h2><p className="mt-2 text-sm text-ink-500">Account and support workflows will be added after the service foundations are in place.</p><ButtonLink href="/" variant="secondary" className="mt-5">Back to MintQA</ButtonLink></div></div></Container></main><Footer /></>;
}
