"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2, AlertCircle, Save, Eye } from "lucide-react";
import type { ActionResult } from "@/lib/admin/actions";

export type ProjectFormValues = {
  title: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  githubUrl: string;
  demoUrl: string;
  category: string;
  tags: string;      // comma-separated
  features: string;   // newline-separated
  challenges: string; // newline-separated
  visible: boolean;
  featured: boolean;
  sortOrder: number;
};

const inputCls =
  "w-full px-4 py-3 rounded-xl bg-gray-950/60 border border-gray-800 text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all";
const labelCls = "block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2";

export default function ProjectForm({
  action,
  initialValues,
  submitLabel,
  cancelHref,
}: {
  action: (prevState: ActionResult, formData: FormData) => Promise<ActionResult>;
  initialValues: ProjectFormValues;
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

      {/* Title */}
      <div>
        <label htmlFor="title" className={labelCls}>Project title *</label>
        <input id="title" name="title" required defaultValue={initialValues.title} className={inputCls} placeholder="My Awesome Project" />
      </div>

      {/* Short description */}
      <div>
        <label htmlFor="description" className={labelCls}>Short description * <span className="text-gray-600 normal-case font-normal">(shown on the card — 20 to 500 chars)</span></label>
        <textarea id="description" name="description" required rows={3} defaultValue={initialValues.description} className={inputCls}
          placeholder="One or two sentences describing what the project does." />
      </div>

      {/* Long description */}
      <div>
        <label htmlFor="longDescription" className={labelCls}>Long description <span className="text-gray-600 normal-case font-normal">(shown in details view)</span></label>
        <textarea id="longDescription" name="longDescription" rows={4} defaultValue={initialValues.longDescription} className={inputCls}
          placeholder="Full story: architecture, what it covers, what you learned." />
      </div>

      {/* Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="githubUrl" className={labelCls}>GitHub repository URL</label>
          <input id="githubUrl" name="githubUrl" type="url" defaultValue={initialValues.githubUrl} className={inputCls} placeholder="https://github.com/you/project" />
        </div>
        <div>
          <label htmlFor="demoUrl" className={labelCls}>Live demo URL</label>
          <input id="demoUrl" name="demoUrl" type="url" defaultValue={initialValues.demoUrl} className={inputCls} placeholder="https://project.vercel.app" />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="imageUrl" className={labelCls}>Image URL</label>
          <input id="imageUrl" name="imageUrl" type="url" defaultValue={initialValues.imageUrl} className={inputCls} placeholder="https://example.com/screenshot.png" />
        </div>
      </div>

      {/* Category + order */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="category" className={labelCls}>Category *</label>
          <select id="category" name="category" defaultValue={initialValues.category} className={inputCls}>
            <option value="Full-Stack">Full-Stack</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Database">Database</option>
            <option value="AI">AI</option>
          </select>
        </div>
        <div>
          <label htmlFor="sortOrder" className={labelCls}>Display order <span className="text-gray-600 normal-case font-normal">(lower shows first)</span></label>
          <input id="sortOrder" name="sortOrder" type="number" min={0} max={999} defaultValue={initialValues.sortOrder} className={inputCls} />
        </div>
      </div>

      {/* Tags */}
      <div>
        <label htmlFor="tags" className={labelCls}>Technologies / tags <span className="text-gray-600 normal-case font-normal">(comma-separated)</span></label>
        <input id="tags" name="tags" defaultValue={initialValues.tags} className={inputCls} placeholder="React, Node.js, PostgreSQL, Tailwind CSS" />
      </div>

      {/* Features */}
      <div>
        <label htmlFor="features" className={labelCls}>Key features <span className="text-gray-600 normal-case font-normal">(one per line)</span></label>
        <textarea id="features" name="features" rows={4} defaultValue={initialValues.features} className={inputCls}
          placeholder={"Role-based authentication\nReal-time updates\nAdmin dashboard"} />
      </div>

      {/* Challenges */}
      <div>
        <label htmlFor="challenges" className={labelCls}>Challenges solved <span className="text-gray-600 normal-case font-normal">(one per line)</span></label>
        <textarea id="challenges" name="challenges" rows={4} defaultValue={initialValues.challenges} className={inputCls}
          placeholder={"Normalizing a complex schema\nSecuring the API layer"} />
      </div>

      {/* Toggles */}
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            name="visible"
            defaultChecked={initialValues.visible}
            className="w-4 h-4 rounded accent-violet-600"
          />
          <span className="flex items-center gap-1.5 text-sm text-gray-300 group-hover:text-white transition-colors">
            <Eye size={14} />
            Visible on public site
          </span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={initialValues.featured}
            className="w-4 h-4 rounded accent-violet-600"
          />
          <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
            ★ Featured
          </span>
        </label>
      </div>

      {/* Submit */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-lg shadow-violet-500/25 hover:from-violet-500 hover:to-indigo-500 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {pending ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Saving…
            </>
          ) : (
            <>
              <Save size={15} />
              {submitLabel}
            </>
          )}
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
