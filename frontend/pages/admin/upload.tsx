"use client";

import { useState } from "react";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function AdminUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!file) return;

    const token = window.localStorage.getItem("token");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(
        (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4001/api") + "/disclosures/upload",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Upload failed (endpoint not yet implemented)");
      }
      const json = await res.json();
      setResult(json);
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <ProtectedRoute>
      <div>
        <h1>Admin CSV Upload (placeholder)</h1>
        <p>Backend endpoint not implemented in this minimal scaffold.</p>
        <form onSubmit={handleUpload}>
          <input type="file" accept=".csv" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          <button type="submit">Upload</button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
      </div>
    </ProtectedRoute>
  );
}
