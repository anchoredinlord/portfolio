"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

// ── Auth ──────────────────────────────────────────────────────

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ── Validation schemas ────────────────────────────────────────

const projectSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(150),
  description: z.string().min(20, "Description must be at least 20 characters").max(500),
  longDescription: z.string().max(2000).optional().or(z.literal("")),
  imageUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  githubUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  demoUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  category: z.enum(["Full-Stack", "Frontend", "Backend", "Database", "AI"]),
  tags: z.string().max(300).optional().or(z.literal("")),        // comma-separated
  features: z.string().max(2000).optional().or(z.literal("")),   // one per line
  challenges: z.string().max(2000).optional().or(z.literal("")), // one per line
  visible: z.boolean(),
  featured: z.boolean(),
  sortOrder: z.number().int().min(0).max(999),
});

type ProjectInput = z.infer<typeof projectSchema>;

// Split helper: "a, b, c" → ["a", "b", "c"]
const toList = (s: string | undefined) =>
  (s ?? "")
    .split(/[,\n]/)
    .map((x) => x.trim())
    .filter(Boolean);

/** Verifies the session; returns null if unauthorized. */
async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user ? supabase : null;
}

// ── Projects CRUD ─────────────────────────────────────────────

export type ActionResult = { ok: boolean; error?: string } | null;

export async function createProject(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const parsed = projectSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    longDescription: formData.get("longDescription") ?? "",
    imageUrl: formData.get("imageUrl") ?? "",
    githubUrl: formData.get("githubUrl") ?? "",
    demoUrl: formData.get("demoUrl") ?? "",
    category: formData.get("category"),
    tags: formData.get("tags") ?? "",
    features: formData.get("features") ?? "",
    challenges: formData.get("challenges") ?? "",
    visible: formData.get("visible") === "on",
    featured: formData.get("featured") === "on",
    sortOrder: Number(formData.get("sortOrder") ?? 0),
  });

  if (!parsed.success) {
    return { ok: false as const, error: parsed.error.errors[0].message };
  }

  const supabase = await requireAdmin();
  if (!supabase) return { ok: false as const, error: "Unauthorized" };

  const d: ProjectInput = parsed.data;
  const { error } = await supabase.from("projects").insert({
    title: d.title,
    description: d.description,
    long_description: d.longDescription || null,
    image_url: d.imageUrl || null,
    github_url: d.githubUrl || null,
    demo_url: d.demoUrl || null,
    category: d.category,
    tags: toList(d.tags),
    features: toList(d.features),
    challenges: toList(d.challenges),
    visible: d.visible,
    featured: d.featured,
    sort_order: d.sortOrder,
  });

  if (error) return { ok: false as const, error: "Failed to create project: " + error.message };

  revalidatePath("/");
  revalidatePath("/admin/projects");
  redirect("/admin/projects?created=1");
}

export async function updateProject(
  id: string,
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const parsed = projectSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    longDescription: formData.get("longDescription") ?? "",
    imageUrl: formData.get("imageUrl") ?? "",
    githubUrl: formData.get("githubUrl") ?? "",
    demoUrl: formData.get("demoUrl") ?? "",
    category: formData.get("category"),
    tags: formData.get("tags") ?? "",
    features: formData.get("features") ?? "",
    challenges: formData.get("challenges") ?? "",
    visible: formData.get("visible") === "on",
    featured: formData.get("featured") === "on",
    sortOrder: Number(formData.get("sortOrder") ?? 0),
  });

  if (!parsed.success) {
    return { ok: false as const, error: parsed.error.errors[0].message };
  }

  const supabase = await requireAdmin();
  if (!supabase) return { ok: false as const, error: "Unauthorized" };

  const d: ProjectInput = parsed.data;
  const { error } = await supabase
    .from("projects")
    .update({
      title: d.title,
      description: d.description,
      long_description: d.longDescription || null,
      image_url: d.imageUrl || null,
      github_url: d.githubUrl || null,
      demo_url: d.demoUrl || null,
      category: d.category,
      tags: toList(d.tags),
      features: toList(d.features),
      challenges: toList(d.challenges),
      visible: d.visible,
      featured: d.featured,
      sort_order: d.sortOrder,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) return { ok: false as const, error: "Failed to update project: " + error.message };

  revalidatePath("/");
  revalidatePath("/admin/projects");
  return { ok: true as const };
}

export async function deleteProject(id: string) {
  const supabase = await requireAdmin();
  if (!supabase) return { ok: false as const, error: "Unauthorized" };

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return { ok: false as const, error: "Failed to delete: " + error.message };

  revalidatePath("/");
  revalidatePath("/admin/projects");
  return { ok: true as const };
}

export async function toggleProjectVisibility(id: string, visible: boolean) {
  const supabase = await requireAdmin();
  if (!supabase) return { ok: false as const, error: "Unauthorized" };

  const { error } = await supabase
    .from("projects")
    .update({ visible, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) return { ok: false as const, error: "Update failed" };

  revalidatePath("/");
  revalidatePath("/admin/projects");
  return { ok: true as const };
}
