export const MADEAGENTIC_SITE_URL = "https://madeagentic.com";

export type InstallResult =
  | { ok: true; siteId: string; agentPublicId: string; scriptId: string; version: string }
  | { ok: false; code: "WEBFLOW_AUTH_REQUIRED"; authorizeUrl: string; error: string }
  | { ok: false; code?: string; authorizeUrl?: undefined; error: string };

export async function installWidgetOnWebflowSite(params: {
  siteId: string;
  agentPublicId: string;
  idToken?: string | null;
}): Promise<InstallResult> {
  const res = await fetch(`${MADEAGENTIC_SITE_URL}/api/integrations/webflow/install`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "omit",
    body: JSON.stringify({
      siteId: params.siteId.trim(),
      agentPublicId: params.agentPublicId.trim(),
      ...(params.idToken ? { idToken: params.idToken } : {}),
    }),
  });
  const json = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    siteId?: string;
    agentPublicId?: string;
    scriptId?: string;
    version?: string;
    code?: string;
    authorizeUrl?: string;
    error?: string;
  };
  if (res.status === 401 && json.code === "WEBFLOW_AUTH_REQUIRED" && json.authorizeUrl) {
    return {
      ok: false,
      code: "WEBFLOW_AUTH_REQUIRED",
      authorizeUrl: json.authorizeUrl,
      error: json.error || "Authorize MadeAgentic in Webflow to finish installing.",
    };
  }
  if (!res.ok || !json.ok) {
    return {
      ok: false,
      code: json.code,
      error: json.error || "Failed to install widget on Webflow site.",
    };
  }
  return {
    ok: true,
    siteId: json.siteId || params.siteId.trim(),
    agentPublicId: json.agentPublicId || params.agentPublicId.trim(),
    scriptId: json.scriptId || "",
    version: json.version || "1.0.0",
  };
}

export async function removeWidgetFromWebflowSite(params: {
  siteId: string;
  idToken?: string | null;
  clearCredential?: boolean;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const res = await fetch(`${MADEAGENTIC_SITE_URL}/api/integrations/webflow/install`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    credentials: "omit",
    body: JSON.stringify({
      siteId: params.siteId.trim(),
      ...(params.idToken ? { idToken: params.idToken } : {}),
      ...(params.clearCredential ? { clearCredential: true } : {}),
    }),
  });
  const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !json.ok) {
    return { ok: false, error: json.error || "Failed to remove widget from Webflow site." };
  }
  return { ok: true };
}
