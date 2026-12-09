"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, KeyRound, Loader2 } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import {
  AUTH_INPUT_CLASS,
  AuthSplitShell,
} from "@/components/auth/auth-split-shell";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const emailInputRef = useRef<HTMLInputElement>(null);

  const supabase = createClient();

  const validateEmailValue = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return "Please enter your email address.";
    if (!EMAIL_PATTERN.test(trimmed)) {
      return "Enter an email address in the format name@company.com.";
    }
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const validationMsg = validateEmailValue(email);
    if (validationMsg) {
      setEmailError(validationMsg);
      emailInputRef.current?.focus();
      return;
    }

    setEmailError("");
    setIsLoading(true);

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        // The recovery link lands on /auth/callback, which exchanges the code
        // for a session and then forwards to the password update form.
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      }
    );

    setIsLoading(false);

    if (resetError) {
      setError(resetError.message);
      return;
    }

    // Always report success: revealing whether an address is registered would
    // let anyone enumerate customer accounts.
    setIsSubmitted(true);
  };

  return (
      <AuthSplitShell
        switchPrompt="Remembered your password?"
        switchLabel="Login"
        switchHref="/login"
        headerIcon={<KeyRound className="w-5 h-5" />}
        title="Reset password"
        subtitle="Enter your registered work email to receive reset instructions."
        showcaseHeadingLine1="Secure Access &"
        showcaseHeadingLine2="Workspace Recovery"
        showcaseDescription="Restore access to your API gateway routes, token policies, and billing controls with encrypted single-use recovery links."
        showcaseActiveTask="Generating single-use PKCE recovery token and auditing session security"
      >
        {isSubmitted ? (
          <div role="status" className="text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-base font-semibold text-[#0F172A]">
                Check your inbox
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                We sent password recovery instructions to{" "}
                <span className="font-semibold text-[#0F172A]">{email.trim()}</span>.
                Check your spam folder if it doesn&apos;t arrive within 2 minutes.
              </p>
            </div>

            <div className="pt-2 space-y-2.5">
              <Link
                href="/login"
                className="w-full h-11 rounded-xl bg-[#111111] hover:bg-black text-white text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Login</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setError("");
                  setEmailError("");
                }}
                className="w-full h-10 rounded-xl bg-white border border-slate-200/90 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                Use a different email
              </button>
            </div>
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

                    <form onSubmit={handleSubmit} method="post" noValidate className="space-y-3">
                      <div>
                        <label
                          htmlFor="resetEmail"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Work email
                        </label>
                        <input
                          ref={emailInputRef}
                          id="resetEmail"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="send"
                          placeholder="name@company.com"
                          value={email}
                          onChange={(e) => {
                            const next = e.target.value;
                            setEmail(next);
                            if (emailError && !validateEmailValue(next)) {
                              setEmailError("");
                            }
                          }}
                          onBlur={() => {
                            if (email.trim()) {
                              setEmailError(validateEmailValue(email));
                            }
                          }}
                          aria-invalid={emailError ? "true" : "false"}
                          aria-describedby={emailError ? "resetEmail-error" : undefined}
                          required
                          className={`${AUTH_INPUT_CLASS} ${emailError ? "border-rose-400 bg-rose-50/60 focus:border-rose-500 focus:ring-rose-500/15" : ""
                            }`}
                        />
                        {emailError && (
                          <p id="resetEmail-error" className="mt-1.5 text-xs font-medium text-rose-600">
                            {emailError}
                          </p>
                        )}
                      </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 rounded-xl bg-[#111111] hover:bg-black disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending instructions...</span>
                </>
              ) : (
                <>
                  <span>Send Reset Instructions</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="pt-2 text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F172A] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to sign in</span>
              </Link>
            </div>
          </form>
      </>
      )}
    </AuthSplitShell>
  );
}
