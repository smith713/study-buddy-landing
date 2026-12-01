import { Check, History, Timer, Zap } from "lucide-react";
import { image } from "../config.js";

const phones = [
  {
    position: "right",
    image: "app-progress.jpg",
    alt: "Study Buddy Progress screen with timed exam score trend",
  },
  {
    position: "left",
    image: "app-learn.jpg",
    alt: "Study Buddy A+ lessons screen showing Core 1 modules and course progress",
  },
  {
    position: "front",
    image: "app-home.jpg",
    alt: "Study Buddy home screen with the daily study plan and next Security+ lesson",
  },
];

const callouts = [
  { id: "review", icon: History, title: "Smart Review", text: "Weak spots come back" },
  { id: "challenge", icon: Zap, title: "Daily challenge unlocked", text: "New set every day at 8:00 AM" },
  { id: "complete", icon: Check, title: "Chapter complete", text: "A+ Core 1 · Mobile devices" },
];

export function HeroPhones() {
  return (
    <div className="hero-phones" role="group" aria-label="Study Buddy iPhone app screenshots">
      <div className="hero-phones-stage">
        <div className="hero-phones-glow" aria-hidden="true" />
        {phones.map((phone) => (
          <div key={phone.position} className={`device device--${phone.position}`}>
            <div className="device-screen">
              <img src={image(phone.image)} alt={phone.alt} />
            </div>
          </div>
        ))}
        <div className="hero-pill" aria-hidden="true">
          <span>
            <Timer size={18} strokeWidth={2.4} />
          </span>
          Exam simulator ready
        </div>
        {callouts.map(({ id, icon: Icon, title, text }) => (
          <div key={id} className={`hero-callout hero-callout--${id}`} aria-hidden="true">
            <span className="hero-callout-icon">
              <Icon size={20} strokeWidth={2.4} />
            </span>
            <span>
              <b>{title}</b>
              <small>{text}</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
