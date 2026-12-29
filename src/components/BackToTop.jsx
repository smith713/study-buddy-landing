import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Arrow in the bottom-right corner. It appears once the visitor has scrolled past the first screen. */
export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a className="back-to-top" href="#top" aria-label="Back to top" data-shown={shown} inert={shown ? undefined : ""}>
      <ArrowUp size={22} aria-hidden="true" />
    </a>
  );
}
