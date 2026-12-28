import { image } from "../config.js";

export function Logo({ href = "#top" }) {
  return (
    <a className="logo" href={href} aria-label="Study Buddy home">
      <img src={image("app-icon.png")} alt="" width="32" height="32" />
      <span>Study Buddy</span>
    </a>
  );
}
