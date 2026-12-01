import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { image } from "../config.js";
import { howSlides, steps } from "../data/howItWorks.js";
import { AppStoreBadge } from "./AppStoreBadge.jsx";

const SWIPE_DISTANCE = 40;

function PhoneCarousel() {
  const [active, setActive] = useState(0);
  const pointerStart = useRef(null);
  const count = howSlides.length;
  const go = (delta) => setActive((index) => (index + delta + count) % count);
  const current = howSlides[active];

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      go(event.key === "ArrowRight" ? 1 : -1);
    }
  };
  const onPointerUp = (event) => {
    if (pointerStart.current == null) return;
    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(distance) > SWIPE_DISTANCE) go(distance < 0 ? 1 : -1);
  };

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Study Buddy app screens"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div
        className="carousel-stage"
        onPointerDown={(event) => (pointerStart.current = event.clientX)}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (pointerStart.current = null)}
      >
        {howSlides.map((slide, index) => {
          let offset = (index - active + count) % count;
          if (offset > count / 2) offset -= count;
          const distance = Math.abs(offset);
          const isActive = offset === 0;
          return (
            <button
              type="button"
              key={slide.image}
              className={`carousel-phone${isActive ? " is-active" : ""}`}
              style={{
                transform: `translateX(calc(-50% + ${offset * 62}%)) scale(${1 - distance * 0.14}) rotate(${offset * 4}deg)`,
                zIndex: 10 - distance,
                opacity: distance > 1 ? 0 : isActive ? 1 : 0.5,
                visibility: distance > 1 ? "hidden" : "visible",
              }}
              aria-hidden={!isActive}
              tabIndex={-1}
              onClick={() => !isActive && setActive(index)}
            >
              <span className="carousel-screen">
                <img src={image(slide.image)} alt={isActive ? slide.alt : ""} loading="lazy" draggable="false" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="carousel-caption" aria-live="polite">
        <p className="carousel-step">Step {current.step}</p>
        <h3>{current.title}</h3>
        <p>{current.text}</p>
      </div>

      <div className="carousel-controls">
        <button type="button" className="icon-button icon-button--round" onClick={() => go(-1)} aria-label="Previous screen">
          <ChevronLeft size={20} />
        </button>
        <div className="carousel-dots">
          {howSlides.map((slide, index) => (
            <button
              type="button"
              key={slide.image}
              aria-label={`Show screen ${index + 1} of ${count}: ${slide.title}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <button type="button" className="icon-button icon-button--round" onClick={() => go(1)} aria-label="Next screen">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how" className="section">
      <div className="container how-grid">
        <PhoneCarousel />
        <div className="how-copy">
          <p className="kicker">Simple by design</p>
          <h2>
            A better way to <span className="gradient-text">show up for yourself.</span>
          </h2>
          <p className="section-lead">
            Whether you have five minutes or a full study session, Study Buddy helps you make the most of it.
          </p>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step.number}>
                <span className="step-number" aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <AppStoreBadge size="md" />
        </div>
      </div>
    </section>
  );
}
