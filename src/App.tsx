import { LazyMotion, MotionConfig, domMax } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BenchmarksSection from "./components/BenchmarksSection";
import GateStorySection from "./components/GateStorySection";
import CodeCraftSection from "./components/CodeCraftSection";
import WorkflowsAndHostsSection from "./components/WorkflowsAndHostsSection";
import Installation from "./components/Installation";
import Footer from "./components/Footer";
import { useActiveSection } from "./hooks/useActiveSection";
import { useNpmVersion } from "./hooks/useNpmVersion";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

const SECTION_IDS = [
  "benchmarks",
  "guards",
  "compare",
  "workflows",
  "install",
] as const;

function App() {
  useSmoothScroll();
  const activeSection = useActiveSection(SECTION_IDS);
  const { version } = useNpmVersion();

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar activeSection={activeSection} />
        <main id="main-content" className="page">
          <Hero />
          <BenchmarksSection />
          <GateStorySection />
          <CodeCraftSection />
          <WorkflowsAndHostsSection />
          <Installation />
        </main>
        <Footer version={version} />
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
