"use client";

import { useState, useTransition } from "react";
import { toggleHomepageSection, type HomepageSectionKey } from "@/app/dashboard/homepage/actions";

export interface HomepageSectionConfig {
  showHero: boolean;
  showFeaturedCategories: boolean;
  showProductRows: boolean;
  showTestimonials: boolean;
  showBlogSection: boolean;
  showEventsSection: boolean;
  showMagicProcessing: boolean;
}

const SECTION_ITEMS: {
  key: HomepageSectionKey;
  title: string;
  description: string;
  icon: string;
}[] = [
  {
    key: "showHero",
    title: "Hero Banner Section",
    description: "Top hero showcase with headline, call-to-action buttons, and featured olive oil bottle.",
    icon: "🌿",
  },
  {
    key: "showFeaturedCategories",
    title: "Featured Categories Grid",
    description: "Circular category slider ('What Are You Looking For?') below the hero.",
    icon: "🏷️",
  },
  {
    key: "showProductRows",
    title: "Category Product Rows",
    description: "Horizontal product carousels configured in the category table below.",
    icon: "🫒",
  },
  {
    key: "showTestimonials",
    title: "Customer Testimonials",
    description: "Verified customer reviews ('What People Are Saying').",
    icon: "⭐",
  },
  {
    key: "showBlogSection",
    title: "Latest News Section",
    description: "Latest organic updates, announcements, and news articles.",
    icon: "📰",
  },
  {
    key: "showEventsSection",
    title: "Events & Photo Galleries",
    description: "Event-wise image gallery showcase with interactive event filter tabs.",
    icon: "🎉",
  },
  {
    key: "showMagicProcessing",
    title: "Pure From Grove to Bottle",
    description: "Cold-pressed extraction showcase banner above the footer.",
    icon: "✨",
  },
];

export default function HomepageSectionToggles({
  initialSettings,
}: {
  initialSettings: HomepageSectionConfig;
}) {
  const [sections, setSections] = useState<HomepageSectionConfig>(initialSettings);
  const [pendingKey, setPendingKey] = useState<HomepageSectionKey | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleToggle = (key: HomepageSectionKey) => {
    const nextValue = !sections[key];
    setErrorMsg(null);
    setPendingKey(key);
    setSections((prev) => ({ ...prev, [key]: nextValue }));

    startTransition(async () => {
      try {
        await toggleHomepageSection(key, nextValue);
      } catch (err) {
        setSections((prev) => ({ ...prev, [key]: !nextValue }));
        setErrorMsg(err instanceof Error ? err.message : "Failed to update section visibility");
      } finally {
        setPendingKey(null);
      }
    });
  };

  return (
    <div
      style={{
        background: "white",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        marginBottom: "2rem",
      }}
    >
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.3rem", margin: "0 0 0.4rem 0" }}>
          Site Sections Show / Hide
        </h2>
        <p style={{ color: "#666", margin: 0, fontSize: "0.92rem" }}>
          Toggle any homepage section on or off instantly. Changes take effect on the live storefront right away.
        </p>
      </div>

      {errorMsg && (
        <div
          style={{
            padding: "0.75rem 1rem",
            background: "#ffebee",
            color: "#c62828",
            borderRadius: "8px",
            marginBottom: "1rem",
            fontSize: "0.9rem",
          }}
        >
          {errorMsg}
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1rem",
        }}
      >
        {SECTION_ITEMS.map((item) => {
          const isVisible = sections[item.key];
          const isSaving = isPending && pendingKey === item.key;

          return (
            <div
              key={item.key}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                padding: "1rem 1.25rem",
                borderRadius: "10px",
                border: `1px solid ${isVisible ? "#cde8cf" : "#e5e7eb"}`,
                background: isVisible ? "#f8fcf8" : "#f9fafb",
                transition: "all 0.2s ease",
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                  <span style={{ fontSize: "1.1rem" }}>{item.icon}</span>
                  <strong style={{ fontSize: "0.98rem", color: "#1f2937" }}>{item.title}</strong>
                </div>
                <p style={{ margin: 0, fontSize: "0.82rem", color: "#6b7280", lineHeight: 1.4 }}>
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isVisible}
                aria-label={`Toggle ${item.title}`}
                disabled={isSaving}
                onClick={() => handleToggle(item.key)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: isSaving ? "wait" : "pointer",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: isVisible ? "var(--color-primary, #1b4d1f)" : "#6b7280",
                    minWidth: "46px",
                    textAlign: "right",
                  }}
                >
                  {isSaving ? "Saving..." : isVisible ? "Shown" : "Hidden"}
                </span>
                <span
                  style={{
                    width: "46px",
                    height: "25px",
                    borderRadius: "999px",
                    background: isVisible ? "var(--color-primary, #1b4d1f)" : "#cbd5e1",
                    position: "relative",
                    transition: "background 0.25s ease",
                    boxShadow: "inset 0 1px 3px rgba(0,0,0,0.15)",
                    display: "inline-block",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "3px",
                      left: isVisible ? "24px" : "3px",
                      width: "19px",
                      height: "19px",
                      borderRadius: "50%",
                      background: "white",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.25)",
                      transition: "left 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  />
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
