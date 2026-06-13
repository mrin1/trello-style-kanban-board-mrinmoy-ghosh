"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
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
  Lock,
  LayoutDashboard,
  Save,
  Loader2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { UpdatePasswordData } from "@/types/validation";
import { updatePasswordSchema } from "@/services/validation/validation";




 function ResetPasswordPage() {
  const router = useRouter();

  const updatePassword = useAuthStore((state) => state.updatePassword);
  const [authError, setAuthError] = useState<string>("");

  const isLinkExpired =
    typeof window !== "undefined" &&
    window.location.hash.includes("error_code=otp_expired");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UpdatePasswordData>({
    resolver: yupResolver(updatePasswordSchema),
  });

  const onSubmit = async (data: UpdatePasswordData) => {
    setAuthError("");

    const result = await updatePassword(data.password);

    if (!result.success) {
      setAuthError(result.error || "Failed to update password.");
      toast.error("Failed to update password.");
      return;
    }

    toast.success("Password updated successfully! Please log in.");
    router.push("/");
  };

  return (
    <div
      suppressHydrationWarning
      className="flex items-center justify-center min-h-screen p-4 bg-[#090E17] relative overflow-hidden font-sans"
    >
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
          <div className="mx-auto w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20 mb-2">
            <Lock className="w-7 h-7 text-emerald-400" />
          </div>
          <CardTitle className="text-3xl font-extrabold tracking-tight text-white">
            Create New Password
          </CardTitle>
          <CardDescription className="text-slate-400 text-base px-2">
            Your identity has been verified. Please enter your new password
            below.
          </CardDescription>
        </CardHeader>

        <CardContent className="px-8 pb-4">
          {isLinkExpired ? (
            <div className="flex flex-col items-center justify-center space-y-4 py-4 text-center animate-in fade-in zoom-in duration-500">
              <div className="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center border border-rose-500/20 mb-2">
                <AlertCircle className="w-8 h-8 text-rose-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Link Expired</h3>
              <p className="text-sm text-slate-400 mb-4">
                This password reset link has expired or was already used by an
                email security scanner.
              </p>
              <Link href="/forgot-password" className="w-full">
                <Button className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold h-12 rounded-xl transition-all">
                  Request a New Link
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className={`ml-1 font-medium ${errors.password ? "text-rose-400" : "text-slate-300"}`}
                >
                  New Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    {...register("password")}
                    className={`pl-11 bg-black/20 text-white h-12 rounded-xl focus-visible:ring-offset-0 transition-all ${errors.password ? "border-rose-500" : "border-white/10 focus-visible:border-emerald-500"}`}
                  />
                  <Lock
                    className={`absolute left-3.5 top-3.5 h-5 w-5 ${errors.password ? "text-rose-400" : "text-slate-500"}`}
                  />
                </div>
                {errors.password && (
                  <p className="text-rose-400 text-xs ml-1 mt-1 font-medium">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="confirmPassword"
                  className={`ml-1 font-medium ${errors.confirmPassword ? "text-rose-400" : "text-slate-300"}`}
                >
                  Confirm Password
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    {...register("confirmPassword")}
                    className={`pl-11 bg-black/20 text-white h-12 rounded-xl focus-visible:ring-offset-0 transition-all ${errors.confirmPassword ? "border-rose-500" : "border-white/10 focus-visible:border-emerald-500"}`}
                  />
                  <Lock
                    className={`absolute left-3.5 top-3.5 h-5 w-5 ${errors.confirmPassword ? "text-rose-400" : "text-slate-500"}`}
                  />
                </div>
                {errors.confirmPassword && (
                  <p className="text-rose-400 text-xs ml-1 mt-1 font-medium">
                    {errors.confirmPassword.message}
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
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />{" "}
                    Updating...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />{" "}
                    Save Password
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
export default ResetPasswordPage
