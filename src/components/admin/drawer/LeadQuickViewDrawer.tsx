"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Calendar,
  Check,
  Copy,
  Edit3,
  Globe,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Star,
  Wallet,
} from "lucide-react";
import { QuickViewDrawer } from "@/components/admin/common/QuickViewDrawer";
import {
  LEAD_PRIORITIES,
  LEAD_STATUSES,
  type LeadFormValues,
  type LeadPriority,
  type LeadStatus,
} from "@/schemas/lead.schema";
import { update as updateLeadApi } from "@/lib/services/admin/leads";
import { formatDateTimeInTimezone } from "@/lib/timezone";

export interface LeadQuickViewDrawerProps {
  lead: LeadFormValues | null;
  onClose: () => void;
  onUpdated?: () => void;
}

const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  qualified: "Qualified",
  proposal_sent: "Proposal Sent",
  won: "Won",
  lost: "Lost",
  spam: "Spam",
};

export function LeadQuickViewDrawer({
  lead,
  onClose,
  onUpdated,
}: Readonly<LeadQuickViewDrawerProps>) {
  const [cachedLead, setCachedLead] = useState<LeadFormValues | null>(lead);
  const [status, setStatus] = useState<LeadStatus>("new");
  const [priority, setPriority] = useState<LeadPriority>("medium");
  const [notes, setNotes] = useState("");
  const [followUpAt, setFollowUpAt] = useState("");
  const [isStarred, setIsStarred] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (lead) {
      setCachedLead(lead);
      setStatus(lead.status || "new");
      setPriority(lead.priority || "medium");
      setNotes(lead.notes || "");
      setFollowUpAt(lead.follow_up_at || "");
      setIsStarred(Boolean(lead.is_starred));
    }
  }, [lead]);

  const activeLead = lead || cachedLead;

  const handleCopyEmail = async () => {
    if (!activeLead?.email) return;
    try {
      await navigator.clipboard.writeText(activeLead.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleQuickSave = async () => {
    if (!activeLead?.id || isSaving) return;
    try {
      setIsSaving(true);
      await updateLeadApi(activeLead.id, {
        status,
        priority,
        notes,
        follow_up_at: followUpAt || null,
        is_starred: isStarred,
      });
      onUpdated?.();
      onClose();
    } catch (error) {
      console.error("Failed to quick update lead:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <QuickViewDrawer
      isOpen={Boolean(lead)}
      onClose={onClose}
      headerContent={
        activeLead ? (
          <div className="flex items-center gap-2 truncate">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary-light text-primary border border-border-accent uppercase shrink-0">
              {STATUS_LABELS[status] || status}
            </span>
            <span className="text-xs font-medium text-muted truncate">
              {activeLead.service}
            </span>
          </div>
        ) : null
      }
      footerActions={
        activeLead ? (
          <>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-border text-xs font-semibold rounded-lg text-heading hover:bg-white transition-colors cursor-pointer"
            >
              Close
            </button>
            <Link
              href={`/admin/leads/${activeLead.id}/edit`}
              className="px-3.5 py-2 bg-surface hover:bg-surface-alt border border-border text-heading text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-muted" />
              Full Edit
            </Link>
            <button
              type="button"
              onClick={handleQuickSave}
              disabled={isSaving}
              className="px-4 py-2 bg-primary hover:bg-primary-hover disabled:opacity-60 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              Save Changes
            </button>
          </>
        ) : null
      }
    >
      {activeLead && (
        <div className="space-y-5">
          {/* Contact Header Card */}
          <div className="border border-border rounded-xl p-4 bg-surface-alt space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-heading">
                  {activeLead.full_name}
                </h3>
                {activeLead.company && (
                  <p className="text-xs text-muted flex items-center gap-1.5 mt-0.5">
                    <Building2 className="w-3.5 h-3.5 text-primary" />
                    {activeLead.company}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsStarred(!isStarred)}
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isStarred
                    ? "bg-amber-50 border-amber-200 text-amber-500"
                    : "bg-white border-border text-muted hover:text-amber-500"
                }`}
                title={isStarred ? "Unstar lead" : "Star lead"}
              >
                <Star className={`w-4 h-4 ${isStarred ? "fill-amber-400" : ""}`} />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-border/60 text-xs">
              <a
                href={`mailto:${activeLead.email}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-border text-heading hover:text-primary"
              >
                <Mail className="w-3.5 h-3.5 text-primary" />
                {activeLead.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-border text-muted hover:text-heading cursor-pointer"
                title="Copy email"
              >
                {copiedEmail ? (
                  <Check className="w-3 h-3 text-emerald-600" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </button>
              {activeLead.phone && (
                <a
                  href={`tel:${activeLead.phone}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-border text-heading hover:text-primary"
                >
                  <Phone className="w-3.5 h-3.5 text-primary" />
                  {activeLead.phone}
                </a>
              )}
              {activeLead.budget && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-border text-heading">
                  <Wallet className="w-3.5 h-3.5 text-primary" />
                  {activeLead.budget}
                </span>
              )}
            </div>
          </div>

          {/* Inquiry Message */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" /> Project Inquiry
            </h4>
            <div className="bg-surface p-3.5 rounded-xl border border-border text-xs text-heading whitespace-pre-wrap leading-relaxed">
              {activeLead.message}
            </div>
          </div>

          {/* Pipeline Quick Controls */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-heading mb-1">
                Pipeline Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as LeadStatus)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-white text-xs text-heading"
              >
                {LEAD_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABELS[s]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-heading mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as LeadPriority)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-white text-xs text-heading capitalize"
              >
                {LEAD_PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-heading mb-1">
              Follow-Up Date &amp; Time
            </label>
            <input
              type="datetime-local"
              value={followUpAt}
              onChange={(e) => setFollowUpAt(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-white text-xs text-heading"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-heading mb-1">
              Internal Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add call summary, proposal notes, or next steps..."
              className="w-full px-3 py-2 rounded-lg border border-border bg-white text-xs text-heading"
            />
          </div>

          <div className="pt-3 border-t border-border space-y-1.5 text-xs text-muted">
            {activeLead.source_page && (
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" /> Source Page
                </span>
                <span className="font-mono text-heading">
                  {activeLead.source_page}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Submitted
              </span>
              <span className="text-heading font-medium">
                {activeLead.created_at
                  ? formatDateTimeInTimezone(activeLead.created_at)
                  : "—"}
              </span>
            </div>
          </div>
        </div>
      )}
    </QuickViewDrawer>
  );
}
