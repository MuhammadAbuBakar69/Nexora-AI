"use client";

import React, { useState, useEffect } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { CustomerModal } from "@/components/admin/customer-modal";
import { createClient } from "@/utils/supabase/client";
import { CustomerAccount } from "@/types";
import { Search, Plus, Edit2, Ban, CheckCircle2 } from "lucide-react";

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<CustomerAccount[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<CustomerAccount | null>(null);

  useEffect(() => {
    async function fetchTenants() {
      try {
        const supabase = createClient();
        const { data: orgs } = await supabase
          .from("organizations")
          .select("id, name, slug, created_at");

        const { data: quotas } = await supabase
          .from("quota_allocations")
          .select("organization_id, tokens_allocated");

        if (orgs && orgs.length > 0) {
          const mapped: CustomerAccount[] = orgs.map((org) => {
            const orgQuotas = quotas?.filter((q) => q.organization_id === org.id) || [];
            const orgAlloc = orgQuotas.reduce((acc, q) => acc + (Number(q.tokens_allocated) || 0), 0);
            const orgQuotas =
              quotas?.filter((q) => q.organization_id === org.id) || [];
            const orgAlloc = orgQuotas.reduce(
              (acc, q) => acc + (Number(q.tokens_allocated) || 0),
              0
            );
            return {
              id: org.id,
              name: org.name,
              email: `${org.slug || "admin"}@workspace.internal`,
              company: org.name,
              plan: "Enterprise",
              status: "active",
              allocatedTokens: orgAlloc,
              consumedTokens: 0,
              activeApiKeysCount: 0,
              storageUsageBytes: 0,
              monthlySpend: 0,
              joinedDate: org.created_at || new Date().toISOString(),
              lastActive: "Active",
            };
          });
          setCustomers(mapped);
        } else {
          setCustomers([]);
        }
      } catch {
        // Safe production fallback
      }
    }

    fetchTenants();
  }, []);

  const handleSaveCustomer = (customerData: CustomerAccount) => {
    if (editingCustomer) {
      setCustomers(customers.map((c) => (c.id === customerData.id ? customerData : c)));
    } else {
      setCustomers([customerData, ...customers]);
    }
  };

  const toggleCustomerStatus = (id: string) => {
    setCustomers(
      customers.map((c) => {
        if (c.id === id) {
          const nextStatus = c.status === "active" ? "suspended" : "active";
          return { ...c, status: nextStatus as any };
          return { ...c, status: nextStatus as "active" | "suspended" };
        }
        return c;
      })
    );
  };

  const filteredCustomers = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F6F6F3] font-sans">
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
        <AdminHeader
          title="Tenant Directory &amp; Governance"
          title="Tenant Directory & Governance"
          subtitle="Provision accounts, edit quotas, manage subscription tiers, and enforce access controls"
          actionButton={
            <Button
              size="sm"
              variant="violet"
              onClick={() => {
                setEditingCustomer(null);
                setIsModalOpen(true);
              }}
              className="gap-1.5 text-xs font-bold uppercase tracking-wider"
              className="gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              Provision Tenant
            </Button>
          }
        />

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5">
            {/* Search & Filter Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="w-full md:w-80">
                <Input
                  id="customerSearch"
                  placeholder="Search by organization, slug, email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  leftIcon={<Search className="w-4 h-4" />}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter tenants by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-white border border-[#E2E2DA] px-3 py-2 text-xs font-mono uppercase text-[#111111] focus:outline-none focus:border-[#111111]"
                  className="h-10 rounded-full bg-white border border-slate-200/90 px-4 text-xs font-semibold text-[#111111] focus:outline-none focus:border-slate-400 shadow-2xs cursor-pointer"
                >
                  <option value="all">ALL STATUSES</option>
                  <option value="active">ACTIVE ONLY</option>
                  <option value="suspended">SUSPENDED ONLY</option>
                  <option value="all">All Statuses</option>
                  <option value="active">Active Only</option>
                  <option value="suspended">Suspended Only</option>
                </select>
              </div>
            </div>

            {/* Customer Table */}
            <div className="bg-white border border-[#E2E2DA] relative">
              <span className="absolute top-1.5 left-2 font-mono text-xs text-[#888892] select-none">+</span>
              <div className="px-6 py-4 border-b border-[#E2E2DA] flex items-center justify-between">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">
              // Tenant Directory ({filteredCustomers.length})
                </h3>
                <span className="text-[10px] font-mono text-[#777783] uppercase">
                  SUPABASE ENCRYPTED DIRECTORY
                  <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                      <h2 className="text-sm font-bold text-[#111111]">
                        Tenant Directory ({filteredCustomers.length})
                      </h2>
                      <span className="text-[11px] font-medium text-slate-400">
                        Supabase encrypted directory
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <div
                        tabIndex={0}
                        role="region"
                        aria-label="Tenant Directory"
                        className="overflow-x-auto"
                      >
                        {filteredCustomers.length === 0 ? (
                          <div className="py-12 text-center font-mono">
                            <p className="text-xs text-[#777783] uppercase tracking-wider">
                              <div className="py-12 text-center">
                                <p className="text-xs font-medium text-slate-500">
                                  No tenant organizations found
                                </p>
                                <Button
                                  size="sm"
                                  onClick={() => {
                                    setEditingCustomer(null);
                                    setIsModalOpen(true);
                                  }}
                                  className="mt-3 text-xs font-bold"
                                  className="mt-3"
                                >
                                  <Plus className="w-3.5 h-3.5 mr-1" />
                                  <Plus className="w-3.5 h-3.5" />
                                  Provision Tenant
                                </Button>
                              </div>
                              ) : (
                              <table className="w-full text-left text-xs font-mono">
                                <thead className="bg-[#F6F6F3] border-b border-[#E2E2DA] text-[#777783] uppercase text-[10px] tracking-wider">
                                  <table className="w-full text-left text-xs">
                                    <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-400 uppercase text-[11px] font-bold tracking-wider">
                                      <tr>
                                        <th className="py-3 px-6 font-bold">Organization</th>
                                        <th className="py-3 px-6 font-bold">Plan</th>
                                        <th className="py-3 px-6 font-bold">Token Quota</th>
                                        <th className="py-3 px-6 font-bold">Status</th>
                                        <th className="py-3 px-6 font-bold text-right">Actions</th>
                                        <th className="py-3.5 px-6">Organization</th>
                                        <th className="py-3.5 px-6">Plan</th>
                                        <th className="py-3.5 px-6">Token Quota</th>
                                        <th className="py-3.5 px-6">Status</th>
                                        <th className="py-3.5 px-6 text-right">Actions</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#E2E2DA]">
                                      <tbody className="divide-y divide-slate-100">
                                        {filteredCustomers.map((c) => (
                                          <tr key={c.id} className="hover:bg-[#F6F6F3]/50">
                                            <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                                              <td className="py-4 px-6">
                                                <p className="font-bold text-[#111111]">{c.company}</p>
                                                <p className="text-[#777783] text-[10px] mt-0.5">{c.email}</p>
                                                <p className="font-semibold text-[#111111]">{c.company}</p>
                                                <p className="text-slate-400 text-[11px] mt-0.5">{c.email}</p>
                                              </td>

                                              <td className="py-4 px-6">
                                                <Badge variant="default" size="sm">
                                                  {c.plan}
                                                </Badge>
                                              </td>

                                              <td className="py-4 px-6 font-bold text-[#111111]">
                                                <td className="py-4 px-6 font-semibold text-[#111111] tabular-nums">
                                                  {(c.allocatedTokens / 1_000_000).toFixed(1)}M
                                                </td>

                                                <td className="py-4 px-6">
                                                  <Badge variant={c.status === "active" ? "success" : "danger"} size="sm">
                                                    {c.status}
                                                  </Badge>
                                                </td>

                                                <td className="py-4 px-6 text-right space-x-2">
                                                  <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => {
                                                      setEditingCustomer(c);
                                                      setIsModalOpen(true);
                                                    }}
                                                    className="text-[10px] h-7 px-2"
                                                    className="h-8 px-2.5"
                                                    title="Edit tenant details"
                                                    aria-label={`Edit ${c.company}`}
                                                  >
                                                    <Edit2 className="w-3 h-3" />
                                                    <Edit2 className="w-3.5 h-3.5" />
                                                  </Button>

                                                  <Button
                                                    variant={c.status === "active" ? "danger" : "secondary"}
                                                    size="sm"
                                                    onClick={() => toggleCustomerStatus(c.id)}
                                                    className="text-[10px] h-7 px-2"
                                                    className="h-8 px-2.5"
                                                    title={c.status === "active" ? "Suspend tenant" : "Reactivate tenant"}
                                                    aria-label={
                                                      c.status === "active"
                                                        ? `Suspend ${c.company}`
                                                        : `Reactivate ${c.company}`
                                                    }
                                                  >
                                                    {c.status === "active" ? <Ban className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                                                    {c.status === "active" ? (
                                                      <Ban className="w-3.5 h-3.5" />
                                                    ) : (
                                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                                    )}
                                                  </Button>
                                                </td>
                                            </tr>
                  ))}
                                          </tbody>
              </table>
            )}
                                    </div>
                                  </div>
                                </div>

                                <CustomerModal
                                  isOpen={isModalOpen}
                                  onClose={() => setIsModalOpen(false)}
                                  onSave={handleSaveCustomer}
                                  existingCustomer={editingCustomer}
                                />
                              </div>
                              );
}
