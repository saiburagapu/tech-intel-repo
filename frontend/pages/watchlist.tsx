"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "../components/ProtectedRoute";

interface WatchItem {
  id: number;
  tech_card_id: number;
  note: string;
  created_at: string;
}

export default function WatchlistPage() {
  const [items, setItems] = useState<WatchItem[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const token = window.localStorage.getItem("token");
        const res = await fetch(
          (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4001/api") + "/watchlist",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || "Failed to fetch");
        }
        const json = await res.json();
        setItems(json);
      } catch (err: any) {
        setError(err.message);
      }
    }
    load();
  }, []);

  async function handleRemove(techCardId: number) {
    try {
      const token = window.localStorage.getItem("token");
      const res = await fetch(
        (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4001/api") + `/watchlist/${techCardId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      if (!res.ok) throw new Error("Failed to remove");
      setItems((prev) => prev.filter((i) => i.tech_card_id !== techCardId));
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <ProtectedRoute>
      <div>
        <h1>Watchlist</h1>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <strong>Tech #{i.tech_card_id}</strong>
              <button onClick={() => handleRemove(i.tech_card_id)}>Remove</button>
            </li>
          ))}
        </ul>
      </div>
    </ProtectedRoute>
  );
}
