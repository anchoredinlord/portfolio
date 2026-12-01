import { Database, ArrowRight } from "lucide-react";

/**
 * Shown when visiting /admin before Supabase env vars are configured.
 * See ADMIN_SETUP.md for the full walkthrough.
 */
export default function SetupNotice() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-gray-900/80 border border-gray-800 rounded-3xl p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-violet-600/15 mb-5">
          <Database size={26} className="text-violet-400" />
        </div>
        <h1 className="text-xl font-bold text-white mb-2">Supabase not configured</h1>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          The admin dashboard needs a Supabase project before it can run.
          Follow the one-time setup in <code className="text-violet-300 bg-violet-500/10 px-1.5 py-0.5 rounded">ADMIN_SETUP.md</code>:
          create a project, run <code className="text-violet-300 bg-violet-500/10 px-1.5 py-0.5 rounded">supabase/schema.sql</code> in
          its SQL editor, create your admin user, then add the URL and anon key to your
          <code className="text-violet-300 bg-violet-500/10 px-1.5 py-0.5 rounded"> .env</code> file.
        </p>
        <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
          <span>1. Create project</span>
          <ArrowRight size={12} />
          <span>2. Run schema</span>
          <ArrowRight size={12} />
          <span>3. Add user</span>
          <ArrowRight size={12} />
          <span>4. Set .env</span>
        </div>
      </div>
    </div>
  );
}
