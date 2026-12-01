import { Plus } from "lucide-react";
import { createProject } from "@/lib/admin/actions";
import ProjectForm from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <Plus size={24} className="text-violet-400" />
          Add Project
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Create a new project for your public portfolio.
        </p>
      </div>

      <ProjectForm
        action={createProject}
        submitLabel="Create Project"
        cancelHref="/admin/projects"
        initialValues={{
          title: "",
          description: "",
          longDescription: "",
          imageUrl: "",
          githubUrl: "",
          demoUrl: "",
          category: "Full-Stack",
          tags: "",
          features: "",
          challenges: "",
          visible: true,
          featured: false,
          sortOrder: 10,
        }}
      />
    </div>
  );
}
