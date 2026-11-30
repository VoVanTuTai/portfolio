import { useState } from "react";
import { Pause, Play, Sparkles } from "lucide-react";
import type { Language } from "@/types";
import type { TheoryConcept } from "@/data/theory-concepts.data";

interface NexusResultsImpactProps { lang: Language; onSelectConcept?: (concept: TheoryConcept) => void; }

type SdlcPhase = { name: string; artifact: string; knowledge: string; practice: string; output: string };

const sdlcPhases: Record<Language, SdlcPhase[]> = {
  vi: [
    { name: "Khảo sát", artifact: "Context", knowledge: "Stakeholder · problem framing", practice: "Phỏng vấn, quan sát luồng thực tế", output: "Problem statement" },
    { name: "Phân tích", artifact: "SRS / BPMN", knowledge: "Requirements · BPMN · use case", practice: "Backlog, acceptance criteria", output: "SRS · BPMN" },
    { name: "Thiết kế", artifact: "Architecture", knowledge: "DDD · C4 · data modelling", practice: "ADR, API contract, threat model", output: "Architecture · ERD" },
    { name: "Phát triển", artifact: "OMS + AI", knowledge: "Clean architecture · agent patterns", practice: "PR review, idempotency, RBAC", output: "Working increment" },
    { name: "Kiểm thử", artifact: "k6 / UAT", knowledge: "Test pyramid · performance", practice: "Unit, integration, UAT, load test", output: "Quality evidence" },
    { name: "Triển khai", artifact: "CI/CD", knowledge: "Release engineering · observability", practice: "Pipeline, environment config, rollback", output: "Deployable release" },
    { name: "Bảo trì", artifact: "Observe", knowledge: "SRE · continuous improvement", practice: "Monitor, incident review, feedback", output: "Improvement backlog" },
  ],
  en: [
    { name: "Discovery", artifact: "Context", knowledge: "Stakeholders · problem framing", practice: "Interview and observe live flows", output: "Problem statement" },
    { name: "Analysis", artifact: "SRS / BPMN", knowledge: "Requirements · BPMN · use case", practice: "Backlog and acceptance criteria", output: "SRS · BPMN" },
    { name: "Design", artifact: "Architecture", knowledge: "DDD · C4 · data modelling", practice: "ADR, API contract, threat model", output: "Architecture · ERD" },
    { name: "Build", artifact: "OMS + AI", knowledge: "Clean architecture · agent patterns", practice: "PR review, idempotency, RBAC", output: "Working increment" },
    { name: "Test", artifact: "k6 / UAT", knowledge: "Test pyramid · performance", practice: "Unit, integration, UAT, load test", output: "Quality evidence" },
    { name: "Deploy", artifact: "CI/CD", knowledge: "Release engineering · observability", practice: "Pipeline, environment config, rollback", output: "Deployable release" },
    { name: "Maintain", artifact: "Observe", knowledge: "SRE · continuous improvement", practice: "Monitor, incident review, feedback", output: "Improvement backlog" },
  ],
};

