import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const SHOW_AFTER = 700;

/** Floating "back to top" link, shown once the visitor has scrolled past the hero. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a className="to-top" href="#top" aria-label="Back to top" data-hidden={!visible} tabIndex={visible ? 0 : -1}>
      <ArrowUp size={20} />
    </a>
  );
}
