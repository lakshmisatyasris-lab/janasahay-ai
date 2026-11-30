
import Link from "next/link";
import { notFound } from "next/navigation";
import { schemes } from "@/lib/schemes";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function SchemeDetailsPage({ params }: Props) {
  const { slug } = await params;

  const scheme = schemes.find((item) => item.slug === slug);

  if (!scheme) {
    notFound();
  }

  return (
    <main className="container">
      <Link href="/schemes" className="text-link">
        ← Back to all schemes
      </Link>

      <section className="scheme-card">
        <div className="scheme-card-top">
          <span className="category-tag">{scheme.category}</span>
          <span className="level-tag">{scheme.level}</span>
        </div>

        <h1>{scheme.name}</h1>
        <p className="scheme-audience">{scheme.audience}</p>
        <p className="scheme-summary">{scheme.summary}</p>

        {scheme.purpose && (
          <>
            <h2>Purpose</h2>
            <p>{scheme.purpose}</p>
          </>
        )}

        {scheme.eligibility && (
          <>
            <h2>Eligibility</h2>
            <ul>
              {scheme.eligibility.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </>
        )}

        {scheme.documents && (
          <>
            <h2>Required Documents</h2>
            <ul>
              {scheme.documents.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </>
        )}

        {scheme.applicationSteps && (
          <>
            <h2>How to Apply</h2>
            <ol>
              {scheme.applicationSteps.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>
          </>
        )}

        {scheme.officialWebsite && (
          <p>
            <a
              href={scheme.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Official Website ↗
            </a>
          </p>
        )}
      </section>
    </main>
  );
}
