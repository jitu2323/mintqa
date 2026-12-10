import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Container, Logo } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";
import { createProject, deleteProject, signOut, updateProject } from "./actions";

export const metadata: Metadata = { title: "Your projects" };
export const dynamic = "force-dynamic";

type DashboardProps = {
  searchParams: Promise<{ status?: string; error?: string }>;
};

const statusMessages: Record<string, string> = {
  created: "Project saved.",
  updated: "Project updated.",
  deleted: "Project deleted.",
};

export default async function DashboardPage({ searchParams }: DashboardProps) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) redirect("/login");

  const [{ data: projects, error: projectsError }, params] = await Promise.all([
    supabase.from("projects").select("id,name,website_url,created_at,updated_at").order("created_at", { ascending: false }),
    searchParams,
  ]);

  return (
    <main className="min-h-screen bg-paper">
      <header className="border-b border-line bg-white">
        <Container className="flex min-h-[76px] items-center justify-between gap-4">
          <Logo />
          <div className="flex items-center gap-3">
            <span className="hidden max-w-[220px] truncate text-xs text-ink-500 sm:block">{user.email}</span>
            <form action={signOut}><button className="rounded-lg border border-line px-3 py-2 text-xs font-semibold text-ink-700 hover:bg-paper">Sign out</button></form>
          </div>
        </Container>
      </header>
      <Container className="py-12 sm:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><p className="eyebrow">Workspace</p><h1 className="mt-3 text-3xl font-semibold tracking-[-.05em] text-ink-950 sm:text-4xl">Your projects</h1><p className="mt-3 text-sm leading-6 text-ink-500">Save the websites you want to manage. Scanning is not available yet.</p></div>
          <Link href="/" className="text-sm font-semibold text-mint-700 hover:text-mint-900">Back to MintQA</Link>
        </div>

        {params.error && <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{params.error}</p>}
        {params.status && statusMessages[params.status] && <p role="status" className="mt-6 rounded-xl border border-mint-100 bg-mint-50 p-4 text-sm text-ink-700">{statusMessages[params.status]}</p>}
        {projectsError && <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">Projects could not be loaded. Confirm that the MintQA database migration has been applied.</p>}

        <section className="mt-9 rounded-2xl border border-line bg-white p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-ink-950">Add a website project</h2>
          <form action={createProject} className="mt-5 grid gap-4 sm:grid-cols-[1fr_1.3fr_auto] sm:items-end">
            <label className="block text-sm font-medium text-ink-800">Project name<input name="name" required minLength={2} maxLength={80} placeholder="My business website" className="mt-2 min-h-12 w-full rounded-xl border border-line px-4 text-sm outline-none focus:border-mint-600 focus:ring-2 focus:ring-mint-100" /></label>
            <label className="block text-sm font-medium text-ink-800">Website URL<input name="website_url" type="url" required placeholder="https://example.com" className="mt-2 min-h-12 w-full rounded-xl border border-line px-4 text-sm outline-none focus:border-mint-600 focus:ring-2 focus:ring-mint-100" /></label>
            <button className="min-h-12 rounded-xl bg-ink-950 px-5 text-sm font-semibold text-white hover:bg-ink-800">Add project</button>
          </form>
        </section>

        <section className="mt-10">
          <div className="flex items-center justify-between"><h2 className="text-lg font-semibold text-ink-950">Saved websites</h2><span className="text-xs text-ink-500">{projects?.length ?? 0} projects</span></div>
          {!projectsError && (!projects || projects.length === 0) ? (
            <div className="mt-4 rounded-2xl border border-dashed border-line bg-white px-6 py-12 text-center"><p className="font-medium text-ink-800">No projects yet</p><p className="mt-2 text-sm text-ink-500">Add your first website above. MintQA will save it to your private workspace.</p></div>
          ) : (
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {projects?.map((project) => (
                <article key={project.id} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="truncate font-semibold text-ink-950">{project.name}</h3><a href={project.website_url} target="_blank" rel="noreferrer" className="mt-1 block truncate text-sm text-mint-700 hover:underline">{project.website_url}</a></div><span className="shrink-0 rounded-full bg-[#f1f4f1] px-2.5 py-1 text-[10px] font-semibold text-ink-600">Saved · not scanned</span></div>
                  <details className="mt-5 border-t border-line pt-4"><summary className="cursor-pointer text-sm font-semibold text-ink-700">Edit project</summary>
                    <form action={updateProject} className="mt-4 space-y-3"><input type="hidden" name="id" value={project.id} /><label className="block text-xs font-medium text-ink-700">Name<input name="name" required minLength={2} maxLength={80} defaultValue={project.name} className="mt-1.5 min-h-10 w-full rounded-lg border border-line px-3 text-sm" /></label><label className="block text-xs font-medium text-ink-700">Website URL<input name="website_url" type="url" required defaultValue={project.website_url} className="mt-1.5 min-h-10 w-full rounded-lg border border-line px-3 text-sm" /></label><button className="rounded-lg bg-ink-950 px-4 py-2.5 text-xs font-semibold text-white">Save changes</button></form>
                  </details>
                  <form action={deleteProject} className="mt-3 border-t border-line pt-3"><input type="hidden" name="id" value={project.id} /><button className="text-xs font-semibold text-red-700 hover:underline">Delete project</button></form>
                </article>
              ))}
            </div>
          )}
        </section>
        <p className="mt-10 text-center text-xs leading-5 text-ink-500">Your saved projects are protected by account ownership policies. No website requests are made by this dashboard.</p>
      </Container>
    </main>
  );
}
