import { ChevronRight, Sparkles } from "lucide-react";
import { AppStoreBadge } from "./AppStoreBadge.jsx";
import { HeroPhones } from "./HeroPhones.jsx";

const stats = [
  { value: "5", label: "certification paths" },
  { value: "105", label: "bite-sized lessons" },
  { value: "660+", label: "practice questions" },
];

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={14} aria-hidden="true" /> Now on the App Store
          </p>
          <h1>
            Big goals.
            <br />
            Better study habits.
            <br />
            <span className="gradient-text">Meet your Study Buddy.</span>
          </h1>
          <p className="hero-lead">
            Your personal space to learn, practice, and build confidence for your next IT certification. One
            lesson, one quiz, one win at a time.
          </p>
          <div className="hero-actions">
            <AppStoreBadge size="lg" />
            <a className="button button--ghost" href="#how">
              See how it works <ChevronRight size={18} aria-hidden="true" />
            </a>
          </div>
          <p className="hero-note">Free to download for iPhone and iPad. Unlock courses with a one-time purchase.</p>
          <dl className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroPhones />
      </div>
    </section>
  );
}
