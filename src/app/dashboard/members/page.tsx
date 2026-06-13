import React from "react";
import { supabase } from "@/lib/supabase";
import { Users, Mail, Shield, CalendarClock, AlertCircle } from "lucide-react";

export const dynamic = "force-dynamic";

interface TeamMember {
  id: string;
  user_email: string;
  role?: string;
  created_at: string;
}

function formatDate(dateString: string) {
  if (!dateString) return "Unknown Date";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getRoleBadgeStyle(role: string) {
  if (role === "admin") {
    return "bg-amber-500/10 text-amber-400 border-amber-500/20";
  }
  return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
}

function capitalize(word: string) {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export default async function MembersPage() {
  const { data, error } = await supabase
    .from("board_members")
    .select("*")
    .order("created_at", { ascending: false });

  console.log("--- MEMBERS PAGE FETCH ---");
  if (error) {
    console.error("Supabase Error:", error);
  } else {
    console.log(
      `Successfully fetched ${data?.length || 0} members from the database.`,
    );
    console.log("Raw Data:", data);
  }

  const members: TeamMember[] = data || [];
  const hasMembers = members.length > 0;

  return (
    <div className="flex-1 p-8 bg-[#090E17] min-h-screen text-slate-100 relative overflow-hidden font-sans">
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />

      <header className="mb-10 relative z-10">
        <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
          <Users className="text-emerald-400 w-8 h-8" /> Team Directory
        </h1>
        <p className="text-slate-400 mt-2">
          Manage your workspace collaborators and their access levels.
        </p>
      </header>

      {error && (
        <div className="relative z-10 mb-8 bg-rose-500/10 border border-rose-500/20 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-rose-400">
              Failed to load members
            </h3>
            <p className="text-xs text-rose-400/80 mt-1">{error.message}</p>
          </div>
        </div>
      )}

      <div className="relative z-10 bg-white/[0.02] border border-white/5 rounded-[2rem] overflow-hidden backdrop-blur-xl shadow-2xl">
        {!hasMembers && !error && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-4 border border-white/5">
              <Users className="w-8 h-8 text-slate-500" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              No members yet
            </h3>
            <p className="text-slate-400">
              Invite colleagues from your boards to see them here.
            </p>
          </div>
        )}

        {hasMembers && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-black/20">
                  <th className="p-5 text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Mail className="w-4 h-4" /> Email Address
                  </th>
                  <th className="p-5 text-xs font-extrabold text-slate-400 uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4" /> Role
                    </div>
                  </th>
                  <th className="p-5 text-xs font-extrabold text-slate-400 uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                      <CalendarClock className="w-4 h-4" /> Joined Date
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {members.map((member) => {
                  const safeRole = member.role || "viewer";
                  const firstLetter = member.user_email
                    ? member.user_email.charAt(0)
                    : "?";

                  return (
                    <tr
                      key={member.id}
                      className="hover:bg-white/5 transition-colors duration-200 group"
                    >
                      <td className="p-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-indigo-500/20 border border-white/10 flex items-center justify-center text-emerald-400 font-bold uppercase">
                            {firstLetter}
                          </div>
                          <span className="font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors">
                            {member.user_email || "Unknown Email"}
                          </span>
                        </div>
                      </td>
                      <td className="p-5">
                        <span
                          className={`px-3 py-1 text-xs font-bold rounded-full border ${getRoleBadgeStyle(safeRole)}`}
                        >
                          {capitalize(safeRole)}
                        </span>
                      </td>
                      <td className="p-5 text-sm text-slate-400 font-medium">
                        {formatDate(member.created_at)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
