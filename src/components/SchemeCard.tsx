import Link from "next/link";


export type Scheme = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  audience: string;
  level: string;

  purpose?: string;
  eligibility?: string[];
  documents?: string[];
  applicationSteps?: string[];
  officialWebsite?: string;
};


export default function SchemeCard({ scheme }: { scheme: Scheme }) {
  return (
    <article className="scheme-card">
      <div className="scheme-card-top">
        <span className="category-tag">{scheme.category}</span>
        <span className="level-tag">{scheme.level}</span>
      </div>

      <h3>{scheme.name}</h3>
      <p className="scheme-audience">{scheme.audience}</p>
      <p className="scheme-summary">{scheme.summary}</p>

      <Link href={`/schemes/${scheme.slug}`} className="text-link">
        View scheme details <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
