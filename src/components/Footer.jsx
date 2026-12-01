import { APP_STORE_URL, asset } from "../config.js";
import { Logo } from "./Logo.jsx";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>Built for the journey, not just the exam. Made in Houston, Texas.</p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
              App Store
            </a>
            <a href={asset("support.html")}>Support</a>
            <a href={asset("privacy.html")}>Privacy Policy</a>
          </nav>
        </div>
        <div className="footer-legal">
          <p>© {new Date().getFullYear()} Study Buddy by Latoyya Smith</p>
          <p>
            Apple, the Apple logo, iPhone, and iPad are trademarks of Apple Inc., registered in the U.S. and other
            countries. App Store is a service mark of Apple Inc. CompTIA, A+, Network+, Security+, Cisco, CCNA,
            Microsoft, and Azure are trademarks of their respective owners. Study Buddy is not affiliated with or
            endorsed by these companies.
          </p>
        </div>
      </div>
    </footer>
  );
}
