import { useMemo, useState } from "react";
import { Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import type { Language } from "@/types";
import { ACADEMIC_THEORY_CONCEPTS, type TheoryConcept } from "@/data/theory-concepts.data";
import architectureTemplate from "../../../../../docs/Kiến trúc đa tác tử AI.html?raw";

interface NexusAiRag25dSimulatorProps {
  lang: Language;
  onSelectConcept?: (concept: TheoryConcept) => void;
}

type Route = "policy" | "logistics" | "hybrid";

const routes: Record<Route, { code: string; vi: string; en: string; packet: string; source: string }> = {
  policy: {
    code: "A", vi: "Hỏi chính sách", en: "Policy question",
    packet: "M235 497H315H505H565H785V232H1110H1320H1415V285H1500H1700H1775",
    source: "Knowledge agent → review → reply",
  },
  logistics: {
    code: "B", vi: "Tra cứu đơn", en: "Live logistics",
    packet: "M235 497H315H505H565H755H840H1050H1450V435H1500H1700H1775",
    source: "Business agent → review → reply",
  },
  hybrid: {
    code: "C", vi: "Đối soát COD", en: "Hybrid reconciliation",
    packet: "M235 497H315H505H565H785V762H840H1050H1110H1320H1500H1550V500H1700H1775",
    source: "Business + knowledge → synthesis → review → reply",
  },
};

const label = {
  vi: { title: "NEXUS AI · ĐIỀU PHỐI ĐA TÁC TỬ", sub: "Bản kiến trúc chuẩn · packet chạy theo tuyến", status: "TUYẾN ĐANG CHẠY", reset: "Đặt lại" },
  en: { title: "NEXUS AI · MULTI-AGENT ORCHESTRATION", sub: "Canonical architecture · packets follow the selected route", status: "ACTIVE ROUTE", reset: "Reset" },
} as const;

export function NexusAiRag25dSimulator({ lang, onSelectConcept }: NexusAiRag25dSimulatorProps) {
  const [route, setRoute] = useState<Route>("logistics");
  const [isPlaying, setIsPlaying] = useState(true);
  const active = routes[route];
  const text = label[lang];

  const srcDoc = useMemo(() => {
    const packetLayer = isPlaying ? `
      <g aria-label="Animated packet flow" pointer-events="none">
        <g opacity=".9">
          <circle r="8" fill="#2E9A62" stroke="#ffffff" stroke-width="2.5" filter="url(#packetGlow)"><animateMotion dur="3.2s" repeatCount="indefinite" path="M135 210V250V385V430H235" /></circle>
          <circle r="5" fill="#ffffff"><animateMotion dur="3.2s" begin="-1.5s" repeatCount="indefinite" path="M135 210V250V385V430H235" /></circle>
        </g>
        <g>
          <circle r="12" fill="#F2B93B" stroke="#ffffff" stroke-width="3" filter="url(#packetGlow)"><animateMotion dur="5.4s" repeatCount="indefinite" path="${active.packet}" /><animate attributeName="r" values="9;13;9" dur="1.1s" repeatCount="indefinite" /></circle>
          <circle r="5" fill="#ffffff"><animateMotion dur="5.4s" repeatCount="indefinite" path="${active.packet}" /></circle>
          <circle r="7" fill="#60A5FA" stroke="#ffffff" stroke-width="2" filter="url(#packetGlow)"><animateMotion dur="5.4s" begin="-2.1s" repeatCount="indefinite" path="${active.packet}" /></circle>
        </g>
        <g fill="#8B5CF6" stroke="#ffffff" stroke-width="1.5" filter="url(#packetGlow)">
          <circle r="6"><animateMotion dur="4.4s" repeatCount="indefinite" path="M135 1010V565" /></circle>
          <circle r="6"><animateMotion dur="4.8s" begin="-1.7s" repeatCount="indefinite" path="M945 1010V832" /></circle>
          <circle r="6"><animateMotion dur="5.1s" begin="-2.8s" repeatCount="indefinite" path="M1215 1010V832" /></circle>
          <circle r="6"><animateMotion dur="5.5s" begin="-3.5s" repeatCount="indefinite" path="M1660 1010V837" /></circle>
        </g>
        <circle r="7" fill="#22C55E" stroke="#ffffff" stroke-width="2.5" filter="url(#packetGlow)"><animateMotion dur="2.4s" repeatCount="indefinite" path="M1700 360H1775" /></circle>
      </g>` : "";
    const animationDefs = `<filter id="packetGlow" x="-100%" y="-100%" width="300%" height="300%"><feDropShadow dx="0" dy="0" stdDeviation="7" flood-color="#F59E0B" flood-opacity=".85"/></filter><filter id="blockShadow" x="-15%" y="-18%" width="140%" height="155%"><feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#172554" flood-opacity=".16"/></filter>`;
    const activeStyle = `<style>:root{color-scheme:light}body{background:#fff}rect[fill="#fff"]{filter:url(#blockShadow)}rect[fill="#FDEEE6"],rect[fill="#EEF1FB"],rect[fill="#E0F0F4"],rect[fill="#E3F5EA"],rect[fill="#FFF3D6"]{filter:url(#blockShadow)}@media (prefers-reduced-motion:reduce){animate{display:none}}</style>`;
    return architectureTemplate
      .replace("</style>", `${activeStyle}</style>`)
      .replace("</defs>", `${animationDefs}</defs>`)
      .replace("</svg>", `${packetLayer}</svg>`);
  }, [active.packet, isPlaying]);

  const choose = (next: Route) => {
    setRoute(next);
    onSelectConcept?.(ACADEMIC_THEORY_CONCEPTS["concept-rag-semantic-router"]);
  };

  return (
    <section aria-label={text.title} style={{ border: "1.5px solid #86efac", borderRadius: 14, overflow: "hidden", background: "#fff", boxShadow: "0 14px 34px rgba(15,118,110,.12)" }}>
      <header style={{ padding: "13px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", background: "linear-gradient(90deg,#ecfdf5,#f8fffc)", borderBottom: "1px solid #bbf7d0" }}>
        <div>
          <div style={{ display: "flex", gap: 7, alignItems: "center", color: "#047857", font: "850 11px var(--studio-font-mono,monospace)", letterSpacing: ".07em" }}><Sparkles size={13} /> {text.title}</div>
          <div style={{ color: "#64748b", fontSize: 11, fontWeight: 700, marginTop: 3 }}>{text.sub}</div>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
          {(Object.keys(routes) as Route[]).map((key) => (
            <button key={key} type="button" onClick={() => choose(key)} style={{ border: `1.5px solid ${route === key ? "#0f766e" : "#bbf7d0"}`, background: route === key ? "#0f766e" : "#fff", color: route === key ? "#fff" : "#047857", borderRadius: 7, padding: "6px 8px", cursor: "pointer", fontSize: 10.5, fontWeight: 850 }}>
              {routes[key].code} · {routes[key][lang]}
            </button>
          ))}
          <button type="button" onClick={() => setIsPlaying((value) => !value)} aria-label="Toggle packet animation" style={{ display: "grid", placeItems: "center", width: 30, height: 29, border: "1.5px solid #99f6e4", borderRadius: 7, color: "#0f766e", background: "#fff", cursor: "pointer" }}>{isPlaying ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}</button>
          <button type="button" onClick={() => choose("logistics")} title={text.reset} style={{ display: "grid", placeItems: "center", width: 30, height: 29, border: "1.5px solid #bbf7d0", borderRadius: 7, color: "#0f766e", background: "#fff", cursor: "pointer" }}><RotateCcw size={13} /></button>
        </div>
      </header>
      <iframe title="Nexus AI multi-agent architecture" srcDoc={srcDoc} style={{ display: "block", width: "100%", aspectRatio: "1940 / 1215", border: 0, background: "#fff" }} sandbox="allow-scripts" />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", padding: "10px 15px", borderTop: "1px solid #bbf7d0", background: "#f8fffc" }}>
        <span style={{ color: "#047857", font: "850 10px var(--studio-font-mono,monospace)" }}>{text.status} · {active.code}</span>
        <span style={{ color: "#475569", fontSize: 11, fontWeight: 750 }}>{active.source}</span>
      </div>
    </section>
  );
}
