import { createClient } from "@/lib/supabase/server";
import { projects as staticProjects } from "@/lib/data";

/**
 * Shape consumed by the public Projects section component.
 */
export type PublicProject = {
  id: number | string;
  title: string;
  description: string;
  longDescription?: string;
  github: string | null;
  demo: string | null;
  category: string;
  tags: string[];
  features: string[];
  challenges: string[];
  featured: boolean;
};

/**
 * Supabase is considered configured only when both public env vars exist.
 * Before the user finishes setup, the site keeps rendering the static data.
 */
function supabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function getPublicProjects(): Promise<PublicProject[]> {
  if (!supabaseConfigured()) {
    return staticProjects.map(toPublicProject);
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("projects")
      .select(
        "id, title, description, long_description, github_url, demo_url, category, tags, features, challenges, featured"
      )
      .eq("visible", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      // Fall back to static content if the DB is unreachable or empty
      return staticProjects.map(toPublicProject);
    }

    return data.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      longDescription: p.long_description ?? undefined,
      github: p.github_url ?? null,
      demo: p.demo_url ?? null,
      category: p.category,
      tags: p.tags ?? [],
      features: p.features ?? [],
      challenges: p.challenges ?? [],
      featured: p.featured ?? false,
    }));
  } catch {
    return staticProjects.map(toPublicProject);
  }
}

function toPublicProject(p: (typeof staticProjects)[number]): PublicProject {
  return {
    id: p.id,
    title: p.title,
    description: p.description,
    longDescription: p.longDescription,
    github: p.github,
    demo: p.demo,
    category: p.category,
    tags: p.tags,
    features: p.features,
    challenges: p.challenges,
    featured: p.featured,
  };
}

// ── Skills ────────────────────────────────────────────────────

import { skills as staticSkills, experience as staticExperience, education as staticEducation } from "@/lib/data";

export type PublicSkill = { name: string; level: number };
export type PublicSkills = Record<string, PublicSkill[]>;

export async function getPublicSkills(): Promise<PublicSkills> {
  if (!supabaseConfigured()) {
    return staticSkills as unknown as PublicSkills;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("skills")
      .select("name, category, level")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return staticSkills as unknown as PublicSkills;
    }

    const grouped: PublicSkills = { languages: [], frontend: [], backend: [], tools: [] };
    for (const s of data) {
      if (!grouped[s.category]) grouped[s.category] = [];
      grouped[s.category].push({ name: s.name, level: s.level });
    }
    return grouped;
  } catch {
    return staticSkills as unknown as PublicSkills;
  }
}

// ── Experience ────────────────────────────────────────────────

export type PublicExperience = {
  id: number | string;
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
  achievements: string[];
  technologies: string[];
};

export async function getPublicExperience(): Promise<PublicExperience[]> {
  if (!supabaseConfigured()) {
    return staticExperience.map((e) => ({
      id: e.id,
      role: e.role,
      company: e.company,
      period: e.period,
      type: e.type,
      description: e.description,
      achievements: e.achievements,
      technologies: e.technologies,
    }));
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("experience")
      .select("id, role, company, period, type, description, achievements, technologies")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return staticExperience.map((e) => ({
        id: e.id,
        role: e.role,
        company: e.company,
        period: e.period,
        type: e.type,
        description: e.description,
        achievements: e.achievements,
        technologies: e.technologies,
      }));
    }

    return data.map((e) => ({
      id: e.id,
      role: e.role,
      company: e.company,
      period: e.period,
      type: e.type,
      description: e.description,
      achievements: e.achievements ?? [],
      technologies: e.technologies ?? [],
    }));
  } catch {
    return staticExperience.map((e) => ({
      id: e.id,
      role: e.role,
      company: e.company,
      period: e.period,
      type: e.type,
      description: e.description,
      achievements: e.achievements,
      technologies: e.technologies,
    }));
  }
}

// ── Education ─────────────────────────────────────────────────

export type PublicEducation = {
  degree: string;
  school: string;
  period: string;
  description: string;
  achievements: string[];
};

export async function getPublicEducation(): Promise<PublicEducation[]> {
  if (!supabaseConfigured()) {
    return staticEducation.map((e) => ({
      degree: e.degree,
      school: e.school,
      period: e.period,
      description: e.description,
      achievements: e.achievements,
    }));
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("education")
      .select("degree, school, period, description, achievements")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return staticEducation.map((e) => ({
        degree: e.degree,
        school: e.school,
        period: e.period,
        description: e.description,
        achievements: e.achievements,
      }));
    }

    return data.map((e) => ({
      degree: e.degree,
      school: e.school,
      period: e.period,
      description: e.description ?? "",
      achievements: e.achievements ?? [],
    }));
  } catch {
    return staticEducation.map((e) => ({
      degree: e.degree,
      school: e.school,
      period: e.period,
      description: e.description,
      achievements: e.achievements,
    }));
  }
}
