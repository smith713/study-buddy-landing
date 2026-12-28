import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { image } from "../config.js";
import { features } from "../data/features.js";

const SWIPE_DISTANCE = 36;

/** Six full app screens. Pick one from the list, tap a neighbour, swipe, or use the arrow buttons. */
export function Screens() {
  const [active, setActive] = useState(0);
  const start = useRef(null);
  const swiped = useRef(false);
  const count = features.length;
  const go = (delta) => setActive((active + delta + count) % count);

  const onPointerUp = (event) => {
    if (start.current == null) return;
    const distance = event.clientX - start.current;
    start.current = null;
    swiped.current = Math.abs(distance) > SWIPE_DISTANCE;
    if (swiped.current) go(distance < 0 ? 1 : -1);
  };

  return (
    <section id="features">
      <div className="container">
        <div className="screens">
          <div>
            <h2>See how it works</h2>
            <ul className="screens-list">
              {features.map((feature, i) => (
                <li key={feature.title}>
                  <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                    <b>{feature.title}</b>
                    <span className="screens-text">
                      <span>{feature.description}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="screens-stage">
            <div
              className="deck"
              onPointerDown={(event) => {
                start.current = event.clientX;
                swiped.current = false;
              }}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (start.current = null)}
            >
              {features.map((feature, i) => {
                let offset = (i - active + count) % count;
                if (offset > count / 2) offset -= count;
                const place = Math.abs(offset) > 1 ? "away" : ["prev", "active", "next"][offset + 1];
                return (
                  <button
                    type="button"
                    key={feature.title}
                    className="phone"
                    data-place={place}
                    tabIndex={-1}
                    aria-hidden={place !== "active"}
                    onClick={() => place !== "active" && !swiped.current && setActive(i)}
                  >
                    <img
                      src={image(feature.image)}
                      alt={place === "active" ? feature.alt : ""}
                      width="786"
                      height="1704"
                      loading="lazy"
                      draggable="false"
                    />
                  </button>
                );
              })}
            </div>
            <div className="screens-controls">
              <button type="button" className="icon-button" onClick={() => go(-1)} aria-label="Previous screen">
                <ChevronLeft size={18} />
              </button>
              <p aria-live="polite">
                <b>{features[active].title}</b>
                <span>{features[active].description}</span>
              </p>
              <button type="button" className="icon-button" onClick={() => go(1)} aria-label="Next screen">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
