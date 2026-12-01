import { notFound } from "next/navigation";
import { Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { updateProject } from "@/lib/admin/actions";
import ProjectForm from "@/components/admin/ProjectForm";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: project, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !project) notFound();

  // Bind the project id into the server action
  const boundUpdate = updateProject.bind(null, id);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <Pencil size={24} className="text-violet-400" />
          Edit Project
        </h1>
        <p className="text-gray-400 text-sm mt-1 truncate">
          {project.title}
        </p>
      </div>

      <ProjectForm
        action={boundUpdate}
        submitLabel="Save Changes"
        cancelHref="/admin/projects"
        initialValues={{
          title: project.title ?? "",
          description: project.description ?? "",
          longDescription: project.long_description ?? "",
          imageUrl: project.image_url ?? "",
          githubUrl: project.github_url ?? "",
          demoUrl: project.demo_url ?? "",
          category: project.category ?? "Full-Stack",
          tags: (project.tags ?? []).join(", "),
          features: (project.features ?? []).join("\n"),
          challenges: (project.challenges ?? []).join("\n"),
          visible: project.visible ?? true,
          featured: project.featured ?? false,
          sortOrder: project.sort_order ?? 0,
        }}
      />
    </div>
  );
}
