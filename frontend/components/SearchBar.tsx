interface Filters {
  q?: string;
}

export default function SearchBar({
  filters,
  setFilters,
  onSearch
}: {
  filters: Filters;
  setFilters: (f: Filters) => void;
  onSearch: () => void;
}) {
  return (
    <div style={{ marginBottom: "1rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
      <input
        placeholder="Keyword"
        value={filters.q || ""}
        onChange={(e) => setFilters({ ...filters, q: e.target.value })}
      />
      <button onClick={onSearch}>Search</button>
    </div>
  );
}
