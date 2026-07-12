import { useState } from "react";
import { DEFAULT_MODEL } from "./config";
import {
  getApiKey,
  setApiKey,
  getModel,
  setModel,
  getAutoModel,
  setAutoModel,
  fetchLatestModel,
} from "./api";

export default function SettingsTab() {
  const [key, setKey] = useState(getApiKey());
  const [model, setModelInput] = useState(getModel());
  const [auto, setAuto] = useState(getAutoModel());
  const [detected, setDetected] = useState("");
  const [checking, setChecking] = useState(false);
  const [checkError, setCheckError] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  function save() {
    setApiKey(key);
    setAutoModel(auto);
    setModel(model === DEFAULT_MODEL ? "" : model);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  async function checkLatest() {
    setChecking(true);
    setCheckError("");
    setDetected("");
    try {
      // save the key first so the check uses what's in the box
      setApiKey(key);
      const latest = await fetchLatestModel();
      setDetected(latest);
    } catch (e) {
      setCheckError(e.message);
    } finally {
      setChecking(false);
    }
  }

  return (
    <section className="panel">
      <div className="page-head">
        <h1>Settings</h1>
        <p>Your key stays in this browser — it's only sent directly to api.anthropic.com.</p>
      </div>

      <div className="subpanel">
        <h2 className="subhead">Anthropic API key</h2>
        <p className="hint-block">On a shared computer, clear it when you're done.</p>
        <div className="row-gap">
          <input
            className="input input-grow mono"
            type={showKey ? "text" : "password"}
            placeholder="sk-ant-…"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            autoComplete="off"
          />
          <button className="btn-ghost" onClick={() => setShowKey(!showKey)}>
            {showKey ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <div className="subpanel">
        <h2 className="subhead">Model</h2>
        <label className="toggle">
          <input
            type="checkbox"
            checked={auto}
            onChange={(e) => setAuto(e.target.checked)}
          />
          <span className="switch-track"><span className="switch-knob" /></span>
          <span>
            Always use the latest Claude model
            <em className="hint">
              {" "}
              — the app checks Anthropic's model list each session and picks the
              newest automatically
            </em>
          </span>
        </label>
        <div className="row-gap">
          <button className="btn-ghost" onClick={checkLatest} disabled={checking || !key}>
            {checking ? "Checking…" : "Check latest model now"}
          </button>
          {detected && <span className="badge badge-green">Latest: {detected}</span>}
        </div>
        {checkError && <div className="alert alert-error">{checkError}</div>}

        {!auto && (
          <>
            <p className="hint-block">
              Manual model (defaults to <code>{DEFAULT_MODEL}</code>):
            </p>
            <input
              className="input mono"
              value={model}
              onChange={(e) => setModelInput(e.target.value)}
              placeholder={DEFAULT_MODEL}
            />
          </>
        )}
      </div>

      <div className="row-gap">
        <button className="btn-primary" onClick={save}>
          Save settings
        </button>
        {saved && <span className="badge badge-green">Saved ✓</span>}
      </div>
    </section>
  );
}
