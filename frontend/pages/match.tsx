"use client";

import { useState } from "react";
import ProtectedRoute from "../components/ProtectedRoute";

export default function MatchPage() {
  const [problem, setProblem] = useState("");
  const [matches, setMatches] = useState<any[]>([]);
  const [error, setError] = useState("");

  async function handleMatch() {
    setError("");
    try {
      const token = window.localStorage.getItem("token");
      const res = await fetch(
        (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4001/api") + "/match",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ problem_description: problem })
        }
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Match failed");
      }
      const json = await res.json();
      setMatches(json.matches || []);
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <ProtectedRoute>
      <div>
        <h1>Problem → Tech Matching (placeholder)</h1>
        <textarea
          rows={5}
          style={{ width: "100%" }}
          placeholder="Describe your problem or scouting need..."
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
        />
        <button onClick={handleMatch}>Find Matches</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <ul>
          {matches.map((m) => (
            <li key={m.id}>
              <strong>{m.ai_summary}</strong>
            </li>
          ))}
        </ul>
      </div>
    </ProtectedRoute>
  );
}
