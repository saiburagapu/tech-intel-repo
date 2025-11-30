import Link from "next/link";
import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div>
      <header style={{ padding: "1rem", borderBottom: "1px solid #eee" }}>
        <nav style={{ display: "flex", gap: "1rem" }}>
          <Link href="/browse">Browse</Link>
          <Link href="/match">Problem → Tech</Link>
          <Link href="/watchlist">Watchlist</Link>
          <Link href="/admin/upload">Admin Upload</Link>
          <Link href="/admin/review">Admin Review</Link>
          <Link href="/login">Login</Link>
        </nav>
      </header>
      <main style={{ padding: "1rem" }}>{children}</main>
    </div>
  );
}