const copy = {
  vi: {
    title: "NEXUS · GIÁ TRỊ TẠO RA", sub: "Hệ thống nghiệp vụ kết hợp AI agent", systems: "HỆ THỐNG VẬN HÀNH", agents: "LỚP AI AGENT", outcomes: "GIÁ TRỊ ĐẠT ĐƯỢC", pause: "Tạm dừng", play: "Chạy mô hình",
    source: ["OMS", "Telemetry", "COD Ledger", "Knowledge Base"],
    agent: ["Intent", "Tool", "Context", "Review"],
    outcome: [["Hỗ trợ quyết định", "Dữ liệu nghiệp vụ"], ["Phản hồi có căn cứ", "RAG + tool result"], ["Kiểm soát rủi ro", "Policy · RBAC"], ["Nhận thức vận hành", "Shared state"]],
    note: "Gói dữ liệu chỉ đi qua tác tử phù hợp, sau đó quay về đúng nghiệp vụ cần xử lý.",
    scenarios: [["MÔ HÌNH A · Xử lý ngoại lệ", "Sự kiện", "AI triage", "BPMN", "Human-in-the-loop"], ["MÔ HÌNH B · Hỗ trợ có căn cứ", "Câu hỏi", "RAG + Tool", "Phản hồi", "Grounded response"], ["MÔ HÌNH C · Điều hành chủ động", "Tín hiệu", "Suy luận", "Điều phối", "Closed-loop control"]],
    sdlcTitle: "SDLC · DELIVERY GOVERNANCE", sdlcSub: "Từ vấn đề thực tế đến vận hành có quan sát", sdlc: [["Khảo sát", "Context"], ["Phân tích", "SRS / BPMN"], ["Thiết kế", "Architecture"], ["Phát triển", "OMS + AI"], ["Kiểm thử", "k6 / UAT"], ["Triển khai", "CI/CD"], ["Bảo trì", "Observe"]],
  },
  en: {
    title: "NEXUS · CREATED VALUE", sub: "Operations systems combined with AI agents", systems: "OPERATIONS SYSTEMS", agents: "AI AGENT LAYER", outcomes: "OUTCOMES", pause: "Pause", play: "Run model",
    source: ["OMS", "Telemetry", "COD Ledger", "Knowledge Base"],
    agent: ["Intent", "Tool", "Context", "Review"],
    outcome: [["Decision support", "Business data"], ["Grounded response", "RAG + tool result"], ["Risk control", "Policy · RBAC"], ["Operational awareness", "Shared state"]],
    note: "Each data packet reaches only the appropriate agent, then returns to the owning business workflow.",
    scenarios: [["MODEL A · Exception handling", "Event", "AI triage", "BPMN", "Human-in-the-loop"], ["MODEL B · Grounded support", "Question", "RAG + Tool", "Reply", "Grounded response"], ["MODEL C · Proactive operations", "Signal", "Inference", "Dispatch", "Closed-loop control"]],
    sdlcTitle: "SDLC · DELIVERY GOVERNANCE", sdlcSub: "From the operational problem to observable production", sdlc: [["Discovery", "Context"], ["Analysis", "SRS / BPMN"], ["Design", "Architecture"], ["Build", "OMS + AI"], ["Test", "k6 / UAT"], ["Deploy", "CI/CD"], ["Maintain", "Observe"]],
  },
} as const;

const colors = ["#2563eb", "#0891b2", "#7c3aed", "#ea580c"];

function IsoCard({ x, y, title, sub, color, compact = false, onClick }: { x: number; y: number; title: string; sub: string; color: string; compact?: boolean; onClick?: () => void }) {
  const width = compact ? 178 : 196; const height = compact ? 58 : 74;
  return <g filter="url(#valueShadow)" onClick={onClick} style={onClick ? { cursor: "pointer" } : undefined}>
    <rect x={x + 5} y={y + 7} width={width} height={height} rx="13" fill={color} opacity=".16" />
    <rect x={x} y={y} width={width} height={height} rx="13" fill="#fff" stroke={color} strokeWidth="2" />
    <rect x={x} y={y} width={width} height="8" rx="4" fill={color} />
    <circle cx={x + 23} cy={y + 33} r="9" fill={`${color}20`} stroke={color} /><circle cx={x + 23} cy={y + 33} r="3.5" fill={color} />
    <text x={x + 40} y={y + 31} fill="#0f172a" fontFamily="var(--studio-font-sans,sans-serif)" fontWeight="850" fontSize={compact ? "12" : "13"}>{title}</text>
    <text x={x + 40} y={y + 49} fill="#64748b" fontFamily="var(--studio-font-sans,sans-serif)" fontWeight="700" fontSize="9.5">{sub}</text>
  </g>;
}

