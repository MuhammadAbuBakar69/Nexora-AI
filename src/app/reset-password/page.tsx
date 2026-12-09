"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import {
  AuthPasswordInput,
  AuthSplitShell,
} from "@/components/auth/auth-split-shell";

/**
 * Password update form reached from the recovery email.
 * The /auth/callback route exchanges the recovery code for a short-lived
 * session first, so updateUser() here always runs against a real session.
 */
export default function ResetPasswordPage() {
  const supabase = createClient();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [hasSession, setHasSession] = useState(false);
  const [error, setError] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      setHasSession(Boolean(data.user));
      setIsChecking(false);
    });
    return () => {
      active = false;
    };
  }, [supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setIsLoading(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setIsDone(true);
    setTimeout(() => {
      window.location.assign("/dashboard");
    }, 1200);
  };

  return (
              <AuthSplitShell
                switchPrompt="Back to sign in?"
                switchLabel="Login"
                switchHref="/login"
                headerIcon={<ShieldCheck className="w-5 h-5" />}
                title="Set a new password"
                subtitle="Choose a new password for your Nexora AI workspace."
                showcaseHeadingLine1="Protected Keys &"
                showcaseHeadingLine2="Zero-Trust Sessions"
                showcaseDescription="Updating your password rotates active session credentials and safeguards organization API keys and billing settings."
                showcaseActiveTask="Rotating encrypted HTTP-only session tokens across edge regions"
              >
                {isChecking ? (
                  <div role="status" className="py-8 flex flex-col items-center justify-center gap-3 text-center">
                    <Loader2 className="w-5 h-5 animate-spin text-slate-500" />
                    <p className="text-xs font-medium text-slate-500">
                      Verifying your recovery link…
                    </p>
                  </div>
                ) : isDone ? (
        <div role="status" className="text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-[#0F172A]">
              Password updated
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Taking you to your workspace…
            </p>
          </div>
        </div>
      ) : !hasSession ? (
        <div role="alert" className="text-center space-y-4">
          <div className="space-y-1.5">
            <h2 className="text-base font-semibold text-[#0F172A]">
              This link has expired
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Recovery links can only be used once and expire quickly.
            </p>
          </div>
          <Link
            href="/forgot-password"
            className="w-full h-11 rounded-xl bg-[#111111] hover:bg-black text-white text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <span>Request a new link</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <>
          {error && (
            <div
              role="alert"
              className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} method="post" className="space-y-3">
            <p className="text-[11px] font-medium text-slate-500">
              Use at least 8 characters for your new password.
            </p>

            <AuthPasswordInput
              id="newPassword"
              label="New password"
              placeholder="New password (min. 8 characters)"
              value={password}
              onChange={(val) => {
                setPassword(val);
                if (error) setError("");
              }}
              autoComplete="new-password"
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword((prev) => !prev)}
            />

            <AuthPasswordInput
              id="confirmNewPassword"
              label="Confirm new password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(val) => {
                setConfirmPassword(val);
                if (error) setError("");
              }}
              autoComplete="new-password"
              showPassword={showPassword}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 rounded-xl bg-[#111111] hover:bg-black disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Updating password...</span>
                </>
              ) : (
                <>
                  <span>Update Password</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
            </>
          )}
        </AuthSplitShell>
        );
}
