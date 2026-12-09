"use client";

import React, { useState } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check } from "lucide-react";

export default function AdminSettingsPage() {
  const [rateLimitCeiling, setRateLimitCeiling] = useState("5000");
  const [defaultTokens, setDefaultTokens] = useState("50000000");
  const [saved, setSaved] = useState(false);
  const [rotated, setRotated] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleRotate = () => {
    setRotated(true);
    setTimeout(() => setRotated(false), 3000);
  };

  return (
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
        <AdminHeader
          title="Superadmin Infrastructure Settings"
          subtitle="Global gateway policies, default provisioning quotas, and edge failover configurations"
        />

                <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-6 max-w-4xl">
                  <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 sm:p-8">
                    <div className="pb-4 border-b border-slate-100 mb-6">
                      <h2 className="text-sm font-bold text-[#111111]">
                        Tenant Provisioning Baseline Parameters
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        Default quota and rate ceilings applied to newly provisioned edge workspaces
                      </p>
                    </div>

                    <form onSubmit={handleSave} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                          id="defaultQuota"
                          label="Baseline Starter Quota (Tokens)"
                          type="number"
                          value={defaultTokens}
                          onChange={(e) => setDefaultTokens(e.target.value)}
                          required
                        />
                        <Input
                          id="maxRpm"
                          label="Global Gateway Rate Limit (RPM)"
                          type="number"
                          value={rateLimitCeiling}
                          onChange={(e) => setRateLimitCeiling(e.target.value)}
                          required
                        />
                      </div>

                      <div className="pt-2 flex justify-end">
                          <Button type="submit" size="sm" variant="violet">
                            {saved ? "Saved Configuration ✓" : "Save Baseline Defaults"}
                          </Button>
                      </div>
                    </form>
                  </div>

                  {/* Master Gateway Encryption Keys */}
                        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 sm:p-8">
                          <div className="pb-4 border-b border-slate-100 mb-4">
                            <h2 className="text-sm font-bold text-[#111111]">
                              Cryptographic Key Rotation &amp; KMS
                            </h2>
                            <p className="text-xs text-slate-500 mt-1">
                              Master keys used to sign transient edge tokens and hash credentials at rest
                            </p>
                          </div>

                          {rotated && (
                              <div
                                role="status"
                                className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800 flex items-center gap-2 mb-4"
                              >
                                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                                <span>
                                  Key rotation completed: <code className="font-mono">kms-nx-us-east4-2026-v3</code> deployed across all 32 Anycast PoPs.
                                </span>
                              </div>
          )}

                                  <div className="p-4 rounded-2xl bg-[#F7F7F8] border border-slate-100 space-y-2 text-xs mb-5">
                                    <div className="flex justify-between gap-4">
                                      <span className="font-semibold text-[#111111]">Active Signing KMS Key:</span>
                                      <span className="font-semibold text-[#111111] font-mono">
                                        kms-nx-us-east4-2026-v2
                                      </span>
                                    </div>
                                      <div className="flex justify-between gap-4">
                                        <span className="font-semibold text-[#111111]">Enforcement Cycle:</span>
                                        <span className="text-slate-500">Automatic 90-day cryptographic cycle</span>
                                      </div>
                                    </div>

                                      <Button variant="outline" size="sm" onClick={handleRotate}>
                                        Trigger Key Rotation
                                      </Button>
                                  </div>
                                </div>
                              </div>
                              );
}
