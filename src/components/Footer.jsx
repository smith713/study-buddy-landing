import { APP_STORE_URL, asset } from "../config.js";
import { Logo } from "./Logo.jsx";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <Logo />
          <nav className="footer-links" aria-label="Footer">
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
              App Store
            </a>
            <a href={asset("privacy.html")}>Privacy</a>
            <a href={asset("support.html")}>Support</a>
          </nav>
        </div>
        <div className="footer-legal">
          <p>© {new Date().getFullYear()} Study Buddy by Latoyya Smith. Made in Houston, Texas.</p>
          <p>
            Apple, App Store, iPhone and iPad are trademarks of Apple Inc. Certification names are trademarks of their
            owners. Study Buddy is not affiliated with or endorsed by these companies.
          </p>
        </div>
      </div>
    </footer>
  );
}
