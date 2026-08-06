export const resources = ["services", "blog", "portfolio", "languages", "messages", "downloads", "users", "settings", "seo"] as const;
export type ResourceName = (typeof resources)[number];

export const resourceLabels: Record<ResourceName, string> = {
  services: "Services",
  blog: "Blog",
  portfolio: "Portfolio",
  languages: "Languages",
  messages: "Messages",
  downloads: "Downloads",
  users: "Users",
  settings: "Settings",
  seo: "SEO"
};
