import { GraduationCap, Plus } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import EducationList from "@/components/admin/EducationList";

export const dynamic = "force-dynamic";

export default async function EducationPage() {
  const supabase = await createClient();

  const { data: education, error } = await supabase
    .from("education")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <GraduationCap size={24} className="text-violet-400" />
            Education
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {error ? "Could not load — check Supabase configuration." : `${education?.length ?? 0} qualifcation${(education?.length ?? 0) === 1 ? "" : "s"}`}
          </p>
        </div>
        <Link
          href="/admin/education/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-lg shadow-violet-500/25 hover:from-violet-500 hover:to-indigo-500 transition-all"
        >
          <Plus size={16} />
          Add Education
        </Link>
      </div>

      <EducationList
        education={
          education?.map((e) => ({
            id: e.id,
            degree: e.degree,
            school: e.school,
            period: e.period,
            description: e.description ?? "",
            achievements: e.achievements ?? [],
            sortOrder: e.sort_order,
          })) ?? []
        }
      />
    </div>
  );
}
