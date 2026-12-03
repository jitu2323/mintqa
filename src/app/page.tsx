import Link from "next/link";
import { ArrowIcon, ButtonLink, capabilityIcons, CheckIcon, Container, SectionHeading } from "@/components/ui";
import { Footer, Header } from "@/components/site-shell";

const capabilities = [
  { icon: "browser", title: "Functional checks", text: "Catch broken links, navigation failures, console errors, and requests that never make it through." },
  { icon: "accessibility", title: "Accessibility clarity", text: "Surface accessibility concerns in a format teams can understand, prioritize, and act on." },
  { icon: "performance", title: "Performance signals", text: "See the performance and page experience signals that can make a site feel slower than it should." },
  { icon: "insights", title: "Useful reporting", text: "Bring findings together with clear context and practical next steps—not another wall of noise." },
] as const;

const steps = [
  { number: "01", title: "Add a website", text: "Start with a public website URL and choose the checks you want to run." },
  { number: "02", title: "Review the evidence", text: "MintQA organizes browser, accessibility, and performance findings in one report." },
  { number: "03", title: "Make the next fix", text: "Understand what matters, why it matters, and where your team can start." },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden border-b border-line">
          <div className="soft-grid absolute inset-0" aria-hidden="true" />
          <Container className="relative grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
            <div className="max-w-[620px]">
              <div className="inline-flex items-center gap-2 rounded-full border border-mint-100 bg-white/80 px-3 py-1.5 text-xs font-semibold text-mint-700 shadow-sm"><span className="size-1.5 rounded-full bg-mint-500" /> Website quality, thoughtfully tested</div>
              <h1 className="display-heading mt-7 text-[3.55rem] font-semibold text-ink-950 sm:text-6xl lg:text-[4.5rem]">Ship with confidence.<br /><span className="text-mint-700">See what matters.</span></h1>
              <p className="mt-6 max-w-[510px] text-lg leading-8 text-ink-500">A clearer way to test your website. Bring functionality, accessibility, and performance checks into one useful quality workflow.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/signup" className="min-h-12 px-6">Get started <ArrowIcon /></ButtonLink>
                <ButtonLink href="#how-it-works" variant="secondary" className="min-h-12 px-6">See how it works</ButtonLink>
              </div>
              <p className="mt-5 text-xs text-ink-500">Built for thoughtful teams by <span className="font-semibold text-ink-700">TaskMint Lab JB</span>.</p>
            </div>
            <div className="relative mx-auto w-full max-w-[510px]" aria-label="Illustration of a website quality report preview" role="img">
              <div className="absolute -inset-5 rounded-[36px] bg-mint-100/70 blur-2xl" />
              <div className="relative rounded-[22px] border border-line bg-white p-3 shadow-[0_24px_70px_rgba(29,54,39,.12)] sm:p-5">
                <div className="flex items-center gap-2 border-b border-line px-2 pb-4"><span className="flex gap-1.5"><i className="size-2 rounded-full bg-[#e6a99d]"/><i className="size-2 rounded-full bg-[#e8d39b]"/><i className="size-2 rounded-full bg-[#9fcbb1]"/></span><div className="mx-auto rounded-md bg-paper px-16 py-1.5 text-[9px] text-ink-500 sm:px-24">app.mintqa.com / overview</div></div>
                <div className="p-2 pt-5 sm:p-4">
                  <div className="flex items-start justify-between"><div><p className="text-xs font-semibold text-ink-950">Quality overview</p><p className="mt-1 text-[10px] text-ink-500">A calm view of what needs attention</p></div><span className="rounded-md bg-mint-50 px-2 py-1 text-[9px] font-semibold text-mint-700">Website audit</span></div>
                  <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">{[{ label: "Functionality", value: "Ready", color: "text-mint-700" }, { label: "Accessibility", value: "In review", color: "text-[#9b6b18]" }, { label: "Performance", value: "Checked", color: "text-ink-700" }].map(item => <div key={item.label} className="rounded-xl border border-line p-2.5 sm:p-3"><p className="text-[8px] text-ink-500 sm:text-[10px]">{item.label}</p><p className={`mt-2 text-[10px] font-semibold sm:text-xs ${item.color}`}>{item.value}</p></div>)}</div>
                  <div className="mt-4 rounded-xl border border-line p-3 sm:p-4"><div className="flex items-center justify-between"><p className="text-[10px] font-semibold text-ink-900 sm:text-xs">Findings at a glance</p><span className="text-[9px] text-ink-500">Sample layout</span></div><div className="mt-4 space-y-3">{[{ label: "Broken navigation link", tag: "Functionality", width: "w-[76%]" }, { label: "Image missing description", tag: "Accessibility", width: "w-[59%]" }, { label: "Render-blocking resource", tag: "Performance", width: "w-[68%]" }].map((row, i) => <div key={row.label} className="flex items-center gap-2.5"><span className={`grid size-6 shrink-0 place-items-center rounded-lg text-[9px] font-bold ${i === 0 ? "bg-[#fff2e8] text-[#a75a20]" : i === 1 ? "bg-mint-50 text-mint-700" : "bg-[#eff2f5] text-ink-700"}`}>{i + 1}</span><div className="min-w-0 flex-1"><div className="flex justify-between gap-2"><span className="truncate text-[9px] font-medium text-ink-700 sm:text-[10px]">{row.label}</span><span className="hidden rounded bg-paper px-1.5 py-0.5 text-[8px] text-ink-500 sm:inline">{row.tag}</span></div><div className="mt-2 h-1 rounded-full bg-paper"><div className={`${row.width} h-full rounded-full bg-mint-500/60`} /></div></div></div>)}</div></div>
                  <div className="mt-3 flex items-center justify-between rounded-xl bg-ink-950 px-3 py-3 text-white"><div><p className="text-[9px] text-white/60">A clearer next step</p><p className="mt-1 text-[10px] font-medium">Review findings with your team</p></div><span className="grid size-7 place-items-center rounded-lg bg-white/10"><ArrowIcon /></span></div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section id="capabilities" className="scroll-mt-8 py-20 sm:py-24">
          <Container>
            <SectionHeading eyebrow="One quality workflow" title="The details that help you ship better." description="Get a more complete picture of website quality, with checks designed to surface meaningful issues without overwhelming your team." centered />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{capabilities.map((item) => <article key={item.title} className="rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-[0_10px_30px_rgba(29,54,39,.06)]"><div className="grid size-11 place-items-center rounded-xl bg-mint-50 text-mint-700">{capabilityIcons[item.icon]}</div><h3 className="mt-5 text-base font-semibold tracking-[-.02em]">{item.title}</h3><p className="mt-2 text-sm leading-6 text-ink-500">{item.text}</p></article>)}</div>
          </Container>
        </section>

        <section id="how-it-works" className="scroll-mt-8 border-y border-line bg-[#f5f8f5] py-20 sm:py-24">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
              <div><SectionHeading eyebrow="A simple process" title="From URL to a clearer picture." description="A focused workflow helps your team spend less time piecing together signals and more time improving the experience." /><ButtonLink href="/docs" variant="secondary" className="mt-7">Explore the docs <ArrowIcon /></ButtonLink></div>
              <div className="space-y-3">{steps.map((step) => <article key={step.number} className="flex gap-5 rounded-2xl border border-line bg-white p-5 sm:gap-7 sm:p-6"><span className="pt-0.5 text-sm font-semibold tracking-wide text-mint-700">{step.number}</span><div><h3 className="text-base font-semibold text-ink-950">{step.title}</h3><p className="mt-1.5 text-sm leading-6 text-ink-500">{step.text}</p></div><CheckIcon className="ml-auto mt-1 hidden size-5 shrink-0 text-mint-600 sm:block" /></article>)}</div>
            </div>
          </Container>
        </section>

        <section className="py-20 sm:py-24" aria-labelledby="pricing-preview-title">
          <Container>
            <div className="flex flex-col items-start justify-between gap-8 rounded-[28px] border border-line bg-white p-7 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-[560px]"><p className="eyebrow">Straightforward plans</p><h2 id="pricing-preview-title" className="mt-4 text-3xl font-semibold tracking-[-.045em] text-ink-950">Start small. Grow with confidence.</h2><p className="mt-3 text-base leading-7 text-ink-500">Explore plans designed for individuals and teams. Plan features and billing will be available when subscription services are configured.</p></div>
              <div className="flex w-full flex-col gap-4 rounded-2xl bg-mint-50 p-5 sm:w-auto sm:min-w-[280px]"><div><p className="text-sm font-semibold text-ink-950">Free to explore</p><p className="mt-1 text-xs text-ink-500">Preview the upcoming plans</p></div><ButtonLink href="/pricing" variant="dark" className="w-full">View pricing <ArrowIcon /></ButtonLink><p className="text-center text-[11px] text-ink-500">No payment is collected on this preview.</p></div>
            </div>
          </Container>
        </section>
        <section className="pb-20"><Container><div className="rounded-[28px] bg-ink-950 px-6 py-12 text-center text-white sm:px-12"><p className="text-xs font-semibold uppercase tracking-[.15em] text-[#91d8b2]">MintQA · TaskMint Lab JB</p><h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-[-.045em] sm:text-4xl">Make website quality part of every good release.</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/60">See how MintQA can help your team build a more thoughtful testing routine.</p><ButtonLink href="/signup" className="mt-7 bg-white text-ink-950 shadow-none hover:bg-mint-50">Get started <ArrowIcon /></ButtonLink></div></Container></section>
      </main>
      <Footer />
    </>
  );
}
