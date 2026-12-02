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

// ── Skills CRUD ───────────────────────────────────────────────

const skillSchema = z.object({
  name: z.string().min(1, "Name is required").max(80),
  category: z.enum(["languages", "frontend", "backend", "tools"]),
  level: z.coerce.number().int().min(0).max(100),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

export async function createSkill(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const parsed = skillSchema.safeParse({
    name: formData.get("name"),
    category: formData.get("category"),
    level: formData.get("level"),
    sortOrder: formData.get("sortOrder"),
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.errors[0].message };
  }

  const supabase = await requireAdmin();
  if (!supabase) return { ok: false, error: "Unauthorized" };

  const { error } = await supabase.from("skills").insert({
    name: parsed.data.name,
    category: parsed.data.category,
    level: parsed.data.level,
    sort_order: parsed.data.sortOrder,
  });
  if (error) return { ok: false, error: "Failed to add skill: " + error.message };

  revalidatePath("/");
  revalidatePath("/admin/skills");
  return { ok: true };
}

export async function updateSkill(
  id: string,
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const parsed = skillSchema.safeParse({
    name: formData.get("name"),
    category: formData.get("category"),
    level: formData.get("level"),
    sortOrder: formData.get("sortOrder"),
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.errors[0].message };
  }

  const supabase = await requireAdmin();
  if (!supabase) return { ok: false, error: "Unauthorized" };

  const { error } = await supabase
    .from("skills")
    .update({
      name: parsed.data.name,
      category: parsed.data.category,
      level: parsed.data.level,
      sort_order: parsed.data.sortOrder,
    })
    .eq("id", id);
  if (error) return { ok: false, error: "Failed to update skill: " + error.message };

  revalidatePath("/");
  revalidatePath("/admin/skills");
  return { ok: true };
}

export async function deleteSkill(id: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = await requireAdmin();
  if (!supabase) return { ok: false, error: "Unauthorized" };

  const { error } = await supabase.from("skills").delete().eq("id", id);
  if (error) return { ok: false, error: "Delete failed" };

  revalidatePath("/");
  revalidatePath("/admin/skills");
  return { ok: true };
}

// ── Experience CRUD ───────────────────────────────────────────

const experienceSchema = z.object({
  role: z.string().min(3, "Role must be at least 3 characters").max(120),
  company: z.string().min(2, "Company is required").max(120),
  period: z.string().min(3, "Period is required (e.g. 2024 – Present)").max(60),
  type: z.enum(["Education", "Projects", "Freelance", "Internship", "Achievement"]),
  description: z.string().min(20, "Description must be at least 20 characters").max(1000),
  achievements: z.string().max(2000).optional().or(z.literal("")),
  technologies: z.string().max(300).optional().or(z.literal("")),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

function experiencePayload(d: z.infer<typeof experienceSchema>) {
  return {
    role: d.role,
    company: d.company,
    period: d.period,
    type: d.type,
    description: d.description,
    achievements: toList(d.achievements),
    technologies: toList(d.technologies),
    sort_order: d.sortOrder,
  };
}

export async function createExperience(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const parsed = experienceSchema.safeParse({
    role: formData.get("role"),
    company: formData.get("company"),
    period: formData.get("period"),
    type: formData.get("type"),
    description: formData.get("description"),
    achievements: formData.get("achievements") ?? "",
    technologies: formData.get("technologies") ?? "",
    sortOrder: formData.get("sortOrder") ?? 0,
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.errors[0].message };
  }

  const supabase = await requireAdmin();
  if (!supabase) return { ok: false, error: "Unauthorized" };

  const { error } = await supabase.from("experience").insert(experiencePayload(parsed.data));
  if (error) return { ok: false, error: "Failed to add experience: " + error.message };

  revalidatePath("/");
  revalidatePath("/admin/experience");
  return { ok: true };
}

export async function updateExperience(
  id: string,
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const parsed = experienceSchema.safeParse({
    role: formData.get("role"),
    company: formData.get("company"),
    period: formData.get("period"),
    type: formData.get("type"),
    description: formData.get("description"),
    achievements: formData.get("achievements") ?? "",
    technologies: formData.get("technologies") ?? "",
    sortOrder: formData.get("sortOrder") ?? 0,
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.errors[0].message };
  }

  const supabase = await requireAdmin();
  if (!supabase) return { ok: false, error: "Unauthorized" };

  const { error } = await supabase
    .from("experience")
    .update(experiencePayload(parsed.data))
    .eq("id", id);
  if (error) return { ok: false, error: "Failed to update experience: " + error.message };

  revalidatePath("/");
  revalidatePath("/admin/experience");
  return { ok: true };
}

export async function deleteExperience(id: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = await requireAdmin();
  if (!supabase) return { ok: false, error: "Unauthorized" };

  const { error } = await supabase.from("experience").delete().eq("id", id);
  if (error) return { ok: false, error: "Delete failed" };

  revalidatePath("/");
  revalidatePath("/admin/experience");
  return { ok: true };
}

// ── Education CRUD ────────────────────────────────────────────

const educationSchema = z.object({
  degree: z.string().min(3, "Degree is required").max(150),
  school: z.string().min(2, "School is required").max(150),
  period: z.string().min(3, "Period is required").max(60),
  description: z.string().max(1000).optional().or(z.literal("")),
  achievements: z.string().max(1000).optional().or(z.literal("")),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

function educationPayload(d: z.infer<typeof educationSchema>) {
  return {
    degree: d.degree,
    school: d.school,
    period: d.period,
    description: d.description || null,
    achievements: toList(d.achievements),
    sort_order: d.sortOrder,
  };
}

export async function createEducation(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const parsed = educationSchema.safeParse({
    degree: formData.get("degree"),
    school: formData.get("school"),
    period: formData.get("period"),
    description: formData.get("description") ?? "",
    achievements: formData.get("achievements") ?? "",
    sortOrder: formData.get("sortOrder") ?? 0,
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.errors[0].message };
  }

  const supabase = await requireAdmin();
  if (!supabase) return { ok: false, error: "Unauthorized" };

  const { error } = await supabase.from("education").insert(educationPayload(parsed.data));
  if (error) return { ok: false, error: "Failed to add education: " + error.message };

  revalidatePath("/");
  revalidatePath("/admin/education");
  return { ok: true };
}

export async function updateEducation(
  id: string,
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const parsed = educationSchema.safeParse({
    degree: formData.get("degree"),
    school: formData.get("school"),
    period: formData.get("period"),
    description: formData.get("description") ?? "",
    achievements: formData.get("achievements") ?? "",
    sortOrder: formData.get("sortOrder") ?? 0,
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.errors[0].message };
  }

  const supabase = await requireAdmin();
  if (!supabase) return { ok: false, error: "Unauthorized" };

  const { error } = await supabase
    .from("education")
    .update(educationPayload(parsed.data))
    .eq("id", id);
  if (error) return { ok: false, error: "Failed to update education: " + error.message };

  revalidatePath("/");
  revalidatePath("/admin/education");
  return { ok: true };
}

export async function deleteEducation(id: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = await requireAdmin();
  if (!supabase) return { ok: false, error: "Unauthorized" };

  const { error } = await supabase.from("education").delete().eq("id", id);
  if (error) return { ok: false, error: "Delete failed" };

  revalidatePath("/");
  revalidatePath("/admin/education");
  return { ok: true };
}

// ── Messages ──────────────────────────────────────────────────

export async function toggleMessageRead(id: string, isRead: boolean): Promise<{ ok: boolean; error?: string }> {
  const supabase = await requireAdmin();
  if (!supabase) return { ok: false, error: "Unauthorized" };

  const { error } = await supabase.from("messages").update({ is_read: isRead }).eq("id", id);
  if (error) return { ok: false, error: "Update failed" };

  revalidatePath("/admin/messages");
  return { ok: true };
}

export async function deleteMessage(id: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = await requireAdmin();
  if (!supabase) return { ok: false, error: "Unauthorized" };

  const { error } = await supabase.from("messages").delete().eq("id", id);
  if (error) return { ok: false, error: "Delete failed" };

  revalidatePath("/admin/messages");
  return { ok: true };
}

// ── Profile (single row, id = 1) ──────────────────────────────

const profileSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").max(100),
  title: z.string().min(3, "Title is required").max(120),
  bio: z.string().min(20, "Bio must be at least 20 characters").max(400),
  about: z.string().min(50, "About text must be at least 50 characters").max(5000),
  email: z.string().email("Must be a valid email"),
  phone: z.string().max(30).optional().or(z.literal("")),
  location: z.string().max(80).optional().or(z.literal("")),
  githubUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  linkedinUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  twitterUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  telegramUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  whatsappUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  avatarUrl: z.string().max(500).optional().or(z.literal("")),
  resumeUrl: z.string().max(500).optional().or(z.literal("")),
});

export async function updateProfile(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    title: formData.get("title"),
    bio: formData.get("bio"),
    about: formData.get("about"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    location: formData.get("location") ?? "",
    githubUrl: formData.get("githubUrl") ?? "",
    linkedinUrl: formData.get("linkedinUrl") ?? "",
    twitterUrl: formData.get("twitterUrl") ?? "",
    telegramUrl: formData.get("telegramUrl") ?? "",
    whatsappUrl: formData.get("whatsappUrl") ?? "",
    avatarUrl: formData.get("avatarUrl") ?? "",
    resumeUrl: formData.get("resumeUrl") ?? "",
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.errors[0].message };
  }

  const supabase = await requireAdmin();
  if (!supabase) return { ok: false, error: "Unauthorized" };

  const d = parsed.data;
  const { error } = await supabase
    .from("profile")
    .update({
      name: d.name,
      title: d.title,
      bio: d.bio,
      about: d.about,
      email: d.email,
      phone: d.phone || null,
      location: d.location || null,
      github_url: d.githubUrl || null,
      linkedin_url: d.linkedinUrl || null,
      twitter_url: d.twitterUrl || null,
      telegram_url: d.telegramUrl || null,
      whatsapp_url: d.whatsappUrl || null,
      avatar_url: d.avatarUrl || null,
      resume_url: d.resumeUrl || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);

  if (error) return { ok: false, error: "Failed to save profile: " + error.message };

  revalidatePath("/");
  revalidatePath("/admin/profile");
  return { ok: true };
}
