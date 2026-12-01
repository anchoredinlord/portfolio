import Link from "next/link";
import { FolderGit2, Plus, Eye, EyeOff, Pencil, Star } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import ProjectsTable from "@/components/admin/ProjectsTable";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const supabase = await createClient();

  const { data: projects, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <FolderGit2 size={24} className="text-violet-400" />
            Projects
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {error
              ? "Could not load projects — check your Supabase configuration."
              : `${projects?.length ?? 0} project${(projects?.length ?? 0) === 1 ? "" : "s"} in your portfolio`}
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-lg shadow-violet-500/25 hover:from-violet-500 hover:to-indigo-500 transition-all"
        >
          <Plus size={16} />
          Add Project
        </Link>
      </div>

      <ProjectsTable
        projects={
          projects?.map((p) => ({
            id: p.id,
            title: p.title,
            description: p.description,
            category: p.category,
            visible: p.visible,
            featured: p.featured,
            tags: p.tags ?? [],
            sortOrder: p.sort_order,
          })) ?? []
        }
      />
    </div>
  );
}
