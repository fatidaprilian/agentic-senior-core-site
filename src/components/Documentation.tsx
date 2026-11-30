import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import UnderlineTabs from "./UnderlineTabs";
import { DOC_MANUALS, REFERENCE_GROUPS } from "../data/skills";

type RefGroupKey = keyof typeof REFERENCE_GROUPS;

const DOC_GROUP_TABS = (
  Object.keys(REFERENCE_GROUPS) as RefGroupKey[]
).map((key) => ({
  id: key,
  label: key,
}));

export default function Documentation() {
  const [activeGroup, setActiveGroup] = useState<RefGroupKey>("Rules");

  return (
    <section
      id="docs"
      className="section"
      aria-label="Documentation and Manuals"
    >
      <div className="container">
        <div className="section-header">
          <h2 className="heading-lg">
            Manuals, rules, and{" "}
            <em className="serif-italic">empirical citations.</em>
          </h2>
          <p className="text-lead">
            Every rule and hook in Agentic-Senior-Core traces directly to
            repository manuals and peer-reviewed or industry standards.
          </p>
        </div>

        <div className="grid-12 grid-align-start">
          <ul
            className="col-5 doc-links-list"
            aria-label="Source repository manuals"
          >
            {DOC_MANUALS.map((manual) => (
              <li key={manual.title} className="doc-link-item">
                <a
                  href={manual.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doc-link-anchor"
                >
                  <div>
                    <div className="mono-meta">Manual {manual.index}</div>
                    <h3 className="heading-sm mt-xs">{manual.title}</h3>
                    <p className="text-body mt-xs">{manual.description}</p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="icon-trailing"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="col-7 panel p-panel-lg">
            <div className="mb-md">
              <UnderlineTabs
                tabs={DOC_GROUP_TABS}
                activeId={activeGroup}
                onSelect={setActiveGroup}
                ariaLabel="Specification categories"
                layoutId="docs-tab"
                idPrefix="docs-tab"
                panelId="docs-tabpanel"
              />
            </div>

            <AnimatePresence mode="wait">
              <m.ul
                key={activeGroup}
                id="docs-tabpanel"
                role="tabpanel"
                aria-labelledby={`docs-tab-${activeGroup}`}
                className="ledger-list"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
              >
                {REFERENCE_GROUPS[activeGroup].map((entry) => (
                  <li key={entry.name} className="ledger-item">
                    <span className="badge badge-live">{entry.name}</span>
                    <p className="text-body mt-sm">{entry.body}</p>
                  </li>
                ))}
              </m.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
