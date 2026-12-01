"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import {
  MailOpen, Mail, Trash2, CheckCircle2, Inbox as InboxIcon, Clock, Reply,
} from "lucide-react";
import { toggleMessageRead, deleteMessage } from "@/lib/admin/actions";

type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    year: "numeric", month: "short", day: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function MessagesInbox({ messages }: { messages: Message[] }) {
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState<Message | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Message | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleOpen = (m: Message) => {
    setOpen(m);
    if (!m.isRead) {
      startTransition(async () => {
        await toggleMessageRead(m.id, true);
      });
    }
  };

  const handleToggle = (m: Message) => {
    startTransition(async () => {
      const result = await toggleMessageRead(m.id, !m.isRead);
      if (result.ok) showToast(m.isRead ? "Marked as unread" : "Marked as read");
    });
  };

  const handleDelete = (m: Message) => {
    startTransition(async () => {
      const result = await deleteMessage(m.id);
      setConfirmDelete(null);
      if (open?.id === m.id) setOpen(null);
      showToast(result.ok ? "Message deleted." : `Error: ${result.error}`);
    });
  };

  if (messages.length === 0) {
    return (
      <div className="rounded-2xl bg-gray-900/60 border border-gray-800 px-5 py-16 text-center">
        <InboxIcon size={32} className="text-gray-700 mx-auto mb-3" />
        <p className="text-gray-500 text-sm">No messages yet. When someone submits your contact form, their message appears here.</p>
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

      <div className={`space-y-3 ${pending ? "opacity-60 pointer-events-none" : ""}`}>
        {messages.map((m) => (
          <div
            key={m.id}
            className={`rounded-2xl border p-4 transition-colors cursor-pointer ${
              m.isRead
                ? "bg-gray-900/40 border-gray-800"
                : "bg-gray-900/70 border-violet-800/40 hover:border-violet-600/60"
            }`}
            onClick={() => handleOpen(m)}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  {m.isRead ? (
                    <MailOpen size={14} className="text-gray-500 shrink-0" />
                  ) : (
                    <Mail size={14} className="text-violet-400 shrink-0" />
                  )}
                  <span className={`text-sm ${m.isRead ? "font-semibold text-gray-300" : "font-bold text-white"}`}>
                    {m.name}
                  </span>
                  {!m.isRead && (
                    <span className="w-2 h-2 rounded-full bg-violet-500 shrink-0" title="Unread" />
                  )}
                  <span className="text-gray-600 text-xs truncate">{m.email}</span>
                </div>
                <div className={`text-sm mt-1 ${m.isRead ? "text-gray-400" : "text-white font-medium"}`}>
                  {m.subject}
                </div>
                <p className="text-gray-500 text-xs mt-1 line-clamp-1">{m.message}</p>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="text-gray-600 text-[11px] flex items-center gap-1">
                  <Clock size={10} />
                  {formatDate(m.createdAt)}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => { e.stopPropagation(); handleToggle(m); }}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-violet-400 hover:bg-gray-800 transition-all"
                    title={m.isRead ? "Mark as unread" : "Mark as read"}
                  >
                    {m.isRead ? <Mail size={14} /> : <MailOpen size={14} />}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setConfirmDelete(m); }}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Message detail modal */}
      {open && (
        <>
          <div className="fixed inset-0 z-50 bg-black/70" onClick={() => setOpen(null)} />
          <div className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-lg max-h-[85vh] overflow-y-auto bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h3 className="font-bold text-white">{open.subject}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  From <span className="text-violet-400">{open.name}</span> &lt;{open.email}&gt; · {formatDate(open.createdAt)}
                </p>
              </div>
              <button
                onClick={() => setOpen(null)}
                className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-gray-800 transition-all text-sm"
              >
                ✕
              </button>
            </div>
            <div className="text-gray-300 text-sm whitespace-pre-wrap leading-relaxed bg-gray-950/50 rounded-xl p-4 border border-gray-800">
              {open.message}
            </div>
            <a
              href={`mailto:${open.email}?subject=Re: ${encodeURIComponent(open.subject)}`}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold hover:from-violet-500 hover:to-indigo-500 transition-all"
            >
              <Reply size={15} />
              Reply by email
            </a>
          </div>
        </>
      )}

      {/* Delete confirm */}
      {confirmDelete && (
        <>
          <div className="fixed inset-0 z-50 bg-black/70" onClick={() => setConfirmDelete(null)} />
          <div className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl">
            <h3 className="font-bold text-white">Delete message?</h3>
            <p className="text-gray-400 text-sm mt-1.5">
              The message from {confirmDelete.name} will be permanently removed.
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
