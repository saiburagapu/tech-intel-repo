"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ProtectedRoute from "../../components/ProtectedRoute";
import TechCardDetail from "../../components/TechCardDetail";

export default function TechDetailPage() {
  const params = useParams();
  const id = params?.id as string | undefined;
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    async function load() {
      try {
        const token = window.localStorage.getItem("token");
        const res = await fetch(
          (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4001/api") + `/tech/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || "Failed to fetch");
        }
        const json = await res.json();
        setData(json);
      } catch (err: any) {
        setError(err.message);
      }
    }
    load();
  }, [id]);

  return (
    <ProtectedRoute>
      <div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!data && !error && <p>Loading...</p>}
        {data && <TechCardDetail data={data} />}
      </div>
    </ProtectedRoute>
  );
}
