import { UserRound } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import ProfileForm from "@/components/admin/ProfileForm";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const supabase = await createClient();

  const { data: profile, error } = await supabase
    .from("profile")
    .select("*")
    .eq("id", 1)
    .single();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <UserRound size={24} className="text-violet-400" />
          Personal Profile
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          {error
            ? "Could not load profile — check Supabase configuration."
            : "This information powers the entire public site: hero, about, contact, and footer."}
        </p>
      </div>

      <ProfileForm
        profile={{
          name: profile?.name ?? "",
          title: profile?.title ?? "",
          bio: profile?.bio ?? "",
          about: profile?.about ?? "",
          email: profile?.email ?? "",
          phone: profile?.phone ?? "",
          location: profile?.location ?? "",
          githubUrl: profile?.github_url ?? "",
          linkedinUrl: profile?.linkedin_url ?? "",
          twitterUrl: profile?.twitter_url ?? "",
          telegramUrl: profile?.telegram_url ?? "",
          whatsappUrl: profile?.whatsapp_url ?? "",
          avatarUrl: profile?.avatar_url ?? "",
          resumeUrl: profile?.resume_url ?? "",
        }}
      />
    </div>
  );
}
