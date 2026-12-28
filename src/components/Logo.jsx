import { Buddy } from "./Buddy.jsx";

export function Logo({ href = "#top" }) {
  return (
    <a className="logo" href={href} aria-label="Study Buddy home">
      <Buddy />
      <span>Study Buddy</span>
    </a>
  );
}
