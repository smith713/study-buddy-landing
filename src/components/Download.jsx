import { AppStoreBadge } from "./AppStoreBadge.jsx";
import { Buddy } from "./Buddy.jsx";
import { NewsletterSignup } from "./NewsletterSignup.jsx";

export function Download() {
  return (
    <>
      <section id="download" className="section section--violet">
        <div className="container download">
          <Buddy mood="happy" />
          <div>
            <h2>Got five minutes? Do your first lesson.</h2>
            <p className="lead">Download Study Buddy free and try any course before you buy.</p>
            <AppStoreBadge size="lg" />
          </div>
        </div>
      </section>
      <section id="updates" className="updates">
        <div className="container updates-grid">
          <div>
            <h2>Get study tips by email</h2>
            <p>New courses, features, and the occasional study tip. No spam. Unsubscribe anytime.</p>
          </div>
          <NewsletterSignup />
        </div>
      </section>
    </>
  );
}
