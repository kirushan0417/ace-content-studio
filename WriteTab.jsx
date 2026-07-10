import { useState } from "react";
import { DEFAULT_MODEL } from "../config";
import { getApiKey, setApiKey, getModel, setModel } from "../lib/api";

export default function SettingsTab() {
  const [key, setKey] = useState(getApiKey());
  const [model, setModelInput] = useState(getModel());
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  function save() {
    setApiKey(key);
    setModel(model === DEFAULT_MODEL ? "" : model);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <section className="panel">
      <div className="subpanel">
        <h2 className="subhead">Anthropic API key</h2>
        <p className="hint-block">
          Stored only in this browser's local storage — it never leaves your machine
          except in direct calls to api.anthropic.com. On a shared computer, clear it
          when you're done.
        </p>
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
        <p className="hint-block">
          Defaults to <code>{DEFAULT_MODEL}</code>. Override here when new Claude
          versions ship, or edit <code>DEFAULT_MODEL</code> in <code>src/config.js</code>.
        </p>
        <input
          className="input mono"
          value={model}
          onChange={(e) => setModelInput(e.target.value)}
          placeholder={DEFAULT_MODEL}
        />
      </div>

      <div className="row-gap">
        <button className="btn-primary" onClick={save}>
          Save settings
        </button>
        {saved && <span className="badge badge-green">Saved</span>}
      </div>
    </section>
  );
}
