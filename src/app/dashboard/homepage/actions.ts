"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { requireRole, MANAGER_ROLES } from "@/lib/auth-guard";

export type HomepageSectionKey =
  | "showHero"
  | "showFeaturedCategories"
  | "showProductRows"
  | "showTestimonials"
  | "showBlogSection"
  | "showEventsSection"
  | "showMagicProcessing";

const ALLOWED_KEYS: ReadonlySet<HomepageSectionKey> = new Set([
  "showHero",
  "showFeaturedCategories",
  "showProductRows",
  "showTestimonials",
  "showBlogSection",
  "showEventsSection",
  "showMagicProcessing",
]);

export async function toggleHomepageSection(sectionKey: HomepageSectionKey, isVisible: boolean) {
  await requireRole(MANAGER_ROLES);

  if (!ALLOWED_KEYS.has(sectionKey)) {
    throw new Error("Invalid homepage section key");
  }

  await prisma.storeSetting.upsert({
    where: { id: "global" },
    update: { [sectionKey]: isVisible },
    create: {
      id: "global",
      [sectionKey]: isVisible,
    },
  });

  revalidatePath("/dashboard/homepage");
  revalidatePath("/");
}
