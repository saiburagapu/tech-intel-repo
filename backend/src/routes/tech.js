import { Router } from "express";
import { requireAuth } from "../utils/requireAuth.js";

const router = Router();

// Demo in-memory list of "tech cards"
const techCards = [
  {
    id: 1,
    title: "Smart Materials for Energy Storage",
    summary: "AI-generated summary placeholder describing novel battery materials.",
    industries: ["Energy", "Materials"],
    trl: "TRL 4-5",
    university: "Example University"
  },
  {
    id: 2,
    title: "Non-invasive Glucose Monitoring Sensor",
    summary: "AI-generated summary placeholder describing medical sensing technology.",
    industries: ["Healthcare", "MedTech"],
    trl: "TRL 6",
    university: "Sample Institute of Technology"
  }
];

router.get("/search", requireAuth, (req, res) => {
  const { q } = req.query;
  let results = techCards;
  if (q) {
    const lower = q.toLowerCase();
    results = results.filter(t => t.title.toLowerCase().includes(lower) || t.summary.toLowerCase().includes(lower));
  }
  res.json(results);
});

router.get("/:id", requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const card = techCards.find(t => t.id === id);
  if (!card) return res.status(404).json({ error: "Tech card not found" });

  // Attach stub patents and publications
  const patents = [
    {
      id: 1,
      title: "Stub Patent Related to " + card.title,
      patent_number: "US1234567",
      year: 2020,
      url: "https://example.com/patent/US1234567",
      relevance_note: "This is a placeholder relevance note."
    }
  ];
  const publications = [
    {
      id: 1,
      title: "Stub Publication Related to " + card.title,
      journal: "Journal of Demo Research",
      year: 2021,
      url: "https://example.com/publication/demo",
      relevance_note: "This is a placeholder relevance note."
    }
  ];

  res.json({
    techCard: {
      ...card,
      capabilities: ["Capability 1 (placeholder)", "Capability 2 (placeholder)"],
      use_cases: ["Use case 1 (placeholder)", "Use case 2 (placeholder)"],
      inventors: ["Doe, Jane", "Smith, John"],
      source_url: "https://example.com/tech/" + card.id
    },
    patents,
    publications
  });
});

export default router;
