"use client";

import { useState, useTransition, useEffect } from "react";
import { useActionState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, X, Check, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { createSkill, updateSkill, deleteSkill, type ActionResult } from "@/lib/admin/actions";

type Skill = {
  id: string;
  name: string;
  category: string;
  level: number;
  sortOrder: number;
};

const categories = [
  { key: "languages", label: "Programming Languages" },
  { key: "frontend",   label: "Frontend Development" },
  { key: "backend",    label: "Backend Development" },
  { key: "tools",      label: "Dev Tools" },
];

const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl bg-gray-950/60 border border-gray-800 text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all";
const labelCls = "block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5";

function SkillForm({
  action,
  initial,
  onDone,
  submitLabel,
}: {
  action: (prev: ActionResult, fd: FormData) => Promise<ActionResult>;
  initial?: Skill;
  onDone: () => void;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);

  // Close the form when the action succeeds
  useEffect(() => {
    if (state && state.ok) onDone();
  }, [state, onDone]);

  return (
    <form
      action={formAction}
      className="space-y-4"
    >
      {state && !state.ok && state.error && (
        <div className="flex items-start gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
          <AlertCircle size={14} className="mt-0.5 shrink-0" />
          {state.error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Skill name</label>
          <input name="name" required defaultValue={initial?.name ?? ""} className={inputCls} placeholder="e.g. Python" />
        </div>
        <div>
          <label className={labelCls}>Category</label>
          <select name="category" defaultValue={initial?.category ?? "languages"} className={inputCls}>
            {categories.map((c) => (
              <option key={c.key} value={c.key}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Level (0–100)</label>
          <input name="level" type="number" min={0} max={100} required defaultValue={initial?.level ?? 75} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Sort order</label>
          <input name="sortOrder" type="number" min={0} max={999} required defaultValue={initial?.sortOrder ?? 20} className={inputCls} />
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold hover:from-violet-500 hover:to-indigo-500 transition-all disabled:opacity-60"
        >
          {pending ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="px-4 py-2.5 rounded-xl bg-gray-800/70 border border-gray-700 text-gray-300 text-sm font-semibold hover:text-white transition-all"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default function SkillsManager({ skills }: { skills: Skill[] }) {
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Skill | null>(null);
  const [deleting, setDeleting] = useState<Skill | null>(null);
  const [pending, startTransition] = useTransition();
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleDelete = (s: Skill) => {
    startTransition(async () => {
      const result = await deleteSkill(s.id);
      setDeleting(null);
      showToast(result.ok ? `"${s.name}" deleted.` : `Error: ${result.error}`);
    });
  };

  return (
    <div>
      {/* Toast */}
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

      {/* Add form */}
      <div className="rounded-2xl bg-gray-900/60 border border-gray-800 p-5 mb-8">
        {!adding && !editing ? (
          <button
            onClick={() => setAdding(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-lg shadow-violet-500/25 hover:from-violet-500 hover:to-indigo-500 transition-all"
          >
            <Plus size={16} />
            Add Skill
          </button>
        ) : (
          <div className="mb-2">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              {editing ? <Pencil size={14} className="text-violet-400" /> : <Plus size={14} className="text-violet-400" />}
              {editing ? `Edit "${editing.name}"` : "New skill"}
            </h3>
            <SkillForm
              key={editing?.id ?? "new"}
              action={editing ? updateSkill.bind(null, editing.id) : createSkill}
              initial={editing ?? undefined}
              onDone={() => { setAdding(false); setEditing(null); }}
              submitLabel={editing ? "Save Changes" : "Add Skill"}
            />
          </div>
        )}
      </div>

      {/* Grouped list */}
      <div className={pending ? "opacity-60 pointer-events-none" : ""}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {categories.map(({ key, label }) => {
            const items = skills.filter((s) => s.category === key);
            return (
              <div key={key} className="rounded-2xl bg-gray-900/60 border border-gray-800 overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white">{label}</h3>
                  <span className="text-xs text-gray-500">{items.length} skill{items.length === 1 ? "" : "s"}</span>
                </div>
                <div className="divide-y divide-gray-800/50">
                  {items.length === 0 && (
                    <div className="px-5 py-6 text-sm text-gray-600 text-center">No skills in this category yet</div>
                  )}
                  {items.map((s) => (
                    <div key={s.id} className="px-5 py-3.5 flex items-center gap-4 hover:bg-gray-800/40 transition-colors">
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-white">{s.name}</div>
                        <div className="mt-1.5 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500"
                            style={{ width: `${s.level}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-xs font-bold text-violet-300 w-10 text-right">{s.level}%</span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => { setEditing(s); setAdding(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-violet-400 hover:bg-gray-800 transition-all"
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => setDeleting(s)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Delete confirm */}
      {deleting && (
        <>
          <div className="fixed inset-0 z-50 bg-black/70" onClick={() => setDeleting(null)} />
          <div className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl">
            <h3 className="font-bold text-white">Delete &quot;{deleting.name}&quot;?</h3>
            <p className="text-gray-400 text-sm mt-1.5">This cannot be undone.</p>
            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setDeleting(null)}
                className="px-4 py-2 rounded-xl bg-gray-800 text-gray-300 text-sm font-semibold hover:bg-gray-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleting)}
                disabled={pending}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-500 transition-all disabled:opacity-60"
              >
                {pending ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
