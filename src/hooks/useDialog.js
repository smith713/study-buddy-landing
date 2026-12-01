import { useEffect, useRef, useState } from "react";

/**
 * Drives a native <dialog>: opens it with some content, locks page scroll
 * while it is open, and closes on backdrop click.
 */
export function useDialog() {
  const ref = useRef(null);
  const [content, setContent] = useState(null);

  useEffect(() => {
    if (!content) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [content]);

  const open = (value) => {
    setContent(value);
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();

  const dialogProps = {
    ref,
    onClose: () => setContent(null),
    onClick: (event) => {
      if (event.target === event.currentTarget) close();
    },
  };

  return { content, open, close, dialogProps };
}
