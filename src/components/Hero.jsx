import { AppStoreBadge } from "./AppStoreBadge.jsx";
import { TryQuiz } from "./TryQuiz.jsx";

/** The top of the page is a giant No. 2 pencil: eraser (header), metal band, yellow barrel, sharpened tip. */
export function Hero() {
  return (
    <section className="hero">
      <div className="ferrule" aria-hidden="true" />
      <div className="barrel">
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
      <svg className="pencil-tip" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H1440L770 224Q720 240 670 224Z" fill="#F6D9AE" />
        <path d="M563 188H877L770 224Q720 240 670 224Z" fill="#14233F" />
        <path d="M0 0H360Q180 76 0 0Z" fill="#F4B400" />
        <path d="M360 0H1080Q720 124 360 0Z" fill="#FFC72C" />
        <path d="M1080 0H1440Q1260 76 1080 0Z" fill="#FFDA6B" />
      </svg>
    </section>
  );
}
