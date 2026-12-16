import { useEffect, useState } from "react";
import { framer } from "framer-plugin";

const AGENT_ID_RE = /^ag_[0-9a-f]{32}$/;
const WIDGET_SCRIPT_SRC = "https://cdn.madeagentic.com/widget.js";
const API_BASE_URL = "https://core.madeagentic.com";
const SITE_URL = "https://madeagentic.com";

function extractInstalledAgentId(html: string | null | undefined): string | null {
  if (!html) return null;
  const match = html.match(/data-agent-id=["'](ag_[0-9a-f]{32})["']/);
  return match ? match[1] : null;
}

function normalizeSiteHost(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (!parsed.hostname || !parsed.hostname.includes(".")) return null;
    return parsed.hostname.toLowerCase();
  } catch {
    return null;
  }
}

function buildEmbedHtml(agentId: string): string {
  return `<script src="${WIDGET_SCRIPT_SRC}" async data-agent-id="${agentId}" data-api-base-url="${API_BASE_URL}"></script>`;
}

export function App() {
  const [siteUrlInput, setSiteUrlInput] = useState("");
  const [agentIdInput, setAgentIdInput] = useState("");
  const [installedAgentId, setInstalledAgentId] = useState<string | null>(null);
  const [canEditCode, setCanEditCode] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    void framer.showUI({
      position: "top right",
      width: 320,
      height: 540,
    });

    let active = true;
    async function load() {
      try {
        const [customCode, allowed] = await Promise.all([
          framer.getCustomCode(),
          framer.isAllowedTo("setCustomCode"),
        ]);
        if (!active) return;
        const found = extractInstalledAgentId(customCode?.bodyEnd?.html);
        setInstalledAgentId(found);
        if (found) setAgentIdInput(found);
        setCanEditCode(allowed);
      } catch (err) {
        if (!active) return;
        setErrorMessage(err instanceof Error ? err.message : "Could not read Framer site custom code.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  const handleOpenPreviewBuilder = () => {
    setErrorMessage(null);
    const host = normalizeSiteHost(siteUrlInput);
    if (!host) {
      setErrorMessage("Enter your published site domain (for example, mysite.com).");
      return;
    }
    const url = `${SITE_URL}/generate?ref=framer&domain=${encodeURIComponent(host)}&auto=1`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStatusMessage("Builder opened in a new tab. After generating, paste your Agent ID (ag_...) below.");
  };

  const handleInstall = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    if (!canEditCode) {
      setErrorMessage("You do not have permission to edit Custom Code on this Framer project.");
      return;
    }

    const cleanId = agentIdInput.trim();
    if (!AGENT_ID_RE.test(cleanId)) {
      setErrorMessage("Enter a valid Agent ID starting with ag_ followed by 32 hex characters.");
      return;
    }

    setSaving(true);
    try {
      await framer.setCustomCode({
        html: buildEmbedHtml(cleanId),
        location: "bodyEnd",
      });
      setInstalledAgentId(cleanId);
      setStatusMessage("Installed in Custom Code (End of <body>). Publish your Framer site to go live.");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to save custom code in Framer.");
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async () => {
    setErrorMessage(null);
    setStatusMessage(null);

    if (!canEditCode) {
      setErrorMessage("You do not have permission to edit Custom Code on this Framer project.");
      return;
    }

    setSaving(true);
    try {
      await framer.setCustomCode({
        html: null,
        location: "bodyEnd",
      });
      setInstalledAgentId(null);
      setStatusMessage("Removed MadeAgentic widget from Custom Code. Publish to update your live site.");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to remove custom code in Framer.");
    } finally {
      setSaving(false);
    }
  };

  const activeId = installedAgentId;
  const previewHref = activeId ? `${SITE_URL}/preview/${activeId}?ref=framer` : null;
  const claimHref = activeId ? `${SITE_URL}/signup?agentPublicId=${activeId}&ref=framer` : null;
  const dashboardHref = activeId ? `${SITE_URL}/dashboard?agent=${activeId}` : null;

  return (
    <main className="ma-root">
      <header className="ma-header">
        <h1>MadeAgentic AI Receptionist</h1>
        <p className="ma-subtitle">
          Voice &amp; text website agent that qualifies leads and books Cal.com, Calendly, or Microsoft Bookings.
        </p>
      </header>

      {!loading && !canEditCode ? (
        <div className="ma-alert ma-alert-error" role="alert">
          You need permission to edit project Custom Code (<code>setCustomCode</code>) to install or remove the widget.
        </div>
      ) : null}

      {errorMessage ? (
        <div className="ma-alert ma-alert-error" role="alert">
          {errorMessage}
        </div>
      ) : null}

      {statusMessage ? (
        <div className="ma-alert ma-alert-success" role="status">
          {statusMessage}
        </div>
      ) : null}

      <section className="ma-card">
        <h2>1. Build live preview (no login)</h2>
        <p className="ma-muted">
          Enter your published Framer domain to build a live preview from your public pages.
        </p>
        <div className="ma-field">
          <label htmlFor="ma-site-url">Published website URL</label>
          <input
            id="ma-site-url"
            type="text"
            placeholder="https://yoursite.com"
            value={siteUrlInput}
            onChange={(e) => setSiteUrlInput(e.target.value)}
          />
        </div>
        <button type="button" className="ma-btn ma-btn-secondary" onClick={handleOpenPreviewBuilder}>
          Build live preview (no login)
        </button>
      </section>

      <section className="ma-card">
        <h2>2. Install on Framer site</h2>
        <form onSubmit={(e) => void handleInstall(e)}>
          <div className="ma-field">
            <label htmlFor="ma-agent-id">Agent ID</label>
            <input
              id="ma-agent-id"
              type="text"
              placeholder="ag_00000000000000000000000000000000"
              value={agentIdInput}
              onChange={(e) => setAgentIdInput(e.target.value)}
              autoComplete="off"
            />
          </div>
          <button
            type="submit"
            className="ma-btn ma-btn-primary"
            disabled={loading || saving || !canEditCode}
          >
            {saving ? "Saving..." : installedAgentId ? "Update Agent ID" : "Install on Framer site"}
          </button>
        </form>
      </section>

      {activeId ? (
        <section className="ma-card ma-card-active">
          <h2>Connected agent</h2>
          <p className="ma-code">{activeId}</p>
          <p className="ma-muted">Publish your Framer site to see the widget live.</p>
          <div className="ma-actions">
            {previewHref ? (
              <a className="ma-link-btn" href={previewHref} target="_blank" rel="noopener noreferrer">
                Test live preview
              </a>
            ) : null}
            {claimHref ? (
              <a className="ma-link-btn ma-link-btn-primary" href={claimHref} target="_blank" rel="noopener noreferrer">
                Claim (30 days free)
              </a>
            ) : null}
            {dashboardHref ? (
              <a className="ma-link-btn" href={dashboardHref} target="_blank" rel="noopener noreferrer">
                Open Dashboard
              </a>
            ) : null}
            <button
              type="button"
              className="ma-btn ma-btn-danger"
              disabled={saving || !canEditCode}
              onClick={() => void handleRemove()}
            >
              Remove from site
            </button>
          </div>
        </section>
      ) : null}

      <footer className="ma-footer">
        <p>
          Loads <code>cdn.madeagentic.com/widget.js</code> at <code>bodyEnd</code> and connects to{" "}
          <code>core.madeagentic.com</code> when visitors chat.
        </p>
        <p>
          30-day free Core trial, then Free (up to 10 chats/month with MadeAgentic link, no phone) or Core ($99/agent/mo).
        </p>
        <p>
          <a href={`${SITE_URL}/legal/privacy`} target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          {" · "}
          <a href={`${SITE_URL}/legal/terms`} target="_blank" rel="noopener noreferrer">
            Terms
          </a>
        </p>
      </footer>
    </main>
  );
}
