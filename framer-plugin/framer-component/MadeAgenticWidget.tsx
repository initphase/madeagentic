import { useEffect } from "react"
import { addPropertyControls, ControlType, RenderTarget, useIsStaticRenderer } from "framer"

const AGENT_ID_RE = /^ag_[0-9a-f]{32}$/
const WIDGET_SCRIPT_SRC = "https://cdn.madeagentic.com/widget.js"
const API_BASE_URL = "https://core.madeagentic.com"

export interface MadeAgenticWidgetProps {
    agentId: string
    position: "bottom-right" | "bottom-left"
    launcherShape: "default" | "bubble" | "pill" | "smart"
}

export function MadeAgenticWidget(props: MadeAgenticWidgetProps) {
    const {
        agentId = "",
        position = "bottom-right",
        launcherShape = "default",
    } = props

    const cleanAgentId = agentId.trim()
    const isValidAgentId = AGENT_ID_RE.test(cleanAgentId)

    const isStatic = useIsStaticRenderer()
    const isCanvas =
        typeof RenderTarget !== "undefined" && RenderTarget.current() === RenderTarget.canvas

    useEffect(() => {
        if (isStatic || isCanvas || !isValidAgentId) return
        if (typeof document === "undefined") return

        const existing = document.querySelector<HTMLScriptElement>(
            `script[src="${WIDGET_SCRIPT_SRC}"][data-agent-id="${cleanAgentId}"]`,
        )
        if (existing) return

        const script = document.createElement("script")
        script.src = WIDGET_SCRIPT_SRC
        script.async = true
        script.dataset.agentId = cleanAgentId
        script.dataset.apiBaseUrl = API_BASE_URL
        script.dataset.position = position
        script.dataset.madeagenticFramerComponent = "1"
        if (launcherShape !== "default") {
            script.dataset.launcherShape = launcherShape
        }
        document.body.appendChild(script)

        return () => {
            if (script.parentNode) {
                script.parentNode.removeChild(script)
            }
        }
    }, [cleanAgentId, isCanvas, isStatic, isValidAgentId, launcherShape, position])

    if (isStatic || isCanvas) {
        const alignSelf = position === "bottom-left" ? "flex-start" : "flex-end"
        const statusText = isValidAgentId
            ? `Connected (${cleanAgentId.slice(0, 10)}...)`
            : "Paste your Agent ID in Properties"

        return (
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: alignSelf,
                    justifyContent: "flex-end",
                    width: "100%",
                    height: "100%",
                    padding: 12,
                    boxSizing: "border-box",
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                }}
            >
                <div
                    style={{
                        display: "inline-flex",
                        flexDirection: "column",
                        gap: 2,
                        padding: "10px 14px",
                        borderRadius: 12,
                        border: "1px solid rgba(37, 99, 235, 0.35)",
                        background: "rgba(37, 99, 235, 0.08)",
                        color: "#1e3a8a",
                        fontSize: 12,
                        lineHeight: 1.35,
                        maxWidth: 260,
                    }}
                >
                    <strong style={{ fontWeight: 600 }}>MadeAgentic AI Receptionist</strong>
                    <span style={{ opacity: 0.85 }}>{statusText}</span>
                </div>
            </div>
        )
    }

    return null
}

MadeAgenticWidget.defaultProps = {
    agentId: "",
    position: "bottom-right",
    launcherShape: "default",
}

addPropertyControls(MadeAgenticWidget, {
    agentId: {
        type: ControlType.String,
        title: "Agent ID",
        placeholder: "ag_00000000000000000000000000000000",
        defaultValue: "",
    },
    position: {
        type: ControlType.Enum,
        title: "Position",
        options: ["bottom-right", "bottom-left"],
        optionTitles: ["Bottom right", "Bottom left"],
        defaultValue: "bottom-right",
    },
    launcherShape: {
        type: ControlType.Enum,
        title: "Launcher",
        options: ["default", "bubble", "pill", "smart"],
        optionTitles: ["Dashboard default", "Bubble", "Pill", "Smart"],
        defaultValue: "default",
    },
})

export default MadeAgenticWidget
