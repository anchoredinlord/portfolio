import { notFound } from "next/navigation";
import { Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { updateEducation } from "@/lib/admin/actions";
import EducationForm from "@/components/admin/EducationForm";

export const dynamic = "force-dynamic";

export default async function EditEducationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: entry, error } = await supabase
    .from("education")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !entry) notFound();

  const boundUpdate = updateEducation.bind(null, id);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <Pencil size={24} className="text-violet-400" />
          Edit Education
        </h1>
        <p className="text-gray-400 text-sm mt-1 truncate">{entry.degree} — {entry.school}</p>
      </div>

      <EducationForm
        action={boundUpdate}
        submitLabel="Save Changes"
        cancelHref="/admin/education"
        initialValues={{
          degree: entry.degree ?? "",
          school: entry.school ?? "",
          period: entry.period ?? "",
          description: entry.description ?? "",
          achievements: (entry.achievements ?? []).join("\n"),
          sortOrder: entry.sort_order ?? 0,
        }}
      />
    </div>
  );
}
