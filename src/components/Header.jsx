import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo.jsx";
import { AppStoreBadge } from "./AppStoreBadge.jsx";

const links = [
  { href: "#features", label: "Features" },
  { href: "#courses", label: "Courses" },
  { href: "#how", label: "How it works" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav id="site-nav" className={`nav${open ? " is-open" : ""}`} aria-label="Main">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <AppStoreBadge size="sm" className="nav-badge" />
        </nav>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
