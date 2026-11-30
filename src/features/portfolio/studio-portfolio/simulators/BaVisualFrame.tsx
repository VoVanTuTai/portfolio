import type { ReactNode } from "react";
import { Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import type { Language } from "@/types";
import type { TheoryConcept } from "@/data/theory-concepts.data";

export const BA_PALETTES = [
  { top: "#eaf3ff", left: "#c9ddf5", right: "#a9c8ec", accent: "#2563eb" },
  { top: "#e7f8fb", left: "#c7eaf0", right: "#9ed6df", accent: "#0891b2" },
  { top: "#ecf9ef", left: "#cfead6", right: "#a9d6b5", accent: "#059669" },
  { top: "#f3effd", left: "#ddd3f4", right: "#c4b5e7", accent: "#7c3aed" },
  { top: "#fff4e8", left: "#f6dfc4", right: "#eac399", accent: "#c65d16" },
] as const;

export function makeBaConcept(args: { id: string; titleVi: string; titleEn: string; leadVi: string; leadEn: string; knowledgeVi: string; knowledgeEn?: string; practiceVi: string; practiceEn?: string; artifact: string; standard: string }): TheoryConcept {
  return {
    id: args.id,
    badge: { vi: "BA · INSPECTOR", en: "BA · INSPECTOR" },
    category: { vi: "Business Analysis", en: "Business Analysis" },
    academicStandard: args.standard,
    title: { vi: args.titleVi, en: args.titleEn },
    lead: { vi: args.leadVi, en: args.leadEn },
    body: { vi: `• Kiến thức: ${args.knowledgeVi}\n• Thực hành: ${args.practiceVi}\n• Artifact: ${args.artifact}`, en: `• Knowledge: ${args.knowledgeEn || args.knowledgeVi}\n• Practice: ${args.practiceEn || args.practiceVi}\n• Artifact: ${args.artifact}` },
    keyTakeaways: { vi: [args.knowledgeVi, args.practiceVi, args.artifact], en: [args.knowledgeEn || args.knowledgeVi, args.practiceEn || args.practiceVi, args.artifact] },
  };
}

export interface BaTheoryStrip {
  standard: string;
  principle: string;
  evidence: string;
}

export function BaDiagramFrame({ lang, title, subtitle, playing, onToggle, onReset, selectors, theory, narrative, artifact, accent = "#2563eb", children }: { lang: Language; title: string; subtitle: string; playing: boolean; onToggle: () => void; onReset: () => void; selectors?: ReactNode; theory?: BaTheoryStrip; narrative: string; artifact: string; accent?: string; children: ReactNode }) {
  return <section style={{ overflow: "hidden", border: "1.5px solid #b8cee5", borderRadius: 14, background: "#fff", boxShadow: "0 12px 28px rgba(30,64,175,.10)" }}>
    <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", padding: "12px 15px", background: "linear-gradient(120deg,#fff,#f1f7fd)", borderBottom: "1px solid #d6e5f3" }}>
      <div><div style={{ display: "flex", gap: 7, alignItems: "center", color: "#173b63", font: "850 11px var(--studio-font-mono,monospace)", letterSpacing: ".07em" }}><Sparkles size={13} /> {title}</div><div style={{ color: "#6b7e93", fontSize: 11, fontWeight: 700, marginTop: 3 }}>{subtitle}</div></div>
      <div style={{ display: "flex", gap: 7 }}><button type="button" onClick={onToggle} aria-label="Toggle animation" style={{ display: "grid", placeItems: "center", width: 32, height: 30, border: "1.4px solid #284b70", borderRadius: 8, color: "#173b63", background: playing ? "#dceeff" : "#fff", boxShadow: "1.5px 2px 0 #284b70", cursor: "pointer" }}>{playing ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}</button><button type="button" onClick={onReset} aria-label="Reset" style={{ display: "grid", placeItems: "center", width: 32, height: 30, border: "1.4px solid #b8cee5", borderRadius: 8, color: "#315779", background: "#fff", cursor: "pointer" }}><RotateCcw size={13} /></button></div>
    </header>
    {selectors && <div style={{ display: "flex", gap: 6, flexWrap: "wrap", padding: "9px 14px", background: "#fbfdff", borderBottom: "1px solid #e1ebf5" }}>{selectors}</div>}
    {theory && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 1, background: "#dbe8f4", borderBottom: "1px solid #d6e5f3" }}>
      {[
        [lang === "vi" ? "CHUẨN HỌC THUẬT" : "STANDARD", theory.standard],
        [lang === "vi" ? "NGUYÊN LÝ" : "PRINCIPLE", theory.principle],
        [lang === "vi" ? "MINH CHỨNG" : "EVIDENCE", theory.evidence],
      ].map(([label, value], index) => <div key={label} style={{ minWidth: 0, padding: "8px 11px", background: index === 1 ? "#f4f8ff" : "#fbfdff" }}><span style={{ display: "block", color: index === 1 ? accent : "#6b7e93", font: "850 8px var(--studio-font-mono,monospace)", letterSpacing: ".07em" }}>{label}</span><strong style={{ display: "block", marginTop: 3, color: "#284b70", fontSize: 10.5, lineHeight: 1.3 }}>{value}</strong></div>)}
    </div>}
    <div style={{ padding: "10px clamp(10px,2vw,18px) 15px", background: "radial-gradient(circle at 50% 0,#eaf4ff 0,transparent 38%),#fff" }}>{children}</div>
    <div style={{ display: "grid", gridTemplateColumns: "auto minmax(0,1fr) auto", alignItems: "center", gap: 10, padding: "10px 13px", borderTop: "1px solid #d6e5f3", background: "#f5f9fd" }}><span style={{ color: accent, font: "850 9.5px var(--studio-font-mono,monospace)", letterSpacing: ".04em" }}>{lang === "vi" ? "NARRATIVE" : "NARRATIVE"}</span><span style={{ color: "#3d5369", fontSize: 11.5, lineHeight: 1.45, fontWeight: 700 }}>{narrative}</span><span style={{ color: "#173b63", background: "#fff", border: "1px solid #b8cee5", borderRadius: 99, padding: "3px 8px", font: "850 9px var(--studio-font-mono,monospace)", whiteSpace: "nowrap" }}>{artifact}</span></div>
  </section>;
}

