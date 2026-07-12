import { useState } from "react";
import { SITE_PASSWORD } from "./config";
import logo from "./ace-logo.png";

/* Light client-side gate. Unlock persists for the browser session. */
const GATE_KEY = "ace-studio-unlocked";

export const isUnlocked = () => sessionStorage.getItem(GATE_KEY) === "yes";

export default function Gate({ onUnlock }) {
  const [value, setValue] = useState("");
  const [shake, setShake] = useState(false);

  function submit() {
    if (value === SITE_PASSWORD) {
      sessionStorage.setItem(GATE_KEY, "yes");
      onUnlock();
    } else {
      setShake(true);
      setValue("");
      setTimeout(() => setShake(false), 400);
    }
  }

  return (
    <div className="gate">
      <div className={`gate-card ${shake ? "gate-shake" : ""}`}>
        <img src={logo} alt="ACE.com" className="gate-logo" />
        <h1 className="gate-title">Content Studio</h1>
        <p className="gate-sub">Enter the team password to continue</p>
        <div className="gate-form">
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={value}
            autoFocus
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
          <button className="btn-primary" onClick={submit}>
            Enter
          </button>
        </div>
      </div>
    </div>
  );
}
