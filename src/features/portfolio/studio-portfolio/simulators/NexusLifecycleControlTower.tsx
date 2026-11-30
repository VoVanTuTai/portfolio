import { useState } from "react";
import { AlertTriangle, CheckCircle2, PackageCheck, Play, Undo2 } from "lucide-react";
import type { Language } from "@/types";

interface NexusLifecycleControlTowerProps { lang: Language; }
type Scenario = "success" | "retry" | "rto" | "damage";

const FLOW = [
  ["01", "CREATED", "#38bdf8"], ["02", "PICKED UP", "#60a5fa"], ["03", "ORIGIN HUB", "#34d399"], ["04", "LINEHAUL", "#a78bfa"],
  ["05", "DEST. HUB", "#f59e0b"], ["06", "OUT FOR DELIVERY", "#f97316"], ["07", "DELIVERED", "#10b981"], ["08", "COD CLOSED", "#14b8a6"],
] as const;

const SCENARIO_COPY: Record<Scenario, { vi: string; en: string; color: string; path: string; noteVi: string; noteEn: string }> = {
  success: { vi: "Giao thành công", en: "Delivered", color: "#22c55e", path: "M 58 181 H 998", noteVi: "e-POD / OTP → đối soát COD tức thì", noteEn: "e-POD / OTP → instant COD reconciliation" },
  retry: { vi: "Tái giao ≤ 3 lần", en: "Retry ≤ 3", color: "#f59e0b", path: "M 728 181 C 728 292, 618 292, 618 240 C 618 206, 674 206, 728 181", noteVi: "Hẹn giờ lại → quay về Last-mile", noteEn: "Reschedule → back to last-mile" },
  rto: { vi: "Chuyển hoàn RTO", en: "Return to origin", color: "#ef4444", path: "M 728 181 L 728 355 L 498 355 L 498 300 L 278 300", noteVi: "Giữ 48h → Hub đích → Linehaul hoàn → Shop", noteEn: "Hold 48h → destination hub → return linehaul → merchant" },
  damage: { vi: "Hư hỏng / bồi thường", en: "Damage claim", color: "#8b5cf6", path: "M 728 181 L 860 181 L 860 340", noteVi: "Đồng kiểm → ảnh hiện trạng → Saga bồi thường", noteEn: "Joint check → evidence → compensation saga" },
};

interface IsoStationProps {
  x: number;
  y: number;
  number: string;
  label: string;
  color: string;
  compact?: boolean;
  active?: boolean;
}

function IsoStation({ x, y, number, label, color, compact = false, active = false }: IsoStationProps) {
  const width = compact ? 34 : 42;
  const height = compact ? 13 : 18;
  const depth = compact ? 17 : 23;
  const fontSize = compact ? 8.5 : 10;
  return (
    <g transform={`translate(${x},${y})`}>
      {active && <ellipse cx="0" cy="8" rx={width * 1.4} ry={width * .62} fill="none" stroke={color} strokeWidth="2" strokeDasharray="4 3"><animate attributeName="stroke-dashoffset" from="0" to="-28" dur="1.6s" repeatCount="indefinite" /></ellipse>}
      <ellipse cx="0" cy="8" rx={width * .95} ry={width * .42} fill="rgba(15,23,42,.22)" />
      <polygon points={`0,0 -${width},-${height} -${width},-${height + depth} 0,-${depth}`} fill={color} filter="brightness(.7)" stroke="rgba(255,255,255,.72)" />
      <polygon points={`0,0 ${width},-${height} ${width},-${height + depth} 0,-${depth}`} fill={color} filter="brightness(.5)" stroke="rgba(255,255,255,.72)" />
      <polygon points={`0,-${depth * 2} ${width},-${height + depth} 0,-${depth} -${width},-${height + depth}`} fill={color} filter="url(#stationGlow) brightness(1.16)" stroke="#fff" strokeWidth="1.35" />
      <text y={-(height + depth * .62)} textAnchor="middle" fill="#fff" fontFamily="var(--studio-font-mono)" fontSize={compact ? "10" : "12"} fontWeight="900">{number}</text>
      <text y={compact ? 28 : 34} textAnchor="middle" fill="#0f172a" fontFamily="var(--studio-font-mono)" fontSize={fontSize} fontWeight="900">{label}</text>
    </g>
  );
}

