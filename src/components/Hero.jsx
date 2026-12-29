import { AppStoreBadge } from "./AppStoreBadge.jsx";
import { CertNetwork } from "./CertNetwork.jsx";

export function Hero({ onShowCourse }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <h1>
            <span>Study for Your First IT Certification, </span>
            <span>One Short Lesson at a Time</span>
          </h1>
          <p className="lead">
            Short lessons, flashcards and practice tests for CompTIA A+, Network+, Security+, Cisco CCNA and Azure AZ-900.
            Made to fit between classes or on the bus home.
          </p>
          <AppStoreBadge size="lg" />
        </div>
        <CertNetwork onShowCourse={onShowCourse} />
      </div>
    </section>
  );
}