function ScenarioDiagram({ scenario, index, playing }: { scenario: readonly string[]; index: number; playing: boolean }) {
  const [title, source, agent, outcome, value] = scenario;
  const color = colors[index];
  const path = "M45 78 H135 H225";
  return <article style={{ minWidth: 0, padding: "12px", border: `1px solid ${color}40`, borderRadius: 12, background: "#fff", boxShadow: `5px 7px 0 ${color}12` }}>
    <div style={{ color, font: "850 10px var(--studio-font-mono,monospace)", letterSpacing: ".06em" }}>{title}</div>
    <svg viewBox="0 0 270 132" style={{ display: "block", width: "100%", marginTop: 3 }} role="img" aria-label={title}>
      <defs><filter id={`scenarioGlow${index}`} x="-150%" y="-150%" width="400%" height="400%"><feDropShadow dx="0" dy="0" stdDeviation="4" floodColor={color} floodOpacity=".75" /></filter></defs>
      <path d="M45 78H135H225" fill="none" stroke={color} strokeOpacity=".42" strokeWidth="3" strokeLinecap="round" />
      <path d="M225 78V29H135" fill="none" stroke={color} strokeOpacity=".4" strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" />
      {[source, agent, outcome].map((label, nodeIndex) => <g key={label} transform={`translate(${45 + nodeIndex * 90} 78)`}><circle r="25" fill="#fff" stroke={color} strokeWidth="2.5" /><circle r="8" fill={`${color}22`} stroke={color} /><text y="45" textAnchor="middle" fill="#334155" fontFamily="var(--studio-font-sans,sans-serif)" fontWeight="800" fontSize="10">{label}</text></g>)}
      <text x="180" y="24" textAnchor="middle" fill={color} fontFamily="var(--studio-font-mono,monospace)" fontWeight="850" fontSize="8">FEEDBACK LOOP</text>
      {playing && <circle r="6" fill="#f59e0b" stroke="#fff" strokeWidth="2" filter={`url(#scenarioGlow${index})`}><animateMotion dur={`${2.8 + index * .4}s`} repeatCount="indefinite" path={path} /></circle>}
    </svg>
    <div style={{ padding: "7px 8px", borderRadius: 7, color, background: `${color}0d`, fontSize: 10.5, fontWeight: 850, textAlign: "center" }}>{value}</div>
  </article>;
}

