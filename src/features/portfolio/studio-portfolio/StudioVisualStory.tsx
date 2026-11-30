import { useMemo } from "react";
import {
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Clock3,
  MapPinned,
  Play,
  Radio,
  Sparkles,
} from "lucide-react";
import type { Language } from "@/types";
import type { PortfolioItem } from "@/data/portfolio-tree.data";
import type { TheoryConcept } from "@/data/theory-concepts.data";
import { StudioSimulationCanvas } from "@/features/knowledge/studio/StudioSimulationCanvas";
import { allStudioLessons } from "@/features/knowledge/studio/studio-sample-data";
import { BaActivity25dSimulator } from "./simulators/BaActivity25dSimulator";
import { BaDdd25dSimulator } from "./simulators/BaDdd25dSimulator";
import { BaErd25dSimulator } from "./simulators/BaErd25dSimulator";
import { BaLifecycle25dSimulator } from "./simulators/BaLifecycle25dSimulator";
import { BaSpecialized25dSimulator } from "./simulators/BaSpecialized25dSimulator";
import { Cab25dSimulator } from "./simulators/Cab25dSimulator";
import { Nexus25dSimulator } from "./simulators/Nexus25dSimulator";
import { NexusAiRag25dSimulator } from "./simulators/NexusAiRag25dSimulator";
import { NexusVietnamMap25dSimulator } from "./simulators/NexusVietnamMap25dSimulator";
import { NexusOperationalFlow } from "./simulators/NexusOperationalFlow";
import { NexusUseCaseDiagram } from "./simulators/NexusUseCaseDiagram";
import { NexusLifecycleControlTower } from "./simulators/NexusLifecycleControlTower";
import { NexusDeploymentArchitecture } from "./simulators/NexusDeploymentArchitecture";
import { NexusResultsImpact } from "./simulators/NexusResultsImpact";
import { Tourist25dSimulator } from "./simulators/Tourist25dSimulator";
import { CpmNetworkSimulator } from "@/features/project-management/components/CpmNetworkSimulator";
import { EvmScaveSimulator } from "@/features/project-management/components/EvmScaveSimulator";
import { InteractivePmProcessModel } from "@/features/project-management/components/InteractivePmProcessModel";
import { PmCashflow25dSimulator } from "./simulators/PmCashflow25dSimulator";
import styles from "@/features/knowledge/studio/StudioLayout.module.css";

interface StudioVisualStoryProps {
  item: PortfolioItem;
  lang: Language;
  currentStepIndex: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onSelectConcept?: (concept: TheoryConcept) => void;
}

const projectImage = (item: PortfolioItem) => {
  if (item.slug.startsWith("nexus") || item.id.includes("nexus")) return "/assets/project-nexus.png";
  if (item.slug.startsWith("cab") || item.id.includes("cab")) return "/assets/project-cab.png";
  if (item.slug.startsWith("tourist") || item.id.includes("tourist")) return "/assets/project-tourist.png";
  if (item.moduleCode === "profile") return "/assets/avatar.png";
  return "/assets/system-visual.png";
};

function OrbitModel({ lang }: { lang: Language }) {
  const labels = lang === "vi"
    ? ["PM", "BA", "SYSTEMS", "LOGISTICS"]
    : ["PM", "BA", "SYSTEMS", "LOGISTICS"];

  return (
    <div className={styles.visualOrbit} aria-label={lang === "vi" ? "Năng lực tổng hợp" : "Competency map"}>
      <svg viewBox="0 0 520 280" role="img" aria-label="Project management, business analysis, systems and logistics model">
        <defs>
          <linearGradient id="orbitCore" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#2563eb" />
            <stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <circle cx="260" cy="140" r="103" className={styles.orbitRing} />
        <circle cx="260" cy="140" r="65" className={styles.orbitRingSoft} />
        {[[260, 37], [430, 140], [260, 243], [90, 140]].map(([x, y], index) => (
          <g key={labels[index]} className={styles.orbitNode} style={{ animationDelay: `${index * 0.35}s` }}>
            <circle cx={x} cy={y} r="29" />
            <text x={x} y={y + 4} textAnchor="middle">{labels[index]}</text>
          </g>
        ))}
        <circle cx="260" cy="140" r="43" fill="url(#orbitCore)" />
        <text x="260" y="136" textAnchor="middle" className={styles.orbitCoreText}>VÕ VĂN</text>
        <text x="260" y="153" textAnchor="middle" className={styles.orbitCoreText}>TÚ TÀI</text>
        <circle r="5" fill="#ffffff" className={styles.orbitPacket}>
          <animateMotion dur="4.5s" repeatCount="indefinite" path="M260,37 A103,103 0 1,1 259.9,37" />
        </circle>
      </svg>
    </div>
  );
}

