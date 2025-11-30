"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function AdminReviewPage() {
  const [cards, setCards] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        // This is a placeholder – backend admin endpoint not implemented in minimal scaffold
        setCards([]);
      } catch (err: any) {
        setError(err.message);
      }
    }
    load();
  }, []);

  return (
    <ProtectedRoute>
      <div>
        <h1>Admin Tech Card Review (placeholder)</h1>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {cards.length === 0 && <p>No cards loaded (endpoint not yet implemented).</p>}
      </div>
    </ProtectedRoute>
  );
}
