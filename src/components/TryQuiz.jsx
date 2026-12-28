import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { quiz } from "../data/quiz.js";
import { APP_STORE_URL } from "../config.js";

const icons = { right: <Check size={15} strokeWidth={3} />, wrong: <X size={15} strokeWidth={3} /> };

/** Three practice questions the visitor can answer before downloading anything. */
export function TryQuiz() {
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState([]);
  const headingRef = useRef(null);
  const moved = useRef(false);

  const done = index === quiz.length;
  const item = quiz[index];
  const picked = picks[index];
  const answered = picked !== undefined;
  const isRight = (i) => picks[i] === quiz[i].answer;
  const score = quiz.filter((_, i) => isRight(i)).length;

  // After "Next question", move focus to the new question for keyboard and screen reader users.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus({ preventScroll: true });
  }, [index]);

  const goTo = (next) => {
    moved.current = true;
    if (next === 0) setPicks([]);
    setIndex(next);
  };
  const stateOf = (i) => {
    if (!answered) return "open";
    if (i === item.answer) return "right";
    return i === picked ? "wrong" : "off";
  };

  return (
    <section id="try">
      <div className="container quiz-grid">
        <div>
          <h2>Try Three Questions</h2>
          <p className="lead">No download needed. You’ll see the reason behind every answer, just like in the app.</p>
          <ol className="quiz-track" aria-label="Your answers">
            {quiz.map((question, i) => (
              <li
                key={question.course}
                data-state={picks[i] === undefined ? "open" : isRight(i) ? "right" : "wrong"}
                aria-current={i === index ? "step" : undefined}
              >
                <span>{picks[i] === undefined ? i + 1 : icons[isRight(i) ? "right" : "wrong"]}</span>
                {question.course}
              </li>
            ))}
          </ol>
        </div>
        <div className="quiz-card">
          <div className="quiz-body" key={index}>
            {done ? (
              <>
                <h3 ref={headingRef} tabIndex={-1}>
                  You Got {score} of {quiz.length}
                </h3>
                <p>
                  {score === quiz.length
                    ? "All of them, and you haven’t even downloaded the app."
                    : "Now you know the ones you missed. That’s how studying works."}{" "}
                  There are 660+ more questions in Study Buddy.
                </p>
                <div className="quiz-actions">
                  <a className="button" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                    Get the app
                  </a>
                  <button type="button" className="link-button" onClick={() => goTo(0)}>
                    Try again
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3 ref={headingRef} tabIndex={-1}>
                  {item.question}
                </h3>
                <ul>
                  {item.choices.map((choice, i) => (
                    <li key={choice}>
                      <button
                        type="button"
                        data-state={stateOf(i)}
                        aria-disabled={answered}
                        onClick={() => !answered && setPicks([...picks, i])}
                      >
                        <span className="bubble" aria-hidden="true">
                          {icons[stateOf(i)] ?? "ABC"[i]}
                        </span>
                        {choice}
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="quiz-feedback" aria-live="polite">
                  {answered ? (
                    <p>
                      <b>{isRight(index) ? "Correct." : `Not quite. It’s ${item.choices[item.answer]}.`}</b> {item.why}
                    </p>
                  ) : (
                    <p>Not sure? Take a guess.</p>
                  )}
                </div>
                {answered && (
                  <button type="button" className="button" onClick={() => goTo(index + 1)}>
                    {index + 1 < quiz.length ? "Next question" : "See my score"}
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
