import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://hioman.com",
    title: "HiOman.com",
    description:
      "Visit. Invest. Thrive. Curated Oman travel experiences, business setup & PRO referrals, and trusted local guides in Muscat and beyond.",
    author: "Jam",
    profile: "https://hioman.com",
    ogImage: "assets/hioman-og.png",
    lang: "en",
    timezone: "Asia/Muscat",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
      url: "https://github.com",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "mail", url: "mailto:hello@hioman.com" },
    { name: "x", url: "https://x.com" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});

export const siteConfig = {
  brand: {
    name: "HiOman",
    handle: "@hioman_brand_kit",
    domain: "hioman.com",
    url: "https://hioman.com",
    tagline: "Visit. Invest. Thrive.",
    locale: "en-OM",
    contactEmail: "hello@hioman.com",
  },
  theme: {
    colors: {
      primary: "#D61C38",
      secondary: "#0A1622",
      background: "#F8F9FA",
      accentGreen: "#008037",
    },
    fonts: {
      heading: "Plus Jakarta Sans",
      body: "Inter",
    },
    assets: {
      logoPrimary: "/assets/hioman-primary.svg",
      favicon: "/assets/hioman-favicon.png",
      ogImage: "/assets/hioman-og.png",
    },
  },
  seo: {
    title: "HiOman.com — Visit. Invest. Thrive. | Oman Travel, Business & Local Guide",
    description:
      "Visit. Invest. Thrive. Curated Oman travel experiences, business setup & PRO referrals, and trusted local guides in Muscat and beyond.",
  },
  navigation: [
    { label: "Visit", href: "/visit", description: "Desert camps, Wadi Shab, Muscat transfers" },
    { label: "Invest", href: "/invest", description: "Company setup, visas & PRO referrals" },
    { label: "Thrive", href: "/directory", description: "Vetted local businesses & guides" },
  ],
  partners: {
    defaultCommissionRange: "10%–20%",
    leadRouting: "whatsapp-and-email",
  },
} as const;

export type SiteConfig = typeof siteConfig;
