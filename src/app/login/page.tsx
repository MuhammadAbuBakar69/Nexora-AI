"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, User } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import {
  AUTH_INPUT_CLASS,
  AuthPasswordInput,
  AuthSplitShell,
} from "@/components/auth/auth-split-shell";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const supabase = createClient();

  // Surface failures handed back by /auth/callback (expired or reused links).
  useEffect(() => {
    const authError = new URLSearchParams(window.location.search).get("auth_error");
    if (authError) setError(decodeURIComponent(authError));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }

    setIsLoading(true);

    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setIsLoading(false);
      setError(
        signInError.message === "Invalid login credentials"
          ? "Incorrect email or password."
          : signInError.message
      );
      return;
    }

    if (!data.user) {
      setIsLoading(false);
      setError("Sign in failed. Please try again.");
      return;
    }

    // Authorization is read from user_roles in Postgres.
    const { data: adminRole } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", data.user.id)
      .eq("role", "admin")
      .maybeSingle();

    const requested = new URLSearchParams(window.location.search).get("next");
    const destination =
      requested && requested.startsWith("/") && !requested.startsWith("//")
        ? requested
        : adminRole
          ? "/admin"
          : "/dashboard";

    // Full navigation ensures fresh auth cookies reach Server Components immediately.
    window.location.assign(destination);
  };

  return (
    <AuthSplitShell
      switchPrompt="Don't have an account?"
      switchLabel="Sign up"
      switchHref="/signup"
      headerIcon={<User className="w-5 h-5" />}
      title="Welcome back"
      subtitle="Sign in to your Nexora AI workspace."
      showcaseHeadingLine1="Govern, Route & Scale"
      showcaseHeadingLine2="Enterprise AI Infrastructure"
      showcaseDescription="Manage every AI gateway route, token quota policy, and billing rail from one unified platform built for modern teams."
      showcaseActiveTask="Verifying workspace keys and routing traffic across 32 Anycast edge PoPs"
    >
      {error && (
        <div
          role="alert"
          className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-3">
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
          label="Password"
          placeholder="Password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          showPassword={showPassword}
          onTogglePassword={() => setShowPassword((prev) => !prev)}
        />

        <div className="flex items-center justify-between pt-0.5 pb-1 text-xs">
          <span className="text-[11px] font-medium text-slate-400">
            Encrypted HTTP-only session
          </span>
          <Link
            href="/forgot-password"
            className="font-semibold text-slate-600 hover:text-[#0F172A] transition-colors"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 rounded-xl bg-[#111111] hover:bg-black disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{isLoading ? "Signing in..." : "Sign in with Email"}</span>
        </button>
      </form>
    </AuthSplitShell>
  );
}
