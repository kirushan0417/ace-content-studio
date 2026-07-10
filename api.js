import { API_URL, ANTHROPIC_VERSION, DEFAULT_MODEL, MAX_TOKENS } from "./config";

/* ---------------------------------------------------------------------------
 * Local settings (API key + model override) — persisted in localStorage
 * ------------------------------------------------------------------------- */
const KEY_STORAGE = "ace-studio-api-key";
const MODEL_STORAGE = "ace-studio-model";

export const getApiKey = () => localStorage.getItem(KEY_STORAGE) || "";
export const setApiKey = (k) => localStorage.setItem(KEY_STORAGE, k.trim());
export const getModel = () => localStorage.getItem(MODEL_STORAGE) || DEFAULT_MODEL;
export const setModel = (m) =>
  m.trim()
    ? localStorage.setItem(MODEL_STORAGE, m.trim())
    : localStorage.removeItem(MODEL_STORAGE);

/* ---------------------------------------------------------------------------
 * Core Claude call. Throws Error with a user-friendly message on failure.
 * ------------------------------------------------------------------------- */
export async function callClaude({ system, userContent, tools, maxTokens }) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("No API key set. Add your Anthropic API key in the Settings tab.");
  }

  const body = {
    model: getModel(),
    max_tokens: maxTokens || MAX_TOKENS,
    system,
    messages: [{ role: "user", content: userContent }],
  };
  if (tools) body.tools = tools;

  let res;
  try {
    res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": ANTHROPIC_VERSION,
        // Required for calling the Anthropic API directly from a browser:
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Network error — couldn't reach the Anthropic API. Check your connection.");
  }

  if (!res.ok) {
    let detail = "";
    try {
      const err = await res.json();
      detail = err?.error?.message || "";
    } catch {
      /* body wasn't JSON */
    }
    const friendly = {
      401: "Invalid API key. Double-check it in Settings.",
      403: "This API key doesn't have permission for that request.",
      404: `Model "${getModel()}" not found. Update the model name in Settings.`,
      429: "Rate limited. Give it a few seconds and try again.",
      529: "Anthropic's API is overloaded right now. Try again shortly.",
    };
    throw new Error(friendly[res.status] || `API error (${res.status}). ${detail}`.trim());
  }

  const data = await res.json();

  // Assemble text from all text blocks (web search responses interleave
  // search/tool blocks with text — never assume position 0 is text).
  const text = (data.content || [])
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n")
    .trim();

  if (!text) throw new Error("The model returned an empty response. Try again.");
  return text;
}

/* ---------------------------------------------------------------------------
 * Parse a JSON-only response, tolerating stray markdown fences.
 * ------------------------------------------------------------------------- */
export function parseJsonResponse(text) {
  const cleaned = text.replace(/```json|```/g, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    // Last resort: grab the outermost JSON object
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1));
      } catch {
        /* fall through */
      }
    }
    throw new Error("Couldn't parse the model's structured response. Try running it again.");
  }
}

/* ---------------------------------------------------------------------------
 * Competitor library persistence
 * ------------------------------------------------------------------------- */
const LIBRARY_STORAGE = "ace-studio-library";
const COMPETITORS_STORAGE = "ace-studio-competitors";

export const loadLibrary = () => {
  try {
    return JSON.parse(localStorage.getItem(LIBRARY_STORAGE)) || [];
  } catch {
    return [];
  }
};
export const saveLibrary = (items) =>
  localStorage.setItem(LIBRARY_STORAGE, JSON.stringify(items));

export const loadCompetitors = (fallback) => {
  try {
    return JSON.parse(localStorage.getItem(COMPETITORS_STORAGE)) || fallback;
  } catch {
    return fallback;
  }
};
export const saveCompetitors = (list) =>
  localStorage.setItem(COMPETITORS_STORAGE, JSON.stringify(list));
