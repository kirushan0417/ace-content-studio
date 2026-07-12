import { useMemo, useState } from "react";

/* =============================================================================
 * PREVIEW — renders generated copy the way the audience will actually see it.
 * Email preview mirrors ACE.com's live email style: deep navy, neon green CTA.
 * ========================================================================== */

/* ---- Parsers ---- */
function parseEmail(text) {
  const grab = (label) => {
    const m = text.match(new RegExp(`^${label}:\\s*(.+)$`, "mi"));
    return m ? m[1].trim() : "";
  };
  const subjects = [1, 2, 3].map((n) => grab(`SUBJECT ${n}`)).filter(Boolean);
  const bodyMatch = text.match(/^BODY:\s*\n([\s\S]*?)(?=^CTA:|^FINE PRINT:|$(?![\s\S]))/mi);
  const parsed = {
    subjects,
    previewText: grab("PREVIEW TEXT"),
    headline: grab("HEADLINE"),
    body: bodyMatch ? bodyMatch[1].trim() : "",
    cta: grab("CTA"),
    finePrint: grab("FINE PRINT"),
  };
  return subjects.length && parsed.body ? parsed : null;
}

function parseNumberedOptions(text) {
  const opts = [];
  for (const line of text.split("\n")) {
    const m = line.match(/^\s*(\d+)[.):]\s*(.+)$/);
    if (m) opts.push(m[2].trim());
  }
  return opts.length ? opts : null;
}

/* ---- Email client mockup ---- */
function EmailPreview({ parsed }) {
  const [subjectIdx, setSubjectIdx] = useState(0);
  return (
    <div className="preview-wrap">
      {parsed.subjects.length > 1 && (
        <div className="seg-control seg-small">
          {parsed.subjects.map((s, i) => (
            <button
              key={i}
              className={`seg ${i === subjectIdx ? "seg-active" : ""}`}
              onClick={() => setSubjectIdx(i)}
            >
              Subject {i + 1}
            </button>
          ))}
        </div>
      )}

      {/* Inbox row */}
      <div className="inbox-row">
        <span className="inbox-avatar">A</span>
        <div className="inbox-text">
          <div className="inbox-top">
            <strong>ACE.com</strong>
            <span className="inbox-time">9:41 AM</span>
          </div>
          <div className="inbox-subject">{parsed.subjects[subjectIdx]}</div>
          <div className="inbox-preview">{parsed.previewText}</div>
        </div>
      </div>

      {/* Rendered email */}
      <div className="email-canvas">
        <div className="email-card">
          <div className="email-brandbar">ACE.com</div>
          <div className="email-inner">
            {parsed.headline && <h2 className="email-headline">{parsed.headline}</h2>}
            <div className="email-body">
              {parsed.body.split("\n").map((line, i) =>
                line.trim() ? <p key={i}>{line}</p> : null
              )}
            </div>
            {parsed.cta && <button className="email-cta">{parsed.cta}</button>}
            {parsed.finePrint && <p className="email-fineprint">{parsed.finePrint}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- Push / SMS phone mockup ---- */
function PushPreview({ options }) {
  return (
    <div className="phone-frame">
      <div className="phone-notch" />
      <div className="phone-time">9:41</div>
      {options.map((opt, i) => (
        <div key={i} className="push-card">
          <div className="push-head">
            <span className="push-appicon">A</span>
            <span className="push-app">ACE.com</span>
            <span className="push-time">now</span>
          </div>
          <div className="push-text">{opt}</div>
        </div>
      ))}
    </div>
  );
}

/* ---- Banner / sub-header strips ---- */
function BannerPreview({ options, subheader }) {
  return (
    <div className="preview-wrap">
      {options.map((opt, i) => (
        <div key={i} className={`banner-strip ${subheader ? "banner-sub" : ""}`}>
          {subheader ? (
            <>
              <div className="banner-main-dim">YOUR MAIN HEADLINE HERE</div>
              <div className="banner-subtext">{opt}</div>
            </>
          ) : (
            <div className="banner-text">{opt}</div>
          )}
          <span className="banner-cta">PLAY NOW</span>
        </div>
      ))}
    </div>
  );
}

/* ---- Main ---- */
export default function Preview({ copy, typeId }) {
  const email = useMemo(
    () => (typeId === "full-email" ? parseEmail(copy) : null),
    [copy, typeId]
  );
  const options = useMemo(
    () => (typeId !== "full-email" ? parseNumberedOptions(copy) : null),
    [copy, typeId]
  );

  if (typeId === "full-email" && email) return <EmailPreview parsed={email} />;
  if (typeId === "push-sms" && options) return <PushPreview options={options} />;
  if ((typeId === "banner" || typeId === "sub-header") && options)
    return <BannerPreview options={options} subheader={typeId === "sub-header"} />;

  return (
    <p className="empty">
      Couldn't build a visual preview for this output — check the Raw copy tab.
    </p>
  );
}
