import { Wrench } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import SkillsManager from "@/components/admin/SkillsManager";

export const dynamic = "force-dynamic";

export default async function SkillsPage() {
  const supabase = await createClient();

  const { data: skills, error } = await supabase
    .from("skills")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <Wrench size={24} className="text-violet-400" />
          Skills
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          {error
            ? "Could not load skills — check your Supabase configuration."
            : "Manage the skills shown on your public site."}
        </p>
      </div>

      <SkillsManager
        skills={
          skills?.map((s) => ({
            id: s.id,
            name: s.name,
            category: s.category,
            level: s.level,
            sortOrder: s.sort_order,
          })) ?? []
        }
      />
    </div>
  );
}
