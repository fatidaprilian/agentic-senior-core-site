import { LazyMotion, MotionConfig } from "motion/react";

const loadMotionFeatures = () =>
  import("motion/react").then((mod) => mod.domMax);
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CodeCraftSection from "./components/CodeCraftSection";
import Features from "./components/Features";
import SkillsExplorer from "./components/SkillsExplorer";
import BenchmarksSection from "./components/BenchmarksSection";
import HostMatrix from "./components/HostMatrix";
import Installation from "./components/Installation";
import Documentation from "./components/Documentation";
import Footer from "./components/Footer";
import { useActiveSection } from "./hooks/useActiveSection";
import { useNpmVersion } from "./hooks/useNpmVersion";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

const SECTION_IDS = [
  "how",
  "hooks",
  "skills",
  "benchmarks",
  "hosts",
  "install",
  "docs",
] as const;

function App() {
  useSmoothScroll();
  const activeSection = useActiveSection(SECTION_IDS);
  const { version, shortVersion } = useNpmVersion();

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar shortVersion={shortVersion} activeSection={activeSection} />
        <main id="main-content" className="page">
          <Hero />
          <CodeCraftSection />
          <Features />
          <SkillsExplorer />
          <BenchmarksSection shortVersion={shortVersion} />
          <HostMatrix />
          <Installation shortVersion={shortVersion} />
          <Documentation />
        </main>
        <Footer version={version} />
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
