import { useEffect, useState } from "react";
import {
  applySiteWidgetScript,
  registerHostedWidgetScript,
  removeSiteWidgetScript,
  WIDGET_SCRIPT_ID,
} from "./custom-code";

const AGENT_ID_RE = /^ag_[0-9a-f]{32}$/;
const SITE_URL = "https://madeagentic.com";

declare global {
  interface Window {
    webflow?: {
      getSiteInfo?: () => Promise<{ siteId?: string; siteName?: string; domains?: Array<{ url?: string }> }>;
      notify?: (opts: { type: "Info" | "Success" | "Error"; message: string }) => Promise<void>;
    };
  }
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

export function App() {
  const [siteUrlInput, setSiteUrlInput] = useState("");
  const [siteId, setSiteId] = useState("");
  const [agentIdInput, setAgentIdInput] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [integrityHash, setIntegrityHash] = useState("");
  const [registeredScriptId, setRegisteredScriptId] = useState(WIDGET_SCRIPT_ID);
  const [connectedAgentId, setConnectedAgentId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadSiteInfo() {
      const info = await window.webflow?.getSiteInfo?.().catch(() => null);
      if (!active || !info) return;
      if (info.siteId) setSiteId(info.siteId);
      const firstDomain = info.domains?.find((d) => typeof d.url === "string" && d.url)?.url;
      if (firstDomain) setSiteUrlInput(firstDomain);
    }
    void loadSiteInfo();
    return () => {
      active = false;
    };
  }, []);

  const handleOpenPreviewBuilder = () => {
    setErrorMessage(null);
    const host = normalizeSiteHost(siteUrlInput);
    if (!host) {
      setErrorMessage("Enter your published Webflow domain (for example, mysite.com or mysite.webflow.io).");
      return;
    }
    const url = `${SITE_URL}/generate?ref=webflow&domain=${encodeURIComponent(host)}&auto=1`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStatusMessage("Builder opened in a new tab. After generating, paste your Agent ID (ag_...) below.");
  };

  const handleInstall = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const cleanAgentId = agentIdInput.trim();
    if (!AGENT_ID_RE.test(cleanAgentId)) {
      setErrorMessage("Enter a valid Agent ID starting with ag_ followed by 32 hex characters.");
      return;
    }
    if (!siteId.trim() || !accessToken.trim() || !integrityHash.trim()) {
      setErrorMessage("Site ID, Webflow OAuth token, and SRI integrity hash are required to register Custom Code.");
      return;
    }

    setBusy(true);
    try {
      const reg = await registerHostedWidgetScript({
        siteId,
        accessToken,
        integrityHash: integrityHash.trim(),
      });
      setRegisteredScriptId(reg.id);
      await applySiteWidgetScript({
        siteId,
        accessToken,
        scriptId: reg.id,
        agentPublicId: cleanAgentId,
        version: reg.version,
      });
      setConnectedAgentId(cleanAgentId);
      setStatusMessage("Registered and applied widget script to footer Custom Code. Publish your Webflow site to go live.");
      await window.webflow?.notify?.({ type: "Success", message: "MadeAgentic widget installed. Publish site to go live." });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to install script via Webflow Custom Code API.";
      setErrorMessage(msg);
      await window.webflow?.notify?.({ type: "Error", message: msg });
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    if (!siteId.trim() || !accessToken.trim()) {
      setErrorMessage("Site ID and Webflow OAuth token are required to remove Custom Code.");
      return;
    }

    setBusy(true);
    try {
      await removeSiteWidgetScript({
        siteId,
        accessToken,
        scriptId: registeredScriptId,
      });
      setConnectedAgentId(null);
      setStatusMessage("Removed MadeAgentic widget from footer Custom Code. Publish your Webflow site to update live.");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to remove script via Webflow Custom Code API.");
    } finally {
      setBusy(false);
    }
  };

  const previewHref = connectedAgentId ? `${SITE_URL}/preview/${connectedAgentId}?ref=webflow` : null;
  const claimHref = connectedAgentId ? `${SITE_URL}/signup?agentPublicId=${connectedAgentId}&ref=webflow` : null;
  const dashboardHref = connectedAgentId ? `${SITE_URL}/dashboard?agent=${connectedAgentId}` : null;

  return (
    <main className="ma-root">
      <header className="ma-header">
        <h1>MadeAgentic AI Receptionist</h1>
        <p className="ma-subtitle">
          Zero-login website preview + Custom Code API installer for Webflow sites.
        </p>
      </header>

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
          Test your Webflow AI receptionist before signing up, or call{" "}
          <code>POST {SITE_URL}/api/agent-preview</code> with <code>ref: &quot;webflow&quot;</code>.
        </p>
        <div className="ma-field">
          <label htmlFor="wf-site-url">Published Webflow domain</label>
          <input
            id="wf-site-url"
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
        <h2>2. Install via Webflow Custom Code API</h2>
        <form onSubmit={(e) => void handleInstall(e)}>
          <div className="ma-field">
            <label htmlFor="wf-agent-id">Agent ID</label>
            <input
              id="wf-agent-id"
              type="text"
              placeholder="ag_00000000000000000000000000000000"
              value={agentIdInput}
              onChange={(e) => setAgentIdInput(e.target.value)}
              autoComplete="off"
            />
          </div>
          <div className="ma-field">
            <label htmlFor="wf-site-id">Webflow Site ID</label>
            <input
              id="wf-site-id"
              type="text"
              placeholder="Auto-detected in Designer"
              value={siteId}
              onChange={(e) => setSiteId(e.target.value)}
            />
          </div>
          <div className="ma-field">
            <label htmlFor="wf-token">Webflow OAuth Token (custom_code:write)</label>
            <input
              id="wf-token"
              type="password"
              placeholder="OAuth access token"
              value={accessToken}
              onChange={(e) => setAccessToken(e.target.value)}
              autoComplete="off"
            />
          </div>
          <div className="ma-field">
            <label htmlFor="wf-sri">Widget Script SRI Hash (sha384-...)</label>
            <input
              id="wf-sri"
              type="text"
              placeholder="sha384-..."
              value={integrityHash}
              onChange={(e) => setIntegrityHash(e.target.value)}
              autoComplete="off"
            />
          </div>
          <button type="submit" className="ma-btn ma-btn-primary" disabled={busy}>
            {busy ? "Applying..." : "Install in Webflow footer"}
          </button>
        </form>
      </section>

      {connectedAgentId ? (
        <section className="ma-card ma-card-active">
          <h2>Connected agent</h2>
          <p className="ma-code">{connectedAgentId}</p>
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
            <button type="button" className="ma-btn ma-btn-danger" disabled={busy} onClick={() => void handleRemove()}>
              Remove from site (cleanup)
            </button>
          </div>
        </section>
      ) : null}

      <footer className="ma-footer">
        <p>
          Required Webflow scopes: <code>sites:read</code>, <code>custom_code:read</code>, <code>custom_code:write</code>.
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
