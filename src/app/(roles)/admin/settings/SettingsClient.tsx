"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Globe, Mail, Save, Search, Share2, ShieldAlert, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/layout/AdminPageHeader";
import { SectionCard } from "@/components/admin/common/SectionCard";
import {
  update as updateSettingsApi,
  type SiteSettingsData,
} from "@/lib/services/admin/settings";

interface SettingsClientProps {
  initialSettings: SiteSettingsData;
}

export function SettingsClient({ initialSettings }: SettingsClientProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);

  const [siteName, setSiteName] = useState(initialSettings?.site_name ?? "Apearix");
  const [tagline, setTagline] = useState(initialSettings?.tagline ?? "");
  const [shortDescription, setShortDescription] = useState(
    initialSettings?.short_description ?? ""
  );
  const [contactEmail, setContactEmail] = useState(initialSettings?.contact_email ?? "");
  const [contactPhone, setContactPhone] = useState(initialSettings?.contact_phone ?? "");
  const [logoUrl, setLogoUrl] = useState(initialSettings?.logo_url ?? "");

  const [linkedin, setLinkedin] = useState(initialSettings?.social_links?.linkedin ?? "");
  const [github, setGithub] = useState(initialSettings?.social_links?.github ?? "");
  const [twitter, setTwitter] = useState(initialSettings?.social_links?.twitter ?? "");
  const [instagram, setInstagram] = useState(initialSettings?.social_links?.instagram ?? "");
  const [facebook, setFacebook] = useState(initialSettings?.social_links?.facebook ?? "");

  const [defaultMetaTitle, setDefaultMetaTitle] = useState(
    initialSettings?.seo?.default_meta_title ?? ""
  );
  const [defaultMetaDescription, setDefaultMetaDescription] = useState(
    initialSettings?.seo?.default_meta_description ?? ""
  );

  const [maintenanceMode, setMaintenanceMode] = useState(
    Boolean(initialSettings?.maintenance_mode)
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateSettingsApi({
        site_name: siteName.trim(),
        tagline: tagline.trim(),
        short_description: shortDescription.trim(),
        contact_email: contactEmail.trim(),
        contact_phone: contactPhone.trim(),
        logo_url: logoUrl.trim(),
        social_links: {
          linkedin: linkedin.trim(),
          github: github.trim(),
          twitter: twitter.trim(),
          instagram: instagram.trim(),
          facebook: facebook.trim(),
        },
        seo: {
          default_meta_title: defaultMetaTitle.trim(),
          default_meta_description: defaultMetaDescription.trim(),
        },
        maintenance_mode: maintenanceMode,
      });
      toast.success("Settings updated successfully");
      router.refresh();
    } catch (error: any) {
      toast.error(error?.message || "Failed to update settings");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto pb-16">
      <AdminPageHeader
        title="Settings"
        subtitle="Manage site identity, contact details, social links, SEO defaults, and maintenance mode."
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <SectionCard
          title="General Information"
          subtitle="Core branding and site identity."
          icon={Globe}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Site Name
              </label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                placeholder="Apearix"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Logo URL
              </label>
              <input
                type="text"
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                placeholder="/logo.png"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-heading mb-1.5">
                Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="Next-Gen Digital & Cloud Solutions"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-heading mb-1.5">
                Short Description
              </label>
              <textarea
                rows={3}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Engineering Intelligence. Building extraordinary digital experiences, intelligent automated systems, and enterprise cloud solutions."
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Contact Details"
          subtitle="Public contact email and phone number."
          icon={Mail}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Contact Email
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="contact@apearix.com"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Contact Phone
              </label>
              <input
                type="text"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="+91 72411 31839"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Social Links"
          subtitle="Official social profile URLs."
          icon={Share2}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                LinkedIn
              </label>
              <input
                type="url"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                placeholder="https://www.linkedin.com/company/apearix/"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                GitHub
              </label>
              <input
                type="url"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                placeholder="https://github.com/apearix"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Twitter / X
              </label>
              <input
                type="url"
                value={twitter}
                onChange={(e) => setTwitter(e.target.value)}
                placeholder="https://x.com/apearix"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Instagram
              </label>
              <input
                type="url"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                placeholder="https://www.instagram.com/apearix/"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Facebook
              </label>
              <input
                type="url"
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
                placeholder="https://www.facebook.com/apearix"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Default SEO"
          subtitle="Fallback meta title and description for pages."
          icon={Search}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Default Meta Title
              </label>
              <input
                type="text"
                value={defaultMetaTitle}
                onChange={(e) => setDefaultMetaTitle(e.target.value)}
                placeholder="Apearix - Modern Digital Platform"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Default Meta Description
              </label>
              <textarea
                rows={3}
                value={defaultMetaDescription}
                onChange={(e) => setDefaultMetaDescription(e.target.value)}
                placeholder="Enterprise solutions, blogs, products, and digital services by Apearix."
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="System Status"
          subtitle="Control public site availability."
          icon={ShieldAlert}
        >
          <label className="flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <div className="text-sm font-semibold text-heading">
                Maintenance Mode
              </div>
              <div className="text-xs text-muted">
                Enable to temporarily indicate maintenance on the public site.
              </div>
            </div>
            <input
              type="checkbox"
              checked={maintenanceMode}
              onChange={(e) => setMaintenanceMode(e.target.checked)}
              className="w-4 h-4 rounded border-border text-primary accent-primary cursor-pointer"
            />
          </label>
        </SectionCard>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold shadow-sm transition-all disabled:opacity-60 cursor-pointer"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{isSaving ? "Saving..." : "Save Settings"}</span>
          </button>
        </div>
      </form>
    </main>
  );
}
