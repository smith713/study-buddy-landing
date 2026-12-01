import { APP_STORE_URL, image } from "../config.js";

/**
 * Apple's official "Download on the App Store" badge. Apple's guidelines:
 * don't alter, recolor, or animate it, and keep clear space around it.
 */
export function AppStoreBadge({ size = "md", className = "" }) {
  return (
    <a
      className={`app-store-badge app-store-badge--${size} ${className}`.trim()}
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      <img src={image("app-store-badge.png")} alt="Download on the App Store" width="400" height="134" />
    </a>
  );
}
