"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "../components/ProtectedRoute";
import SearchBar from "../components/SearchBar";
import TechCardList, { TechCard } from "../components/TechCardList";
import { apiRequest } from "../lib/api";

export default function BrowsePage() {
  const [filters, setFilters] = useState<{ q?: string }>({});
  const [items, setItems] = useState<TechCard[]>([]);
  const [error, setError] = useState("");

  async function doSearch() {
    setError("");
    try {
      const params = new URLSearchParams();
      if (filters.q) params.set("q", filters.q);
      const res = await apiRequest("/tech/search?" + params.toString());
      setItems(res);
    } catch (err: any) {
      setError(err.message);
    }
  }

  useEffect(() => {
    doSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ProtectedRoute>
      <div>
        <h1>Browse Tech Intelligence Cards</h1>
        <SearchBar filters={filters} setFilters={setFilters} onSearch={doSearch} />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <TechCardList items={items} />
      </div>
    </ProtectedRoute>
  );
}
