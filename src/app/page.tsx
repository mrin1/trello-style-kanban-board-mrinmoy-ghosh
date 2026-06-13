"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAuthStore } from "@/store/useAuthStore";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LayoutDashboard, Mail, Lock, ArrowRight, Loader2 } from "lucide-react";
import { LoginFormData } from "@/types/validation";
import { loginSchema } from "@/services/validation/validation";
import { toast } from "sonner";

function LoginPage() {
  const router = useRouter();

  const signIn = useAuthStore((state) => state.signIn);

  const [authError, setAuthError] = useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setAuthError("");

    const result = await signIn({
      email: data.email,
      password: data.password,
    });

    if (!result.success) {
      setAuthError(result.error || "Invalid login credentials.");
      return;
    }

    toast.success("login successfully!");
    router.push("/dashboard");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-[#090E17] relative overflow-hidden font-sans">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-600/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />

      <div className="flex items-center gap-3 mb-10 transition-opacity hover:opacity-80 relative z-10">
        <div className="p-2.5 bg-emerald-500/20 rounded-xl border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
          <LayoutDashboard className="w-7 h-7 text-emerald-400" />
        </div>
        <span className="text-4xl font-extrabold tracking-tight text-white">
          CrossX
        </span>
      </div>

      <Card className="w-full max-w-md bg-white/[0.02] backdrop-blur-3xl border-white/5 rounded-[2rem] shadow-2xl relative z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 via-teal-500 to-indigo-500" />

        <CardHeader className="space-y-2 pb-6 pt-10 text-center">
          <CardTitle className="text-3xl font-extrabold tracking-tight text-white flex items-center justify-center gap-2">
            Login{" "}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 px-8">
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-white/10"></div>
            <span className="flex-shrink-0 mx-4 text-xs uppercase text-slate-500 font-bold tracking-wider">
              sign in with email password
            </span>
            <div className="flex-grow border-t border-white/10"></div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pb-2">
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
                  placeholder="mrinmoy@example.com"
                  {...register("email")}
                  className={`pl-11 bg-black/20 text-white placeholder:text-slate-600 h-12 rounded-xl focus-visible:ring-offset-0 transition-all ${errors.email ? "border-rose-500 focus-visible:border-rose-500 focus-visible:ring-rose-500/20" : "border-white/10 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/20"}`}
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

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <Label
                  htmlFor="password"
                  className={`font-medium ${errors.password ? "text-rose-400" : "text-slate-300"}`}
                >
                  Password
                </Label>
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  {...register("password")}
                  className={`pl-11 bg-black/20 text-white h-12 rounded-xl focus-visible:ring-offset-0 transition-all ${errors.password ? "border-rose-500 focus-visible:border-rose-500 focus-visible:ring-rose-500/20" : "border-white/10 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/20"}`}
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

            {authError && (
              <div className="p-3 mt-2 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-2 text-rose-400 text-sm font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                {authError}
              </div>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold h-12 rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] group mt-6"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="flex justify-center border-t border-white/5 pt-6 pb-8 bg-black/20">
          <p className="text-sm text-slate-400">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-emerald-400 hover:text-emerald-300 font-bold hover:underline underline-offset-4 transition-all"
            >
              Create one now
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default LoginPage;
