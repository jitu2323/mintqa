import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`container-page ${className}`}>{children}</div>;
}

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" aria-label="MintQA home" className={`inline-flex items-center gap-2.5 ${inverse ? "text-white" : "text-ink-950"}`}>
      <span className="relative grid size-9 place-items-center rounded-xl bg-mint-600 text-white shadow-[0_4px_12px_rgba(29,150,98,.2)]" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="size-[21px]" role="img">
          <path d="M4.5 17.5V8.2c0-1 .8-1.8 1.8-1.8.6 0 1.1.3 1.5.8l4.2 5.3 4.2-5.3c.4-.5.9-.8 1.5-.8 1 0 1.8.8 1.8 1.8v9.3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m9.2 17.3 2.4 2.2 4.2-4.6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="text-[1.28rem] font-bold tracking-[-.055em]">Mint<span className="font-medium">QA</span></span>
    </Link>
  );
}

export function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}><path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function CheckIcon({ className = "size-4" }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}><path d="m4.5 10.3 3.6 3.5 7.4-7.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function SectionHeading({ eyebrow, title, description, centered = false }: { eyebrow: string; title: string; description: string; centered?: boolean }) {
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-[650px]`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold tracking-[-.045em] text-ink-950 sm:text-[2.6rem]">{title}</h2>
      <p className="mt-4 text-base leading-7 text-ink-500">{description}</p>
    </div>
  );
}

export function ButtonLink({ href, children, variant = "primary", className = "" }: { href: string; children: ReactNode; variant?: "primary" | "secondary" | "dark"; className?: string }) {
  const styles = {
    primary: "bg-mint-600 text-white shadow-[0_5px_14px_rgba(29,150,98,.16)] hover:bg-mint-700",
    secondary: "border border-line bg-white text-ink-900 hover:border-mint-500 hover:bg-mint-50",
    dark: "bg-ink-950 text-white hover:bg-ink-700",
  };
  return <Link href={href} className={`focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors ${styles[variant]} ${className}`}>{children}</Link>;
}

export const capabilityIcons = {
  browser: <svg viewBox="0 0 24 24" fill="none" className="size-5"><rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.7"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/><path d="m9 14 2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  accessibility: <svg viewBox="0 0 24 24" fill="none" className="size-5"><circle cx="12" cy="5" r="2" stroke="currentColor" strokeWidth="1.7"/><path d="M5 9h14M12 9v11m0-7-5 6m5-6 5 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  performance: <svg viewBox="0 0 24 24" fill="none" className="size-5"><path d="M4.5 17.5a9 9 0 1 1 15 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/><path d="m12 13 4-4m-9 8h10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="13" r="1" fill="currentColor"/></svg>,
  insights: <svg viewBox="0 0 24 24" fill="none" className="size-5"><path d="M5 19V9m7 10V5m7 14v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M3 19h18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>,
};
