import { useState } from "react";
import { Database, Play, Radio, ScanLine, ShieldCheck, Truck, Workflow } from "lucide-react";
import type { Language } from "@/types";

interface NexusOperationalFlowProps {
  lang: Language;
}

type FlowMode = "scan" | "tracking";

const labels = {
  scan: {
    vi: ["Quét kiện", "Nhận yêu cầu", "Chặn trùng", "Đổi trạng thái", "Lưu audit"],
    en: ["Parcel scan", "Receive", "Deduplicate", "State change", "Audit store"],
  },
  tracking: {
    vi: ["Vị trí xe", "Nhận tín hiệu", "Kiểm tra", "Cập nhật hành trình", "Phát realtime"],
    en: ["Truck GPS", "Receive", "Validate", "Update route", "Publish realtime"],
  },
} as const;

export function NexusOperationalFlow({ lang }: NexusOperationalFlowProps) {
  const [mode, setMode] = useState<FlowMode>("scan");
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeNode, setActiveNode] = useState(2);
  const copy = labels[mode][lang];
  const nodes = [
    { icon: ScanLine, tone: "#2563eb", meta: "APP" },
    { icon: Radio, tone: "#0ea5e9", meta: "API" },
    { icon: ShieldCheck, tone: "#7c3aed", meta: "LOCK" },
    { icon: Workflow, tone: "#059669", meta: "BPMN" },
    { icon: Database, tone: "#ea580c", meta: "3NF" },
  ];

  return (
    <section
      aria-label={lang === "vi" ? "Luồng vận hành Nexus Express" : "Nexus Express operating flow"}
      style={{ border: "1.5px solid #bfdbfe", borderRadius: 14, overflow: "hidden", background: "#fff" }}
    >
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", padding: "12px 16px", borderBottom: "1px solid #dbeafe", background: "linear-gradient(90deg,#f8fbff,#eff6ff)" }}>
        <span style={{ color: "#1d4ed8", font: "850 10px var(--studio-font-mono,monospace)", letterSpacing: ".08em" }}>NEXUS · OPERATING FLOW</span>
        <div style={{ display: "flex", gap: 6 }}>
          {(["scan", "tracking"] as const).map((value) => (
            <button key={value} type="button" onClick={() => { setMode(value); setActiveNode(2); }} style={{ border: "1px solid #bfdbfe", borderRadius: 7, padding: "6px 9px", cursor: "pointer", background: mode === value ? "#2563eb" : "#fff", color: mode === value ? "#fff" : "#1d4ed8", fontSize: 11, fontWeight: 800 }}>
              {value === "scan" ? (lang === "vi" ? "Quét đơn" : "Scan") : (lang === "vi" ? "Theo dõi" : "Tracking")}
            </button>
          ))}
          <button type="button" onClick={() => setIsPlaying((value) => !value)} aria-label="Play flow" style={{ display: "grid", placeItems: "center", width: 31, border: "1px solid #bfdbfe", borderRadius: 7, color: "#1d4ed8", background: "#fff", cursor: "pointer" }}>
            <Play size={14} fill="currentColor" />
          </button>
        </div>
      </header>

      <div style={{ padding: "clamp(16px,3vw,28px)", background: "radial-gradient(circle at 45% 40%,#eff6ff 0,transparent 42%),#fff" }}>
        <svg viewBox="0 0 900 330" style={{ display: "block", width: "100%", minWidth: 620 }} role="img" aria-label="Nexus logistics event flow">
          <defs>
            <linearGradient id="nexusFlowLine" x1="0" x2="1"><stop stopColor="#2563eb" /><stop offset="1" stopColor="#22c55e" /></linearGradient>
            <filter id="nexusFlowShadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#2563eb" floodOpacity=".17" /></filter>
          </defs>

          <g stroke="#dbeafe" strokeWidth="1" strokeDasharray="3 6">
            {[80, 250, 420, 590, 760].map((x) => <line key={x} x1={x} x2={x} y1="42" y2="245" />)}
          </g>
          <path d="M 88 154 H 752" stroke="url(#nexusFlowLine)" strokeWidth="4" strokeLinecap="round" opacity=".9" />
          {[167, 337, 507, 677].map((x) => <path key={x} d={`M ${x} 147 l 12 7 -12 7`} fill="none" stroke="#2563eb" strokeWidth="2" />)}

          {isPlaying && <circle r="8" fill="#fff" stroke="#2563eb" strokeWidth="4"><animateMotion dur={mode === "scan" ? "3.6s" : "2.4s"} repeatCount="indefinite" path="M 88 154 H 752" /></circle>}

          {nodes.map((node, index) => {
            const x = 80 + index * 170;
            const Icon = node.icon;
            const isActive = activeNode === index;
            return (
              <g key={node.meta} transform={`translate(${x},154)`} onClick={() => setActiveNode(index)} style={{ cursor: "pointer" }}>
                {isActive && <circle r="48" fill="none" stroke={node.tone} strokeWidth="2" strokeDasharray="4 4"><animate attributeName="stroke-dashoffset" from="0" to="-32" dur="1.8s" repeatCount="indefinite" /></circle>}
                <circle r="34" fill="#fff" stroke={node.tone} strokeWidth={isActive ? "4" : "2"} filter="url(#nexusFlowShadow)" />
                <foreignObject x="-13" y="-13" width="26" height="26"><div style={{ display: "grid", placeItems: "center", height: 26, color: node.tone }}><Icon size={23} /></div></foreignObject>
                <text y="63" textAnchor="middle" fill="#0f172a" fontFamily="var(--studio-font-sans)" fontWeight="850" fontSize="13">{copy[index]}</text>
                <text y="80" textAnchor="middle" fill={node.tone} fontFamily="var(--studio-font-mono)" fontWeight="850" fontSize="9" letterSpacing=".08em">{node.meta}</text>
              </g>
            );
          })}

          <g transform="translate(718,254)">
            <path d="M0 18 C 30 -2, 59 -4, 82 13 C 66 41, 32 44, 0 18 Z" fill="#e0f2fe" stroke="#60a5fa" strokeWidth="1.5" />
            <circle cx="22" cy="17" r="4" fill="#2563eb" /><circle cx="49" cy="10" r="4" fill="#059669" /><circle cx="67" cy="24" r="4" fill="#ea580c" />
            <path d="M 15 18 L 48 10 L 67 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="42" y="57" textAnchor="middle" fill="#0369a1" fontFamily="var(--studio-font-mono)" fontWeight="850" fontSize="9">LIVE NETWORK</text>
          </g>
        </svg>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginTop: 2, padding: "10px 12px", border: "1px solid #dbeafe", borderRadius: 9, background: "#f8fbff" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 7, color: "#1e3a8a", fontSize: 12, fontWeight: 800 }}><Truck size={15} color="#2563eb" /> {mode === "scan" ? "Idempotency → BPMN → Audit" : "GPS → Route state → Realtime map"}</span>
          <span style={{ color: "#15803d", font: "850 10px var(--studio-font-mono,monospace)" }}>● FLOW ACTIVE</span>
        </div>
      </div>
    </section>
  );
}
