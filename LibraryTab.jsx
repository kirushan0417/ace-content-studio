import { useState } from "react";
import {
  INSIGHT_EXTRACTION_PROMPT,
  WEB_RESEARCH_PROMPT,
  DEFAULT_COMPETITORS,
} from "./config";
import {
  callClaude,
  parseJsonResponse,
  loadLibrary,
  saveLibrary,
  loadCompetitors,
  saveCompetitors,
} from "./api";

const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

export default function LibraryTab() {
  const [items, setItems] = useState(loadLibrary());
  const [competitors, setCompetitors] = useState(loadCompetitors(DEFAULT_COMPETITORS));
  const [newCompetitor, setNewCompetitor] = useState("");
  const [pasted, setPasted] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [researching, setResearching] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const persist = (next) => {
    setItems(next);
    saveLibrary(next);
  };

  /* ---- Path 1: paste-in analysis ---- */
  async function analyzePasted() {
    setError("");
    if (!pasted.trim()) {
      setError("Paste some competitor copy first.");
      return;
    }
    setAnalyzing(true);
    try {
      const raw = await callClaude({
        system: INSIGHT_EXTRACTION_PROMPT,
        userContent: pasted,
      });
      const insights = parseJsonResponse(raw);
      persist([
        {
          id: uid(),
          source: "pasted-email",
          savedAt: new Date().toISOString(),
          rawCopy: pasted,
          insights,
        },
        ...items,
      ]);
      setPasted("");
    } catch (e) {
      setError(e.message);
    } finally {
      setAnalyzing(false);
    }
  }

  /* ---- Path 2: autonomous web research ---- */
  async function researchCompetitors() {
    setError("");
    if (!competitors.length) {
      setError("Add at least one competitor to research.");
      return;
    }
    setResearching(true);
    try {
      const raw = await callClaude({
        system: WEB_RESEARCH_PROMPT(competitors),
        userContent: `Research current marketing intel for: ${competitors.join(", ")}. Today's context: US sweepstakes casino market.`,
        tools: [{ type: "web_search_20250305", name: "web_search" }],
        maxTokens: 4000,
      });
      const parsed = parseJsonResponse(raw);
      const found = parsed?.insights || [];
      if (!found.length) throw new Error("Research returned no usable insights. Try again.");
      const stamped = found.map((insights) => ({
        id: uid(),
        source: "web-research",
        savedAt: new Date().toISOString(),
        rawCopy: null,
        insights,
      }));
      persist([...stamped, ...items]);
    } catch (e) {
      setError(e.message);
    } finally {
      setResearching(false);
    }
  }

  /* ---- Competitor list editing ---- */
  const addCompetitor = () => {
    const name = newCompetitor.trim();
    if (!name || competitors.includes(name)) return;
    const next = [...competitors, name];
    setCompetitors(next);
    saveCompetitors(next);
    setNewCompetitor("");
  };
  const removeCompetitor = (name) => {
    const next = competitors.filter((c) => c !== name);
    setCompetitors(next);
    saveCompetitors(next);
  };

  /* ---- Entry edit/delete ---- */
  const deleteItem = (id) => persist(items.filter((i) => i.id !== id));
  const startEdit = (item) => {
    setEditingId(item.id);
    setEditText(JSON.stringify(item.insights, null, 2));
  };
  const saveEdit = (id) => {
    try {
      const insights = JSON.parse(editText);
      persist(items.map((i) => (i.id === id ? { ...i, insights } : i)));
      setEditingId(null);
    } catch {
      setError("Edited insights must be valid JSON.");
    }
  };

  return (
    <section className="panel">
      <div className="page-head">
        <h1>Competitor Library</h1>
        <p>Insights extracted here feed the "Learn from competitor library" toggle on Write.</p>
      </div>

      {/* ---- Paste-in ---- */}
      <div className="subpanel">
        <h2 className="subhead">Paste a competitor email</h2>
        <p className="hint-block">
          Richest signal — hooks, subject-line patterns, CTA style, tone and offer
          structure are extracted into a saved entry. Web research below covers
          public marketing only.
        </p>
        <textarea
          className="textarea"
          rows={6}
          placeholder="Paste a competitor email, landing page, or ad copy here…"
          value={pasted}
          onChange={(e) => setPasted(e.target.value)}
          disabled={analyzing}
        />
        <button className="btn-light" onClick={analyzePasted} disabled={analyzing}>
          {analyzing ? "Extracting insights…" : "Extract insights"}
        </button>
      </div>

      {/* ---- Web research ---- */}
      <div className="subpanel">
        <h2 className="subhead">Web research</h2>
        <div className="chip-row">
          {competitors.map((c) => (
            <span key={c} className="comp-chip">
              {c}
              <button
                className="comp-x"
                aria-label={`Remove ${c}`}
                onClick={() => removeCompetitor(c)}
              >
                ✕
              </button>
            </span>
          ))}
        </div>
        <div className="row-gap">
          <input
            className="input"
            placeholder="Add a competitor…"
            value={newCompetitor}
            onChange={(e) => setNewCompetitor(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCompetitor()}
          />
          <button className="btn-ghost" onClick={addCompetitor}>
            Add
          </button>
          <button className="btn-primary" onClick={researchCompetitors} disabled={researching}>
            {researching ? "Researching…" : "Research competitors"}
          </button>
        </div>
        {researching && (
          <div className="loading">
            <span className="spinner" />
            Searching the web and synthesizing insights — this can take up to a minute…
          </div>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {/* ---- Saved library ---- */}
      <div className="subpanel">
        <h2 className="subhead">
          Saved insights <span className="count">({items.length})</span>
        </h2>
        {items.length === 0 && (
          <p className="empty">Nothing saved yet. Paste copy or run research to build the library.</p>
        )}
        {items.map((item) => (
          <article key={item.id} className="insight-card">
            <div className="insight-head">
              <strong>{item.insights.competitor || "Unknown"}</strong>
              <span className="badge-source">{item.source}</span>
              <span className="insight-date">
                {new Date(item.savedAt).toLocaleDateString()}
              </span>
              <span className="insight-actions">
                {editingId === item.id ? (
                  <>
                    <button className="btn-ghost" onClick={() => saveEdit(item.id)}>
                      Save
                    </button>
                    <button className="btn-ghost" onClick={() => setEditingId(null)}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button className="btn-ghost" onClick={() => startEdit(item)}>
                      Edit
                    </button>
                    <button className="btn-ghost btn-danger" onClick={() => deleteItem(item.id)}>
                      Delete
                    </button>
                  </>
                )}
              </span>
            </div>
            {editingId === item.id ? (
              <textarea
                className="textarea mono"
                rows={10}
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
            ) : (
              <dl className="insight-body">
                {item.insights.hooks?.length > 0 && (
                  <>
                    <dt>Hooks</dt>
                    <dd>{item.insights.hooks.join(" · ")}</dd>
                  </>
                )}
                {item.insights.subjectLinePatterns?.length > 0 && (
                  <>
                    <dt>Subject patterns</dt>
                    <dd>{item.insights.subjectLinePatterns.join(" · ")}</dd>
                  </>
                )}
                {item.insights.ctaStyle && (
                  <>
                    <dt>CTA style</dt>
                    <dd>{item.insights.ctaStyle}</dd>
                  </>
                )}
                {item.insights.tone && (
                  <>
                    <dt>Tone</dt>
                    <dd>{item.insights.tone}</dd>
                  </>
                )}
                {item.insights.offerStructure && (
                  <>
                    <dt>Offer structure</dt>
                    <dd>{item.insights.offerStructure}</dd>
                  </>
                )}
                {item.insights.keyTakeaway && (
                  <>
                    <dt>Key takeaway</dt>
                    <dd className="takeaway">{item.insights.keyTakeaway}</dd>
                  </>
                )}
              </dl>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
