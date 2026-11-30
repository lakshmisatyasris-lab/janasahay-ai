"use client";

import Link from "next/link";
import { useState } from "react";
import SchemeCard from "@/components/SchemeCard";
import { schemes, categories } from "@/lib/schemes";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSchemes =
    selectedCategory === "All"
      ? schemes
      : schemes.filter((scheme) => scheme.category === selectedCategory);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">YOUR TRUSTED CITIZEN ASSISTANT</span>
          <h1>Government benefits, <span>made simple.</span></h1>
          <p>
            Discover government schemes, understand eligibility, and prepare
            your documents with JanSahay AI — your guide to public services.
          </p>
          <div className="hero-actions">
            <Link href="/schemes" className="btn btn-primary">
              Explore schemes →
            </Link>
            <Link href="/assistant" className="btn btn-secondary">
              Ask JanSahay AI ✨
            </Link>
          </div>
          <p className="hero-note">Simple guidance. Clear steps. Better access.</p>
        </div>
        <div className="hero-visual">
          <div className="hero-icon">🇮🇳</div>
          <h3>One place. Many possibilities.</h3>
          <p>Find information for education, healthcare, farming, housing and more.</p>
          <div className="visual-tags">
            <span>🎓 Education</span>
            <span>🌾 Agriculture</span>
            <span>🏥 Healthcare</span>
            <span>🏠 Housing</span>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div><strong>Discover</strong><span>Relevant schemes</span></div>
        <div><strong>Understand</strong><span>Eligibility guidance</span></div>
        <div><strong>Prepare</strong><span>Document checklists</span></div>
        <div><strong>Access</strong><span>Official resources</span></div>
      </section>

      <section className="section category-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE BY NEED</span>
            <h2>What are you looking for?</h2>
            <p>Choose a category to discover relevant government schemes.</p>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <button
              key={category.name}
              className={`category-card ${selectedCategory === category.name ? "active" : ""}`}
              onClick={() => {
                setSelectedCategory(category.name);
                document.getElementById("schemes")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span className="category-icon">{category.icon}</span>
              <strong>{category.name}</strong>
              <span className="category-arrow">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section schemes-section" id="schemes">
        <div className="section-heading scheme-heading">
          <div>
            <span className="eyebrow">SCHEME DIRECTORY</span>
            <h2>Explore popular schemes</h2>
            <p>Start with these examples and explore the details.</p>
          </div>
          <Link href="/schemes" className="text-link">View all schemes →</Link>
        </div>

        <div className="filter-row">
          {["All", ...categories.map((category) => category.name)].map((category) => (
            <button
              key={category}
              className={`filter-chip ${selectedCategory === category ? "selected" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="scheme-grid">
          {filteredSchemes.slice(0, 6).map((scheme) => (
            <SchemeCard key={scheme.slug} scheme={scheme} />
          ))}
        </div>
        {filteredSchemes.length === 0 && (
          <p className="empty-state">No example schemes are available in this category yet.</p>
        )}
      </section>

      <section className="assistant-banner">
        <div className="assistant-symbol">✦</div>
        <div>
          <span className="eyebrow">MEET YOUR AI GUIDE</span>
          <h2>Not sure where to start?</h2>
          <p>Ask questions in simple language and get guidance on schemes and documents.</p>
        </div>
        <Link href="/assistant" className="btn btn-light">Talk to JanSahay AI →</Link>
      </section>

      <section className="disclaimer">
        <strong>Important:</strong> JanSahay AI is an informational project, not an official
        government website. Scheme information may change. Verify eligibility and application
        details through the relevant official government portal. Never share OTPs, passwords,
        or bank details with an AI assistant.
      </section>
    </div>
  );
}
