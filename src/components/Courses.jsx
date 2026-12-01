import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { image } from "../config.js";
import { courses } from "../data/courses.js";
import { useDialog } from "../hooks/useDialog.js";
import { SectionIntro } from "./SectionIntro.jsx";

export function Courses() {
  const { content: course, open, close, dialogProps } = useDialog();

  return (
    <section id="courses" className="section section--tinted">
      <div className="container">
        <SectionIntro
          kicker="Choose your path"
          title={
            <>
              Your next certification <span className="gradient-text">starts here.</span>
            </>
          }
        >
          Five study paths for popular IT certifications. Try a free preview of any course, then unlock only the
          ones you need with a one-time purchase.
        </SectionIntro>

        <ul className="course-grid">
          {courses.map((item) => (
            <li key={item.name}>
              <button type="button" className="course-card" aria-haspopup="dialog" onClick={() => open(item)}>
                <span className="course-badge">
                  <img src={image(item.badge)} alt="" loading="lazy" />
                </span>
                <span className="course-name">{item.name}</span>
                <span className="course-label">{item.label}</span>
                <span className="course-more">
                  Explore exam <ArrowRight size={15} aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog className="dialog dialog--course" aria-labelledby="course-title" {...dialogProps}>
        {course && (
          <>
            <div className="dialog-header">
              <p className="kicker">Choose your path</p>
              <button type="button" className="icon-button" autoFocus onClick={close} aria-label="Close exam information">
                <X size={22} />
              </button>
            </div>
            <h2 id="course-title">{course.name}</h2>
            <p className="course-dialog-label">{course.label}</p>
            <h3>About the exam</h3>
            <p>{course.overview}</p>
            <h3>What it covers</h3>
            <ul>
              {course.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <h3>Why it matters</h3>
            <p>{course.why}</p>
            <a className="course-source" href={course.url} target="_blank" rel="noopener noreferrer">
              Official certification details <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </>
        )}
      </dialog>
    </section>
  );
}
