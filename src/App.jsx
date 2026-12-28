import { Header } from "./components/Header.jsx";
import { Hero } from "./components/Hero.jsx";
import { TryIt } from "./components/TryIt.jsx";
import { Courses } from "./components/Courses.jsx";
import { HowItWorks } from "./components/HowItWorks.jsx";
import { Features } from "./components/Features.jsx";
import { Download } from "./components/Download.jsx";
import { Footer } from "./components/Footer.jsx";

export function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <TryIt />
        <Courses />
        <HowItWorks />
        <Features />
        <Download />
      </main>
      <Footer />
    </div>
  );
}
