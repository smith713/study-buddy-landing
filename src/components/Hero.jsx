import { AppStoreBadge } from "./AppStoreBadge.jsx";
import { TryQuiz } from "./TryQuiz.jsx";

/** The hero is the top page of an open book, with more pages and the cover showing below it. */
export function Hero() {
  return (
    <section className="hero">
      <div className="page">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>Your first IT cert starts with one question.</h1>
            <p className="lead">
              Study Buddy turns A+, Network+, Security+, CCNA and Azure into short lessons and quick quizzes. Fit one in
              between classes, on the bus, or before practice.
            </p>
            <AppStoreBadge size="lg" />
            <p className="hero-note">
              Free to download for iPhone and iPad, with a free preview of every course. Unlock a full course with a
              one-time purchase.
            </p>
          </div>
          <TryQuiz />
        </div>
      </div>
      <svg className="page-edge" viewBox="0 0 1440 190" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H1440V96C1130 78 860 96 720 190C580 96 310 78 0 96Z" fill="#5B3FD6" />
        <path d="M0 0H1440V64C1130 46 860 64 720 158C580 64 310 46 0 64Z" fill="#65A6FF" />
        <path d="M0 0H1440V32C1130 14 860 32 720 126C580 32 310 14 0 32Z" fill="#5EEAD4" />
      </svg>
    </section>
  );
}
