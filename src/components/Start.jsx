import { AppStoreBadge } from "./AppStoreBadge.jsx";
import { NewsletterSignup } from "./NewsletterSignup.jsx";

export function Start() {
  return (
    <section id="download">
      <div className="container start">
        <div>
          <h2>Start with a free lesson</h2>
          <p>Download Study Buddy and try any course before you buy.</p>
          <AppStoreBadge size="lg" />
        </div>
        <div id="updates">
          <h2>Get study tips by email</h2>
          <p>New courses, features and the occasional tip.</p>
          <NewsletterSignup />
        </div>
      </div>
    </section>
  );
}
