"use client";

import React, { useEffect, useId, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Landmark,
  Lock,
  ShieldCheck,
  X,
} from "lucide-react";

interface SadaPayCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  planName?: string;
  amountPkr: number;
  amountUsd?: number;
  tokensAllocated?: number;
  onPaymentSuccess?: (details: {
    method: string;
    transactionId: string;
    status: "pending" | "pending_verification" | "paid";
  }) => void;
}

const SADAPAY_TITLE =
  process.env.NEXT_PUBLIC_SADAPAY_ACCOUNT_TITLE?.trim() ||
  "Nexora Cloud AI Infrastructure";
const SADAPAY_ACCOUNT =
  process.env.NEXT_PUBLIC_SADAPAY_ACCOUNT_NUMBER?.trim() || "";
const SADAPAY_IBAN = process.env.NEXT_PUBLIC_SADAPAY_IBAN?.trim() || "";

/**
 * Modern minimal Inter modal for Pakistan Commercial Checkout supporting
 * Safepay 3DS, PayFast, and direct SadaPay / Raast settlement.
 */
export function SadaPayCheckoutModal({
  isOpen,
  onClose,
  planName = "Growth Tier Allocation",
  amountPkr,
  amountUsd,
  tokensAllocated,
  onPaymentSuccess,
}: SadaPayCheckoutModalProps) {
  const titleId = useId();
  const [paymentTab, setPaymentTab] = useState<"safepay" | "payfast" | "iban">("safepay");
  const [transactionRef, setTransactionRef] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [submittedTx, setSubmittedTx] = useState<{
    trackerId: string;
    referenceCode: string;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setError("");
      setIsProcessing(false);
      setSubmittedTx(null);
      setTransactionRef("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formattedPkr = `PKR ${amountPkr.toLocaleString()}`;

  const handleCopy = (field: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSafepayCheckout = async () => {
    setError("");
    setIsProcessing(true);
    try {
      const res = await fetch("/api/payments/safepay/create-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planName,
          amountPkr,
          amountUsd,
          tokensAllocated,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.checkoutUrl) {
        setError(data.error || "Could not start Safepay checkout session.");
        return;
      }

      window.location.assign(data.checkoutUrl);
    } catch {
      setError("Network error connecting to Safepay checkout.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePayfastCheckout = async () => {
    setError("");
    setIsProcessing(true);
    try {
      const res = await fetch("/api/payments/payfast/create-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planName,
          amountPkr,
          amountUsd,
          tokensAllocated,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.actionUrl || !data.fields) {
        setError(data.error || "Could not start PayFast checkout session.");
        return;
      }

      const form = document.createElement("form");
      form.method = "POST";
      form.action = data.actionUrl;
      Object.entries(data.fields as Record<string, string>).forEach(([key, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });
      document.body.appendChild(form);
      form.submit();
    } catch {
      setError("Network error connecting to PayFast checkout.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSubmitRaastTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsProcessing(true);

    try {
      const res = await fetch("/api/payments/sadapay/submit-transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planName,
          amountPkr,
          amountUsd,
          tokensAllocated,
          referenceCode: transactionRef.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.transaction) {
        setError(data.error || "Failed to record SadaPay / Raast transfer.");
        return;
      }

      setSubmittedTx({
        trackerId: data.transaction.tracker_id,
        referenceCode: data.transaction.reference_code,
      });

      if (onPaymentSuccess) {
        onPaymentSuccess({
          method: "SadaPay / Raast Direct Transfer",
          transactionId: data.transaction.tracker_id,
          status: "pending_verification",
        });
      }
    } catch {
      setError("Network error while submitting transfer reference.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
                <MotionConfig reducedMotion="user">
                  <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby={titleId}
                    onClick={(e) => {
                      if (e.target === e.currentTarget) onClose();
                    }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/45 backdrop-blur-sm overscroll-contain font-sans"
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.97, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="relative w-full max-w-xl rounded-3xl bg-white border border-slate-200/90 shadow-[0_28px_70px_-18px_rgba(15,23,42,0.28)] overflow-hidden max-h-[92vh] flex flex-col"
                    >
                      {/* Modal Header */}
                      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-white">
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-2xl bg-[#02AAB0]/10 border border-[#02AAB0]/20 text-[#02AAB0] flex items-center justify-center font-extrabold text-xs tracking-tight shrink-0">
                            PK
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3
                                id={titleId}
                                className="text-base font-extrabold tracking-tight text-[#0F172A]"
                              >
                                Pakistan Commercial Checkout
                              </h3>
                              <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                                PKR Settlement
                              </span>
                            </div>
                            <p className="text-xs font-medium text-slate-500 mt-0.5">
                              Safepay • PayFast • SadaPay / Raast Direct Settlement
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={onClose}
                          aria-label="Close checkout"
                          className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                            {/* Body */}
                            <div className="p-6 overflow-y-auto overscroll-contain flex-1 space-y-5">
                              {submittedTx ? (
                                <div className="py-6 text-center space-y-5">
                                  <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
                                    <Clock className="w-7 h-7" />
                                  </div>
                                    <div className="space-y-2">
                                      <h4 className="text-lg font-extrabold tracking-tight text-[#0F172A]">
                                        Transfer Submitted for Verification
                                      </h4>
                                      <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                                        Your SadaPay / Raast transfer of{" "}
                                        <strong className="text-[#0F172A] tabular-nums">{formattedPkr}</strong>{" "}
                                        has been recorded. Once verified by an administrator, your workspace quota will activate automatically.
                                      </p>
                                    </div>
                                          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 max-w-sm mx-auto text-left text-xs space-y-2.5">
                                            <div className="flex justify-between gap-3">
                                              <span className="text-slate-500">Allocation</span>
                                              <span className="font-bold text-[#0F172A]">{planName}</span>
                                            </div>
                                            <div className="flex justify-between gap-3">
                                              <span className="text-slate-500">Tracker ID</span>
                                              <span className="font-mono font-semibold text-[#0F172A]">
                                                {submittedTx.trackerId}
                                              </span>
                                            </div>
                                            <div className="flex justify-between gap-3">
                                              <span className="text-slate-500">TRX Reference</span>
                                              <span className="font-mono font-bold text-[#02AAB0]">
                                                {submittedTx.referenceCode}
                                              </span>
                                            </div>
                                            <div className="flex justify-between gap-3">
                                              <span className="text-slate-500">Status</span>
                                              <span className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                                                Pending Verification
                                              </span>
                                            </div>
                                          </div>
                                        <button
                                          type="button"
                                          onClick={onClose}
                                          className="inline-flex items-center justify-center rounded-full bg-[#111111] hover:bg-slate-800 text-white text-xs font-bold px-7 py-3 transition-colors cursor-pointer"
                                        >
                                          Return to Billing
                                        </button>
                                      </div>
                                                ) : (
                                                <>
                                                  {/* Order Summary Card */}
                                                  <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                                                    <div>
                                                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                                                        Allocation Target
                                                      </span>
                                                      <span className="text-sm font-bold text-[#0F172A]">{planName}</span>
                                                    </div>
                                                    <div className="sm:text-right">
                                                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                                                        Total Amount Payable
                                                      </span>
                                                      <div className="flex items-baseline gap-2 sm:justify-end">
                                                        <span className="text-2xl font-extrabold tracking-tight text-[#0F172A] tabular-nums">
                                                          {formattedPkr}
                                                        </span>
                                                        {amountUsd ? (
                                                          <span className="text-xs font-medium text-slate-500 tabular-nums">
                                                            (≈ ${amountUsd.toFixed(2)} USD)
                                                          </span>
                                                        ) : null}
                                                      </div>
                                                    </div>
                                                  </div>

                                                        {error && (
                                                          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700 flex items-start gap-2.5">
                                                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                                            <span>{error}</span>
                                                          </div>
                                                        )}

                                                          {/* Pill Rail Switcher */}
                <div className="grid grid-cols-3 rounded-full border border-slate-200 bg-slate-100/80 p-1 text-xs gap-1">
                                                          <button
                                                            type="button"
                                                            onClick={() => {
                                                              setError("");
                                                              setPaymentTab("safepay");
                                                            }}
                                                            className={`py-2 px-3 rounded-full font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${paymentTab === "safepay"
                                                                ? "bg-white text-[#0F172A] shadow-xs border border-slate-200/80 font-bold"
                                                                : "text-slate-600 hover:text-[#0F172A]"
                                                              }`}
                                                          >
                                                          <CreditCard className="w-3.5 h-3.5 text-[#02AAB0] shrink-0" />
                                                          <span>Safepay</span>
                                                        </button>
                                                        <button
                                                          type="button"
                                                          onClick={() => {
                                                            setError("");
                                                            setPaymentTab("payfast");
                                                          }}
                                                          className={`py-2 px-3 rounded-full font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${paymentTab === "payfast"
                                                              ? "bg-white text-[#0F172A] shadow-xs border border-slate-200/80 font-bold"
                                                              : "text-slate-600 hover:text-[#0F172A]"
                                                            }`}
                                                        >
                                                          <Landmark className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                                                          <span>PayFast</span>
                                                        </button>
                                                        <button
                                                          type="button"
                                                          onClick={() => {
                                                            setError("");
                                                            setPaymentTab("iban");
                                                          }}
                                                          className={`py-2 px-3 rounded-full font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${paymentTab === "iban"
                                                              ? "bg-white text-[#0F172A] shadow-xs border border-slate-200/80 font-bold"
                                                              : "text-slate-600 hover:text-[#0F172A]"
                                                            }`}
                                                        >
                                                          <Building2 className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                                                          <span className="truncate">SadaPay / Raast</span>
                                                        </button>
                                                      </div>

                                                              {paymentTab === "safepay" && (
                                                                <div className="space-y-4">
                                                                  <div className="p-5 rounded-2xl bg-[#FAFBFF] border border-slate-200/80 space-y-2.5">
                                                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                                                      <span className="text-sm font-bold text-[#0F172A]">
                                                                        Safepay Hosted 3D-Secure Checkout
                                                                      </span>
                                                                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                                                        PCI-DSS Hosted
                                                                      </span>
                                                                    </div>
                                                                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                                                                      Pay securely using your{" "}
                                                                      <strong className="text-slate-900">SadaPay Mastercard</strong>,
                                                                      Visa/Mastercard debit or credit card, mobile wallets, or Raast via Safepay. Card numbers are entered exclusively on Safepay&apos;s encrypted checkout page—never stored on Nexora servers.
                                                                    </p>
                                                                  </div>

                                                                      <button
                                                                        type="button"
                                                                        onClick={handleSafepayCheckout}
                                                                        disabled={isProcessing}
                                                                        className="group relative overflow-hidden w-full h-12 rounded-full text-sm font-bold bg-[#02AAB0] hover:bg-[#009499] disabled:opacity-60 text-white shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                                                                      >
                                                                        {isProcessing ? (
                                                                          <span>Creating Safepay Checkout Session...</span>
                                                                        ) : (
                                                                          <>
                                                                            <Lock className="w-4 h-4 shrink-0" />
                                                                            <span className="tabular-nums">
                                                                              Continue to Safepay ({formattedPkr})
                                                                            </span>
                                                                            <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                                                                          </>
                                                                        )}
                                                                      </button>
                                                                    </div>
                )}

                                                                {paymentTab === "payfast" && (
                                                                  <div className="space-y-4">
                                                                    <div className="p-5 rounded-2xl bg-[#FAFBFF] border border-slate-200/80 space-y-2.5">
                                                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                                                        <span className="text-sm font-bold text-[#0F172A]">
                                                                          PayFast (SBP Licensed PSO/PSP)
                                                                        </span>
                                                                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                                                                          Multi-Rail
                                                                        </span>
                                                                      </div>
                                                                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                                                                          Supports <strong className="text-slate-900">PayPak / Visa / Mastercard</strong>{" "}
                                                                          (including SadaPay cards),{" "}
                                                                          <strong className="text-slate-900">1Link bank accounts</strong>,{" "}
                                                                          <strong className="text-slate-900">JazzCash</strong>,{" "}
                                                                          <strong className="text-slate-900">Easypaisa</strong>, and{" "}
                                                                          <strong className="text-slate-900">Raast P2M</strong> via PayFast&apos;s hosted gateway.
                                                                        </p>
                                                                      </div>

                    <button
                                                                        type="button"
                                                                        onClick={handlePayfastCheckout}
                                                                        disabled={isProcessing}
                                                                        className="group w-full h-12 rounded-full text-sm font-bold bg-[#111111] hover:bg-slate-800 disabled:opacity-60 text-white shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                                                                      >
                                                                        {isProcessing ? (
                        <span>Initializing PayFast Token...</span>
                                                                        ) : (
                                                                            <>
                                                                              <Lock className="w-4 h-4 shrink-0" />
                                                                              <span className="tabular-nums">
                                                                                Continue to PayFast ({formattedPkr})
                                                                              </span>
                                                                              <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                                                                            </>
                      )}
                                                                          </button>
                  </div>
                )}

                                                                      {paymentTab === "iban" && (
                                                                        <div className="space-y-4">
                                                                          <div className="p-5 rounded-2xl bg-[#FAFBFF] border border-slate-200/80 space-y-3 text-xs">
                                                                            <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/70">
                                                                              <span className="text-slate-500 font-medium">
                                                                                Merchant Account Title
                                                                              </span>
                                                                              <span className="font-bold text-[#0F172A]">{SADAPAY_TITLE}</span>
                                                                            </div>

                                                                            {SADAPAY_ACCOUNT || SADAPAY_IBAN ? (
                                                                              <>
                                                                                {SADAPAY_ACCOUNT && (
                                                                                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/70 gap-3">
                                                                                    <div>
                                                                                      <span className="text-slate-500 font-medium block mb-0.5">
                                                                                        SadaPay Account Number
                                                                                      </span>
                                                                                      <span className="font-bold text-[#0F172A] font-mono text-sm">
                                                                                        {SADAPAY_ACCOUNT}
                                                                                      </span>
                                                                                    </div>
                                                                                    <button
                                                                                      type="button"
                                                                                      onClick={() => handleCopy("account", SADAPAY_ACCOUNT)}
                                                                                      className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 flex items-center gap-1.5 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors cursor-pointer shrink-0"
                                                                                    >
                                                                                      {copiedField === "account" ? (
                                                                                        <Check className="w-3 h-3 text-emerald-500" />
                                                                                      ) : (
                                                                                        <Copy className="w-3 h-3" />
                                                                                      )}
                                                                                      <span>Copy</span>
                                                                                    </button>
                                                                                  </div>
                                                                                )}

                                                                                {SADAPAY_IBAN && (
                                                                                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/70 gap-3">
                                                                                    <div className="min-w-0">
                                                                                      <span className="text-slate-500 font-medium block mb-0.5">
                                                                                        IBAN (Raast / Interbank Transfer)
                                                                                      </span>
                                                                                      <span className="font-bold text-[#0F172A] font-mono text-xs break-all">
                                                                                        {SADAPAY_IBAN}
                                                                                      </span>
                                                                                    </div>
                                                                                    <button
                                                                                      type="button"
                                                                                      onClick={() => handleCopy("iban", SADAPAY_IBAN)}
                                                                                      className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 flex items-center gap-1.5 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors cursor-pointer shrink-0"
                                                                                    >
                                                                                      {copiedField === "iban" ? (
                                                                                        <Check className="w-3 h-3 text-emerald-500" />
                                                                                      ) : (
                                                                                        <Copy className="w-3 h-3" />
                                                                                      )}
                                                                                      <span>Copy IBAN</span>
                                                                                    </button>
                                                                                  </div>
                                                                                )}
                                                                              </>
                                                                            ) : (
                                                                              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 leading-relaxed">
                                                                                Merchant SadaPay account / IBAN not yet configured in environment variables (<code className="font-mono">NEXT_PUBLIC_SADAPAY_ACCOUNT_NUMBER</code>, <code className="font-mono">NEXT_PUBLIC_SADAPAY_IBAN</code>).
                                                                              </div>
                                                                            )}

                                                                    <div className="flex items-center justify-between pt-0.5">
                                                                      <span className="text-slate-500 font-medium">Verification Mode</span>
                                                                      <span className="font-bold text-amber-700">
                                                                        Admin Verified (TRX / Raast ID)
                                                                      </span>
                                                                    </div>
                                                                  </div>

                                                                  <form onSubmit={handleSubmitRaastTransfer} className="space-y-3">
                                                                    <div>
                                                                      <label
                                                                        htmlFor={`${titleId}-trx`}
                                                                        className="text-xs font-semibold text-slate-700 block mb-1.5"
                                                                      >
                                                                        SadaPay / Raast Transaction Reference (TRX ID)
                                                                      </label>
                                                                      <input
                                                                        id={`${titleId}-trx`}
                                                                        type="text"
                                                                        placeholder="e.g. 2026112800812984 or Bank Ref #"
                                                                        value={transactionRef}
                                                                        onChange={(e) => setTransactionRef(e.target.value)}
                                                                        minLength={6}
                                                                        required
                                                                        className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-sm font-mono text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-900 transition-colors"
                                                                      />
                                                                    </div>

                                                                    <button
                                                                      type="submit"
                                                                      disabled={isProcessing}
                                                                      className="w-full h-12 rounded-full text-sm font-bold bg-[#111111] hover:bg-slate-800 disabled:opacity-60 text-white shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                                                                    >
                                                                      {isProcessing ? (
                                                                        <span>Recording Transfer Reference...</span>
                                                                      ) : (
                                                                        <>
                                                                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                                                                          <span>Submit SadaPay Transfer Reference</span>
                                                                        </>
                                                                      )}
                                                                    </button>
                                                                  </form>
                                                                </div>
                )}

                                                                {/* Security Footer Note */}
                                                                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
                                                                  <div className="flex items-center gap-1.5">
                                                                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                                                                    <span>State Bank of Pakistan (SBP) Regulated Payment Rails</span>
                                                                  </div>
                                                                  <span>TLS 1.3 Encrypted</span>
                                                                </div>
                                                        </>
                                                      )}
                                                    </div>
        </motion.div>
                                            </div>
                                        </MotionConfig>
                                      );
}
