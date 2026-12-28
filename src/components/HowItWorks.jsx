import { useState } from "react";
import { image } from "../config.js";
import { howSlides } from "../data/howItWorks.js";

function Phone({ slide }) {
  return (
    <div className="phone">
      <div className="phone-screen phone-screen--padded">
        <img key={slide.image} src={image(slide.image)} alt={slide.alt} width="860" height="1864" />
      </div>
    </div>
  );
}

export function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section id="how" className="section section--blue">
      <div className="container how-grid">
        <div>
          <h2>Five minutes is enough to start</h2>
          <p className="lead">Tap a step to see it in the app.</p>
          <ol className="steps">
            {howSlides.map((slide, index) => (
              <li key={slide.image}>
                <button type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
                  <span className="step-number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span>
                    <b>{slide.title}</b>
                    <span>{slide.text}</span>
                  </span>
                </button>
                {index === active && <Phone slide={slide} />}
              </li>
            ))}
          </ol>
        </div>
        <Phone slide={howSlides[active]} />
      </div>
    </section>
  );
}
