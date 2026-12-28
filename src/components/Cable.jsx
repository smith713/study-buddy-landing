import { useEffect, useRef } from "react";

/** The cable that runs down the page from the hero and fills in as the visitor scrolls. Desktop only. */
export function Cable() {
  const fill = useRef(null);

  useEffect(() => {
    const track = fill.current.parentElement;
    const sections = [...track.parentElement.querySelectorAll("section")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = track.getBoundingClientRect();
      const reach = window.innerHeight * 0.6;
      const done = Math.min(1, Math.max(0, (reach - box.top) / box.height));
      fill.current.style.transform = `scaleY(${done})`;
      sections.forEach((section) => {
        section.classList.toggle("is-connected", section.getBoundingClientRect().top + 60 < reach);
      });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="cable" aria-hidden="true">
      <div ref={fill} />
    </div>
  );
}
