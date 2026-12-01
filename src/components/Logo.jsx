import { image } from "../config.js";

export function Logo({ href = "#top" }) {
  return (
    <a className="logo" href={href} aria-label="Study Buddy home">
      <img className="logo-mark" src={image("study-buddy-logo.png")} alt="" width="44" height="44" />
      <span className="logo-text">
        study<span className="gradient-text">buddy</span>
        <small>Learn. Practice. Grow.</small>
      </span>
    </a>
  );
}
