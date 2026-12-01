"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Pencil, Trash2, CheckCircle2 } from "lucide-react";
import { deleteExperience } from "@/lib/admin/actions";

type Entry = {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
  technologies: string[];
  sortOrder: number;
};

const typeColors: Record<string, string> = {
  Education: "bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300",
  Projects: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
  Freelance: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
  Internship: "bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300",
  Achievement: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300",
};

export default function ExperienceList({ experience }: { experience: Entry[] }) {
  const [pending, startTransition] = useTransition();
  const [confirmDelete, setConfirmDelete] = useState<Entry | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const handleDelete = (e: Entry) => {
    startTransition(async () => {
      const result = await deleteExperience(e.id);
      setConfirmDelete(null);
      setToast(result.ok ? `"${e.role}" deleted.` : `Error: ${result.error}`);
      setTimeout(() => setToast(null), 3500);
    });
  };

  if (experience.length === 0) {
    return (
      <div className="rounded-2xl bg-gray-900/60 border border-gray-800 px-5 py-14 text-center">
        <p className="text-gray-500 text-sm">No experience entries yet.</p>
        <Link
          href="/admin/experience/new"
          className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-500 transition-all"
        >
          Add your first entry
        </Link>
      </div>
    );
  }

  return (
    <>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-xl bg-gray-900 border border-violet-600/50 shadow-2xl text-sm text-white"
        >
          <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
          {toast}
        </motion.div>
      )}

      <div className={`space-y-4 ${pending ? "opacity-60 pointer-events-none" : ""}`}>
        {experience.map((e) => (
          <div key={e.id} className="rounded-2xl bg-gray-900/60 border border-gray-800 p-5 hover:border-violet-600/50 transition-colors">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="font-bold text-white">{e.role}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${typeColors[e.type] ?? typeColors.Projects}`}>
                    {e.type}
                  </span>
                </div>
                <p className="text-violet-400 text-sm font-semibold mt-0.5">{e.company}</p>
                <p className="text-gray-500 text-xs mt-0.5">{e.period} · order {e.sortOrder}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Link
                  href={`/admin/experience/${e.id}`}
                  className="p-2 rounded-lg text-gray-400 hover:text-violet-400 hover:bg-gray-800 transition-all"
                  title="Edit"
                >
                  <Pencil size={15} />
                </Link>
                <button
                  onClick={() => setConfirmDelete(e)}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                  title="Delete"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed line-clamp-2">{e.description}</p>
            {e.technologies.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {e.technologies.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded-md bg-gray-800 text-gray-300 text-[11px] font-medium">{t}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {confirmDelete && (
        <>
          <div className="fixed inset-0 z-50 bg-black/70" onClick={() => setConfirmDelete(null)} />
          <div className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl">
            <h3 className="font-bold text-white">Delete entry?</h3>
            <p className="text-gray-400 text-sm mt-1.5">
              &quot;{confirmDelete.role}&quot; at {confirmDelete.company} will be permanently removed.
            </p>
            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-xl bg-gray-800 text-gray-300 text-sm font-semibold hover:bg-gray-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(confirmDelete)}
                disabled={pending}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-500 transition-all disabled:opacity-60"
              >
                {pending ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
