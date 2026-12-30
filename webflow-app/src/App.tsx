import { useCallback, useEffect, useRef, useState } from "react";
import {
  MADEAGENTIC_SITE_URL,
  installWidgetOnWebflowSite,
  removeWidgetFromWebflowSite,
} from "./custom-code";

const AGENT_ID_RE = /^ag_[0-9a-f]{32}$/;

interface StoredWebflowPreview {
  publicId: string;
  previewUrl: string;
  claimUrl: string;
}

declare global {
  interface Window {
    webflow?: {
      getSiteInfo?: () => Promise<{ siteId?: string; siteName?: string; domains?: Array<{ url?: string }> }>;
      getIdToken?: () => Promise<string>;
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

function storageKey(siteId: string): string {
  return `madeagentic_webflow_preview:${siteId || "default"}`;
}

function readStoredPreview(siteId: string): StoredWebflowPreview | null {
  try {
    const raw = window.localStorage.getItem(storageKey(siteId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredWebflowPreview>;
    if (
      typeof parsed.publicId === "string" &&
      AGENT_ID_RE.test(parsed.publicId) &&
      typeof parsed.claimUrl === "string" &&
      parsed.claimUrl.startsWith(`${MADEAGENTIC_SITE_URL}/`)
    ) {
      return {
        publicId: parsed.publicId,
        previewUrl:
          typeof parsed.previewUrl === "string" && parsed.previewUrl.startsWith(`${MADEAGENTIC_SITE_URL}/`)
            ? parsed.previewUrl
            : `${MADEAGENTIC_SITE_URL}/preview/${parsed.publicId}?ref=webflow`,
        claimUrl: parsed.claimUrl,
      };
    }
    return null;
  } catch {
    return null;
  }
}

function writeStoredPreview(siteId: string, value: StoredWebflowPreview | null): void {
  try {
    if (!value) {
      window.localStorage.removeItem(storageKey(siteId));
      return;
    }
    window.localStorage.setItem(storageKey(siteId), JSON.stringify(value));
  } catch {
    // Ignore storage errors in sandboxed contexts.
  }
}

export function App() {
  const [siteUrlInput, setSiteUrlInput] = useState("");
  const [siteId, setSiteId] = useState("");
  const [agentIdInput, setAgentIdInput] = useState("");
  const [connectedAgentId, setConnectedAgentId] = useState<string | null>(null);
  const [storedPreview, setStoredPreview] = useState<StoredWebflowPreview | null>(null);
  const [busy, setBusy] = useState(false);
  const [installFailed, setInstallFailed] = useState(false);
  const [pendingAuthorizeUrl, setPendingAuthorizeUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const siteIdRef = useRef(siteId);
  siteIdRef.current = siteId;
  const installingRef = useRef(false);

  const runInstall = useCallback(async (targetAgentId: string, targetSiteId: string, source: "auto" | "manual") => {
    const cleanAgentId = targetAgentId.trim();
    if (!AGENT_ID_RE.test(cleanAgentId)) {
      setInstallFailed(true);
      setErrorMessage("Enter a valid Agent ID starting with ag_ followed by 32 hex characters.");
      return;
    }

    if (installingRef.current) return;
    installingRef.current = true;
    setBusy(true);
    setErrorMessage(null);
    setInstallFailed(false);
    setStatusMessage(
      source === "auto"
        ? "Preview created. Installing widget in Webflow footer..."
        : "Installing widget in Webflow footer...",
    );

    try {
      let cleanSiteId = targetSiteId.trim();
      if (!cleanSiteId) {
        const info = await window.webflow?.getSiteInfo?.().catch(() => null);
        if (info?.siteId) {
          cleanSiteId = info.siteId.trim();
          setSiteId(cleanSiteId);
        }
      }
      if (!cleanSiteId) {
        setInstallFailed(true);
        setStatusMessage(null);
        setErrorMessage(
          "Preview created, but Webflow Site ID could not be detected. Open this app inside the Webflow Designer and click Retry install.",
        );
        return;
      }

      const idToken = await window.webflow?.getIdToken?.().catch(() => null);
      const result = await installWidgetOnWebflowSite({
        siteId: cleanSiteId,
        agentPublicId: cleanAgentId,
        idToken,
      });

      if (!result.ok) {
        if (result.code === "WEBFLOW_AUTH_REQUIRED" && result.authorizeUrl) {
          const authUrl = new URL(result.authorizeUrl);
          authUrl.searchParams.set("openerOrigin", window.location.origin);
          const authorizeHref = authUrl.toString();
          setPendingAuthorizeUrl(authorizeHref);
          const popup = window.open(authorizeHref, "madeagentic-webflow-oauth", "width=540,height=720");
          if (!popup) {
            setInstallFailed(true);
            setStatusMessage(null);
            setErrorMessage(
              "Your browser blocked the Webflow authorization popup. Click Authorize & install on Webflow below.",
            );
            return;
          }
          setStatusMessage("Approve Webflow permissions in the popup to finish installing.");
          return;
        }
        setInstallFailed(true);
        setStatusMessage(null);
        setErrorMessage(result.error);
        await window.webflow?.notify?.({ type: "Error", message: result.error });
        return;
      }

      setConnectedAgentId(cleanAgentId);
      setPendingAuthorizeUrl(null);
      setInstallFailed(false);
      setStatusMessage("Installed in Webflow footer Custom Code. Click Publish in Webflow to go live.");
      await window.webflow?.notify?.({ type: "Success", message: "MadeAgentic widget installed. Publish site to go live." });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to install widget on Webflow site.";
      setInstallFailed(true);
      setStatusMessage(null);
      setErrorMessage(msg);
    } finally {
      installingRef.current = false;
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function loadSiteInfo() {
      const info = await window.webflow?.getSiteInfo?.().catch(() => null);
      if (!active || !info) return;
      if (info.siteId) {
        setSiteId(info.siteId);
        const saved = readStoredPreview(info.siteId);
        if (saved) {
          setStoredPreview(saved);
          setAgentIdInput(saved.publicId);
        }
      }
      const firstDomain = info.domains?.find((d) => typeof d.url === "string" && d.url)?.url;
      if (firstDomain) setSiteUrlInput(firstDomain);
    }
    void loadSiteInfo();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== MADEAGENTIC_SITE_URL) return;
      const data = event.data as {
        type?: unknown;
        public_id?: unknown;
        preview_url?: unknown;
        claim_url?: unknown;
        agentPublicId?: unknown;
        siteId?: unknown;
        status?: unknown;
      } | null;
      if (!data) return;

      if (data.type === "madeagentic:preview-created" && typeof data.public_id === "string" && AGENT_ID_RE.test(data.public_id)) {
        const publicId = data.public_id;
        const previewUrl =
          typeof data.preview_url === "string" && data.preview_url.startsWith(`${MADEAGENTIC_SITE_URL}/`)
            ? data.preview_url
            : `${MADEAGENTIC_SITE_URL}/preview/${publicId}?ref=webflow`;
        const claimUrl =
          typeof data.claim_url === "string" && data.claim_url.startsWith(`${MADEAGENTIC_SITE_URL}/`)
            ? data.claim_url
            : `${MADEAGENTIC_SITE_URL}/signup?agentPublicId=${publicId}&ref=webflow`;

        const saved: StoredWebflowPreview = { publicId, previewUrl, claimUrl };
        setAgentIdInput(publicId);
        setStoredPreview(saved);
        writeStoredPreview(siteIdRef.current, saved);
        void runInstall(publicId, siteIdRef.current, "auto");
        return;
      }

      if (data.type === "madeagentic:webflow-connected" && data.status === "installed" && typeof data.agentPublicId === "string") {
        setConnectedAgentId(data.agentPublicId);
        if (typeof data.siteId === "string" && data.siteId) {
          setSiteId(data.siteId);
        }
        setInstallFailed(false);
        setErrorMessage(null);
        setStatusMessage("Installed in Webflow footer Custom Code. Click Publish in Webflow to go live.");
        void window.webflow?.notify?.({ type: "Success", message: "MadeAgentic widget installed. Publish site to go live." });
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [runInstall]);

  const handleOpenPreviewPopup = () => {
    setErrorMessage(null);
    setStatusMessage(null);
    const host = normalizeSiteHost(siteUrlInput);
    if (!host) {
      setErrorMessage("Enter your published Webflow domain (for example, mysite.com or mysite.webflow.io).");
      return;
    }
    const params = new URLSearchParams({
      ref: "webflow",
      domain: host,
      openerOrigin: window.location.origin,
    });
    window.open(
      `${MADEAGENTIC_SITE_URL}/marketplace/connect?${params.toString()}`,
      "madeagentic-webflow-preview",
      "width=480,height=680",
    );
    setStatusMessage("Complete the quick verification in the popup to build your preview.");
  };

  const handleInstall = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pendingAuthorizeUrl) {
      const popup = window.open(pendingAuthorizeUrl, "madeagentic-webflow-oauth", "width=540,height=720");
      if (popup) {
        setErrorMessage(null);
        setStatusMessage("Approve Webflow permissions in the popup to finish installing.");
      } else {
        setErrorMessage("Your browser blocked the Webflow authorization popup. Allow popups and try again.");
      }
      return;
    }
    await runInstall(agentIdInput, siteId, "manual");
  };

  const handleRemove = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    if (!siteId.trim()) {
      setErrorMessage("Webflow Site ID is missing.");
      return;
    }

    setBusy(true);
    try {
      const idToken = await window.webflow?.getIdToken?.().catch(() => null);
      const result = await removeWidgetFromWebflowSite({
        siteId,
        idToken,
        clearCredential: true,
      });
      if (!result.ok) {
        setErrorMessage(result.error);
        return;
      }
      setConnectedAgentId(null);
      setStatusMessage("Removed MadeAgentic widget from Webflow footer Custom Code. Publish to update live.");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to remove widget from Webflow site.");
    } finally {
      setBusy(false);
    }
  };

  const activeId = connectedAgentId || storedPreview?.publicId || null;
  const previewHref =
    storedPreview && storedPreview.publicId === activeId
      ? storedPreview.previewUrl
      : activeId
        ? `${MADEAGENTIC_SITE_URL}/preview/${activeId}?ref=webflow`
        : null;
  const claimHref =
    storedPreview && storedPreview.publicId === activeId
      ? storedPreview.claimUrl
      : activeId
        ? `${MADEAGENTIC_SITE_URL}/signup?agentPublicId=${activeId}&ref=webflow`
        : null;
  const dashboardHref = activeId ? `${MADEAGENTIC_SITE_URL}/dashboard?agent=${activeId}` : null;

  return (
    <main className="ma-root">
      <header className="ma-header">
        <h1>MadeAgentic AI Receptionist</h1>
        <p className="ma-subtitle">
          Zero-login website preview + 1-click Webflow Custom Code installer.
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
          Create an AI receptionist from your public Webflow pages before signing up.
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
        <button type="button" className="ma-btn ma-btn-secondary" onClick={handleOpenPreviewPopup}>
          Create live preview (no login)
        </button>
      </section>

      <section className="ma-card">
        <h2>2. Install on Webflow site</h2>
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
          <button type="submit" className="ma-btn ma-btn-primary" disabled={busy}>
            {busy
              ? "Installing in Webflow footer..."
              : pendingAuthorizeUrl
                ? "Authorize & install on Webflow"
                : installFailed
                  ? "Retry install on Webflow site"
                  : connectedAgentId
                    ? "Re-install in Webflow footer"
                    : "Install on Webflow site"}
          </button>
        </form>
      </section>

      {activeId ? (
        <section className="ma-card ma-card-active">
          <h2>{connectedAgentId ? "Installed on Webflow" : "Preview ready"}</h2>
          <p className="ma-code">{activeId}</p>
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
            {connectedAgentId ? (
              <button type="button" className="ma-btn ma-btn-danger" disabled={busy} onClick={() => void handleRemove()}>
                Remove from site
              </button>
            ) : null}
          </div>
        </section>
      ) : null}

      <footer className="ma-footer">
        <p>
          Uses Webflow Hybrid App OAuth (<code>authorized_user:read</code>, <code>sites:read</code>,{" "}
          <code>custom_code:read</code>, <code>custom_code:write</code>).
        </p>
        <p>
          30-day free Core website trial (no card), then Free ($0, up to 10 website chats/month with MadeAgentic link, no phone), Core ($99/agent/mo), or Plus ($249/agent/mo).
        </p>
        <p>
          <a href={`${MADEAGENTIC_SITE_URL}/legal/privacy`} target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          {" · "}
          <a href={`${MADEAGENTIC_SITE_URL}/legal/terms`} target="_blank" rel="noopener noreferrer">
            Terms
          </a>
        </p>
      </footer>
    </main>
  );
}
