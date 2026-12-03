"use client";

import React, { useState } from "react";
import { Loader2, User } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import {
  AUTH_INPUT_CLASS,
  AuthPasswordInput,
  AuthSplitShell,
} from "@/components/auth/auth-split-shell";

export default function SignupPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const supabase = createClient();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!fullName || !email || !password || !confirmPassword) {
      setError("Please fill in all required fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (!acceptTerms) {
      setError("You must accept the terms of service to proceed.");
      return;
    }

    setIsLoading(true);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        // Copied into profiles by handle_new_user trigger so it stays server-trusted.
        data: { full_name: fullName.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
      },
    });

    setIsLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (data.user && data.user.identities && data.user.identities.length === 0) {
      setError("An account with this email already exists. Try signing in instead.");
      return;
    }

    if (data.session) {
      window.location.assign("/dashboard");
      return;
    }

    setNotice(
      `We sent a verification link to ${email.trim()}. Confirm your email to activate your account.`
    );
  };

  return (
    <AuthSplitShell
      switchPrompt="Already have an account?"
      switchLabel="Login"
      switchHref="/login"
      headerIcon={<User className="w-5 h-5" />}
      title="Create your account"
      subtitle="Get started with Nexora AI in minutes."
      showcaseHeadingLine1="Build, Deploy & Manage"
      showcaseHeadingLine2="Enterprise AI Infrastructure"
      showcaseDescription="Manage every AI gateway route, token quota, and billing workflow from one intelligent platform built for modern teams."
      showcaseActiveTask="Allocating scoped SHA-256 credentials and semantic vector cache pools"
    >
      {notice && (
        <div
          role="status"
          className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800"
        >
          {notice}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSignup} className="space-y-3">
        <div>
          <label htmlFor="fullName" className="sr-only">
            Full name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <AuthPasswordInput
          id="password"
          label="Create password"
          placeholder="Create password (min 8 chars)"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
          showPassword={showPassword}
          onTogglePassword={() => setShowPassword((prev) => !prev)}
        />

        <AuthPasswordInput
          id="confirmPassword"
          label="Confirm password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          autoComplete="new-password"
          showPassword={showPassword}
        />

        <div className="pt-1 pb-1">
          <label className="flex items-start gap-2.5 text-[11px] font-medium text-slate-500 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="rounded border-slate-300 text-[#111111] focus:ring-slate-900/20 mt-0.5"
            />
            <span>
              I agree to the{" "}
              <span className="text-[#0F172A] underline">Terms of Service</span> and{" "}
              <span className="text-[#0F172A] underline">Privacy Policy</span>.
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 rounded-xl bg-[#111111] hover:bg-black disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{isLoading ? "Creating account..." : "Sign up with Email"}</span>
        </button>
      </form>
    </AuthSplitShell>
  );
}
