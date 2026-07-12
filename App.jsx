import { useState } from "react";
import WriteTab from "./WriteTab";
import LibraryTab from "./LibraryTab";
import SettingsTab from "./SettingsTab";
import logo from "./ace-logo.webp";

const TABS = [
  { id: "write", label: "Write" },
  { id: "library", label: "Competitor Library" },
  { id: "settings", label: "Settings" },
];

export default function App() {
  const [tab, setTab] = useState("write");

  return (
    <div className="app">
      <header className="masthead">
        <div className="masthead-inner">
          <div className="wordmark">
            <img src={logo} alt="ACE.com" className="wordmark-logo" />
            <span className="wordmark-sub">Content Studio</span>
          </div>
          <nav className="seg-control" role="tablist" aria-label="Sections">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                className={`seg ${tab === t.id ? "seg-active" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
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
