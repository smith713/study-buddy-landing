import { APP_STORE_URL, asset } from "../config.js";
import { Logo } from "./Logo.jsx";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <Logo />
        <nav className="footer-links" aria-label="Footer">
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
            App Store
          </a>
          <a href={asset("privacy.html")}>Privacy</a>
          <a href={asset("support.html")}>Support</a>
        </nav>
        <p>© {new Date().getFullYear()} Study Buddy. Created by Latoyya Smith.</p>
        <p>
          Study Buddy is an independent study app, not affiliated with or endorsed by Apple, CompTIA, Cisco or Microsoft.
          Their names and badges are their own trademarks.
        </p>
      </div>
    </footer>
  );
}
