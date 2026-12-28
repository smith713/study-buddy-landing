import { ArrowUpRight, Plus } from "lucide-react";
import { image } from "../config.js";
import { courses } from "../data/courses.js";

export function Courses({ openCourse, onToggle }) {
  return (
    <section id="courses">
      <div className="container courses-grid">
        <div>
          <h2>Five certs to choose from</h2>
          <p className="lead">
            An IT certification is an exam that shows employers what you can do with tech. New to all this? Start with
            A+.
          </p>
        </div>
        <ul className="courses">
          {courses.map((course) => {
            const open = openCourse === course.name;
            const id = `course-${course.short.toLowerCase().replace(/[^a-z0-9]+/g, "")}`;
            return (
              <li key={course.name} data-open={open}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={id}
                    onClick={() => onToggle(open ? null : course.name)}
                  >
                    <img src={image(course.badge)} alt="" width="44" height="44" loading="lazy" />
                    <span>
                      <b>{course.name}</b>
                      <span>{course.label}</span>
                    </span>
                    <Plus size={20} aria-hidden="true" />
                  </button>
                </h3>
                <div className="course-panel" id={id} inert={open ? undefined : ""}>
                  <div>
                    <p>{course.overview}</p>
                    <ul>
                      {course.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                    <p>{course.why}</p>
                    <a href={course.url} target="_blank" rel="noopener noreferrer">
                      Official exam details <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
