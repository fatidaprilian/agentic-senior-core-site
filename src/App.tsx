import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Installation from "./components/Installation";
import TerminalDemo from "./components/TerminalDemo";
import Documentation from "./components/Documentation";
import Footer from "./components/Footer";
import { useNpmVersion } from "./hooks/useNpmVersion";

function App() {
  const { version, shortVersion, status } = useNpmVersion();

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar shortVersion={shortVersion} />
      <main id="main-content" className="page">
        <Hero version={version} status={status} />
        <Features />
        <Installation shortVersion={shortVersion} />
        <TerminalDemo />
        <Documentation />
      </main>
      <Footer version={version} />
    </MotionConfig>
  );
}

export default App;
