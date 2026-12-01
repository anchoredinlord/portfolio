"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Pencil, Trash2, Star, AlertTriangle, X, CheckCircle2 } from "lucide-react";
import { deleteProject, toggleProjectVisibility } from "@/lib/admin/actions";

type Row = {
  id: string;
  title: string;
  description: string;
  category: string;
  visible: boolean;
  featured: boolean;
  tags: string[];
  sortOrder: number;
};

export default function ProjectsTable({ projects }: { projects: Row[] }) {
  const [pending, startTransition] = useTransition();
  const [confirmDelete, setConfirmDelete] = useState<Row | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const handleToggle = (row: Row) => {
    startTransition(async () => {
      const result = await toggleProjectVisibility(row.id, !row.visible);
      setToast(
        result.ok
          ? `"${row.title}" is now ${row.visible ? "hidden" : "visible"} on the public site.`
          : `Error: ${"error" in result ? result.error : "unknown"}`
      );
      setTimeout(() => setToast(null), 4000);
    });
  };

  const handleDelete = (row: Row) => {
    startTransition(async () => {
      const result = await deleteProject(row.id);
      setConfirmDelete(null);
      setToast(result.ok ? `"${row.title}" deleted.` : `Error: ${"error" in result ? result.error : "unknown"}`);
      setTimeout(() => setToast(null), 4000);
    });
  };

  if (projects.length === 0) {
    return (
      <div className="rounded-2xl bg-gray-900/60 border border-gray-800 px-5 py-14 text-center">
        <p className="text-gray-500 text-sm">No projects yet.</p>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-500 transition-all"
        >
          Add your first project
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-xl bg-gray-900 border border-violet-600/50 shadow-2xl text-sm text-white"
          >
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <div className="rounded-2xl bg-gray-900/60 border border-gray-800 overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="text-left text-xs text-gray-500 uppercase tracking-wider border-b border-gray-800">
              <th className="px-5 py-3.5 font-semibold">Project</th>
              <th className="px-5 py-3.5 font-semibold">Category</th>
              <th className="px-5 py-3.5 font-semibold">Status</th>
              <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className={pending ? "opacity-60 pointer-events-none" : ""}>
            {projects.map((p) => (
              <tr key={p.id} className="border-b border-gray-800/50 last:border-0 hover:bg-gray-800/40 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white">{p.title}</span>
                    {p.featured && <Star size={13} className="text-amber-400 fill-amber-400 shrink-0" />}
                  </div>
                  <div className="text-gray-500 text-xs mt-1 line-clamp-1 max-w-md">{p.description}</div>
                  {p.tags.length > 0 && (
                    <div className="text-[11px] text-gray-600 mt-1">{p.tags.slice(0, 4).join(" · ")}{p.tags.length > 4 ? ` +${p.tags.length - 4}` : ""}</div>
                  )}
                </td>
                <td className="px-5 py-4 text-gray-400 whitespace-nowrap">{p.category}</td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap ${
                      p.visible ? "text-emerald-400" : "text-gray-500"
                    }`}
                  >
                    {p.visible ? <Eye size={13} /> : <EyeOff size={13} />}
                    {p.visible ? "Visible" : "Hidden"}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => handleToggle(p)}
                      title={p.visible ? "Hide from public site" : "Show on public site"}
                      className="p-2 rounded-lg text-gray-400 hover:text-violet-400 hover:bg-gray-800 transition-all"
                    >
                      {p.visible ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                    <Link
                      href={`/admin/projects/${p.id}`}
                      title="Edit"
                      className="p-2 rounded-lg text-gray-400 hover:text-violet-400 hover:bg-gray-800 transition-all"
                    >
                      <Pencil size={15} />
                    </Link>
                    <button
                      onClick={() => setConfirmDelete(p)}
                      title="Delete"
                      className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete confirmation dialog */}
      <AnimatePresence>
        {confirmDelete && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
              onClick={() => setConfirmDelete(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-red-500/15 flex items-center justify-center shrink-0">
                  <AlertTriangle size={20} className="text-red-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-white">Delete project?</h3>
                  <p className="text-gray-400 text-sm mt-1.5 leading-relaxed">
                    &quot;{confirmDelete.title}&quot; will be permanently removed from your portfolio.
                    This cannot be undone.
                  </p>
                </div>
                <button
                  onClick={() => setConfirmDelete(null)}
                  className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-gray-800 transition-all"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setConfirmDelete(null)}
                  className="px-4 py-2.5 rounded-xl bg-gray-800 text-gray-300 text-sm font-semibold hover:bg-gray-700 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(confirmDelete)}
                  disabled={pending}
                  className="px-4 py-2.5 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-500 transition-all disabled:opacity-60"
                >
                  {pending ? "Deleting…" : "Delete"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
