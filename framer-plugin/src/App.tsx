import { useEffect, useRef, useState } from "react";
import { framer } from "framer-plugin";

const AGENT_ID_RE = /^ag_[0-9a-f]{32}$/;
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const WIDGET_SCRIPT_SRC = "https://cdn.madeagentic.com/widget.js";
const API_BASE_URL = "https://core.madeagentic.com";
const SITE_URL = "https://madeagentic.com";

interface StoredPreview {
  publicId: string;
  previewUrl: string;
  claimUrl: string;
}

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

function storageKey(projectId: string): string {
  return `madeagentic_framer_preview:${projectId}`;
}

function readStoredPreview(projectId: string): StoredPreview | null {
  try {
    const raw = window.localStorage.getItem(storageKey(projectId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredPreview>;
    if (
      typeof parsed.publicId === "string" &&
      AGENT_ID_RE.test(parsed.publicId) &&
      typeof parsed.claimUrl === "string" &&
      parsed.claimUrl.startsWith(`${SITE_URL}/`)
    ) {
      return {
        publicId: parsed.publicId,
        previewUrl:
          typeof parsed.previewUrl === "string" && parsed.previewUrl.startsWith(`${SITE_URL}/`)
            ? parsed.previewUrl
            : `${SITE_URL}/preview/${parsed.publicId}?ref=framer`,
        claimUrl: parsed.claimUrl,
      };
    }
    return null;
  } catch {
    return null;
  }
}

function writeStoredPreview(projectId: string, value: StoredPreview | null): void {
  try {
    if (!value) {
      window.localStorage.removeItem(storageKey(projectId));
      return;
    }
    window.localStorage.setItem(storageKey(projectId), JSON.stringify(value));
  } catch {
    // Ignore storage errors in sandboxed contexts.
  }
}

export function App() {
  const [projectId, setProjectId] = useState("default");
  const [siteUrlInput, setSiteUrlInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [agentIdInput, setAgentIdInput] = useState("");
  const [installedAgentId, setInstalledAgentId] = useState<string | null>(null);
  const [storedPreview, setStoredPreview] = useState<StoredPreview | null>(null);
  const [canEditCode, setCanEditCode] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const canEditRef = useRef(canEditCode);
  canEditRef.current = canEditCode;
  const projectIdRef = useRef(projectId);
  projectIdRef.current = projectId;

  useEffect(() => {
    void framer.showUI({
      position: "top right",
      width: 320,
      height: 560,
    });

    let active = true;
    async function load() {
      try {
        const [customCode, allowed, publishInfo, projectInfo] = await Promise.all([
          framer.getCustomCode(),
          framer.isAllowedTo("setCustomCode"),
          framer.getPublishInfo().catch(() => null),
          framer.getProjectInfo().catch(() => null),
        ]);
        if (!active) return;

        const pid = projectInfo?.id || "default";
        setProjectId(pid);
        setStoredPreview(readStoredPreview(pid));

        const detectedUrl = publishInfo?.production?.url ?? publishInfo?.staging?.url ?? "";
        if (detectedUrl) setSiteUrlInput(detectedUrl);

        const found = extractInstalledAgentId(customCode?.bodyEnd?.html);
        setInstalledAgentId(found);
        if (found) setAgentIdInput(found);
        setCanEditCode(allowed);
      } catch (err) {
        if (!active) return;
        setErrorMessage(err instanceof Error ? err.message : "Could not read Framer site settings.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onMessage = async (event: MessageEvent) => {
      if (event.origin !== SITE_URL) return;
      const data = event.data as {
        type?: unknown;
        public_id?: unknown;
        preview_url?: unknown;
        claim_url?: unknown;
      } | null;
      if (!data || data.type !== "madeagentic:preview-created") return;
      if (typeof data.public_id !== "string" || !AGENT_ID_RE.test(data.public_id)) return;

      const publicId = data.public_id;
      const previewUrl =
        typeof data.preview_url === "string" && data.preview_url.startsWith(`${SITE_URL}/`)
          ? data.preview_url
          : `${SITE_URL}/preview/${publicId}?ref=framer`;
      const claimUrl =
        typeof data.claim_url === "string" && data.claim_url.startsWith(`${SITE_URL}/`)
          ? data.claim_url
          : `${SITE_URL}/signup?agentPublicId=${publicId}&ref=framer`;

      setAgentIdInput(publicId);
      const nextPreview: StoredPreview = { publicId, previewUrl, claimUrl };
      setStoredPreview(nextPreview);
      writeStoredPreview(projectIdRef.current, nextPreview);

      if (!canEditRef.current) {
        setStatusMessage("Preview created. Paste the Agent ID once you have Custom Code permission.");
        return;
      }

      setSaving(true);
      setErrorMessage(null);
      try {
        await framer.setCustomCode({
          html: buildEmbedHtml(publicId),
          location: "bodyEnd",
        });
        setInstalledAgentId(publicId);
        setStatusMessage("Live preview created and installed in Custom Code (bodyEnd). Publish your site to go live.");
      } catch (err) {
        setErrorMessage(err instanceof Error ? err.message : "Preview created, but saving Custom Code failed.");
      } finally {
        setSaving(false);
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const handleOneClickConnect = () => {
    setErrorMessage(null);
    setStatusMessage(null);
    const host = normalizeSiteHost(siteUrlInput);
    if (!host) {
      setErrorMessage("Enter or publish your Framer domain first (for example, mysite.com).");
      return;
    }
    const email = emailInput.trim();
    if (email && !EMAIL_RE.test(email)) {
      setErrorMessage("Enter a valid work email address or leave the field blank.");
      return;
    }
    const params = new URLSearchParams({
      ref: "framer",
      domain: host,
      openerOrigin: window.location.origin,
    });
    if (email) {
      params.set("email", email);
    }
    window.open(
      `${SITE_URL}/marketplace/connect?${params.toString()}`,
      "madeagentic-framer-connect",
      "width=480,height=680",
    );
    setStatusMessage("Complete the quick verification in the popup to create and auto-install your chatbot.");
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

  const dismissClaimBanner = () => {
    setStoredPreview(null);
    writeStoredPreview(projectId, null);
  };

  const activeId = installedAgentId;
  const previewHref =
    storedPreview && storedPreview.publicId === activeId
      ? storedPreview.previewUrl
      : activeId
        ? `${SITE_URL}/preview/${activeId}?ref=framer`
        : null;
  const claimHref =
    storedPreview && storedPreview.publicId === activeId
      ? storedPreview.claimUrl
      : activeId
        ? `${SITE_URL}/signup?agentPublicId=${activeId}&ref=framer`
        : null;
  const dashboardHref = activeId ? `${SITE_URL}/dashboard?agent=${activeId}` : null;

  return (
    <main className="ma-root">
      <header className="ma-header">
        <h1>MadeAgentic AI Receptionist</h1>
        <p className="ma-subtitle">
          Voice and text website agent that qualifies leads and books Google Calendar, Outlook, Microsoft Bookings, Cal.com, or Calendly.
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
        <h2>1. 1-Click Preview &amp; Install (no login)</h2>
        <p className="ma-muted">
          Builds an AI receptionist from your published Framer pages and installs it directly into your site.
        </p>
        <div className="ma-field">
          <label htmlFor="ma-site-url">Published Framer site URL</label>
          <input
            id="ma-site-url"
            type="text"
            placeholder="https://yoursite.com"
            value={siteUrlInput}
            onChange={(e) => setSiteUrlInput(e.target.value)}
          />
        </div>
        <div className="ma-field">
          <label htmlFor="ma-email">Work email (optional, receives your claim link)</label>
          <input
            id="ma-email"
            type="email"
            placeholder="you@yoursite.com"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            autoComplete="email"
          />
        </div>
        <button
          type="button"
          className="ma-btn ma-btn-primary"
          disabled={loading || saving || !canEditCode}
          onClick={handleOneClickConnect}
        >
          {saving ? "Installing..." : "Create live preview & install (no login)"}
        </button>
      </section>

      {activeId ? (
        <section className="ma-card ma-card-active">
          <h2>Connected agent</h2>
          <p className="ma-code">{activeId}</p>
          <p className="ma-muted">Publish your Framer site to see the widget live.</p>
          <div className="ma-actions">
            {claimHref ? (
              <a className="ma-link-btn ma-link-btn-primary" href={claimHref} target="_blank" rel="noopener noreferrer">
                Claim chatbot (30 days free)
              </a>
            ) : null}
            {previewHref ? (
              <a className="ma-link-btn" href={previewHref} target="_blank" rel="noopener noreferrer">
                Test live preview
              </a>
            ) : null}
            {dashboardHref ? (
              <a className="ma-link-btn" href={dashboardHref} target="_blank" rel="noopener noreferrer">
                Open Dashboard
              </a>
            ) : null}
            {storedPreview ? (
              <button type="button" className="ma-btn ma-btn-ghost" onClick={dismissClaimBanner}>
                I already claimed it (hide link)
              </button>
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

      <section className="ma-card">
        <h2>2. Or paste existing Agent ID</h2>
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
            className="ma-btn ma-btn-secondary"
            disabled={loading || saving || !canEditCode}
          >
            {saving ? "Saving..." : installedAgentId ? "Update Agent ID" : "Install Agent ID"}
          </button>
        </form>
      </section>

      <footer className="ma-footer">
        <p>
          Loads <code>cdn.madeagentic.com/widget.js</code> at <code>bodyEnd</code> and connects to{" "}
          <code>core.madeagentic.com</code> when visitors chat.
        </p>
        <p>
          30-day free Core website trial (no card), then Free ($0, up to 10 website chats/month with MadeAgentic link, no phone), Core ($99/agent/mo), or Plus ($249/agent/mo).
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
