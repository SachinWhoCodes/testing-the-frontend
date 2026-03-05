"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Loader } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { ReusableFormField } from "@/components/ui/reusable-form-field";
import AuthHeader from "../_components/AuthHeader";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  otp: z
    .string()
    .min(6, "OTP must be 6 digits")
    .max(6, "OTP must be 6 digits")
});

type LoginFormData = z.infer<typeof loginSchema>;

const Page = () => {
  const [otpSent, setOtpSent] = React.useState(false);
  const [isSendingOtp, setIsSendingOtp] = React.useState(false);

  const {
    control,
    handleSubmit,
    getValues,
    setError,
    formState: { isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      otp: "",
    },
  });

  const handleSendOtp = async () => {
    const email = getValues("email");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("email", { message: "Please enter a valid email address" });
      return;
    }

    setIsSendingOtp(true);
    // Simulate sending OTP
    console.log("Sending OTP to:", email);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setOtpSent(true);
    setIsSendingOtp(false);
  };

  const onSubmit = async (data: LoginFormData) => {
    if (!otpSent) {
      await handleSendOtp();
      return;
    }
    // Simulate API call for verification
    console.log("Login attempt with OTP:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // Implementation for login logic here
  };

  return (
    <div className="layout-py bg-slate-50 min-h-dvh">
      <div className="layout-px">
        <div className="w-full max-w-sm sm:max-w-lg mx-auto space-y-6 bg-white border border-black/5 p-5 py-8 sm:p-12 rounded-3xl">
          <AuthHeader
            title="Welcome back!"
            description={otpSent ? "Enter the 6-digit OTP sent to your email" : "Sign in with your email and OTP"}
          />

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 sm:space-y-5 md:space-y-6"
          >
            <ReusableFormField
              name="email"
              control={control}
              label="Email"
              variant="input"
              type="email"
              placeholder="Enter your email"
              required
              disabled={otpSent || isSubmitting || isSendingOtp}
            />

            {otpSent && (
              <div className="mb-10 animate-in fade-in slide-in-from-top-2 duration-500">
                <ReusableFormField
                  name="otp"
                  control={control}
                  label="6-Digit OTP"
                  variant="input"
                  type="text"
                  placeholder="000000"
                  required
                />
              </div>
            )}

            <Button
              type={otpSent ? "submit" : "button"}
              onClick={otpSent ? undefined : handleSendOtp}
              className="w-full bg-primary-blue hover:bg-primary-blue-dark h-11 flex items-center justify-center max-w-xs mx-auto rounded-full"
              disabled={isSubmitting || isSendingOtp}
              aria-label={otpSent ? "Sign in" : "Send OTP"}
            >
              {isSendingOtp ? (
                <>
                  <Loader className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" />
                  Sending...
                </>
              ) : isSubmitting ? (
                <>
                  <Loader className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" />
                  Verifying...
                </>
              ) : (
                otpSent ? "Sign In" : "Send OTP"
              )}
            </Button>

            <div className="relative flex items-center justify-center gap-4 py-2 max-w-xs mx-auto">
              <div className="h-px bg-slate-200 grow" />
              <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">or</span>
              <div className="h-px bg-slate-200 grow" />
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full h-11 flex items-center justify-center gap-3 max-w-xs mx-auto rounded-full border-slate-200 hover:bg-slate-50 transition-colors"
              onClick={() => console.log("Google Login")}
            >
              <FcGoogle className="size-5" />
              <span className="text-sm font-medium text-slate-700">Login with Google</span>
            </Button>

            {otpSent && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="text-xs text-primary-blue hover:underline"
                >
                  Edit email?
                </button>
              </div>
            )}
          </form>

          <div className="mt-4 text-center text-sm">
            <p className="text-slate-600">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                prefetch={false}
                className="text-primary-blue font-medium"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Page;
