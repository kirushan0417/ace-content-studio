import { useState } from "react";
import WriteTab from "./components/WriteTab";
import LibraryTab from "./components/LibraryTab";
import SettingsTab from "./components/SettingsTab";

const TABS = [
  { id: "write", label: "Write", suit: "♠" },
  { id: "library", label: "Competitor Library", suit: "♦" },
  { id: "settings", label: "Settings", suit: "♣" },
];

export default function App() {
  const [tab, setTab] = useState("write");

  return (
    <div className="app">
      <header className="masthead">
        <div className="wordmark">
          <span className="wordmark-ace">ACE</span>
          <span className="wordmark-dot">✦</span>
          <span className="wordmark-sub">Content Studio</span>
        </div>
        <nav className="tabs" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={`tab ${tab === t.id ? "tab-active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              <span className="tab-suit">{t.suit}</span>
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="stage">
        {tab === "write" && <WriteTab />}
        {tab === "library" && <LibraryTab />}
        {tab === "settings" && <SettingsTab />}
      </main>

      <footer className="footer">
        Sweeps-compliant copy tooling · GC/SC framing enforced in every prompt · 21+
      </footer>
    </div>
  );
}
