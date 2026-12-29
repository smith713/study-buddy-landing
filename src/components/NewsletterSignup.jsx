import { useEffect, useRef, useState } from "react";
import { asset } from "../config.js";

const MIN_HEIGHT = 150;
const MAX_HEIGHT = 1200;

/**
 * MailerLite signup form. It lives in public/signup.html and runs in an iframe,
 * which reports its height so the frame never scrolls.
 */
export function NewsletterSignup() {
  const frameRef = useRef(null);
  const [height, setHeight] = useState(190);

  useEffect(() => {
    const onMessage = (event) => {
      if (event.origin !== window.location.origin || event.source !== frameRef.current?.contentWindow) return;
      const { type, height: next } = event.data ?? {};
      if (type === "studybuddy-form-height" && Number.isFinite(next)) {
        setHeight(Math.max(MIN_HEIGHT, Math.min(MAX_HEIGHT, next)));
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={frameRef}
      className="signup-frame"
      title="Study Buddy email signup"
      src={asset("signup.html?v=network-3")}
      style={{ height }}
    />
  );
}
