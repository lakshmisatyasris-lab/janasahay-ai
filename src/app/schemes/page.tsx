
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { schemes, categories } from "@/lib/schemes";

export default function SchemesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredSchemes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return schemes.filter((scheme) => {
      const matchesCategory =
        category === "All" || scheme.category === category;

      const matchesSearch =
        !query ||
        scheme.name.toLowerCase().includes(query) ||
        scheme.summary.toLowerCase().includes(query) ||
        scheme.category.toLowerCase().includes(query) ||
        scheme.audience.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  return (
    <div className="directory-page">
      <section className="directory-hero">
        <span className="eyebrow">JANSAHAY AI · SCHEME DIRECTORY</span>
        <h1>Find support that fits your needs.</h1>
        <p>
          Explore example government schemes by name, category, or the people
          they may help. Check official sources before applying.
        </p>
      </section>

      <section className="directory-content">
        <label className="search-label" htmlFor="scheme-search">
          Search government schemes
        </label>

        <input
          id="scheme-search"
          className="scheme-search"
          type="search"
          placeholder="Try education, farmers, healthcare..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="directory-filters" aria-label="Filter by category">
          {["All", ...categories.map((item) => item.name)].map((item) => (
            <button
              key={item}
              type="button"
              className={`filter-chip ${category === item ? "selected" : ""}`}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="directory-results">
          <h2>Available schemes</h2>
          <p className="results-count">
            {filteredSchemes.length} result
            {filteredSchemes.length === 1 ? "" : "s"} found
          </p>
        </div>

        {filteredSchemes.length > 0 ? (
          <div className="scheme-grid">
            {filteredSchemes.map((scheme) => (
              <article className="scheme-card" key={scheme.slug}>
                <span className="scheme-category">{scheme.category}</span>
                <h3>{scheme.name}</h3>
                <p>{scheme.summary}</p>
                <div className="scheme-audience">
                  <strong>Intended audience:</strong> {scheme.audience}
                </div>
                <Link className="scheme-link" href={`/schemes/${scheme.slug}`}>
                  View scheme details →
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <span>🔎</span>
            <h3>No matching schemes found</h3>
            <p>Try another search term or select a different category.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}

        <p className="directory-disclaimer">
          Information is for guidance only. This starter directory uses sample
          content and is not an official government service. Verify scheme
          details, eligibility, and application instructions on official portals.
        </p>
      </section>
    </div>
  );
}
