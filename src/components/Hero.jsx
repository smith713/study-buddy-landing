import { image } from "../config.js";
import { AppStoreBadge } from "./AppStoreBadge.jsx";
import { Buddy } from "./Buddy.jsx";

const screens = [
  { name: "left", file: "hero-learn.jpg", alt: "A+ lessons screen with course progress" },
  { name: "right", file: "hero-trend.jpg", alt: "Progress screen with practice exam scores going up over time" },
  { name: "front", file: "hero-home.jpg", alt: "Home screen with today’s next Security+ lesson" },
];

/** App screens stand up out of the mascot like a pop-up book. */
export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>The study buddy for your first IT cert</h1>
          <p className="lead">
            Short lessons, quick quizzes and practice exams for A+, Network+, Security+, CCNA and Azure. Made to fit
            between classes, on the bus, or before practice.
          </p>
          <AppStoreBadge size="lg" />
          <p className="hero-note">Free to download for iPhone and iPad. Try any course before you buy.</p>
        </div>
        <div className="popup">
          <div className="popup-stage">
            {screens.map((screen) => (
              <div key={screen.name} className={`popup-phone popup-phone--${screen.name}`}>
                <img src={image(screen.file)} alt={screen.alt} width="786" height="1704" />
              </div>
            ))}
            <Buddy />
          </div>
        </div>
      </div>
    </section>
  );
}
