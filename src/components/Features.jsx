import { Maximize2, X } from "lucide-react";
import { image } from "../config.js";
import { features } from "../data/features.js";
import { useDialog } from "../hooks/useDialog.js";
import { SectionIntro } from "./SectionIntro.jsx";

export function Features() {
  const { content: preview, open, close, dialogProps } = useDialog();

  return (
    <section id="features" className="section">
      <div className="container">
        <SectionIntro
          kicker="Everything you need"
          title={
            <>
              Less stress. <span className="gradient-text">More progress.</span>
            </>
          }
        >
          Powerful study tools, without the overwhelm. Stay focused on what matters most: learning.
        </SectionIntro>

        <ul className="feature-grid" aria-label="Study Buddy features">
          {features.map((feature) => (
            <li key={feature.title} className="feature-card">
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
                <img src={image(feature.image)} alt={feature.alt} loading="lazy" />
                <span className="feature-zoom" aria-hidden="true">
                  <Maximize2 size={16} />
                </span>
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
            <img className="dialog-screenshot" src={image(preview.image)} alt={preview.alt} />
          </>
        )}
      </dialog>
    </section>
  );
}
