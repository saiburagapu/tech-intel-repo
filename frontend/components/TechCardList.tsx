import Link from "next/link";

export interface TechCard {
  id: number;
  title: string;
  summary: string;
  industries?: string[];
  trl?: string;
  university?: string;
}

export default function TechCardList({ items }: { items: TechCard[] }) {
  if (!items?.length) return <p>No results.</p>;

  return (
    <ul>
      {items.map((tc) => (
        <li key={tc.id} style={{ borderBottom: "1px solid #eee", padding: "0.5rem 0" }}>
          <Link href={`/tech/${tc.id}`}>
            <strong>{tc.title}</strong>
          </Link>
          <div>{tc.summary}</div>
          <small>
            {tc.university} • {tc.trl} • {tc.industries?.join(", ")}
          </small>
        </li>
      ))}
    </ul>
  );
}
