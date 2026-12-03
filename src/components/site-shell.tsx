import Link from "next/link";
import { ArrowIcon, ButtonLink, Container, Logo } from "@/components/ui";

const links = [
  { href: "#capabilities", label: "Capabilities" },
  { href: "#how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs" },
];

export function Header() {
  return (
    <header className="relative z-10 border-b border-line/80 bg-paper/90">
      <Container className="flex h-[76px] items-center justify-between">
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {links.map((link) => <Link key={link.href} href={link.href} className="focus-ring text-sm font-medium text-ink-500 transition-colors hover:text-ink-950">{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="focus-ring hidden px-2 py-2 text-sm font-semibold text-ink-700 hover:text-ink-950 sm:inline-flex">Log in</Link>
          <ButtonLink href="/signup" className="min-h-10 rounded-[10px] px-4 text-[13px]">Get started <ArrowIcon /></ButtonLink>
        </div>
      </Container>
      <nav aria-label="Mobile navigation" className="flex gap-5 overflow-x-auto border-t border-line/70 px-6 py-3 md:hidden">
        {links.map((link) => <Link key={link.href} href={link.href} className="focus-ring shrink-0 text-xs font-medium text-ink-500">{link.label}</Link>)}
        <Link href="/login" className="focus-ring shrink-0 text-xs font-medium text-ink-500">Log in</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink-950 py-12 text-white">
      <Container>
        <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-start">
          <div className="max-w-xs">
            <Logo inverse />
            <p className="mt-4 text-sm leading-6 text-white/60">A more considered way to understand website quality.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-14 gap-y-8 text-sm">
            <div className="space-y-3"><p className="font-semibold text-white">Product</p><Link className="block text-white/60 hover:text-white" href="/#capabilities">Capabilities</Link><Link className="block text-white/60 hover:text-white" href="/pricing">Pricing</Link></div>
            <div className="space-y-3"><p className="font-semibold text-white">Resources</p><Link className="block text-white/60 hover:text-white" href="/docs">Documentation</Link><Link className="block text-white/60 hover:text-white" href="/login">Log in</Link></div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} TaskMint Lab JB. All rights reserved.</span><span>MintQA · Test smarter. Ship better.</span>
        </div>
      </Container>
    </footer>
  );
}
