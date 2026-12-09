"use client";

import React, { useEffect, useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CustomerAccount } from "@/types";
import { Coins } from "lucide-react";

interface TokenAllocateModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: CustomerAccount | null;
  onAllocate?: (customerId: string, newTotalTokens: number) => void;
  onUpdateAllocation?: (customerId: string, newTotalTokens: number) => void;
}

export function TokenAllocateModal({
  isOpen,
  onClose,
  customer,
  onAllocate,
  onUpdateAllocation,
}: TokenAllocateModalProps) {
  const [allocationInput, setAllocationInput] = useState("100000000");

  useEffect(() => {
    if (customer) {
      setAllocationInput(customer.allocatedTokens.toString());
    }
  }, [customer, isOpen]);

  if (!customer) return null;

  const currentAllocation = customer.allocatedTokens;
  const consumed = customer.consumedTokens;
  const newAllocationNumber = parseInt(allocationInput, 10) || currentAllocation;
  const projectedRemaining = newAllocationNumber - consumed;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const handler = onAllocate || onUpdateAllocation;
    if (handler) {
      handler(customer.id, newAllocationNumber);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      variant="portal"
      title="Adjust Tenant Token Quota"
      description={`Configure edge token limits for ${customer.company} (${customer.name})`}
    >
          <form onSubmit={handleSubmit} className="space-y-4 font-sans">
            <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-[#F7F7F8] border border-slate-100 text-xs">
              <div>
                  <span className="text-slate-500 font-medium block">Current Quota</span>
                  <span className="font-bold text-[#111111] text-sm mt-0.5 block">
                    {(currentAllocation / 1_000_000).toFixed(1)}M Tokens
                  </span>
              </div>

              <div>
                <span className="text-slate-500 font-medium block">Projected Balance</span>
                <span
                  className={`font-bold text-sm mt-0.5 block ${projectedRemaining >= 0 ? "text-emerald-700" : "text-rose-600"
                    }`}
                >
                  {(projectedRemaining / 1_000_000).toFixed(1)}M Remaining
                </span>
              </div>
            </div>

            <Input
              id="tokenAmount"
              type="number"
              label="New Monthly Token Allowance"
              placeholder="100000000"
              value={allocationInput}
              onChange={(e) => setAllocationInput(e.target.value)}
              required
            />

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-medium text-slate-500 mr-1">Quick Add:</span>
                {[25_000_000, 50_000_000, 100_000_000].map((inc) => (
                  <button
                    key={inc}
                    type="button"
                    onClick={() =>
                      setAllocationInput((newAllocationNumber + inc).toString())
                    }
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-slate-400 hover:bg-slate-50 text-[#111111] transition-colors cursor-pointer"
                  >
                    +{inc / 1_000_000}M
                  </button>
                ))}
              </div>

                <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 mt-4">
                  <Button type="button" variant="outline" size="sm" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button type="submit" size="sm" className="gap-1.5">
                    <Coins className="w-3.5 h-3.5" />
                    Apply Quota
                  </Button>
                </div>
              </form>
            </Modal>
            );
}
