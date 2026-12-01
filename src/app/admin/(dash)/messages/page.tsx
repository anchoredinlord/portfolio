import { Inbox } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import MessagesInbox from "@/components/admin/MessagesInbox";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const supabase = await createClient();

  const { data: messages, error } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <Inbox size={24} className="text-violet-400" />
          Messages
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          {error
            ? "Could not load — check Supabase configuration."
            : `${messages?.filter((m) => !m.is_read).length ?? 0} unread of ${messages?.length ?? 0} total`}
        </p>
      </div>

      <MessagesInbox
        messages={
          messages?.map((m) => ({
            id: m.id,
            name: m.name,
            email: m.email,
            subject: m.subject,
            message: m.message,
            isRead: m.is_read,
            createdAt: m.created_at,
          })) ?? []
        }
      />
    </div>
  );
}
