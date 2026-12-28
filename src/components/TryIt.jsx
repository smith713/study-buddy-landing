import { TryQuiz } from "./TryQuiz.jsx";

export function TryIt() {
  return (
    <section id="try" className="section section--teal">
      <div className="container try-grid">
        <div>
          <h2>Try three questions right now</h2>
          <p className="lead">No download, no sign-up. You’ll get the reason behind every answer, just like in the app.</p>
        </div>
        <TryQuiz />
      </div>
    </section>
  );
}
