import { ArrowLeft, ArrowRight, Circle, Sparkles } from "lucide-react";
import type { Language } from "@/types";
import type { PortfolioItem } from "@/data/portfolio-tree.data";
import type { TheoryConcept } from "@/data/theory-concepts.data";
import styles from "@/features/knowledge/studio/StudioLayout.module.css";

interface Portfolio3ColumnRailProps {
  item: PortfolioItem;
  lang: Language;
  currentStepIndex: number;
  onNextStep: () => void;
  onPrevStep: () => void;
  selectedConcept?: TheoryConcept | null;
  onClearConcept?: () => void;
  onSelectConcept?: (concept: TheoryConcept) => void;
}

export function Portfolio3ColumnRail({
  item,
  lang,
  currentStepIndex,
  onNextStep,
  onPrevStep,
  selectedConcept,
  onClearConcept,
}: Portfolio3ColumnRailProps) {
  const total = item.steps.length;
  const hasPrev = currentStepIndex > 0;
  const hasNext = currentStepIndex < total - 1;

  return (
    <aside className={styles.studioRail} aria-label="Visual navigation">
      <section className={styles.visualRailCard}>
        <div className={styles.visualRailTopline}>
          <span><Sparkles size={14} /> FLOW</span>
          <strong>{String(currentStepIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</strong>
        </div>

        <div className={styles.visualProgressTrack} aria-label="Progress">
          <span style={{ width: `${((currentStepIndex + 1) / total) * 100}%` }} />
        </div>

        <div className={styles.visualStepDots}>
          {item.steps.map((step, index) => (
            <div key={step.stepTag[lang]} className={index === currentStepIndex ? styles.isVisualActive : ""} title={step.stepTag[lang]}>
              <Circle size={index === currentStepIndex ? 16 : 11} fill={index <= currentStepIndex ? "currentColor" : "none"} />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </div>

        <div className={styles.visualRailCurrent}>{item.steps[currentStepIndex]?.stepTag[lang]}</div>

        <div className={styles.visualRailActions}>
          <button type="button" onClick={onPrevStep} disabled={!hasPrev} aria-label="Previous visual"><ArrowLeft size={16} /></button>
          <button type="button" onClick={onNextStep} aria-label="Next visual"><ArrowRight size={16} /> <span>{hasNext ? (lang === "vi" ? "Tiếp" : "Next") : (lang === "vi" ? "Lặp" : "Loop")}</span></button>
        </div>
      </section>

      <section className={styles.visualRailMetrics} aria-label="Key metrics">
        {item.telemetry.slice(0, 4).map((metric) => (
          <div key={`${metric.label[lang]}-${metric.value}`}>
            <span>{metric.label[lang]}</span>
            <strong>{metric.value}</strong>
          </div>
        ))}
      </section>

      {selectedConcept && (
        <section className={styles.visualRailCard} aria-label="Selected diagram explanation" style={{ marginTop: 12, background: "#ffffff", border: "1.5px solid #b8cee5", boxShadow: "0 8px 20px rgba(30,64,175,.09)" }}>
          <div className={styles.visualRailTopline}><span><Sparkles size={14} /> INSPECTOR</span><button type="button" onClick={onClearConcept} style={{ border: 0, background: "transparent", color: "#64748b", cursor: "pointer", fontSize: 11 }}>×</button></div>
          <span style={{ display: "inline-block", color: "#2563eb", font: "850 10px var(--studio-font-mono,monospace)", letterSpacing: ".05em", marginTop: 8 }}>{selectedConcept.academicStandard}</span>
          <h3 style={{ margin: "8px 0 5px", color: "#173b63", fontSize: 15, lineHeight: 1.25 }}>{selectedConcept.title[lang]}</h3>
          <p style={{ margin: 0, color: "#526b82", fontSize: 12, lineHeight: 1.55 }}>{selectedConcept.lead[lang]}</p>
          <p style={{ margin: "9px 0 0", color: "#526b82", fontSize: 11, lineHeight: 1.55, whiteSpace: "pre-line" }}>{selectedConcept.body[lang]}</p>
          <div style={{ display: "grid", gap: 6, marginTop: 10 }}>{selectedConcept.keyTakeaways[lang].slice(0, 3).map((item, index) => <div key={`${index}-${item}`} style={{ padding: "7px 8px", border: "1px solid #c9d9e8", borderRadius: 7, color: "#284b70", background: ["#eef6ff", "#eefbf7", "#f4f1ff"][index], fontSize: 11, fontWeight: 750 }}><span style={{ display: "block", marginBottom: 2, color: ["#2563eb", "#059669", "#7c3aed"][index], font: "850 8px var(--studio-font-mono,monospace)", letterSpacing: ".06em" }}>{[lang === "vi" ? "KIẾN THỨC" : "KNOWLEDGE", lang === "vi" ? "THỰC HÀNH" : "PRACTICE", "ARTIFACT"][index]}</span>{item}</div>)}</div>
        </section>
      )}
    </aside>
  );
}
