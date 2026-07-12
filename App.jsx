import { useState } from "react";
import Gate, { isUnlocked } from "./Gate";
import WriteTab from "./WriteTab";
import LibraryTab from "./LibraryTab";
import SettingsTab from "./SettingsTab";
import logo from "./ace-logo.png";

const TABS = [
  { id: "write", label: "Write" },
  { id: "library", label: "Competitor Library" },
  { id: "settings", label: "Settings" },
];

export default function App() {
  const [tab, setTab] = useState("write");
  const [unlocked, setUnlocked] = useState(isUnlocked());

  if (!unlocked) return <Gate onUnlock={() => setUnlocked(true)} />;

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
