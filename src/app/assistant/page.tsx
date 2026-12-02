
"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [language, setLanguage] = useState("English");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("");
const [userState, setUserState] = useState("Andhra Pradesh");
const [assistance, setAssistance] = useState("");

  async function askAssistant() {
    const message = question.trim();

    if (!message || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: message },
    ]);

    setQuestion("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
  message,
  language: language,
}),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.answer || "I could not generate an answer.",
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "JanSahay AI is temporarily unavailable."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-3xl">
        <a
          href="/"
          className="text-sm text-blue-700 hover:underline"
        >
          ← Back to Home
        </a>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-2xl">
              🇮🇳
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                JanSahay AI
              </h1>
              <p className="text-sm text-slate-500">
                Your government services information assistant
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-blue-50 p-5">
            <h2 className="font-semibold text-slate-900">
              Namaste! How can I help you?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Ask about government schemes, eligibility, required
              documents, benefits and official application websites.
            </p>
          </div>
           
<div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
  <h2 className="text-lg font-bold text-slate-900">
    Find Government Schemes for Me
  </h2>
  <p className="mt-1 text-sm text-slate-600">
    Tell us a little about yourself to discover relevant schemes.
  </p>

  <div className="mt-4 space-y-4">
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        I am a...
      </label>
      <select
        value={category}
        onChange={(event) => setCategory(event.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm"
      >
        <option value="">Select your category</option>
        <option value="Student">Student</option>
        <option value="Farmer">Farmer</option>
        <option value="Woman">Woman</option>
        <option value="Business owner">Business owner</option>
        <option value="Job seeker">Job seeker</option>
        <option value="General citizen">General citizen</option>
      </select>
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        Select your state
      </label>
      <select
        value={userState}
        onChange={(event) => setUserState(event.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm"
      >
        <option value="Andhra Pradesh">Andhra Pradesh</option>
        <option value="Telangana">Telangana</option>
        <option value="Tamil Nadu">Tamil Nadu</option>
        <option value="Karnataka">Karnataka</option>
        <option value="Kerala">Kerala</option>
        <option value="Maharashtra">Maharashtra</option>
        <option value="Other Indian state">Other Indian state</option>
      </select>
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        What assistance do you need?
      </label>
      <select
        value={assistance}
        onChange={(event) => setAssistance(event.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm"
      >
        <option value="">Select assistance</option>
        <option value="Education and scholarships">Education</option>
        <option value="Agriculture and farming">Agriculture</option>
        <option value="Healthcare">Healthcare</option>
        <option value="Housing">Housing</option>
        <option value="Employment and skill development">Employment</option>
        <option value="Financial support">Financial support</option>
        <option value="Business and entrepreneurship">Business</option>
      </select>
    </div>

    <button
      type="button"
      disabled={!category || !assistance}
      onClick={() =>
        setQuestion(
          `I am a ${category} living in ${userState}. I need help with ${assistance}. Please recommend relevant government schemes, explain eligibility, required documents and provide official application links.`
        )
      }
      className="w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
    >
      Find My Schemes →
    </button>
  </div>
</div>

          <div className="mt-6 space-y-4">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`rounded-xl p-4 ${
                  item.role === "user"
                    ? "ml-8 bg-blue-100 text-slate-900"
                    : "mr-8 bg-slate-100 text-slate-800"
                }`}
              >
                <p className="mb-1 text-xs font-semibold uppercase text-slate-500">
                  {item.role === "user" ? "You" : "JanSahay AI"}
                </p>
                <p className="whitespace-pre-wrap text-sm leading-6">
                  {item.content}
                </p>
              </div>
            ))}

            {loading && (
              <div className="mr-8 rounded-xl bg-slate-100 p-4 text-sm text-slate-600">
                JanSahay AI is preparing your answer...
              </div>
            )}
          </div>

          {error && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="mt-6">

<div className="mb-5">
  <label
    htmlFor="language"
    className="mb-2 block text-sm font-medium text-slate-700"
  >
    Choose your language
  </label>

  <select
    id="language"
    value={language}
    onChange={(event) => setLanguage(event.target.value)}
    className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm outline-none focus:border-blue-500"
  >
    <option value="English">🇬🇧 English</option>
    <option value="Telugu">🇮🇳 తెలుగు (Telugu)</option>
    <option value="Hindi">🇮🇳 हिन्दी (Hindi)</option>
    <option value="Tamil">🇮🇳 தமிழ் (Tamil)</option>
  </select>
</div>

            <label
              htmlFor="question"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Your question
            </label>

            <textarea
              id="question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  askAssistant();
                }
              }}
              placeholder="Example: What government schemes are available for students in Andhra Pradesh?"
              rows={4}
              maxLength={3000}
              className="w-full rounded-xl border border-slate-300 p-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="button"
              disabled={!question.trim() || loading}
              onClick={askAssistant}
              className="mt-3 w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Ask JanSahay AI →"}
            </button>

            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMessages([]);
                  setError("");
                }}
                className="mt-3 w-full text-sm text-slate-500 hover:text-blue-700"
              >
                Clear conversation
              </button>
            )}
          </div>

          <p className="mt-5 text-xs leading-5 text-slate-500">
            JanSahay AI provides informational guidance, not official
            eligibility decisions. Never share Aadhaar numbers, bank
            details, OTPs or passwords in chat. Always verify information
            on official government portals.
          </p>
        </section>
      </div>
    </main>
  );
}
