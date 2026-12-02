"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, FolderGit2, Wrench, Briefcase, GraduationCap,
  Inbox, FileText, LogOut, Menu, X, ExternalLink, Users,
} from "lucide-react";
import { signOut } from "@/lib/admin/actions";

const navItems = [
  { label: "Dashboard",  href: "/admin",            icon: LayoutDashboard },
  { label: "Profile",    href: "/admin/profile",    icon: Users },
  { label: "Projects",   href: "/admin/projects",   icon: FolderGit2 },
  { label: "Skills",     href: "/admin/skills",     icon: Wrench },
  { label: "Experience", href: "/admin/experience", icon: Briefcase },
  { label: "Education",  href: "/admin/education",  icon: GraduationCap },
  { label: "Messages",   href: "/admin/messages",   icon: Inbox },
  { label: "Resume",    href: "/admin/resume",     icon: FileText,      soon: true },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
      {navItems.map(({ label, href, icon: Icon, soon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-disabled={soon}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              active
                ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25"
                : soon
                  ? "text-gray-600 cursor-not-allowed"
                  : "text-gray-400 hover:text-white hover:bg-gray-800/70"
            }`}
          >
            <Icon size={17} className="shrink-0" />
            <span className="flex-1">{label}</span>
            {soon && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-gray-800 text-gray-500 font-semibold uppercase">
                Soon
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarContent({ email, onNavigate }: { email: string; onNavigate?: () => void }) {
  return (
    <div className="flex flex-col h-full bg-gray-900/95 border-r border-gray-800">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-gray-800/70">
        <Link href="/admin" className="flex items-center gap-2.5" onClick={onNavigate}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center font-black text-white text-sm">
            DM
          </div>
          <div>
            <div className="font-bold text-white text-sm leading-tight">Portfolio Admin</div>
            <div className="text-[11px] text-gray-500">Content Management</div>
          </div>
        </Link>
      </div>

      <NavLinks onNavigate={onNavigate} />

      {/* Footer */}
      <div className="px-3 py-4 border-t border-gray-800/70 space-y-2">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-gray-800/70 transition-all"
        >
          <ExternalLink size={16} />
          View public site
        </a>
        <div className="px-3.5 py-2 text-[11px] text-gray-600 truncate">
          Signed in as <span className="text-gray-400">{email}</span>
        </div>
        <form action={signOut}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all font-medium"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminShell({
  email,
  children,
}: {
  email: string;
  children: React.ReactNode;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="flex min-h-screen">
        {/* Desktop sidebar — in flow */}
        <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
          <SidebarContent email={email} />
        </aside>

        {/* Mobile top bar */}
        <div className="fixed top-0 left-0 right-0 z-40 lg:hidden bg-gray-900/95 backdrop-blur border-b border-gray-800 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center font-black text-white text-xs">
              DM
            </div>
            <span className="font-bold text-white text-sm">Portfolio Admin</span>
          </div>
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-all"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/60 lg:hidden"
                onClick={() => setDrawerOpen(false)}
              />
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "tween", duration: 0.25 }}
                className="fixed left-0 top-0 bottom-0 z-50 w-72 lg:hidden"
              >
                <SidebarContent email={email} onNavigate={() => setDrawerOpen(false)} />
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="absolute top-4 -right-11 p-2 rounded-lg bg-gray-800 text-gray-400 hover:text-white"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main content */}
        <main className="flex-1 min-w-0 pt-14 lg:pt-0">
          <div className="p-4 sm:p-6 lg:p-8 max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
