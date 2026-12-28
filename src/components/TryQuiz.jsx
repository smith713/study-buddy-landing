import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { quiz } from "../data/quiz.js";
import { APP_STORE_URL } from "../config.js";
import { Buddy } from "./Buddy.jsx";

const icons = { right: <Check size={18} strokeWidth={3} />, wrong: <X size={18} strokeWidth={3} /> };

/** Three practice questions the visitor can answer before downloading anything. */
export function TryQuiz() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const headingRef = useRef(null);
  const moved = useRef(false);

  const done = index === quiz.length;
  const item = quiz[index];
  const answered = picked !== null;
  const right = answered && picked === item.answer;

  // After "Next question", move focus to the new question for keyboard and screen reader users.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus({ preventScroll: true });
  }, [index]);

  const pick = (choice) => {
    if (answered) return;
    setPicked(choice);
    if (choice === item.answer) setScore(score + 1);
  };
  const goTo = (next) => {
    moved.current = true;
    setPicked(null);
    setIndex(next);
    if (next === 0) setScore(0);
  };
  const stateOf = (i) => {
    if (!answered) return "open";
    if (i === item.answer) return "right";
    return i === picked ? "wrong" : "off";
  };

  const mood = done || right ? "happy" : answered ? "oops" : "ready";

  return (
    <div className="quiz" role="group" aria-label="Try three practice questions">
      <Buddy key={`${index}-${mood}`} mood={mood} className="quiz-buddy" />
      <div className="quiz-card">
        {done ? (
          <div className="quiz-done">
            <h2 ref={headingRef} tabIndex={-1}>
              You got {score} of {quiz.length}
            </h2>
            <p>
              {score === quiz.length
                ? "All of them, before you even downloaded the app."
                : "Every miss is something you know now. That’s how studying works."}{" "}
              There are 660+ more questions in Study Buddy.
            </p>
            <a className="button" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
              Get the app
            </a>
            <button type="button" className="text-button" onClick={() => goTo(0)}>
              Try the questions again
            </button>
          </div>
        ) : (
          <>
            <p className="quiz-meta">
              <span>{item.course}</span>
              <span>
                Question {index + 1} of {quiz.length}
              </span>
            </p>
            <h2 ref={headingRef} tabIndex={-1}>
              {item.question}
            </h2>
            <ul className="quiz-choices">
              {item.choices.map((choice, i) => (
                <li key={choice}>
                  <button type="button" data-state={stateOf(i)} aria-disabled={answered} onClick={() => pick(i)}>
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
                  <b>{right ? "Correct." : `Not quite. It’s ${item.choices[item.answer]}.`}</b> {item.why}
                </p>
              ) : (
                <p className="quiz-hint">Take a guess. You’ll get the reason either way, just like in the app.</p>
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
  );
}
