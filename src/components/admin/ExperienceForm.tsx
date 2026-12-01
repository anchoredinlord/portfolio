"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2, AlertCircle, Save } from "lucide-react";
import type { ActionResult } from "@/lib/admin/actions";

const inputCls =
  "w-full px-4 py-3 rounded-xl bg-gray-950/60 border border-gray-800 text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all";
const labelCls = "block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2";

export type ExperienceFormValues = {
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
  achievements: string;
  technologies: string;
  sortOrder: number;
};

export default function ExperienceForm({
  action,
  initialValues,
  submitLabel,
  cancelHref,
}: {
  action: (prev: ActionResult, fd: FormData) => Promise<ActionResult>;
  initialValues: ExperienceFormValues;
  submitLabel: string;
  cancelHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);

  return (
    <form action={formAction} className="space-y-6 max-w-3xl">
      {state && !state.ok && state.error && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelCls}>Role / Title *</label>
          <input name="role" required defaultValue={initialValues.role} className={inputCls} placeholder="Full-Stack Developer" />
        </div>
        <div>
          <label className={labelCls}>Company / Organization *</label>
          <input name="company" required defaultValue={initialValues.company} className={inputCls} placeholder="Personal Projects" />
        </div>
        <div>
          <label className={labelCls}>Period *</label>
          <input name="period" required defaultValue={initialValues.period} className={inputCls} placeholder="2024 – Present" />
        </div>
        <div>
          <label className={labelCls}>Type *</label>
          <select name="type" defaultValue={initialValues.type} className={inputCls}>
            <option value="Education">Education</option>
            <option value="Projects">Projects</option>
            <option value="Freelance">Freelance</option>
            <option value="Internship">Internship</option>
            <option value="Achievement">Achievement</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelCls}>Description * <span className="text-gray-600 normal-case font-normal">(at least 20 characters)</span></label>
        <textarea name="description" required rows={4} defaultValue={initialValues.description} className={inputCls}
          placeholder="What you did and what it involved." />
      </div>

      <div>
        <label className={labelCls}>Achievements <span className="text-gray-600 normal-case font-normal">(one per line)</span></label>
        <textarea name="achievements" rows={4} defaultValue={initialValues.achievements} className={inputCls}
          placeholder={"Built X with Y\nCompleted Z"} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelCls}>Technologies <span className="text-gray-600 normal-case font-normal">(comma-separated)</span></label>
          <input name="technologies" defaultValue={initialValues.technologies} className={inputCls} placeholder="React, Python, PostgreSQL" />
        </div>
        <div>
          <label className={labelCls}>Display order</label>
          <input name="sortOrder" type="number" min={0} max={999} required defaultValue={initialValues.sortOrder} className={inputCls} />
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-lg shadow-violet-500/25 hover:from-violet-500 hover:to-indigo-500 transition-all disabled:opacity-60"
        >
          {pending ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          {pending ? "Saving…" : submitLabel}
        </button>
        <Link
          href={cancelHref}
          className="px-5 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-gray-300 text-sm font-semibold hover:border-gray-500 hover:text-white transition-all"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
