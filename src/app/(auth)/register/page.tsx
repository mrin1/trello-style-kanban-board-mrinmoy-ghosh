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
import {
  UserPlus,
  Mail,
  Lock,
  LayoutDashboard,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { RegisterFormData } from "@/types/validation";
import { registerSchema } from "@/services/validation/validation";

import { toast } from "sonner";

function RegisterPage() {
  const router = useRouter();

  const signUp = useAuthStore((state) => state.signUp);

  const [authError, setAuthError] = useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setAuthError("");

    const result = await signUp({
      email: data.email,
      password: data.password,
      name: data.name,
    });

    if (!result.success) {
      setAuthError(result.error || "Failed to create account.");
      return;
    }

    toast.success("Account created successfully!");

    router.push("/");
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
          <div className="mx-auto w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20 mb-2">
            <UserPlus className="w-7 h-7 text-emerald-400" />
          </div>
          <CardTitle className="text-3xl font-extrabold tracking-tight text-white">
            Register
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 px-8">
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-white/10"></div>
            <span className="flex-shrink-0 mx-4 text-xs uppercase text-slate-500 font-bold tracking-wider">
              continue with email password
            </span>
            <div className="flex-grow border-t border-white/10"></div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pb-2">
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className={`ml-1 font-medium ${errors.name ? "text-rose-400" : "text-slate-300"}`}
              >
                Full Name
              </Label>
              <div className="relative">
                <Input
                  id="name"
                  placeholder="Mrinmoy Ghosh"
                  {...register("name")}
                  className={`pl-11 bg-black/20 text-white placeholder:text-slate-600 h-12 rounded-xl focus-visible:ring-offset-0 transition-all ${errors.name ? "border-rose-500 focus-visible:border-rose-500 focus-visible:ring-rose-500/20" : "border-white/10 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/20"}`}
                />
                <UserPlus
                  className={`absolute left-3.5 top-3.5 h-5 w-5 ${errors.name ? "text-rose-400" : "text-slate-500"}`}
                />
              </div>
              {errors.name && (
                <p className="text-rose-400 text-xs ml-1 mt-1 font-medium">
                  {errors.name.message}
                </p>
              )}
            </div>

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
              <Label
                htmlFor="password"
                className={`ml-1 font-medium ${errors.password ? "text-rose-400" : "text-slate-300"}`}
              >
                Password
              </Label>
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
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold h-12 rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] group mt-4"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="flex justify-center border-t border-white/5 pt-6 pb-8 bg-black/20">
          <p className="text-sm text-slate-400">
            Already have an account?{" "}
            <Link
              href="/"
              className="text-emerald-400 hover:text-emerald-300 font-bold hover:underline underline-offset-4 transition-all"
            >
              Sign in here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default RegisterPage;
