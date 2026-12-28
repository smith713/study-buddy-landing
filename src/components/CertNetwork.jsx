import { useEffect, useRef, useState } from "react";
import { image } from "../config.js";
import { courses } from "../data/courses.js";
import { useReducedMotion } from "../hooks/useReducedMotion.js";

// The picture is drawn on a 520 x 430 board and scaled to fit.
const WIDTH = 520;
const HEIGHT = 430;
const HUB = { x: 260, y: 236 };
const HOMES = [
  { x: 58, y: 122 },
  { x: 260, y: 58 },
  { x: 462, y: 122 },
  { x: 440, y: 358 },
  { x: 80, y: 358 },
];
const PACKETS = [0, 1, 2];
const TOUR_STEP = 2600;

/** Point on the curve from a node to the hub, t from 0 to 1. */
function along(node, bend, t) {
  const u = 1 - t;
  return {
    x: u * u * node.x + 2 * u * t * bend.x + t * t * HUB.x,
    y: u * u * node.y + 2 * u * t * bend.y + t * t * HUB.y,
  };
}

/** Control point that gives each cable a little slack. */
function bendOf(node) {
  return {
    x: (node.x + HUB.x) / 2 + (HUB.y - node.y) * 0.16,
    y: (node.y + HUB.y) / 2 + (node.x - HUB.x) * 0.16,
  };
}

/**
 * The Study Buddy logo as the hub of a small network, with one node per certification.
 * Nodes can be clicked, or dragged with a mouse; they spring back when released.
 */
export function CertNetwork({ onShowCourse }) {
  const [active, setActive] = useState(0);
  const [touring, setTouring] = useState(true);
  const reduced = useReducedMotion();
  const board = useRef(null);
  const nodeEls = useRef([]);
  const cableEls = useRef([]);
  const packetEls = useRef([]);
  const activeRef = useRef(0);
  const nodes = useRef(HOMES.map((home) => ({ ...home, vx: 0, vy: 0 })));
  const drag = useRef(null);
  const course = courses[active];

  activeRef.current = active;

  // Show each certification once, then stop. Any interaction stops the tour early.
  useEffect(() => {
    if (!touring || reduced) return;
    const timer = setTimeout(() => {
      if (active === courses.length - 1) {
        setActive(0);
        setTouring(false);
      } else setActive(active + 1);
    }, TOUR_STEP);
    return () => clearTimeout(timer);
  }, [active, touring, reduced]);

  useEffect(() => {
    let frame = 0;
    let visible = true;

    const draw = (time) => {
      nodes.current.forEach((node, i) => {
        if (drag.current?.index !== i) {
          const drift = reduced ? 0 : 5;
          const homeX = HOMES[i].x + Math.sin(time / 1700 + i * 1.7) * drift;
          const homeY = HOMES[i].y + Math.cos(time / 2100 + i * 2.3) * drift;
          node.vx = (node.vx + (homeX - node.x) * 0.045) * 0.86;
          node.vy = (node.vy + (homeY - node.y) * 0.045) * 0.86;
          node.x += node.vx;
          node.y += node.vy;
        }
        const el = nodeEls.current[i];
        el.style.left = `${(node.x / WIDTH) * 100}%`;
        el.style.top = `${(node.y / HEIGHT) * 100}%`;

        const bend = bendOf(node);
        cableEls.current[i].setAttribute("d", `M${node.x} ${node.y}Q${bend.x} ${bend.y} ${HUB.x} ${HUB.y}`);
        PACKETS.forEach((n) => {
          const dot = packetEls.current[i * PACKETS.length + n];
          const isActive = activeRef.current === i;
          if (reduced || (!isActive && n > 0)) {
            dot.setAttribute("opacity", 0);
            return;
          }
          const t = (time / (isActive ? 1500 : 4200) + n / PACKETS.length + i * 0.21) % 1;
          const point = along(node, bend, t);
          dot.setAttribute("cx", point.x);
          dot.setAttribute("cy", point.y);
          dot.setAttribute("opacity", 1);
        });
      });
      if (visible && !reduced) frame = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduced) frame = requestAnimationFrame(draw);
    });
    observer.observe(board.current);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [reduced]);

  const choose = (index) => {
    setTouring(false);
    setActive(index);
  };

  const onPointerDown = (event, index) => {
    // Touch keeps its normal job, scrolling the page.
    if (event.pointerType === "touch" || reduced) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { index };
    setTouring(false);
  };
  const onPointerMove = (event) => {
    if (!drag.current) return;
    const box = board.current.getBoundingClientRect();
    const node = nodes.current[drag.current.index];
    node.x = Math.min(WIDTH - 40, Math.max(40, ((event.clientX - box.left) / box.width) * WIDTH));
    node.y = Math.min(HEIGHT - 40, Math.max(40, ((event.clientY - box.top) / box.height) * HEIGHT));
    node.vx = 0;
    node.vy = 0;
  };
  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div className="network">
      <div className="network-board" ref={board} role="group" aria-label="Certifications in Study Buddy">
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
          <circle className="network-ring" cx={HUB.x} cy={HUB.y} r="146" />
          <circle className="network-ring" cx={HUB.x} cy={HUB.y} r="184" />
          {courses.map((item, i) => (
            <g key={item.name} className={i === active ? "is-active" : undefined}>
              <path className="cable-line" ref={(el) => (cableEls.current[i] = el)} />
              {PACKETS.map((n) => (
                <circle
                  key={n}
                  className="packet"
                  r="3.5"
                  opacity="0"
                  ref={(el) => (packetEls.current[i * PACKETS.length + n] = el)}
                />
              ))}
            </g>
          ))}
        </svg>
        <div className="network-hub">
          <span key={active} className="network-pulse" aria-hidden="true" />
          <img
            key={`buddy-${active}`}
            src={image("buddy.png")}
            alt="Study Buddy, a smiling open book with one hand on its hip and the other holding a checkmark"
            width="639"
            height="542"
          />
        </div>
        {courses.map((item, i) => (
          <button
            type="button"
            key={item.name}
            ref={(el) => (nodeEls.current[i] = el)}
            className={`network-node${HOMES[i].y < 80 ? " network-node--top" : ""}`}
            aria-pressed={i === active}
            onClick={() => choose(i)}
            onPointerDown={(event) => onPointerDown(event, i)}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <span className="network-badge">
              <img src={image(item.badge)} alt="" draggable="false" />
            </span>
            {item.short}
          </button>
        ))}
      </div>
      <div className="network-info" key={course.name}>
        <p>
          <b>{course.name}</b> {course.line}
        </p>
        <button type="button" className="link-button" onClick={() => onShowCourse(course.name)}>
          What’s on the exam
        </button>
      </div>
    </div>
  );
}
