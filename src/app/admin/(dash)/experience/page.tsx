import { Briefcase, Plus } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import ExperienceList from "@/components/admin/ExperienceList";

export const dynamic = "force-dynamic";

export default async function ExperiencePage() {
  const supabase = await createClient();

  const { data: experience, error } = await supabase
    .from("experience")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Briefcase size={24} className="text-violet-400" />
            Experience
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {error ? "Could not load — check Supabase configuration." : `${experience?.length ?? 0} entr${(experience?.length ?? 0) === 1 ? "y" : "ies"}`}
          </p>
        </div>
        <Link
          href="/admin/experience/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-lg shadow-violet-500/25 hover:from-violet-500 hover:to-indigo-500 transition-all"
        >
          <Plus size={16} />
          Add Experience
        </Link>
      </div>

      <ExperienceList
        experience={
          experience?.map((e) => ({
            id: e.id,
            role: e.role,
            company: e.company,
            period: e.period,
            type: e.type,
            description: e.description,
            technologies: e.technologies ?? [],
            sortOrder: e.sort_order,
          })) ?? []
        }
      />
    </div>
  );
}
