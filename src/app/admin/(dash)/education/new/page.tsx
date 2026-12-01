import { Plus } from "lucide-react";
import { createEducation } from "@/lib/admin/actions";
import EducationForm from "@/components/admin/EducationForm";

export default function NewEducationPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <Plus size={24} className="text-violet-400" />
          Add Education
        </h1>
        <p className="text-gray-400 text-sm mt-1">Add a qualification to your public education section.</p>
      </div>

      <EducationForm
        action={createEducation}
        submitLabel="Create Entry"
        cancelHref="/admin/education"
        initialValues={{
          degree: "",
          school: "",
          period: "",
          description: "",
          achievements: "",
          sortOrder: 10,
        }}
      />
    </div>
  );
}
