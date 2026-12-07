"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { Modal } from "@/components/ui/modal";
import { AlertCircle, AlertTriangle, Check, Copy, Key, Loader2 } from "lucide-react";
import { ApiKey } from "@/types";

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKeyCreated: (newKey: ApiKey) => void;
}

const PERMISSION_SCOPES = [
  { id: "read", label: "Read telemetry" },
  { id: "models:chat", label: "Chat completions" },
  { id: "models:embeddings", label: "Vector embeddings" },
  { id: "models:video", label: "Veo video generation" },
];

export function ApiKeyModal({ isOpen, onClose, onKeyCreated }: ApiKeyModalProps) {
  const [step, setStep] = useState<"configure" | "reveal">("configure");
  const [name, setName] = useState("");
  const [rateLimit, setRateLimit] = useState("1000");
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([
    "read",
    "models:chat",
    "models:embeddings",
  ]);
  const [generatedSecret, setGeneratedSecret] = useState("");
  const [copied, setCopied] = useState(false);
  const [hasConfirmedSaved, setHasConfirmedSaved] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [billingRedirect, setBillingRedirect] = useState<string | null>(null);

  const keyNameId = useId();
  const rateLimitId = useId();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setError("");
    setBillingRedirect(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          rateLimitRpm: parseInt(rateLimit, 10) || 1000,
          permissions: selectedPermissions,
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.key) {
        setError(payload.error || "Failed to generate API key.");
        if (typeof payload.redirectTo === "string") {
          setBillingRedirect(payload.redirectTo);
        }
        return;
      }

      setGeneratedSecret(payload.key.fullSecret);
      setStep("reveal");
      onKeyCreated(payload.key);
    } catch {
      setError("Network error while creating API key.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedSecret);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFinish = () => {
    setStep("configure");
    setName("");
    setGeneratedSecret("");
    setCopied(false);
    setHasConfirmedSaved(false);
    setError("");
    setBillingRedirect(null);
    onClose();
  };

  const togglePermission = (perm: string) => {
    setSelectedPermissions((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    );
  };

  return (
    <Modal
      variant="portal"
      isOpen={isOpen}
      onClose={handleFinish}
      title={step === "configure" ? "Create New API Key" : "Save Secret API Key"}
      description={
        step === "configure"
          ? "Configure a workspace credential with scoped endpoints and rate limits."
          : "Copy your secret key now. For security, this token will only be shown once."
      }
    >
      {step === "configure" ? (
        <form onSubmit={handleGenerate} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs text-rose-700">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <div className="space-y-1.5">
                <span className="block">{error}</span>
                {billingRedirect && (
                  <Link
                    href={billingRedirect}
                    onClick={handleFinish}
                    className="inline-flex items-center font-semibold text-[#E35D3E] hover:underline"
                  >
                    Go to Billing &amp; Quotas →
                  </Link>
                )}
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor={keyNameId}
              className="block text-xs font-semibold text-slate-700"
            >
              Key Name
            </label>
            <input
              id={keyNameId}
              type="text"
              placeholder="e.g. Production Ingress Microservice"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
              className="w-full h-10 rounded-xl bg-[#F7F7FA] border border-slate-200/90 px-3.5 text-xs font-medium text-[#111111] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#E35D3E] focus:ring-2 focus:ring-[#E35D3E]/15 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor={rateLimitId}
              className="block text-xs font-semibold text-slate-700"
            >
              Rate Limit Ceiling (RPM)
            </label>
            <select
              id={rateLimitId}
              value={rateLimit}
              onChange={(e) => setRateLimit(e.target.value)}
              className="w-full h-10 rounded-xl bg-[#F7F7FA] border border-slate-200/90 px-3.5 text-xs font-medium text-[#111111] focus:bg-white focus:outline-none focus:border-[#E35D3E] focus:ring-2 focus:ring-[#E35D3E]/15 transition-all"
            >
              <option value="300">300 Requests / min (Testing)</option>
              <option value="600">600 Requests / min (Standard)</option>
              <option value="1000">1,000 Requests / min (Production)</option>
              <option value="1500">1,500 Requests / min (High throughput)</option>
              <option value="3000">3,000 Requests / min (Enterprise)</option>
            </select>
          </div>

          <div className="space-y-2 pt-0.5">
            <span className="block text-xs font-semibold text-slate-700">
              Authorized Scopes &amp; Endpoints
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {PERMISSION_SCOPES.map((scope) => {
                const active = selectedPermissions.includes(scope.id);
                return (
                  <label
                    key={scope.id}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer select-none transition-colors text-xs ${active
                        ? "border-[#E35D3E]/40 bg-[#FFF5F2] text-[#111111]"
                        : "border-slate-200/80 bg-[#F7F7FA] text-slate-600 hover:bg-slate-100/70"
                      }`}
                  >
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => togglePermission(scope.id)}
                      className="accent-[#E35D3E] rounded cursor-pointer"
                    />
                    <span className="font-medium">{scope.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handleFinish}
              className="rounded-full border border-slate-200 bg-white hover:bg-[#F7F7FA] px-4 py-2 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E35D3E] hover:bg-[#cc4b2d] disabled:opacity-60 px-5 py-2 text-xs font-semibold text-white shadow-sm shadow-[#E35D3E]/25 transition-colors cursor-pointer"
            >
              {isSubmitting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Key className="w-3.5 h-3.5" />
              )}
              <span>{isSubmitting ? "Creating..." : "Create API Key"}</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-amber-900 text-xs">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <span className="font-semibold block text-amber-950">
                Store this secret in a secure vault
              </span>
              You will not be able to view this full token again. If lost, revoke it and generate a new credential.
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-700">
              Generated API Secret Key
            </span>
            <div className="flex items-center gap-2">
              <div className="px-3.5 py-2.5 rounded-xl bg-[#F7F7FA] border border-slate-200 text-xs font-mono font-semibold text-[#111111] flex-1 overflow-x-auto select-all">
                {generatedSecret}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 shrink-0 h-10 px-4 rounded-full text-xs font-semibold transition-colors cursor-pointer ${copied
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-[#111111] hover:bg-slate-800 text-white"
                  }`}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2.5 pt-1 text-xs text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={hasConfirmedSaved}
              onChange={(e) => setHasConfirmedSaved(e.target.checked)}
              className="accent-[#E35D3E] cursor-pointer"
            />
            <span className="font-medium">
              I have copied and saved this secret key securely.
            </span>
          </label>

          <div className="flex items-center justify-end pt-4 border-t border-slate-100">
            <button
              type="button"
              disabled={!hasConfirmedSaved}
              onClick={handleFinish}
              className="rounded-full bg-[#E35D3E] hover:bg-[#cc4b2d] disabled:opacity-40 disabled:cursor-not-allowed px-5 py-2 text-xs font-semibold text-white shadow-sm shadow-[#E35D3E]/25 transition-colors cursor-pointer"
            >
              Done &amp; Close
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
