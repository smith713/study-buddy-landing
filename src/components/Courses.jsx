import { ArrowUpRight, X } from "lucide-react";
import { image } from "../config.js";
import { courses } from "../data/courses.js";
import { useDialog } from "../hooks/useDialog.js";

export function Courses() {
  const { content: course, open, close, dialogProps } = useDialog();

  return (
    <section id="courses" className="section">
      <div className="container">
        <div className="intro">
          <h2>Which one sounds like you?</h2>
          <p className="lead">
            An IT certification is an exam that shows employers what you can do with tech. Pick the card that fits and
            see what’s on the test.
          </p>
        </div>

        <ul className="index-cards">
          {courses.map((item) => (
            <li key={item.name}>
              <button type="button" className="index-card" aria-haspopup="dialog" onClick={() => open(item)}>
                <span className="index-card-hook">{item.hook}</span>
                <span className="index-card-foot">
                  <img src={image(item.badge)} alt="" width="72" height="72" loading="lazy" />
                  <span>
                    <b>{item.name}</b>
                    <span className="index-card-link">See what’s on it</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
          <li className="index-tip">
            <h3>Not sure yet?</h3>
            <p>A+ covers the basics of computers, so it’s a good first pick. Every course has a free preview.</p>
          </li>
        </ul>
      </div>

      <dialog className="dialog" aria-labelledby="course-title" {...dialogProps}>
        {course && (
          <>
            <div className="dialog-header">
              <h2 id="course-title">{course.name}</h2>
              <button type="button" className="icon-button" autoFocus onClick={close} aria-label="Close exam information">
                <X size={22} />
              </button>
            </div>
            <p>{course.label}</p>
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
