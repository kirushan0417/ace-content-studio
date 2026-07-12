import { useMemo, useState } from "react";
import {
  BRAND_PERSONA,
  CONTENT_TYPES,
  QUALITY_CHECK_PROMPT,
} from "./config";
import { callClaude, parseJsonResponse, loadLibrary } from "./api";
import Preview from "./Preview";

/* Build a compact insights digest from the saved library for prompt injection */
function buildInsightsDigest(items) {
  if (!items.length) return "";
  const lines = items.map((it) => {
    const i = it.insights;
    return `• ${i.competitor} [${it.source}] — Hooks: ${(i.hooks || []).join("; ")}. Subject patterns: ${(i.subjectLinePatterns || []).join("; ")}. CTA: ${i.ctaStyle}. Tone: ${i.tone}. Offers: ${i.offerStructure}. Takeaway: ${i.keyTakeaway}`;
  });
  return `\n\nCOMPETITOR INTELLIGENCE (learn from these patterns — steal tactics, never copy verbatim, always stay ACE-branded and sweeps-compliant):\n${lines.join("\n")}`;
}

export default function WriteTab() {
  const [typeId, setTypeId] = useState(CONTENT_TYPES[0].id);
  const [brief, setBrief] = useState("");
  const [useLibrary, setUseLibrary] = useState(false);
  const [phase, setPhase] = useState("idle"); // idle | drafting | checking | done
  const [error, setError] = useState("");
  const [result, setResult] = useState(null); // { finalCopy, verdict, notes }
  const [view, setView] = useState("preview"); // preview | raw
  const [copied, setCopied] = useState(false);

  const libraryCount = useMemo(() => loadLibrary().length, [phase]);
  const contentType = CONTENT_TYPES.find((t) => t.id === typeId);

  async function generate() {
    setError("");
    setResult(null);
    if (!brief.trim()) {
      setError("Describe what you need — offer, occasion, audience, CTA.");
      return;
    }
    try {
      // ---- Pass 1: draft ----
      setPhase("drafting");
      const insights = useLibrary ? buildInsightsDigest(loadLibrary()) : "";
      const system = `${BRAND_PERSONA}\n\nCONTENT TYPE: ${contentType.label}\n${contentType.instructions}${insights}`;
      const draft = await callClaude({ system, userContent: brief });

      // ---- Pass 2: quality check ----
      setPhase("checking");
      const checkInput = `ORIGINAL BRIEF:\n${brief}\n\nCONTENT TYPE REQUIREMENTS (${contentType.label}):\n${contentType.instructions}\n\nDRAFT:\n${draft}`;
      let final = { verdict: "confirmed", finalCopy: draft, notes: "" };
      try {
        const checkRaw = await callClaude({
          system: QUALITY_CHECK_PROMPT,
          userContent: checkInput,
        });
        const parsed = parseJsonResponse(checkRaw);
        if (parsed?.finalCopy) final = parsed;
      } catch {
        // Quality check failed — fall back to the draft rather than losing work
        final.notes = "Quality check pass couldn't run; showing the first draft.";
      }
      setResult(final);
      setPhase("done");
    } catch (e) {
      setError(e.message);
      setPhase("idle");
    }
  }

  const busy = phase === "drafting" || phase === "checking";

  return (
    <section className="panel">
      <div className="page-head">
        <h1>Write</h1>
        <p>Sweeps-compliant copy in two passes — draft, then quality check.</p>
      </div>

      <div className="field">
        <label className="label">Content type</label>
        <div className="seg-control" role="radiogroup" aria-label="Content type">
          {CONTENT_TYPES.map((t) => (
            <button
              key={t.id}
              role="radio"
              aria-checked={typeId === t.id}
              className={`seg ${typeId === t.id ? "seg-active" : ""}`}
              onClick={() => setTypeId(t.id)}
              disabled={busy}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label className="label" htmlFor="brief">
          Brief
        </label>
        <textarea
          id="brief"
          className="textarea"
          rows={5}
          placeholder="e.g. Weekend flash promo — 200% extra GC on first purchase + 30 free SC. Audience: lapsed players, 30–60 days inactive. CTA: Claim your boost. Urgent but friendly."
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          disabled={busy}
        />
      </div>

      <div className="row-between">
        <label className={`toggle ${libraryCount === 0 ? "toggle-disabled" : ""}`}>
          <input
            type="checkbox"
            checked={useLibrary}
            onChange={(e) => setUseLibrary(e.target.checked)}
            disabled={busy || libraryCount === 0}
          />
          <span className="switch-track"><span className="switch-knob" /></span>
          <span>
            Learn from competitor library
            <em className="hint">
              {libraryCount === 0
                ? " — library is empty, add insights first"
                : ` — ${libraryCount} insight${libraryCount === 1 ? "" : "s"} will inform the copy`}
            </em>
          </span>
        </label>
        <button className="btn-primary" onClick={generate} disabled={busy}>
          {phase === "drafting"
            ? "Drafting…"
            : phase === "checking"
              ? "Quality check…"
              : "Generate"}
        </button>
      </div>

      {busy && (
        <div className="loading">
          <span className="spinner" />
          {phase === "drafting"
            ? "Writing the first draft…"
            : "Second pass — checking fit, structure and compliance…"}
        </div>
      )}

      {error && <div className="alert alert-error">{error}</div>}

      {result && (
        <div className="result">
          <div className="result-head">
            <span
              className={`badge ${result.verdict === "improved" ? "badge-gold" : "badge-green"}`}
            >
              {result.verdict === "improved" ? "Improved on pass 2" : "Confirmed best fit"}
            </span>
            <div className="spacer" />
            <div className="seg-control seg-small" role="tablist" aria-label="Result view">
              <button
                role="tab"
                aria-selected={view === "preview"}
                className={`seg ${view === "preview" ? "seg-active" : ""}`}
                onClick={() => setView("preview")}
              >
                Preview
              </button>
              <button
                role="tab"
                aria-selected={view === "raw"}
                className={`seg ${view === "raw" ? "seg-active" : ""}`}
                onClick={() => setView("raw")}
              >
                Raw copy
              </button>
            </div>
            <button
              className="btn-ghost"
              onClick={() => {
                navigator.clipboard.writeText(result.finalCopy);
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              }}
            >
              {copied ? "Copied ✓" : "Copy to clipboard"}
            </button>
          </div>
          {result.notes && <p className="result-notes">{result.notes}</p>}
          {view === "preview" ? (
            <Preview copy={result.finalCopy} typeId={typeId} />
          ) : (
            <pre className="result-copy">{result.finalCopy}</pre>
          )}
        </div>
      )}
    </section>
  );
}
