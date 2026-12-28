import { X } from "lucide-react";
import { image } from "../config.js";
import { features } from "../data/features.js";
import { useDialog } from "../hooks/useDialog.js";

export function Features() {
  const { content: preview, open, close, dialogProps } = useDialog();

  return (
    <section id="features" className="section">
      <div className="container">
        <div className="intro">
          <h2>What’s in your backpack</h2>
          <p className="lead">105 short lessons, 660+ practice questions, and tools that show you what to study next.</p>
        </div>

        <ul className="feature-grid">
          {features.map((feature) => (
            <li key={feature.title} className={`feature feature--${feature.color}${feature.wide ? " feature--wide" : ""}`}>
              <div className="feature-copy">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
              <button
                type="button"
                className="feature-shot"
                aria-haspopup="dialog"
                aria-label={`Enlarge screenshot: ${feature.title}`}
                onClick={() => open(feature)}
              >
                <img src={image(feature.image)} alt={feature.alt} loading="lazy" width="1290" height="2340" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog className="dialog dialog--screenshot" aria-labelledby="screenshot-title" {...dialogProps}>
        {preview && (
          <>
            <div className="dialog-header">
              <h3 id="screenshot-title">{preview.title}</h3>
              <button type="button" className="icon-button" autoFocus onClick={close} aria-label="Close screenshot">
                <X size={22} />
              </button>
            </div>
            <img src={image(preview.image)} alt={preview.alt} />
          </>
        )}
      </dialog>
    </section>
  );
}
