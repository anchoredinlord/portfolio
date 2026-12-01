import Link from "next/link";
import {
  LayoutDashboard, FolderGit2, Wrench, Briefcase, GraduationCap,
  Inbox, Plus, ArrowRight, Globe, Eye,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

async function safeCount(supabase: Awaited<ReturnType<typeof createClient>>, table: string) {
  const { count, error } = await supabase.from(table).select("*", { count: "exact", head: true });
  if (error) return 0;
  return count ?? 0;
}

export default async function AdminDashboard() {
  const supabase = await createClient();

  // Fetch counts in parallel
  const [projects, skills, experience, education, messages] = await Promise.all([
    safeCount(supabase, "projects"),
    safeCount(supabase, "skills"),
    safeCount(supabase, "experience"),
    safeCount(supabase, "education"),
    safeCount(supabase, "messages"),
  ]);

  // Latest 3 projects for the quick view
  const { data: recentProjects } = await supabase
    .from("projects")
    .select("id, title, category, visible, featured")
    .order("sort_order", { ascending: true })
    .limit(3);

  const cards = [
    { label: "Projects",    value: projects,   icon: FolderGit2,  href: "/admin/projects",   live: true },
    { label: "Skills",      value: skills,     icon: Wrench,      href: "/admin/skills",     live: false },
    { label: "Experience",  value: experience,  icon: Briefcase,   href: "/admin/experience", live: false },
    { label: "Education",   value: education,   icon: GraduationCap, href: "/admin/education", live: false },
    { label: "Messages",    value: messages,    icon: Inbox,        href: "/admin/messages",  live: false },
  ];

  return (
    <div>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <LayoutDashboard size={24} className="text-violet-400" />
          Dashboard
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Overview of your portfolio content.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mb-10">
        {cards.map(({ label, value, icon: Icon, href, live }) => (
          <Link
            key={label}
            href={href}
            className={`p-5 rounded-2xl bg-gray-900/60 border border-gray-800 hover:border-violet-600/60 transition-all group ${
              live ? "" : "opacity-70"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-violet-600/15 flex items-center justify-center group-hover:bg-violet-600/25 transition-colors">
                <Icon size={18} className="text-violet-400" />
              </div>
              {live ? (
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live
                </span>
              ) : (
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-md bg-gray-800 text-gray-500">
                  Soon
                </span>
              )}
            </div>
            <div className="text-3xl font-extrabold text-white">{value}</div>
            <div className="text-xs text-gray-500 font-medium uppercase tracking-wide mt-1">{label}</div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="mb-10">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-lg shadow-violet-500/25 hover:from-violet-500 hover:to-indigo-500 transition-all"
          >
            <Plus size={16} />
            Add Project
          </Link>
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-800/70 border border-gray-700 text-gray-200 text-sm font-semibold hover:border-violet-500 hover:text-white transition-all"
          >
            <FolderGit2 size={16} />
            Manage Projects
          </Link>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-800/70 border border-gray-700 text-gray-200 text-sm font-semibold hover:border-violet-500 hover:text-white transition-all"
          >
            <Globe size={16} />
            View Public Site
          </a>
        </div>
      </div>

      {/* Recent projects */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Recent Projects</h2>
          <Link href="/admin/projects" className="text-sm text-violet-400 hover:text-violet-300 font-medium flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="rounded-2xl bg-gray-900/60 border border-gray-800 overflow-hidden">
          {recentProjects && recentProjects.length > 0 ? (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-500 uppercase tracking-wider border-b border-gray-800">
                  <th className="px-5 py-3.5 font-semibold">Project</th>
                  <th className="px-5 py-3.5 font-semibold">Category</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentProjects.map((p) => (
                  <tr key={p.id} className="border-b border-gray-800/50 last:border-0 hover:bg-gray-800/40 transition-colors">
                    <td className="px-5 py-4">
                      <Link href={`/admin/projects/${p.id}`} className="font-semibold text-white hover:text-violet-400 transition-colors">
                        {p.title}
                      </Link>
                      {p.featured && (
                        <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-violet-600/20 text-violet-300 font-semibold uppercase">
                          Featured
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-gray-400">{p.category}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          p.visible ? "text-emerald-400" : "text-gray-500"
                        }`}
                      >
                        <Eye size={13} />
                        {p.visible ? "Visible" : "Hidden"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="px-5 py-10 text-center">
              <p className="text-gray-500 text-sm mb-4">No projects yet. Add your first one.</p>
              <Link
                href="/admin/projects/new"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-500 transition-all"
              >
                <Plus size={15} />
                Add Project
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