export function BaSelector({ active, label, color, onClick }: { active: boolean; label: string; color: string; onClick: () => void }) {
  return <button type="button" onClick={onClick} style={{ border: `1.4px solid ${active ? color : "#c9d9e8"}`, borderRadius: 8, background: active ? `${color}12` : "#fff", color: active ? color : "#526b82", boxShadow: active ? `1px 2px 0 ${color}55` : "none", cursor: "pointer", padding: "5px 8px", fontSize: 10, fontWeight: 850 }}>{label}</button>;
}

export function BaIsoBlock({ x, y, label, meta, palette, active, onClick, width = 112 }: { x: number; y: number; label: string; meta: string; palette: (typeof BA_PALETTES)[number]; active: boolean; onClick: () => void; width?: number }) {
  const half = width / 2;
  return <g transform={`translate(${x} ${active ? y - 8 : y}) scale(${active ? 1.06 : 1})`} onClick={onClick} style={{ cursor: "pointer" }} filter="url(#baSharedShadow)">
    {active && <ellipse cy="55" rx={half + 6} ry="11" fill={palette.accent} opacity=".12" />}
    <polygon points={`0,-31 ${half},-7 0,18 ${-half},-7`} fill={palette.top} stroke="#284b70" strokeWidth={active ? "2.6" : "1.8"} />
    <polygon points={`${-half},-7 0,18 0,45 ${-half},20`} fill={palette.left} stroke="#284b70" strokeWidth="1.8" />
    <polygon points={`0,18 ${half},-7 ${half},20 0,45`} fill={palette.right} stroke="#284b70" strokeWidth="1.8" />
    <text y="-2" textAnchor="middle" fill="#173b63" fontFamily="var(--studio-font-sans,sans-serif)" fontWeight="900" fontSize="11">{label}</text>
    <rect x={-Math.min(half - 8, 43)} y="52" width={Math.min(width - 16, 86)} height="18" rx="9" fill="#fff" stroke={palette.accent} strokeWidth="1.2" />
    <text y="65" textAnchor="middle" fill={palette.accent} fontFamily="var(--studio-font-mono,monospace)" fontWeight="850" fontSize="8">{meta}</text>
  </g>;
}

export function BaSvgDefs() {
  return <defs><filter id="baSharedShadow" x="-30%" y="-30%" width="170%" height="180%"><feDropShadow dx="2.5" dy="4" stdDeviation="1.5" floodColor="#284b70" floodOpacity=".22" /></filter><filter id="baSharedGlow" x="-160%" y="-160%" width="420%" height="420%"><feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#2563eb" floodOpacity=".7" /></filter><pattern id="baSharedGrid" width="32" height="16" patternUnits="userSpaceOnUse"><path d="M0 16L32 0M0 0L32 16" stroke="#9fb9d2" strokeWidth=".65" opacity=".18" /></pattern></defs>;
}
