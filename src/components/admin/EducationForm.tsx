"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2, AlertCircle, Save } from "lucide-react";
import type { ActionResult } from "@/lib/admin/actions";

const inputCls =
  "w-full px-4 py-3 rounded-xl bg-gray-950/60 border border-gray-800 text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all";
const labelCls = "block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2";

export type EducationFormValues = {
  degree: string;
  school: string;
  period: string;
  description: string;
  achievements: string;
  sortOrder: number;
};

export default function EducationForm({
  action,
  initialValues,
  submitLabel,
  cancelHref,
}: {
  action: (prev: ActionResult, fd: FormData) => Promise<ActionResult>;
  initialValues: EducationFormValues;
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
          <label className={labelCls}>Degree / Qualification *</label>
          <input name="degree" required defaultValue={initialValues.degree} className={inputCls} placeholder="BSc in Software Engineering" />
        </div>
        <div>
          <label className={labelCls}>School / Institution *</label>
          <input name="school" required defaultValue={initialValues.school} className={inputCls} placeholder="Haramaya University" />
        </div>
        <div>
          <label className={labelCls}>Period *</label>
          <input name="period" required defaultValue={initialValues.period} className={inputCls} placeholder="2024 – 2028" />
        </div>
        <div>
          <label className={labelCls}>Display order</label>
          <input name="sortOrder" type="number" min={0} max={999} required defaultValue={initialValues.sortOrder} className={inputCls} />
        </div>
      </div>

      <div>
        <label className={labelCls}>Description</label>
        <textarea name="description" rows={3} defaultValue={initialValues.description} className={inputCls}
          placeholder="Focus areas, what the program covers." />
      </div>

      <div>
        <label className={labelCls}>Highlights <span className="text-gray-600 normal-case font-normal">(one per line)</span></label>
        <textarea name="achievements" rows={3} defaultValue={initialValues.achievements} className={inputCls}
          placeholder={"Full-Stack Development\nDatabase Systems"} />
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
