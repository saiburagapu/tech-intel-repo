interface Patent {
  id: number;
  title: string;
  patent_number: string;
  year: number;
  url: string;
  relevance_note: string;
}

interface Publication {
  id: number;
  title: string;
  journal: string;
  year: number;
  url: string;
  relevance_note: string;
}

interface DetailData {
  techCard: {
    id: number;
    title: string;
    summary: string;
    capabilities?: string[];
    use_cases?: string[];
    industries?: string[];
    trl?: string;
    university?: string;
    inventors?: string[];
    source_url?: string;
  };
  patents: Patent[];
  publications: Publication[];
}

export default function TechCardDetail({ data }: { data: DetailData }) {
  const { techCard, patents, publications } = data;

  return (
    <div>
      <h1>{techCard.title}</h1>
      <p>
        <strong>University:</strong> {techCard.university}
      </p>
      <p>
        <strong>Inventors:</strong> {techCard.inventors?.join(", ")}
      </p>
      <p>
        <strong>Summary:</strong> {techCard.summary}
      </p>
      <p>
        <strong>Capabilities:</strong> {techCard.capabilities?.join(", ")}
      </p>
      <p>
        <strong>Use Cases:</strong> {techCard.use_cases?.join(", ")}
      </p>
      <p>
        <strong>Industries:</strong> {techCard.industries?.join(", ")}
      </p>
      <p>
        <strong>TRL:</strong> {techCard.trl}</p>

      <h2>Patents</h2>
      <ul>
        {patents.map((p) => (
          <li key={p.id}>
            <a href={p.url} target="_blank" rel="noreferrer">
              {p.title} ({p.patent_number})
            </a>
            <div>{p.relevance_note}</div>
          </li>
        ))}
      </ul>

      <h2>Publications</h2>
      <ul>
        {publications.map((pub) => (
          <li key={pub.id}>
            <a href={pub.url} target="_blank" rel="noreferrer">
              {pub.title}
            </a>
            <div>
              {pub.journal} ({pub.year})
            </div>
            <div>{pub.relevance_note}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