export function NexusLifecycleControlTower({ lang }: NexusLifecycleControlTowerProps) {
  const [scenario, setScenario] = useState<Scenario>("success");
  const [isPlaying, setIsPlaying] = useState(true);
  const current = SCENARIO_COPY[scenario];

  return (
    <section style={{ overflow: "hidden", border: "1.5px solid #bfdbfe", borderRadius: 14, background: "#fff" }} aria-label="Nexus parcel lifecycle and exceptions">
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, padding: "12px 16px", borderBottom: "1px solid #dbeafe", background: "linear-gradient(90deg,#f8fbff,#eff6ff)" }}>
        <div>
          <div style={{ color: "#1d4ed8", font: "850 10px var(--studio-font-mono,monospace)", letterSpacing: ".09em" }}>NEXUS · PARCEL CONTROL TOWER</div>
          <strong style={{ fontSize: 14, color: "#0f172a" }}>{lang === "vi" ? "Vòng đời + ngoại lệ trên cùng một luồng" : "Lifecycle + exceptions in one flow"}</strong>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {(["success", "retry", "rto", "damage"] as const).map((item) => (
            <button key={item} type="button" onClick={() => setScenario(item)} style={{ padding: "6px 9px", border: `1px solid ${SCENARIO_COPY[item].color}55`, borderRadius: 7, background: scenario === item ? SCENARIO_COPY[item].color : "#fff", color: scenario === item ? "#fff" : SCENARIO_COPY[item].color, fontSize: 10.5, fontWeight: 850, cursor: "pointer" }}>{SCENARIO_COPY[item][lang]}</button>
          ))}
          <button type="button" onClick={() => setIsPlaying((value) => !value)} aria-label="Play lifecycle" style={{ display: "grid", placeItems: "center", width: 31, border: "1px solid #bfdbfe", borderRadius: 7, background: "#fff", color: "#1d4ed8", cursor: "pointer" }}><Play size={14} fill="currentColor" /></button>
        </div>
      </header>

      <div style={{ padding: "clamp(14px,2.5vw,24px)", background: "radial-gradient(circle at 50% 25%,#eff6ff,transparent 45%),#fff" }}>
        <div style={{ overflowX: "auto" }}>
          <svg viewBox="0 0 1060 430" style={{ display: "block", width: "100%", minWidth: 760 }} role="img" aria-label="2.5D parcel lifecycle with retry, RTO and damage routes">
            <defs>
              <linearGradient id="lifecycleBase" x1="0" x2="1"><stop stopColor="#38bdf8" /><stop offset=".6" stopColor="#f59e0b" /><stop offset="1" stopColor="#14b8a6" /></linearGradient>
              <linearGradient id="conveyorTop" x1="0" x2="1"><stop stopColor="#dbeafe" /><stop offset="1" stopColor="#bfdbfe" /></linearGradient>
              <filter id="stationGlow" x="-35%" y="-35%" width="170%" height="170%"><feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#2563eb" floodOpacity=".22" /></filter>
            </defs>
            <g stroke="rgba(148,163,184,.3)" strokeDasharray="3 7"><line x1="45" y1="185" x2="1015" y2="185" /><line x1="45" y1="330" x2="1015" y2="330" /></g>
            {/* Raised main conveyor */}
            <polygon points="48,177 1000,177 1025,191 73,191" fill="url(#conveyorTop)" stroke="#93c5fd" />
            <polygon points="73,191 1025,191 1025,205 73,205" fill="#bfdbfe" stroke="#93c5fd" />
            <path d="M 58 181 H 998" stroke="url(#lifecycleBase)" strokeWidth="4" strokeLinecap="round" />
            {[168, 278, 388, 498, 608, 718, 828].map((x) => <path key={x} d={`M ${x} 174 l 11 7 -11 7`} fill="none" stroke="#2563eb" strokeWidth="1.7" />)}

            {/* Raised exception ramps */}
            <path d="M 728 181 C 728 292, 618 292, 618 240 C 618 206, 674 206, 728 181" fill="none" stroke="#f59e0b" strokeWidth={scenario === "retry" ? 5 : 2.5} strokeDasharray="7 5" opacity={scenario === "retry" ? 1 : .36} />
            <path d="M 728 181 L 728 355 L 498 355 L 498 300 L 278 300" fill="none" stroke="#ef4444" strokeWidth={scenario === "rto" ? 5 : 2.5} strokeDasharray="7 5" opacity={scenario === "rto" ? 1 : .36} />
            <path d="M 728 181 L 860 181 L 860 320" fill="none" stroke="#8b5cf6" strokeWidth={scenario === "damage" ? 5 : 2.5} strokeDasharray="7 5" opacity={scenario === "damage" ? 1 : .36} />

            {isPlaying && <circle r="8" fill="#fff" stroke={current.color} strokeWidth="4" filter="url(#stationGlow)"><animateMotion path={current.path} dur={scenario === "success" ? "5s" : "2.8s"} repeatCount="indefinite" /></circle>}

            {FLOW.map(([number, code, color], index) => <IsoStation key={code} x={58 + index * 134} y={181} number={number} label={code} color={color} active={scenario !== "success" && index === 5} />)}
            <IsoStation x={618} y={270} number="↻" label="RETRY × 3" color="#f59e0b" compact active={scenario === "retry"} />
            <IsoStation x={498} y={355} number="R" label="RTO HUB" color="#ef4444" compact active={scenario === "rto"} />
            <IsoStation x={278} y={300} number="↶" label="RETURN SHOP" color="#ef4444" compact active={scenario === "rto"} />
            <IsoStation x={860} y={340} number="!" label="DAMAGE CLAIM" color="#8b5cf6" compact active={scenario === "damage"} />
          </svg>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "auto minmax(0,1fr) auto", gap: 10, alignItems: "center", marginTop: 10, padding: "11px 12px", border: `1px solid ${current.color}55`, borderRadius: 9, background: "#fff" }}>
          {scenario === "success" ? <CheckCircle2 size={19} color={current.color} /> : scenario === "rto" ? <Undo2 size={19} color={current.color} /> : <AlertTriangle size={19} color={current.color} />}
          <strong style={{ color: "#0f172a", fontSize: 12 }}>{current[lang === "vi" ? "noteVi" : "noteEn"]}</strong>
          <span style={{ color: current.color, font: "850 10px var(--studio-font-mono,monospace)" }}><PackageCheck size={13} style={{ verticalAlign: "-2px" }} /> EVENT LOG</span>
        </div>
      </div>
    </section>
  );
}
