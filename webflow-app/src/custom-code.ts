const WEBFLOW_API_BASE = "https://api.webflow.com/v2";

export const WIDGET_SCRIPT_ID = "madeagentic_ai_receptionist";
export const WIDGET_SCRIPT_VERSION = "1.0.0";
export const WIDGET_SCRIPT_LOCATION = "https://cdn.madeagentic.com/widget.js";
export const API_BASE_URL = "https://core.madeagentic.com";

export interface RegisteredScriptResult {
  id: string;
  version: string;
  displayName: string;
  hostedLocation: string;
}

export interface SiteCustomCodeEntry {
  id: string;
  location: "header" | "footer";
  version: string;
  attributes?: Record<string, string>;
}

function assertValidSiteId(siteId: string): string {
  const clean = siteId.trim();
  if (!/^[a-zA-Z0-9_-]{8,64}$/.test(clean)) {
    throw new Error("Invalid Webflow siteId.");
  }
  return clean;
}

function authHeaders(accessToken: string): Record<string, string> {
  const token = accessToken.trim();
  if (!token) throw new Error("Webflow OAuth access token is required.");
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  };
}

/**
 * Registers the immutable MadeAgentic hosted widget script on a Webflow site via Data API v2.
 * Note: Webflow registered scripts are immutable per (id, version); bump WIDGET_SCRIPT_VERSION for updates.
 */
export async function registerHostedWidgetScript(params: {
  siteId: string;
  accessToken: string;
  integrityHash: string;
  version?: string;
}): Promise<RegisteredScriptResult> {
  const siteId = assertValidSiteId(params.siteId);
  const version = params.version ?? WIDGET_SCRIPT_VERSION;
  const res = await fetch(`${WEBFLOW_API_BASE}/sites/${encodeURIComponent(siteId)}/registered_scripts/hosted`, {
    method: "POST",
    headers: authHeaders(params.accessToken),
    body: JSON.stringify({
      hostedLocation: WIDGET_SCRIPT_LOCATION,
      integrityHash: params.integrityHash,
      canCopy: true,
      version,
      displayName: "MadeAgentic AI Receptionist",
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Webflow registerScript failed (${res.status}): ${text || res.statusText}`);
  }
  return (await res.json()) as RegisteredScriptResult;
}

/** Reads currently applied site-level custom code entries so other installed scripts are preserved. */
export async function listSiteCustomCode(params: {
  siteId: string;
  accessToken: string;
}): Promise<SiteCustomCodeEntry[]> {
  const siteId = assertValidSiteId(params.siteId);
  const res = await fetch(`${WEBFLOW_API_BASE}/sites/${encodeURIComponent(siteId)}/custom_code`, {
    method: "GET",
    headers: authHeaders(params.accessToken),
  });
  if (res.status === 404) return [];
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Webflow getCustomCode failed (${res.status}): ${text || res.statusText}`);
  }
  const data = (await res.json()) as { scripts?: SiteCustomCodeEntry[] };
  return Array.isArray(data.scripts) ? data.scripts : [];
}

/**
 * Applies the registered MadeAgentic script in the site footer (`location: "footer"`) with `data-agent-id`
 * and `data-api-base-url`, preserving existing third-party scripts on the site.
 */
export async function applySiteWidgetScript(params: {
  siteId: string;
  accessToken: string;
  scriptId: string;
  agentPublicId: string;
  version?: string;
}): Promise<void> {
  const siteId = assertValidSiteId(params.siteId);
  if (!/^ag_[0-9a-f]{32}$/.test(params.agentPublicId.trim())) {
    throw new Error("Invalid MadeAgentic agent publicId.");
  }

  const existing = await listSiteCustomCode({ siteId, accessToken: params.accessToken });
  const preserved = existing.filter((entry) => entry.id !== params.scriptId);
  const scripts: SiteCustomCodeEntry[] = [
    ...preserved,
    {
      id: params.scriptId,
      location: "footer",
      version: params.version ?? WIDGET_SCRIPT_VERSION,
      attributes: {
        "data-agent-id": params.agentPublicId.trim(),
        "data-api-base-url": API_BASE_URL,
      },
    },
  ];

  const res = await fetch(`${WEBFLOW_API_BASE}/sites/${encodeURIComponent(siteId)}/custom_code`, {
    method: "PUT",
    headers: authHeaders(params.accessToken),
    body: JSON.stringify({ scripts }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Webflow applySiteCustomCode failed (${res.status}): ${text || res.statusText}`);
  }
}

/**
 * Cleanly removes MadeAgentic's registered script from the site's custom code during app uninstall or disconnect.
 */
export async function removeSiteWidgetScript(params: {
  siteId: string;
  accessToken: string;
  scriptId: string;
}): Promise<void> {
  const siteId = assertValidSiteId(params.siteId);
  const existing = await listSiteCustomCode({ siteId, accessToken: params.accessToken });
  const remaining = existing.filter((entry) => entry.id !== params.scriptId);

  if (remaining.length === 0) {
    const delRes = await fetch(`${WEBFLOW_API_BASE}/sites/${encodeURIComponent(siteId)}/custom_code`, {
      method: "DELETE",
      headers: authHeaders(params.accessToken),
    });
    if (!delRes.ok && delRes.status !== 404) {
      const text = await delRes.text().catch(() => "");
      throw new Error(`Webflow removeSiteCustomCode failed (${delRes.status}): ${text || delRes.statusText}`);
    }
    return;
  }

  const putRes = await fetch(`${WEBFLOW_API_BASE}/sites/${encodeURIComponent(siteId)}/custom_code`, {
    method: "PUT",
    headers: authHeaders(params.accessToken),
    body: JSON.stringify({ scripts: remaining }),
  });
  if (!putRes.ok) {
    const text = await putRes.text().catch(() => "");
    throw new Error(`Webflow removeSiteCustomCode failed (${putRes.status}): ${text || putRes.statusText}`);
  }
}
