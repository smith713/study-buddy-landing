import { X } from "lucide-react";
import { image } from "../config.js";
import { featureGroups } from "../data/features.js";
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

        {featureGroups.map((group) => (
          <section key={group.name} className={`shelf shelf--${group.name}`} aria-labelledby={`shelf-${group.name}`}>
            <h3 id={`shelf-${group.name}`}>{group.title}</h3>
            <ul>
              {group.features.map((feature) => (
                <li key={feature.title}>
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                  <button
                    type="button"
                    className="phone"
                    aria-haspopup="dialog"
                    aria-label={`Enlarge screenshot: ${feature.title}`}
                    onClick={() => open(feature)}
                  >
                    <img
                      className="phone-screen"
                      src={image(feature.image)}
                      alt={feature.alt}
                      loading="lazy"
                      width="786"
                      height="1704"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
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
