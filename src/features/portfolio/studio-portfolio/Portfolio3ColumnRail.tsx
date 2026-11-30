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
        <section className={styles.visualRailCard} aria-label="Selected diagram explanation" style={{ marginTop: 12 }}>
          <div className={styles.visualRailTopline}><span><Sparkles size={14} /> INSPECTOR</span><button type="button" onClick={onClearConcept} style={{ border: 0, background: "transparent", color: "#64748b", cursor: "pointer", fontSize: 11 }}>×</button></div>
          <span style={{ display: "inline-block", color: "#2563eb", font: "850 10px var(--studio-font-mono,monospace)", letterSpacing: ".05em", marginTop: 8 }}>{selectedConcept.academicStandard}</span>
          <h3 style={{ margin: "8px 0 5px", color: "#0f172a", fontSize: 15, lineHeight: 1.25 }}>{selectedConcept.title[lang]}</h3>
          <p style={{ margin: 0, color: "#475569", fontSize: 12, lineHeight: 1.55 }}>{selectedConcept.lead[lang]}</p>
          <div style={{ display: "grid", gap: 6, marginTop: 10 }}>{selectedConcept.keyTakeaways[lang].slice(0, 2).map((item) => <div key={item} style={{ padding: "7px 8px", borderRadius: 7, color: "#1e3a8a", background: "#eff6ff", fontSize: 11, fontWeight: 750 }}>{item}</div>)}</div>
        </section>
      )}
    </aside>
  );
}
