import { image } from "../config.js";
import { AppStoreBadge } from "./AppStoreBadge.jsx";
import { NewsletterSignup } from "./NewsletterSignup.jsx";

export function Download() {
  return (
    <section id="download" className="section">
      <div className="container">
        <div className="download-card">
          <img className="download-mark" src={image("study-buddy-logo.png")} alt="" width="88" height="88" />
          <p className="kicker">Now on the App Store</p>
          <h2>
            Your future is worth <span className="gradient-text">studying for.</span>
          </h2>
          <p className="section-lead">
            Download Study Buddy free and start your next certification today. Lessons, practice, and progress, all in
            one place.
          </p>
          <AppStoreBadge size="lg" />
        </div>

        <div id="updates" className="updates">
          <div className="updates-copy">
            <h3>Get study tips and course updates</h3>
            <p>New courses, features, and the occasional study tip. No spam. Unsubscribe anytime.</p>
          </div>
          <NewsletterSignup />
        </div>
      </div>
    </section>
  );
}
