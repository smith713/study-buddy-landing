import { image } from "../config.js";

export function Logo({ href = "#top" }) {
  return (
    <a className="logo" href={href} aria-label="Study Buddy home">
      <img src={image("logo.png")} alt="" width="42" height="36" />
      <span>Study Buddy</span>
    </a>
  );
}
