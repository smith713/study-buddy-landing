import { AppStoreBadge } from "./AppStoreBadge.jsx";
import { CertNetwork } from "./CertNetwork.jsx";

export function Hero({ onShowCourse }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <h1>Study for Your First IT Certification, One Short Lesson at a Time</h1>
          <p className="lead">
            Lessons, quizzes and timed practice exams for five popular certs. Made to fit between classes or on the bus
            home.
          </p>
          <AppStoreBadge size="lg" />
          <p className="hero-note">Free on iPhone and iPad. Try any course before you buy.</p>
        </div>
        <CertNetwork onShowCourse={onShowCourse} />
      </div>
    </section>
  );
}