function SdlcDiagram({ title, sub, stages, selected, onSelect, playing, lang }: { title: string; sub: string; stages: SdlcPhase[]; selected: number; onSelect: (index: number) => void; playing: boolean; lang: Language }) {
  const locations = [[78, 91], [322, 91], [566, 91], [810, 91], [810, 176], [566, 176], [322, 176]];
  const path = "M78 91H322H566H810V176H566H322";
  const active = stages[selected];
  const labels = lang === "vi" ? ["KIẾN THỨC", "THỰC HÀNH", "ARTIFACT"] : ["KNOWLEDGE", "PRACTICE", "ARTIFACT"];
  return <section style={{ marginTop: 12, padding: "13px", border: "1px solid #bfdbfe", borderRadius: 13, background: "linear-gradient(125deg,#fff,#f0f7ff)", boxShadow: "6px 8px 0 rgba(37,99,235,.07)" }} aria-label={title}>
    <div style={{ display: "flex", gap: 8, alignItems: "baseline", flexWrap: "wrap" }}><span style={{ color: "#1d4ed8", font: "850 10px var(--studio-font-mono,monospace)", letterSpacing: ".07em" }}>{title}</span><span style={{ color: "#64748b", fontSize: 11, fontWeight: 700 }}>{sub}</span></div>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>{stages.map((stage, index) => <button key={stage.name} type="button" onClick={() => onSelect(index)} style={{ border: `1px solid ${selected === index ? "#2563eb" : "#bfdbfe"}`, borderRadius: 99, color: selected === index ? "#fff" : "#1d4ed8", background: selected === index ? "#2563eb" : "#fff", cursor: "pointer", padding: "5px 8px", fontSize: 10, fontWeight: 850 }}>{index + 1}. {stage.name}</button>)}</div>
    <svg viewBox="0 0 900 224" style={{ display: "block", width: "100%", marginTop: 4 }} role="img" aria-label={title}>
      <defs><filter id="sdlcShadow" x="-35%" y="-35%" width="170%" height="170%"><feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#1e3a8a" floodOpacity=".17" /></filter><filter id="sdlcGlow" x="-180%" y="-180%" width="460%" height="460%"><feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#f59e0b" floodOpacity=".9" /></filter></defs>
      <path d={path} fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="7 6" opacity=".65" />
      <path d="M322 176V205H78V91" fill="none" stroke="#7c3aed" strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" opacity=".7" />
      <text x="168" y="218" textAnchor="middle" fill="#7c3aed" fontFamily="var(--studio-font-mono,monospace)" fontWeight="850" fontSize="8.5">FEEDBACK · CONTINUOUS IMPROVEMENT</text>
      {stages.map((stage, index) => { const [x, y] = locations[index]; const tone = colors[index % colors.length]; const isSelected = selected === index; return <g key={stage.name} transform={`translate(${x} ${y})`} filter="url(#sdlcShadow)" onClick={() => onSelect(index)} style={{ cursor: "pointer" }}><circle r={isSelected ? "34" : "29"} fill={isSelected ? `${tone}16` : "#fff"} stroke={tone} strokeWidth={isSelected ? "4" : "2.5"} /><circle r="18" fill={`${tone}14`} /><text y="5" textAnchor="middle" fill={tone} fontFamily="var(--studio-font-mono,monospace)" fontWeight="900" fontSize="11">{index + 1}</text><text y={y < 130 ? "-42" : "49"} textAnchor="middle" fill="#0f172a" fontFamily="var(--studio-font-sans,sans-serif)" fontWeight="850" fontSize="11">{stage.name}</text><text y={y < 130 ? "-28" : "63"} textAnchor="middle" fill="#64748b" fontFamily="var(--studio-font-mono,monospace)" fontWeight="750" fontSize="8.5">{stage.artifact}</text></g>; })}
      {playing && <><circle r="7" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" filter="url(#sdlcGlow)"><animateMotion dur="6s" repeatCount="indefinite" path={path} /></circle><circle r="4" fill="#0ea5e9" filter="url(#sdlcGlow)"><animateMotion begin="-3s" dur="6s" repeatCount="indefinite" path={path} /></circle></>}
    </svg>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(185px,1fr))", gap: 8, marginTop: 3 }}>
      {[[labels[0], active.knowledge, "#eff6ff", "#1d4ed8"], [labels[1], active.practice, "#f0fdf4", "#047857"], [labels[2], active.output, "#faf5ff", "#6d28d9"]].map(([heading, body, bg, color]) => <div key={String(heading)} style={{ padding: "10px", borderRadius: 9, background: String(bg), border: `1px solid ${String(color)}33` }}><div style={{ color: String(color), font: "850 9px var(--studio-font-mono,monospace)", letterSpacing: ".06em" }}>{String(heading)}</div><div style={{ marginTop: 4, color: "#334155", fontSize: 11, fontWeight: 750 }}>{String(body)}</div></div>)}
    </div>
  </section>;
}

export function NexusResultsImpact({ lang, onSelectConcept }: NexusResultsImpactProps) {
  const [playing, setPlaying] = useState(true);
  const [selectedPhase, setSelectedPhase] = useState(2);
  const text = copy[lang];
  const path = "M225 237 H328 H454 H560 H674 H770";
  const showInsight = (title: string, lead: string, practice: string, artifact: string) => onSelectConcept?.({
    id: `nexus-value-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    badge: { vi: "NEXUS · INSPECTOR", en: "NEXUS · INSPECTOR" },
    category: { vi: "Mô hình vận hành & AI", en: "Operations & AI model" },
    academicStandard: "ISO/IEC/IEEE 12207 · Human-centered AI delivery",
    title: { vi: title, en: title }, lead: { vi: lead, en: lead }, body: { vi: `• Thực hành: ${practice}\n• Artifact: ${artifact}`, en: `• Practice: ${practice}\n• Artifact: ${artifact}` },
    keyTakeaways: { vi: [practice, artifact], en: [practice, artifact] },
  });
  const selectPhase = (index: number) => {
    setSelectedPhase(index);
    const phase = sdlcPhases[lang][index];
    showInsight(phase.name, lang === "vi" ? `Pha ${phase.name} chuyển phương pháp thành đầu ra có thể kiểm chứng.` : `${phase.name} turns method into verifiable delivery output.`, phase.practice, phase.output);
  };

  return <section aria-label={text.title} style={{ border: "1.5px solid #bfdbfe", borderRadius: 14, overflow: "hidden", background: "#fff", boxShadow: "0 16px 36px rgba(30,64,175,.12)" }}>
    <header style={{ padding: "13px 16px", display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap", color: "#fff", background: "linear-gradient(115deg,#0f2d75,#2563eb 54%,#0891b2)" }}>
      <div><div style={{ display: "flex", alignItems: "center", gap: 7, font: "850 11px var(--studio-font-mono,monospace)", letterSpacing: ".08em" }}><Sparkles size={13} /> {text.title}</div><div style={{ color: "#dbeafe", fontSize: 11, fontWeight: 700, marginTop: 3 }}>{text.sub}</div></div>
      <button type="button" onClick={() => setPlaying((value) => !value)} style={{ display: "inline-flex", alignItems: "center", gap: 6, border: "1px solid rgba(255,255,255,.55)", color: "#fff", background: "rgba(255,255,255,.14)", borderRadius: 8, padding: "7px 10px", cursor: "pointer", fontSize: 11, fontWeight: 850 }}>{playing ? <Pause size={13} /> : <Play size={13} fill="currentColor" />}{playing ? text.pause : text.play}</button>
    </header>
    <div style={{ padding: "clamp(12px,2vw,20px)", background: "radial-gradient(circle at 48% 14%,#eff6ff 0,transparent 31%),#f8fbff" }}>
      <svg viewBox="0 0 1180 525" style={{ display: "block", width: "100%", height: "auto" }} role="img" aria-label={text.title}>
        <defs><filter id="valueShadow" x="-18%" y="-22%" width="145%" height="165%"><feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#1e3a8a" floodOpacity=".16" /></filter><filter id="valueGlow" x="-150%" y="-150%" width="400%" height="400%"><feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#38bdf8" floodOpacity=".9" /></filter><marker id="valueArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#2563eb" /></marker></defs>
        <rect x="18" y="22" width="236" height="394" rx="20" fill="#eff6ff" stroke="#93c5fd" strokeWidth="2" /><text x="42" y="55" fill="#1e3a8a" fontFamily="var(--studio-font-mono,monospace)" fontWeight="900" fontSize="13">{text.systems}</text>
        {text.source.map((name, index) => <IsoCard key={name} x={38} y={78 + index * 78} title={name} sub={index === 0 ? "OMS" : index === 1 ? "Telemetry" : index === 2 ? "Finance" : "Knowledge"} color={colors[index]} compact onClick={() => showInsight(name, lang === "vi" ? "Nguồn sự thật nghiệp vụ được đưa vào tác tử theo ngữ cảnh." : "A business source of truth is routed to the appropriate agent context.", "API contract · event schema · access control", name)} />)}
        <rect x="314" y="22" width="410" height="394" rx="20" fill="#f0fdf4" stroke="#6ee7b7" strokeWidth="2" /><text x="338" y="55" fill="#047857" fontFamily="var(--studio-font-mono,monospace)" fontWeight="900" fontSize="13">{text.agents}</text>
        <g transform="translate(400 131)" filter="url(#valueShadow)" onClick={() => showInsight("NEXUS ORCHESTRATOR", lang === "vi" ? "Điều phối dữ liệu, công cụ và kiểm duyệt theo đúng ngữ cảnh tác vụ." : "Orchestrates data, tools and review according to the task context.", "Intent routing · tool calling · guardrails", "Agent workflow") } style={{ cursor: "pointer" }}><polygon points="0,0 108,-52 216,0 216,126 108,178 0,126" fill="#0f766e" opacity=".13" /><polygon points="0,0 108,-52 216,0 108,52" fill="#14b8a6" /><polygon points="0,0 108,52 108,178 0,126" fill="#0f766e" /><polygon points="216,0 108,52 108,178 216,126" fill="#047857" /><circle cx="108" cy="48" r="35" fill="#fff" stroke="#0f766e" strokeWidth="3" /><path d="M93 42h30M93 52h22M100 32v20" stroke="#0f766e" strokeWidth="4" strokeLinecap="round" /><text x="108" y="108" textAnchor="middle" fill="#fff" fontFamily="var(--studio-font-sans,sans-serif)" fontWeight="900" fontSize="17">NEXUS</text><text x="108" y="128" textAnchor="middle" fill="#d1fae5" fontFamily="var(--studio-font-mono,monospace)" fontWeight="850" fontSize="11">ORCHESTRATOR</text></g>
        <g transform="translate(356 345)">{text.agent.map((name, index) => <g key={name} transform={`translate(${index * 76} 0)`}><rect width="67" height="24" rx="12" fill={`${colors[index]}12`} stroke={`${colors[index]}70`} /><text x="33" y="16" textAnchor="middle" fill={colors[index]} fontFamily="var(--studio-font-mono,monospace)" fontWeight="850" fontSize="9">{name}</text></g>)}</g>
        <rect x="764" y="22" width="398" height="394" rx="20" fill="#faf5ff" stroke="#c4b5fd" strokeWidth="2" /><text x="788" y="55" fill="#6d28d9" fontFamily="var(--studio-font-mono,monospace)" fontWeight="900" fontSize="13">{text.outcomes}</text>
        {text.outcome.map(([title, sub], index) => <IsoCard key={title} x={790 + (index % 2) * 184} y={84 + Math.floor(index / 2) * 146} title={title} sub={sub} color={colors[index]} compact onClick={() => showInsight(title, sub, lang === "vi" ? "Kết hợp workflow, tool và kiểm soát quyền" : "Combines workflow, tools and access controls", "Operational outcome")} />)}
        <g fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#valueArrow)"><path d="M216 237H314" /><path d="M616 237H764" /><path d="M254 118H300V178H400" opacity=".42" /><path d="M254 196H286V218H400" opacity=".42" /><path d="M254 274H286V256H400" opacity=".42" /><path d="M254 352H300V295H400" opacity=".42" /></g>
        <path d="M724 237H764" stroke="#0f766e" strokeWidth="4" strokeLinecap="round" />
        {playing && <><circle r="8" fill="#f59e0b" stroke="#fff" strokeWidth="3" filter="url(#valueGlow)"><animateMotion dur="3.6s" repeatCount="indefinite" path={path} /></circle><circle r="5" fill="#38bdf8" filter="url(#valueGlow)"><animateMotion begin="-1.8s" dur="3.6s" repeatCount="indefinite" path={path} /></circle><circle r="5" fill="#a855f7" filter="url(#valueGlow)"><animateMotion dur="3.1s" repeatCount="indefinite" path="M616 237H764" /></circle></>}
        <rect x="18" y="440" width="1144" height="62" rx="15" fill="#fff" stroke="#dbeafe" strokeWidth="1.5" /><text x="44" y="466" fill="#0369a1" fontFamily="var(--studio-font-mono,monospace)" fontWeight="900" fontSize="11">SYSTEM + AGENT</text><text x="44" y="486" fill="#475569" fontFamily="var(--studio-font-sans,sans-serif)" fontWeight="750" fontSize="12">{text.note}</text><g transform="translate(1076 471)"><circle r="17" fill="#dcfce7" stroke="#22c55e" strokeWidth="2" /><path d="M-7 0L-2 5L8 -6" fill="none" stroke="#15803d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>
      </svg>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 10, marginTop: 12 }}>
        {text.scenarios.map((scenario, index) => <ScenarioDiagram key={scenario[0]} scenario={scenario} index={index} playing={playing} />)}
      </div>
      <SdlcDiagram title={text.sdlcTitle} sub={text.sdlcSub} stages={sdlcPhases[lang]} selected={selectedPhase} onSelect={selectPhase} playing={playing} lang={lang} />
    </div>
  </section>;
}
