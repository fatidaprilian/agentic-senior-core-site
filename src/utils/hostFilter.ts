export type FilterableHost = {
  name: string;
  tier: number;
  delivery: string;
  notes: string;
};

export function filterHosts<T extends FilterableHost>(
  hosts: readonly T[],
  tierFilter: "all" | number,
  query: string,
): T[] {
  const normalizedQuery = query.trim().toLowerCase();
  return hosts.filter((host) => {
    const matchesTier = tierFilter === "all" || host.tier === tierFilter;
    const matchesQuery =
      normalizedQuery === "" ||
      host.name.toLowerCase().includes(normalizedQuery) ||
      host.delivery.toLowerCase().includes(normalizedQuery) ||
      host.notes.toLowerCase().includes(normalizedQuery);
    return matchesTier && matchesQuery;
  });
}
