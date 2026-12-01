import { notFound } from "next/navigation";
import { Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { updateExperience } from "@/lib/admin/actions";
import ExperienceForm from "@/components/admin/ExperienceForm";

export const dynamic = "force-dynamic";

export default async function EditExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: entry, error } = await supabase
    .from("experience")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !entry) notFound();

  const boundUpdate = updateExperience.bind(null, id);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <Pencil size={24} className="text-violet-400" />
          Edit Experience
        </h1>
        <p className="text-gray-400 text-sm mt-1 truncate">{entry.role} — {entry.company}</p>
      </div>

      <ExperienceForm
        action={boundUpdate}
        submitLabel="Save Changes"
        cancelHref="/admin/experience"
        initialValues={{
          role: entry.role ?? "",
          company: entry.company ?? "",
          period: entry.period ?? "",
          type: entry.type ?? "Projects",
          description: entry.description ?? "",
          achievements: (entry.achievements ?? []).join("\n"),
          technologies: (entry.technologies ?? []).join(", "),
          sortOrder: entry.sort_order ?? 0,
        }}
      />
    </div>
  );
}
