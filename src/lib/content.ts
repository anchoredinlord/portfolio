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
