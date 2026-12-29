import { useState } from "react";
import { Header } from "./components/Header.jsx";
import { Hero } from "./components/Hero.jsx";
import { Screens } from "./components/Screens.jsx";
import { TryQuiz } from "./components/TryQuiz.jsx";
import { Courses } from "./components/Courses.jsx";
import { Start } from "./components/Start.jsx";
import { Footer } from "./components/Footer.jsx";
import { BackToTop } from "./components/BackToTop.jsx";
import { Cable } from "./components/Cable.jsx";

export function App() {
  const [openCourse, setOpenCourse] = useState(null);

  // The hero network links straight to a course: open its row, then scroll to it.
  const showCourse = (name) => {
    setOpenCourse(name);
    document.getElementById("courses").scrollIntoView();
  };

  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero onShowCourse={showCourse} />
        <div className="wired">
          <Cable />
          <Screens />
          <TryQuiz />
          <Courses openCourse={openCourse} onToggle={setOpenCourse} />
          <Start />
        </div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
