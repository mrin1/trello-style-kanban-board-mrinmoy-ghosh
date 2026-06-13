"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft,
  Mail,
  KeyRound,
  LayoutDashboard,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { forgotPasswordSchema } from "@/services/validation/validation";
import { ForgotPasswordData } from "@/types/validation";

function ForgotPasswordPage() {
  const resetPassword = useAuthStore((state) => state.resetPassword);

  const [authError, setAuthError] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordData>({
    resolver: yupResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordData) => {
    setAuthError("");

    const result = await resetPassword(data.email);

    if (!result.success) {
      setAuthError(result.error || "Failed to send reset link.");
      toast.error("Failed to send reset link.");
      return;
    }

    setIsSuccess(true);
    toast.success("Recovery email sent successfully!");
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-[#090E17] relative overflow-hidden font-sans">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-600/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />

      <div className="absolute top-8 left-8 flex items-center gap-3">
        <div className="p-2.5 bg-emerald-500/20 rounded-xl border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
          <LayoutDashboard className="w-6 h-6 text-emerald-400" />
        </div>
        <span className="text-2xl font-extrabold text-white tracking-tight">
          CrossX
        </span>
      </div>

      <Card className="w-full max-w-md bg-white/[0.02] backdrop-blur-3xl border-white/5 rounded-[2rem] shadow-2xl relative z-10 overflow-hidden mt-12 md:mt-0">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 via-teal-500 to-indigo-500" />

        <CardHeader className="space-y-3 pb-6 pt-10 text-center">
          <div className="mx-auto w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center border border-amber-500/20 mb-2 shadow-[0_0_15px_rgba(245,158,11,0.1)]">
            <KeyRound className="w-7 h-7 text-amber-400" />
          </div>
          <CardTitle className="text-3xl font-extrabold tracking-tight text-white">
            Reset Password
          </CardTitle>
          <CardDescription className="text-slate-400 text-base px-2">
            Enter your email address to receive a secure recovery link.
          </CardDescription>
        </CardHeader>

        <CardContent className="px-8 pb-4">
          {isSuccess ? (
            <div className="flex flex-col items-center justify-center space-y-4 py-4 text-center animate-in fade-in zoom-in duration-500">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20 mb-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Check your email</h3>
              <p className="text-sm text-slate-400">
                We've sent a password reset link to your email address. Please
                click the link to choose a new password.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className={`ml-1 font-medium ${errors.email ? "text-rose-400" : "text-slate-300"}`}
                >
                  Email Address
                </Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    placeholder="hello@crossx.com"
                    {...register("email")}
                    className={`pl-11 bg-black/20 text-white placeholder:text-slate-600 h-12 rounded-xl focus-visible:ring-offset-0 transition-all ${errors.email ? "border-rose-500 focus-visible:border-rose-500" : "border-white/10 focus-visible:border-emerald-500"}`}
                  />
                  <Mail
                    className={`absolute left-3.5 top-3.5 h-5 w-5 ${errors.email ? "text-rose-400" : "text-slate-500"}`}
                  />
                </div>
                {errors.email && (
                  <p className="text-rose-400 text-xs ml-1 mt-1 font-medium">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {authError && (
                <div className="p-3 mt-2 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-2 text-rose-400 text-sm font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                  {authError}
                </div>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold h-12 rounded-xl group"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Sending
                    Link...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />{" "}
                    Send Reset Link
                  </>
                )}
              </Button>
            </form>
          )}
        </CardContent>
        <CardFooter className="flex justify-center border-t border-white/5 pt-6 pb-8 bg-black/20 mt-4">
          <Link
            href="/"
            className="flex items-center text-sm font-bold text-slate-400 hover:text-emerald-400 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to login
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
export default ForgotPasswordPage;
