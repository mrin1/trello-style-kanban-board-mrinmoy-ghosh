"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { sendInviteEmail } from "@/app/actions/sendInvite";

interface InviteModalProps {
  boardId: string;
  boardName: string;
  onClose: () => void;
}

export function InviteModal({ boardId, boardName, onClose }: InviteModalProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleInvite = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email))
      return toast.error("Please enter a valid email address.");

    setLoading(true);

    try {
      const { error: dbError } = await supabase
        .from("board_members")
        .insert([{ board_id: boardId, user_email: email }]);

      if (dbError) throw new Error("Database error: " + dbError.message);

      const emailResult = await sendInviteEmail(email, boardName);

      if (!emailResult.success) {
        toast.warning("Member added, but email notification failed to send.");
      } else {
        toast.success(`Invitation sent successfully to ${email}`);
      }

      onClose();
    } catch (err: any) {
      toast.error(err.message || "Failed to invite member.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#090E17] border border-white/10 p-8 rounded-2xl w-full max-w-sm shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-bold text-white mb-2">Invite Member</h2>
        <p className="text-sm text-slate-400 mb-6">
          Add a collaborator to "{boardName}"
        </p>

        <input
          autoFocus
          type="email"
          placeholder="colleague@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleInvite()}
          className="w-full bg-black/40 border border-white/10 text-white p-3 rounded-xl mb-6 outline-none focus:border-emerald-500 transition-colors"
        />

        <Button
          onClick={handleInvite}
          disabled={loading}
          className="w-full bg-emerald-500 hover:bg-emerald-400 font-bold h-12 rounded-xl transition-all"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Send Invite"}
        </Button>
      </div>
    </div>
  );
}
