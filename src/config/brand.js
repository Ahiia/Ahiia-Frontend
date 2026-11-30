import logo from "../assets/ahiia_icon.svg";
import { SITE_URL } from "../seo/pageMetadata";

// Single source of truth for brand identity used across auth screens.
// Brand colors live as Tailwind theme tokens (--color-brand-*) in src/index.css.
export const BRAND = {
  name: "Ahiia.ai",
  wordmark: "Ahiia.AI",
  logo,
  siteUrl: SITE_URL,
  domain: new URL(SITE_URL).hostname,
};
