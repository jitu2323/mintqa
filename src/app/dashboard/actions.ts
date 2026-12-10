"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function readProjectInput(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const websiteUrl = String(formData.get("website_url") ?? "").trim();

  if (name.length < 2 || name.length > 80) {
    return { error: "Project name must be between 2 and 80 characters." } as const;
  }

  try {
    const parsed = new URL(websiteUrl);
    if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) {
      return { error: "Enter a valid public website URL beginning with https:// or http://." } as const;
    }
  } catch {
    return { error: "Enter a valid website URL beginning with https:// or http://." } as const;
  }

  return { name, websiteUrl } as const;
}

async function requireUser() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login");
  return { supabase, user };
}

export async function createProject(formData: FormData) {
  const input = readProjectInput(formData);
  if ("error" in input && input.error) redirect(`/dashboard?error=${encodeURIComponent(input.error)}`);

  const { supabase, user } = await requireUser();
  const { error } = await supabase.from("projects").insert({
    owner_id: user.id,
    name: input.name,
    website_url: input.websiteUrl,
  });

  if (error) redirect(`/dashboard?error=${encodeURIComponent("Could not save this project. Please check the details and try again.")}`);
  revalidatePath("/dashboard");
  redirect("/dashboard?status=created");
}

export async function updateProject(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) redirect("/dashboard?error=Invalid%20project");

  const input = readProjectInput(formData);
  if ("error" in input && input.error) redirect(`/dashboard?error=${encodeURIComponent(input.error)}`);

  const { supabase, user } = await requireUser();
  const { data, error } = await supabase
    .from("projects")
    .update({ name: input.name, website_url: input.websiteUrl, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("owner_id", user.id)
    .select("id")
    .maybeSingle();

  if (error || !data) redirect("/dashboard?error=Project%20not%20found%20or%20not%20owned%20by%20you");
  revalidatePath("/dashboard");
  redirect("/dashboard?status=updated");
}

export async function deleteProject(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) redirect("/dashboard?error=Invalid%20project");

  const { supabase, user } = await requireUser();
  const { data, error } = await supabase
    .from("projects")
    .delete()
    .eq("id", id)
    .eq("owner_id", user.id)
    .select("id")
    .maybeSingle();

  if (error || !data) redirect("/dashboard?error=Project%20not%20found%20or%20not%20owned%20by%20you");
  revalidatePath("/dashboard");
  redirect("/dashboard?status=deleted");
}

export async function signOut() {
  const { supabase } = await requireUser();
  await supabase.auth.signOut();
  redirect("/login");
}
