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

const registerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  investorType: z.enum(["investor", "consultant"]),
  mobile: z
    .string()
    .min(7, "Enter a valid mobile number")
    .regex(/^[0-9()+\-\s]+$/, "Invalid characters in mobile number"),
  email: z.string().min(1, "Email is required").email("Invalid email"),
  otp: z
    .string()
    .min(6, "OTP must be 6 digits")
    .max(6, "OTP must be 6 digits")
});

type RegisterForm = z.infer<typeof registerSchema>;

const Page: React.FC = () => {
  const [otpSent, setOtpSent] = React.useState(false);
  const [isSendingOtp, setIsSendingOtp] = React.useState(false);

  const {
    control,
    handleSubmit,
    getValues,
    trigger,
    formState: { isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      investorType: "investor",
      mobile: "",
      email: "",
      otp: "",
    },
  });

  const handleSendOtp = async () => {
    // Validate main fields before sending OTP
    const isValid = await trigger(["name", "email", "mobile", "investorType"]);
    if (!isValid) return;

    setIsSendingOtp(true);
    // Simulate sending OTP
    console.log("Sending OTP to:", getValues("email"));
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setOtpSent(true);
    setIsSendingOtp(false);
  };

  const onSubmit = async (data: RegisterForm) => {
    if (!otpSent) {
      await handleSendOtp();
      return;
    }
    console.log("Registering with OTP:", data);
    // TODO: Send registration request with OTP
    await new Promise((resolve) => setTimeout(resolve, 1500));
  };

  return (
    <div className="layout-py bg-slate-50 min-h-dvh">
      <div className="layout-px">
        <div className="w-full max-w-md sm:max-w-3xl mx-auto space-y-6 bg-white border border-black/5 p-5 py-8 sm:p-10 rounded-3xl">
          <AuthHeader
            title="Welcome to Talkfever!"
            description={otpSent ? "Verify your account with the 6-digit OTP" : "Sign up with OTP to create your investor account"}
          />

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid gap-4 sm:gap-5 md:gap-6 sm:grid-cols-2"
          >
            <ReusableFormField
              name="name"
              control={control}
              label="Name"
              variant="input"
              type="text"
              placeholder="Enter your Name"
              required
              disabled={otpSent || isSubmitting || isSendingOtp}
            />

            <ReusableFormField
              name="investorType"
              control={control}
              label="Investor Type"
              variant="select"
              options={[
                { value: "investor", label: "Investor" },
                { value: "consultant", label: "Consultant" },
              ]}
              disabled={otpSent || isSubmitting || isSendingOtp}
            />

            <ReusableFormField
              name="mobile"
              control={control}
              label="Mobile No."
              variant="input"
              type="text"
              placeholder="Enter Your Mobile No."
              required
              disabled={otpSent || isSubmitting || isSendingOtp}
            />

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
              <div className="sm:col-span-2 animate-in fade-in slide-in-from-top-2 duration-500">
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

            <div className="sm:col-span-2 flex flex-col items-center gap-4 mt-4">
              <Button
                type={otpSent ? "submit" : "button"}
                onClick={otpSent ? undefined : handleSendOtp}
                className="w-full bg-primary-blue hover:bg-primary-blue-dark h-11 flex items-center justify-center max-w-xs mx-auto rounded-full"
                disabled={isSubmitting || isSendingOtp}
              >
                {isSendingOtp ? (
                  <>
                    <Loader className="animate-spin -ml-2 mr-2 h-4 w-4 text-white" />
                    Sending OTP...
                  </>
                ) : isSubmitting ? (
                  "Creating..."
                ) : (
                  otpSent ? "Create account" : "Send OTP"
                )}
              </Button>

              <div className="relative flex items-center justify-center gap-4 py-2 w-full max-w-xs">
                <div className="h-px bg-slate-200 grow" />
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">or</span>
                <div className="h-px bg-slate-200 grow" />
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full h-11 flex items-center justify-center gap-3 max-w-xs mx-auto rounded-full border-slate-200 hover:bg-slate-50 transition-colors"
                onClick={() => console.log("Google Join")}
              >
                <FcGoogle className="size-5" />
                <span className="text-sm font-medium text-slate-700">Register with Google</span>
              </Button>

              {otpSent && (
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="text-xs text-primary-blue hover:underline"
                >
                  Edit information?
                </button>
              )}
            </div>
          </form>

          <div className="mt-4 text-center text-sm">
            <p className="text-slate-600">
              Already have an account?{" "}
              <Link
                href="/login"
                prefetch={false}
                className="text-primary-blue font-medium"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Page;
