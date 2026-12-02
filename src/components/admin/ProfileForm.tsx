"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Loader2, AlertCircle, Save, CheckCircle2 } from "lucide-react";
import { updateProfile, type ActionResult } from "@/lib/admin/actions";

export type ProfileValues = {
  name: string;
  title: string;
  bio: string;
  about: string;
  email: string;
  phone: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  telegramUrl: string;
  whatsappUrl: string;
  avatarUrl: string;
  resumeUrl: string;
};

const inputCls =
  "w-full px-4 py-3 rounded-xl bg-gray-950/60 border border-gray-800 text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all";
const labelCls = "block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2";

export default function ProfileForm({ profile }: { profile: ProfileValues }) {
  const [state, formAction, pending] = useActionState(updateProfile, null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (state && state.ok) {
      setToast("Profile saved — the public site will update within a minute.");
      setTimeout(() => setToast(null), 5000);
    }
  }, [state]);

  return (
    <>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-xl bg-gray-900 border border-emerald-500/50 shadow-2xl text-sm text-white"
        >
          <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
          {toast}
        </motion.div>
      )}

      <form action={formAction} className="space-y-8 max-w-3xl">
        {state && !state.ok && state.error && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            {state.error}
          </div>
        )}

        {/* Identity */}
        <section className="rounded-2xl bg-gray-900/60 border border-gray-800 p-6 space-y-5">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Identity</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className={labelCls}>Full name *</label>
              <input name="name" required defaultValue={profile.name} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Professional title *</label>
              <input name="title" required defaultValue={profile.title} className={inputCls} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Short bio * <span className="text-gray-600 normal-case font-normal">(hero section — 20 to 400 chars)</span></label>
            <textarea name="bio" required rows={3} defaultValue={profile.bio} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>About text * <span className="text-gray-600 normal-case font-normal">(separate paragraphs with a blank line — at least 50 chars)</span></label>
            <textarea name="about" required rows={8} defaultValue={profile.about} className={inputCls} />
          </div>
        </section>

        {/* Contact */}
        <section className="rounded-2xl bg-gray-900/60 border border-gray-800 p-6 space-y-5">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Contact</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className={labelCls}>Email *</label>
              <input name="email" type="email" required defaultValue={profile.email} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Phone</label>
              <input name="phone" defaultValue={profile.phone} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Location</label>
              <input name="location" defaultValue={profile.location} className={inputCls} />
            </div>
          </div>
        </section>

        {/* Socials */}
        <section className="rounded-2xl bg-gray-900/60 border border-gray-800 p-6 space-y-5">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Social Links</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className={labelCls}>GitHub URL</label>
              <input name="githubUrl" type="url" defaultValue={profile.githubUrl} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>LinkedIn URL</label>
              <input name="linkedinUrl" type="url" defaultValue={profile.linkedinUrl} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Twitter / X URL</label>
              <input name="twitterUrl" type="url" defaultValue={profile.twitterUrl} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Telegram URL</label>
              <input name="telegramUrl" type="url" defaultValue={profile.telegramUrl} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>WhatsApp URL</label>
              <input name="whatsappUrl" type="url" defaultValue={profile.whatsappUrl} className={inputCls} />
            </div>
          </div>
        </section>

        {/* Assets */}
        <section className="rounded-2xl bg-gray-900/60 border border-gray-800 p-6 space-y-5">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Assets</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className={labelCls}>Avatar image URL</label>
              <input name="avatarUrl" defaultValue={profile.avatarUrl} className={inputCls} placeholder="/images/avatar.png or full URL" />
            </div>
            <div>
              <label className={labelCls}>Resume URL</label>
              <input name="resumeUrl" defaultValue={profile.resumeUrl} className={inputCls} placeholder="/documents/resume.pdf or full URL" />
            </div>
          </div>
          <p className="text-xs text-gray-600">
            Image and resume uploads via Supabase Storage come in a follow-up step. For now these
            accept any public URL — including files already inside your /public folder.
          </p>
        </section>

        {/* Submit */}
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-lg shadow-violet-500/25 hover:from-violet-500 hover:to-indigo-500 transition-all disabled:opacity-60"
          >
            {pending ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            {pending ? "Saving…" : "Save Profile"}
          </button>
          <Link
            href="/"
            target="_blank"
            className="px-5 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-gray-300 text-sm font-semibold hover:border-gray-500 hover:text-white transition-all"
          >
            View public site
          </Link>
        </div>
      </form>
    </>
  );
}