function SystemConstellation({ lang }: { lang: Language }) {
  const nodes = [
    [90, 160, "API"], [230, 70, "DB"], [390, 110, "FLOW"], [385, 245, "CI/CD"], [190, 255, "UX"],
  ];
  return (
    <div className={styles.visualConstellation} aria-label={lang === "vi" ? "Sơ đồ năng lực kỹ thuật" : "Technical capability map"}>
      <svg viewBox="0 0 480 320" role="img">
        <defs>
          <linearGradient id="constellationLine" x1="0" x2="1"><stop stopColor="#2563eb" /><stop offset="1" stopColor="#22c55e" /></linearGradient>
        </defs>
        <path className={styles.constellationLine} d="M90 160 L230 70 L390 110 L385 245 L190 255 Z M90 160 L390 110 M230 70 L385 245" />
        <circle className={styles.constellationCore} cx="250" cy="165" r="44" />
        <text className={styles.constellationCoreText} x="250" y="160" textAnchor="middle">BUILD</text>
        <text className={styles.constellationCoreText} x="250" y="177" textAnchor="middle">SYSTEMS</text>
        {nodes.map(([x, y, label], index) => (
          <g key={String(label)} className={styles.constellationNode} style={{ animationDelay: `${index * 0.18}s` }}>
            <circle cx={Number(x)} cy={Number(y)} r="28" />
            <text x={Number(x)} y={Number(y) + 4} textAnchor="middle">{String(label)}</text>
          </g>
        ))}
        <circle r="5" className={styles.constellationPacket}>
          <animateMotion dur="2.8s" repeatCount="indefinite" path="M90 160 L230 70 L390 110 L385 245" />
        </circle>
      </svg>
      <div className={styles.visualLegend}>{["Architecture", "Data", "Delivery"].map((label) => <span key={label}>{label}</span>)}</div>
    </div>
  );
}

function UnderRevision({ lang }: { lang: Language }) {
  return (
    <section style={{ minHeight: 310, display: "grid", placeItems: "center", padding: 24, border: "1.5px dashed #bfdbfe", borderRadius: 14, background: "radial-gradient(circle at 50% 35%,#eff6ff,transparent 46%),#fff" }} aria-label={lang === "vi" ? "Nội dung đang cập nhật" : "Content under revision"}>
      <div style={{ textAlign: "center", color: "#1d4ed8" }}>
        <div style={{ display: "inline-grid", placeItems: "center", width: 52, height: 52, borderRadius: 16, background: "#dbeafe", boxShadow: "5px 7px 0 rgba(37,99,235,.12)" }}><Clock3 size={25} /></div>
        <h2 style={{ margin: "14px 0 5px", color: "#0f172a", fontSize: 18 }}>{lang === "vi" ? "Đang cập nhật" : "Under revision"}</h2>
        <p style={{ margin: 0, color: "#64748b", fontSize: 12, fontWeight: 700 }}>{lang === "vi" ? "Nội dung dự án sẽ được bổ sung sau." : "Project content will be added later."}</p>
      </div>
    </section>
  );
}

