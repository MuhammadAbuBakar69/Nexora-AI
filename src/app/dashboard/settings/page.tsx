"use client";

import React, { useState, useEffect } from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Mail, Building, Lock, Bell, Shield, Check, Key } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

export default function SettingsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [organizationId, setOrganizationId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          setEmail(user.email || "");
          const namePart = (user.email || "").split("@")[0];
          setName(namePart.charAt(0).toUpperCase() + namePart.slice(1));
          setCompany(`${namePart.charAt(0).toUpperCase() + namePart.slice(1)} Org`);

          const { data: profile } = await supabase
            .from("profiles")
            .select("full_name, organization_id")
            .eq("id", user.id)
            .maybeSingle();

          if (profile?.full_name) {
            setName(profile.full_name);
          }

          if (profile?.organization_id) {
            setOrganizationId(profile.organization_id);
            const { data: org } = await supabase
              .from("organizations")
              .select("name")
              .eq("id", profile.organization_id)
              .maybeSingle();
            if (org?.name) setCompany(org.name);
          }
        }
      } catch {
        setProfileError("Unable to load profile details from Supabase.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchProfile();
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError("");
    setSaved(false);
    setIsSavingProfile(true);

    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setProfileError("Your session has expired. Please sign in again.");
        return;
      }

      const { error: profErr } = await supabase
        .from("profiles")
        .update({ full_name: name.trim() })
        .eq("id", user.id);

      if (profErr) {
        setProfileError(profErr.message);
        return;
      }

      if (organizationId && company.trim()) {
        const { error: orgErr } = await supabase
          .from("organizations")
          .update({ name: company.trim() })
          .eq("id", organizationId);

        if (orgErr) {
          setProfileError(orgErr.message);
          return;
        }
      }

      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {
      setProfileError("Unexpected error while saving profile.");
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");

    if (!currentPassword || !newPassword || !confirmNewPassword) {
      setPasswordError("Please fill in your current and new password.");
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters long.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    setIsUpdatingPassword(true);
    try {
      const supabase = createClient();

      // Re-authenticate with current password before changing credentials.
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email,
        password: currentPassword,
      });

      if (verifyError) {
        setPasswordError("Current password is incorrect.");
        return;
      }

      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) {
        setPasswordError(updateError.message);
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setPasswordSuccess("Password updated successfully.");
      setTimeout(() => setPasswordSuccess(""), 4000);
    } catch {
      setPasswordError("Unable to update password right now.");
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
      <DashboardHeader
        title="Workspace Settings"
        subtitle="Manage workspace credentials, organization profile, and notification rules"
      />

      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5 max-w-5xl">
        {/* Profile Card */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 space-y-6">
          <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#111111]">
                Organization Profile
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Verified entity identification and administrative contact
              </p>
            </div>
            <span className="text-[11px] font-mono rounded-full bg-[#F7F7FA] px-3 py-1 text-slate-600">
              Tenant Active
            </span>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full pl-10 pr-3.5 py-2 text-xs rounded-xl bg-[#F7F7FA] border border-slate-200/80 focus:border-[#E35D3E] focus:outline-none text-[#111111]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Organization / Entity
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                    className="w-full pl-10 pr-3.5 py-2 text-xs rounded-xl bg-[#F7F7FA] border border-slate-200/80 focus:border-[#E35D3E] focus:outline-none text-[#111111]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Primary Notification Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                <input
                  type="email"
                  value={email}
                  readOnly
                  className="w-full pl-10 pr-3.5 py-2 text-xs rounded-xl bg-slate-100 border border-slate-200/70 text-slate-500 cursor-not-allowed"
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Linked to your Supabase authentication identity.
              </p>
            </div>

            {profileError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                {profileError}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isSavingProfile}
                className="rounded-full bg-[#E35D3E] hover:bg-[#cf5134] text-white text-xs font-semibold px-5 py-2.5 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {isSavingProfile
                  ? "Saving..."
                  : saved
                  ? "Saved Changes ✓"
                  : "Update Profile"}
              </button>
            </div>
          </form>
        </div>

        {/* Security & Credentials */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 space-y-6">
          <div className="pb-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-[#111111]">
              Security &amp; Edge Access Control
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Strict authentication boundaries and credential rotation rules
            </p>
          </div>

          <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-md">
            {passwordError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                {passwordError}
              </div>
            )}
            {passwordSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-700">
                {passwordSuccess}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Current Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-3.5 py-2 text-xs rounded-xl bg-[#F7F7FA] border border-slate-200/80 focus:border-[#E35D3E] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                New Secure Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                <input
                  type="password"
                  placeholder="Minimum 8 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                  className="w-full pl-10 pr-3.5 py-2 text-xs rounded-xl bg-[#F7F7FA] border border-slate-200/80 focus:border-[#E35D3E] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Confirm New Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                <input
                  type="password"
                  placeholder="Re-enter new password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  required
                  minLength={8}
                  className="w-full pl-10 pr-3.5 py-2 text-xs rounded-xl bg-[#F7F7FA] border border-slate-200/80 focus:border-[#E35D3E] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isUpdatingPassword}
              className="rounded-full bg-[#111111] hover:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {isUpdatingPassword ? "Updating..." : "Update Password"}
            </button>
          </form>
        </div>

        {/* Notification Preferences */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 space-y-4">
          <div className="pb-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-[#111111]">
              Quota Notification Channels
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Automated alerts when token consumption or request velocity approaches limits
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-4 rounded-xl bg-[#F7F7FA] cursor-pointer">
              <div>
                <p className="font-semibold text-[#111111]">Token Quota Ceilings (80% Alert)</p>
                <p className="text-slate-400 text-[11px]">Instant webhook &amp; email dispatch upon 80% quota consumption</p>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="accent-[#E35D3E]"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-xl bg-[#F7F7FA] cursor-pointer">
              <div>
                <p className="font-semibold text-[#111111]">Security &amp; API Key Lifecycle Events</p>
                <p className="text-slate-400 text-[11px]">Real-time notification on key creation, rotation, or revocation</p>
              </div>
              <input
                type="checkbox"
                checked={securityAlerts}
                onChange={(e) => setSecurityAlerts(e.target.checked)}
                className="accent-[#E35D3E]"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-xl bg-[#F7F7FA] cursor-pointer">
              <div>
                <p className="font-semibold text-[#111111]">Weekly Gateway Telemetry Digest</p>
                <p className="text-slate-400 text-[11px]">Aggregated report of token throughput across all active models</p>
              </div>
              <input
                type="checkbox"
                checked={weeklyDigest}
                onChange={(e) => setWeeklyDigest(e.target.checked)}
                className="accent-[#E35D3E]"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
