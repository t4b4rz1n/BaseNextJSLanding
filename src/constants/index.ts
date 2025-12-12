export const SITE = {
  name: "Your Project Name",
  description: "Your project description goes here",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  logo: "/logo.svg",
  ogImage: "/og-image.png",
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
] as const;

export const SOCIAL_LINKS = {
  twitter: "https://twitter.com/yourhandle",
  github: "https://github.com/yourhandle",
  instagram: "https://instagram.com/yourhandle",
  linkedin: "https://linkedin.com/company/yourcompany",
} as const;

export const CONTACT = {
  email: "hello@example.com",
  phone: "+1 (555) 000-0000",
  address: "123 Main St, City, Country",
} as const;

export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export const API = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
  timeout: 30000,
} as const;

export const STORAGE_KEYS = {
  authToken: "auth_token",
  theme: "theme",
  locale: "locale",
} as const;
