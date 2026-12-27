/**
 * Site-wide settings.
 * Replace the placeholder email and URL with your real details.
 */
export const site = {
  name: "Rost1kaa",
  wordmark: "ROST1KAA",
  /** Placeholder, used for canonical URLs, sitemap and Open Graph. */
  url: "https://rost1kaa.dev",
  email: "hello.rost1kaa@gmail.com",
  github: "https://github.com/Rost1kaa",
  /** Optional. When empty, the LinkedIn link is hidden. */
  linkedin: "",
} as const;

/** Section anchors shown in the navigation. */
export const sectionIds = ["home", "work", "about", "stack", "contact"] as const;
