/* =============================================================================
 * ACE CONTENT STUDIO — design tokens
 * Palette: ink #10131C · panel #171B27 · line #262C3D
 *          gold #E8B54A · felt green #3FA477 · cream #F1ECE0 · muted #8B93A7
 * Type: Bricolage Grotesque (display) · Inter (body) · JetBrains Mono (code)
 * ========================================================================== */
:root {
  --ink: #10131c;
  --panel: #171b27;
  --panel-raised: #1d2231;
  --line: #262c3d;
  --gold: #e8b54a;
  --gold-deep: #c29130;
  --felt: #3fa477;
  --cream: #f1ece0;
  --muted: #8b93a7;
  --danger: #e06666;
  --blue: #6ea8e0;
  --radius: 10px;
  --display: "Bricolage Grotesque", sans-serif;
  --body: "Inter", system-ui, sans-serif;
  --mono: "JetBrains Mono", monospace;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background:
    radial-gradient(1200px 500px at 50% -200px, #1a2033 0%, var(--ink) 60%);
  color: var(--cream);
  font-family: var(--body);
  font-size: 15px;
  line-height: 1.55;
  min-height: 100vh;
}

.app { max-width: 860px; margin: 0 auto; padding: 28px 20px 60px; }

/* ---- Masthead ---- */
.masthead { margin-bottom: 26px; }
.wordmark {
  display: flex; align-items: baseline; gap: 10px; margin-bottom: 20px;
  font-family: var(--display);
}
.wordmark-ace {
  font-size: 34px; font-weight: 800; letter-spacing: 0.04em; color: var(--gold);
}
.wordmark-dot { color: var(--felt); font-size: 18px; }
.wordmark-sub { font-size: 17px; font-weight: 500; color: var(--cream); letter-spacing: 0.02em; }

.tabs { display: flex; gap: 8px; border-bottom: 1px solid var(--line); }
.tab {
  appearance: none; background: none; border: none; cursor: pointer;
  font-family: var(--display); font-size: 15px; font-weight: 600;
  color: var(--muted); padding: 10px 14px 12px;
  border-bottom: 2px solid transparent; margin-bottom: -1px;
  transition: color 0.15s;
}
.tab:hover { color: var(--cream); }
.tab-active { color: var(--gold); border-bottom-color: var(--gold); }
.tab-suit { margin-right: 6px; font-size: 12px; opacity: 0.8; }
.tab:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {
  outline: 2px solid var(--gold); outline-offset: 2px;
}

/* ---- Panels & fields ---- */
.panel { display: flex; flex-direction: column; gap: 20px; }
.subpanel {
  background: var(--panel); border: 1px solid var(--line);
  border-radius: var(--radius); padding: 18px;
  display: flex; flex-direction: column; gap: 12px;
}
.subhead {
  font-family: var(--display); font-size: 17px; font-weight: 700;
  margin: 0; color: var(--cream);
}
.count { color: var(--muted); font-weight: 400; }
.field { display: flex; flex-direction: column; gap: 8px; }
.label {
  font-size: 12px; font-weight: 600; text-transform: uppercase;
  letter-spacing: 0.09em; color: var(--muted);
}

.textarea, .input {
  background: var(--panel-raised); color: var(--cream);
  border: 1px solid var(--line); border-radius: var(--radius);
  padding: 11px 13px; font-family: var(--body); font-size: 14px;
  resize: vertical; width: 100%;
}
.textarea::placeholder, .input::placeholder { color: #5d6478; }
.input-grow { flex: 1; }
.mono { font-family: var(--mono); font-size: 13px; }

/* ---- Chips (content type / competitors) ---- */
.chip-row { display: flex; flex-wrap: wrap; gap: 8px; }
.chip {
  appearance: none; cursor: pointer;
  background: var(--panel-raised); color: var(--cream);
  border: 1px solid var(--line); border-radius: 999px;
  padding: 7px 15px; font-family: var(--display); font-size: 14px; font-weight: 600;
  transition: border-color 0.15s, color 0.15s, background 0.15s;
}
.chip:hover:not(:disabled) { border-color: var(--gold-deep); }
.chip-active {
  background: var(--gold); color: var(--ink); border-color: var(--gold);
}
.chip-static { cursor: default; display: inline-flex; align-items: center; gap: 6px; }
.chip-x {
  appearance: none; background: none; border: none; cursor: pointer;
  color: var(--muted); font-size: 15px; line-height: 1; padding: 0;
}
.chip-x:hover { color: var(--danger); }

/* ---- Buttons ---- */
.btn-primary {
  appearance: none; cursor: pointer;
  background: var(--gold); color: var(--ink);
  border: none; border-radius: var(--radius);
  padding: 11px 20px; font-family: var(--display); font-size: 15px; font-weight: 700;
  transition: background 0.15s;
  white-space: nowrap;
}
.btn-primary:hover:not(:disabled) { background: #f2c463; }
.btn-primary:disabled { opacity: 0.55; cursor: wait; }
.btn-ghost {
  appearance: none; cursor: pointer;
  background: none; color: var(--muted);
  border: 1px solid var(--line); border-radius: var(--radius);
  padding: 7px 13px; font-size: 13px; font-weight: 500;
  transition: color 0.15s, border-color 0.15s;
  white-space: nowrap;
}
.btn-ghost:hover { color: var(--cream); border-color: var(--muted); }
.btn-danger:hover { color: var(--danger); border-color: var(--danger); }

/* ---- Layout helpers ---- */
.row-between {
  display: flex; align-items: center; justify-content: space-between;
  gap: 14px; flex-wrap: wrap;
}
.row-gap { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

/* ---- Toggle ---- */
.toggle { display: flex; align-items: flex-start; gap: 9px; cursor: pointer; font-size: 14px; }
.toggle input { accent-color: var(--gold); margin-top: 3px; }
.toggle-disabled { opacity: 0.6; cursor: default; }
.hint { color: var(--muted); font-style: normal; }
.hint-block { color: var(--muted); font-size: 13px; margin: 0; }
.hint-block code { font-family: var(--mono); color: var(--gold); font-size: 12px; }

/* ---- Loading / alerts ---- */
.loading {
  display: flex; align-items: center; gap: 10px;
  color: var(--muted); font-size: 14px;
}
.loading-card {
  font-size: 22px; color: var(--gold);
  animation: deal 1.1s ease-in-out infinite alternate;
}
@keyframes deal { from { transform: rotate(-8deg); } to { transform: rotate(8deg); } }
@media (prefers-reduced-motion: reduce) { .loading-card { animation: none; } }

.alert {
  border-radius: var(--radius); padding: 12px 15px; font-size: 14px;
}
.alert-error { background: rgba(224, 102, 102, 0.12); border: 1px solid rgba(224, 102, 102, 0.4); color: #f0a3a3; }

/* ---- Result ---- */
.result {
  background: var(--panel); border: 1px solid var(--gold-deep);
  border-radius: var(--radius); padding: 18px;
  display: flex; flex-direction: column; gap: 10px;
}
.result-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.result-notes { margin: 0; color: var(--muted); font-size: 13px; font-style: italic; }
.result-copy {
  margin: 0; white-space: pre-wrap; word-wrap: break-word;
  font-family: var(--body); font-size: 14.5px; line-height: 1.65;
  background: var(--panel-raised); border-radius: var(--radius); padding: 16px;
}

/* ---- Badges ---- */
.badge {
  display: inline-block; border-radius: 999px; padding: 3px 11px;
  font-size: 11.5px; font-weight: 600; letter-spacing: 0.03em;
}
.badge-gold { background: rgba(232, 181, 74, 0.16); color: var(--gold); border: 1px solid rgba(232, 181, 74, 0.45); }
.badge-green { background: rgba(63, 164, 119, 0.16); color: #6fcfa2; border: 1px solid rgba(63, 164, 119, 0.45); }
.badge-blue { background: rgba(110, 168, 224, 0.14); color: var(--blue); border: 1px solid rgba(110, 168, 224, 0.4); }

/* ---- Library ---- */
.signal-note {
  margin: 0; padding: 13px 16px; font-size: 13.5px; color: var(--muted);
  border-left: 3px solid var(--felt); background: rgba(63, 164, 119, 0.07);
  border-radius: 0 var(--radius) var(--radius) 0;
}
.signal-note strong { color: var(--cream); }
.empty { color: var(--muted); font-size: 14px; margin: 0; }

.insight-card {
  background: var(--panel-raised); border: 1px solid var(--line);
  border-radius: var(--radius); padding: 14px 16px;
  display: flex; flex-direction: column; gap: 10px;
}
.insight-head { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.insight-head strong { font-family: var(--display); font-size: 15px; }
.insight-date { color: var(--muted); font-size: 12px; }
.insight-actions { margin-left: auto; display: flex; gap: 6px; }

.insight-body { margin: 0; display: grid; grid-template-columns: 130px 1fr; gap: 5px 14px; font-size: 13.5px; }
.insight-body dt { color: var(--muted); font-weight: 500; }
.insight-body dd { margin: 0; }
.takeaway { color: var(--gold); }

/* ---- Footer ---- */
.footer {
  margin-top: 44px; text-align: center;
  color: #565d70; font-size: 12px; letter-spacing: 0.03em;
}

@media (max-width: 560px) {
  .insight-body { grid-template-columns: 1fr; gap: 2px; }
  .insight-body dt { margin-top: 6px; }
  .wordmark-ace { font-size: 28px; }
}
