import { prisma } from "@/lib/db";
import { updateStoreSettings, updateSocialSettings } from "@/lib/actions";
import ResetAnalyticsButton from "@/components/admin/ResetAnalyticsButton";
import SubmitButton from "@/components/admin/SubmitButton";

const SOCIAL_FIELDS = [
  { name: "instagramUrl", label: "Instagram URL", placeholder: "https://instagram.com/zaynooraolive", icon: "📸" },
  { name: "facebookUrl", label: "Facebook URL", placeholder: "https://facebook.com/zaynooraolive", icon: "📘" },
  { name: "twitterUrl", label: "X (Twitter) URL", placeholder: "https://x.com/zaynooraolive", icon: "𝕏" },
  { name: "youtubeUrl", label: "YouTube URL", placeholder: "https://youtube.com/@zaynooraolive", icon: "▶️" },
  { name: "tiktokUrl", label: "TikTok URL", placeholder: "https://tiktok.com/@zaynooraolive", icon: "🎵" },
  { name: "linkedinUrl", label: "LinkedIn URL", placeholder: "https://linkedin.com/company/zaynooraolive", icon: "💼" },
  { name: "pinterestUrl", label: "Pinterest URL", placeholder: "https://pinterest.com/zaynooraolive", icon: "📌" },
  { name: "whatsappUrl", label: "WhatsApp Link / URL", placeholder: "https://wa.me/923001234567", icon: "💬" },
] as const;

export default async function SettingsPage() {
  const storeSetting = await prisma.storeSetting.findUnique({ where: { id: "global" } });

  return (
    <div>
      <h1 style={{ fontSize: "2rem", marginBottom: "2rem", fontFamily: "var(--font-heading)" }}>Store Settings</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "2rem", alignItems: "start" }}>
        {/* Pickup Settings */}
        <div style={{ background: "white", padding: "2rem", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "1.5rem" }}>Pickup Settings</h2>

          <form action={updateStoreSettings} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <label style={{ fontWeight: "600", fontSize: "0.95rem" }}>Store Pickup Location</label>
              <p style={{ fontSize: "0.85rem", color: "#666", margin: 0 }}>
                This location will be shown to customers when they click on &quot;Pickup Available&quot;.
              </p>
              <textarea
                name="pickupLocation"
                required
                rows={4}
                defaultValue={storeSetting?.pickupLocation || "Zaynoora Organic Studio, Gulberg III, Lahore"}
                style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #ddd", fontSize: "1rem", fontFamily: "inherit" }}
              />
            </div>

            <SubmitButton text="Save Pickup Settings" />
          </form>
        </div>

        {/* Social Media Accounts */}
        <div style={{ background: "white", padding: "2rem", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>Social Media Accounts</h2>
          <p style={{ fontSize: "0.85rem", color: "#666", marginBottom: "1.5rem" }}>
            Add your social links below. Configured social icons automatically appear in the website footer. Leave a field blank to hide it.
          </p>

          <form action={updateSocialSettings} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {SOCIAL_FIELDS.map((field) => {
              const currentValue = storeSetting?.[field.name] || "";
              return (
                <div key={field.name} style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                  <label htmlFor={field.name} style={{ fontWeight: "600", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <span>{field.icon}</span>
                    <span>{field.label}</span>
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="url"
                    defaultValue={currentValue}
                    placeholder={field.placeholder}
                    style={{ padding: "0.7rem 0.9rem", borderRadius: "8px", border: "1px solid #ddd", fontSize: "0.95rem" }}
                  />
                </div>
              );
            })}

            <div style={{ marginTop: "0.5rem" }}>
              <SubmitButton text="Save Social Accounts" />
            </div>
          </form>
        </div>
      </div>

      {/* Danger Zone */}
      <div style={{ background: "white", padding: "2rem", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)", maxWidth: "600px", marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "1.5rem", color: "#d32f2f" }}>Danger Zone</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "flex-start" }}>
          <p style={{ fontSize: "0.9rem", color: "#666", margin: 0 }}>
            Resetting analytics will permanently delete all page views, visitor counts, and location data. This action cannot be undone.
          </p>
          <ResetAnalyticsButton />
        </div>
      </div>
    </div>
  );
}
