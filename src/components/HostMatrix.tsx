import { useState } from "react";
import { Search } from "lucide-react";
import CopyCommand from "./CopyCommand";
import UnderlineTabs, { type TabOption } from "./UnderlineTabs";
import {
  HOST_MATRIX,
  TOTAL_HOST_COUNT,
  type HostTier,
} from "../data/hosts";
import { filterHosts } from "../utils/hostFilter";

type TierFilter = "all" | HostTier;

const TIER_FILTERS: readonly TabOption<TierFilter>[] = [
  { id: "all", label: "All Tiers" },
  { id: 1, label: "Tier 1 · Full Hooks" },
  { id: 2, label: "Tier 2 · JS Plugin" },
  { id: 3, label: "Tier 3 · Skills" },
  { id: 4, label: "Tier 4 · Adapter" },
];

export default function HostMatrix() {
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");
  const [query, setQuery] = useState("");

  const filteredHosts = filterHosts(HOST_MATRIX, tierFilter, query);

  return (
    <section
      id="hosts"
      className="section"
      aria-label="4-Tier Host Portability Matrix"
    >
      <div className="container">
        <div className="section-header">
          <h2 className="heading-lg">
            {TOTAL_HOST_COUNT} AI hosts across four tiers.
          </h2>
          <p className="text-lead">
            ASC classifies every editor and terminal agent explicitly so
            runtime hook parity and Git pre-commit fallbacks stay transparent.
          </p>
        </div>

        <div className="matrix-controls">
          <UnderlineTabs
            tabs={TIER_FILTERS}
            activeId={tierFilter}
            onSelect={setTierFilter}
            ariaLabel="Filter hosts by capability tier"
            layoutId="host-tier"
            idPrefix="host-tier-tab"
            panelId="host-matrix-panel"
          />

          <div className="search-field">
            <label htmlFor="host-search" className="sr-only">
              Search AI coding hosts
            </label>
            <Search size={15} className="search-icon" aria-hidden="true" />
            <input
              id="host-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter hosts (e.g. Cursor, Codex)"
              className="search-input"
            />
          </div>
        </div>

        <div
          id="host-matrix-panel"
          role="tabpanel"
          aria-labelledby={`host-tier-tab-${String(tierFilter)}`}
          className="matrix-table-wrap overflow-x-auto"
        >
          {filteredHosts.length === 0 ? (
            <div className="empty-state">
              <p className="text-body">
                No hosts match the current tier or search filter.
              </p>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setTierFilter("all");
                  setQuery("");
                }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <table className="matrix-table">
              <thead>
                <tr>
                  <th scope="col">Host</th>
                  <th scope="col">Tier</th>
                  <th scope="col">Delivery</th>
                  <th scope="col">Hooks (S / Pre / Post / Stop)</th>
                  <th scope="col">Setup Command</th>
                  <th scope="col">Notes</th>
                </tr>
              </thead>
              <tbody>
                {filteredHosts.map((host) => {
                  const hookFlags = [
                    host.sessionStart ? "S" : "—",
                    host.preTool ? "Pre" : "—",
                    host.postTool ? "Post" : "—",
                    host.stop ? "Stop" : "—",
                  ].join(" · ");

                  return (
                    <tr key={host.name}>
                      <td className="font-semibold nowrap">{host.name}</td>
                      <td>
                        <span
                          className={
                            host.tier === 1
                              ? "badge badge-live"
                              : host.tier === 2
                                ? "badge badge-accent"
                                : "badge"
                          }
                        >
                          {host.tierLabel}
                        </span>
                      </td>
                      <td className="nowrap">{host.delivery}</td>
                      <td className="mono-meta nowrap">{hookFlags}</td>
                      <td>
                        <div className="cmd-cell">
                          <code className="inline-code cmd-code">
                            {host.installCmd}
                          </code>
                          <CopyCommand
                            variant="inline"
                            command={host.installCmd}
                            label={`Copy setup command for ${host.name}`}
                          />
                        </div>
                      </td>
                      <td className="text-body min-w-note">{host.notes}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