export function StudioVisualStory({
  item,
  lang,
  currentStepIndex,
  isPlaying,
  onTogglePlay,
  onReset,
  onSelectConcept,
}: StudioVisualStoryProps) {
  const isNexus = item.slug.startsWith("nexus") || item.id.includes("nexus");
  const isCab = item.slug.startsWith("cab") || item.id.includes("cab");
  const isTourist = item.slug.startsWith("tourist") || item.id.includes("tourist");
  const isBa = item.moduleCode === "02" || item.slug.startsWith("ba-") || item.id.startsWith("item-ba-");
  const isPm = item.moduleCode === "03" || item.slug === "quy-trinh-pm-thu-tien";
  const isSimulation = item.moduleCode === "05" || item.id.startsWith("item-sim-");
  const image = useMemo(() => projectImage(item), [item]);
  const lesson = allStudioLessons[item.slug] || allStudioLessons["latency-throughput-oms"];

  const renderNexusModel = () => {
    if (item.slug === "nexus-map-hubs") return <NexusVietnamMap25dSimulator lang={lang} onSelectConcept={onSelectConcept} />;
    if (item.slug === "nexus-architecture") return <NexusDeploymentArchitecture lang={lang} />;
    if (item.slug === "nexus-order-lifecycle" || item.slug === "nexus-exceptions-rto") return <NexusLifecycleControlTower lang={lang} />;
    if (item.slug === "nexus-ai-rag") return <NexusAiRag25dSimulator lang={lang} onSelectConcept={onSelectConcept} />;
    if (item.slug === "nexus-results") return <NexusResultsImpact lang={lang} onSelectConcept={onSelectConcept} />;
    if (item.slug === "nexus-overview" || item.slug === "nexus-express-oms") return (
      <div style={{ display: "grid", gap: 16 }}>
        <NexusOperationalFlow lang={lang} />
        <NexusUseCaseDiagram lang={lang} />
      </div>
    );
    return <Nexus25dSimulator lang={lang} onSelectConcept={onSelectConcept} />;
  };

  const renderBaModel = () => {
    if (item.slug.includes("erd") || item.slug.includes("data")) return <BaErd25dSimulator lang={lang} onSelectConcept={onSelectConcept} />;
    if (item.slug.includes("ddd") || item.slug.includes("domain")) return <BaDdd25dSimulator lang={lang} onSelectConcept={onSelectConcept} />;
    if (item.slug.includes("lifecycle")) return <BaLifecycle25dSimulator lang={lang} onSelectConcept={onSelectConcept} />;
    if (item.slug.includes("elicitation")) return <BaSpecialized25dSimulator lang={lang} variant="elicitation" onSelectConcept={onSelectConcept} />;
    if (item.slug.includes("backlog")) return <BaSpecialized25dSimulator lang={lang} variant="backlog" onSelectConcept={onSelectConcept} />;
    if (item.slug.includes("usecase")) return <BaSpecialized25dSimulator lang={lang} variant="usecase" onSelectConcept={onSelectConcept} />;
    if (item.slug.includes("sequence")) return <BaSpecialized25dSimulator lang={lang} variant="sequence" onSelectConcept={onSelectConcept} />;
    if (item.slug === "ba-diagrams-modeling") return <BaSpecialized25dSimulator lang={lang} variant="modeling" onSelectConcept={onSelectConcept} />;
    if (item.slug === "ky-nang-ba") return <BaSpecialized25dSimulator lang={lang} variant="overview" onSelectConcept={onSelectConcept} />;
    return <BaActivity25dSimulator lang={lang} onSelectConcept={onSelectConcept} />;
  };

  const renderPmModel = () => {
    if (item.slug.includes("cpm")) return <CpmNetworkSimulator lang={lang} />;
    if (item.slug.includes("evm")) return <EvmScaveSimulator lang={lang} />;
    if (item.slug.includes("gantt")) return <InteractivePmProcessModel lang={lang} />;
    return <PmCashflow25dSimulator lang={lang} />;
  };

  if (item.moduleCode === "profile") {
    return (
      <div className={styles.visualStory}>
        <div className={styles.visualProfileGrid}>
          <div className={styles.visualPortraitCard}>
            <img src={image} alt="Võ Văn Tú Tài" />
            <span className={styles.visualLiveDot}><Radio size={12} /> AVAILABLE</span>
          </div>
          <div className={styles.visualProfileFacts}>
            <span className={styles.visualEyebrow}><Sparkles size={13} /> SYSTEMS · DELIVERY</span>
            <h2>Võ Văn Tú Tài</h2>
            <div className={styles.visualFactRow}><GraduationCap size={16} /><span>IUH · GPA 3.26</span></div>
            <div className={styles.visualFactRow}><MapPinned size={16} /><span>HCMC · Vietnam</span></div>
            <div className={styles.visualActionRow}>
              <a href="/VoVanTuTai_Business_Analyst_CV_Tieng_Viet.pdf" target="_blank" rel="noreferrer"><Download size={15} /> CV</a>
              <a href="https://linkedin.com/in/vovantutai" target="_blank" rel="noreferrer"><ExternalLink size={15} /> LinkedIn</a>
            </div>
          </div>
        </div>
        <OrbitModel lang={lang} />
      </div>
    );
  }

  if (isSimulation) {
    return <StudioSimulationCanvas lesson={lesson} stepIndex={currentStepIndex} isPlaying={isPlaying} onTogglePlay={onTogglePlay} onReset={onReset} />;
  }

  if (isCab || isTourist) {
    return <div className={styles.visualStory}><UnderRevision lang={lang} /></div>;
  }

  if (isNexus || isCab || isTourist) {
    return (
      <div className={styles.visualStory}>
        <div className={styles.visualProjectHeader}>
          <div className={styles.visualImageFrame}>
            <img src={image} alt={item.title[lang]} />
            <span><Play size={13} fill="currentColor" /> LIVE MODEL</span>
          </div>
          <div className={styles.visualProjectActions}>
            <span className={styles.visualEyebrow}>{isNexus ? "NEXUS EXPRESS" : item.title[lang]}</span>
            <div className={styles.visualActionRow}>
              {isNexus && <a href="https://tracking.nexus-ex.site/" target="_blank" rel="noreferrer"><ExternalLink size={15} /> Demo</a>}
              <a href={isNexus ? "https://github.com/VoVanTuTai/logistics-management-system" : "https://github.com/VoVanTuTai"} target="_blank" rel="noreferrer"><Github size={15} /> Code</a>
            </div>
            <div className={styles.visualMetricStrip}>
              {item.telemetry.slice(0, 3).map((metric) => <span key={metric.value}>{metric.value}</span>)}
            </div>
          </div>
        </div>
        {isNexus ? renderNexusModel() : isCab ? <Cab25dSimulator lang={lang} /> : <Tourist25dSimulator lang={lang} />}
      </div>
    );
  }

  if (isBa) return <div className={styles.visualStory}>{renderBaModel()}</div>;
  if (isPm) return <div className={styles.visualStory}>{renderPmModel()}</div>;

  return (
    <div className={styles.visualStory}>
      <div className={styles.visualGenericHeader}>
        <img src={image} alt="Systems visualization" />
        <div>
          <span className={styles.visualEyebrow}>ENGINEERING MAP</span>
          <div className={styles.visualMetricStrip}>{item.telemetry.slice(0, 4).map((metric) => <span key={metric.value}>{metric.value}</span>)}</div>
        </div>
      </div>
      <SystemConstellation lang={lang} />
    </div>
  );
}
