import { prisma } from "@/lib/db";
import Footer, { type SocialLinksConfig } from "./Footer";

export default async function FooterWrapper() {
  const setting = await prisma.storeSetting.findUnique({
    where: { id: "global" },
    select: {
      facebookUrl: true,
      instagramUrl: true,
      twitterUrl: true,
      youtubeUrl: true,
      tiktokUrl: true,
      linkedinUrl: true,
      pinterestUrl: true,
      whatsappUrl: true,
    },
  });

  const socials: SocialLinksConfig = {
    facebookUrl: setting?.facebookUrl ?? null,
    instagramUrl: setting?.instagramUrl ?? null,
    twitterUrl: setting?.twitterUrl ?? null,
    youtubeUrl: setting?.youtubeUrl ?? null,
    tiktokUrl: setting?.tiktokUrl ?? null,
    linkedinUrl: setting?.linkedinUrl ?? null,
    pinterestUrl: setting?.pinterestUrl ?? null,
    whatsappUrl: setting?.whatsappUrl ?? null,
  };

  return <Footer socials={socials} />;
}
