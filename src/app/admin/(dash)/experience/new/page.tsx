import { Plus } from "lucide-react";
import { createExperience } from "@/lib/admin/actions";
import ExperienceForm from "@/components/admin/ExperienceForm";

export default function NewExperiencePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <Plus size={24} className="text-violet-400" />
          Add Experience
        </h1>
        <p className="text-gray-400 text-sm mt-1">Add a new entry to your public experience timeline.</p>
      </div>

      <ExperienceForm
        action={createExperience}
        submitLabel="Create Entry"
        cancelHref="/admin/experience"
        initialValues={{
          role: "",
          company: "",
          period: "",
          type: "Projects",
          description: "",
          achievements: "",
          technologies: "",
          sortOrder: 10,
        }}
      />
    </div>
  );
}
