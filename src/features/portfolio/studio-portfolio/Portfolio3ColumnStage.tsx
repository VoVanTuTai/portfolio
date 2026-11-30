import { useState } from "react";
import { Play } from "lucide-react";
import type { Language } from "@/types";
import type { PortfolioItem } from "@/data/portfolio-tree.data";
import type { TheoryConcept } from "@/data/theory-concepts.data";
import { StudioVisualStory } from "./StudioVisualStory";
import styles from "@/features/knowledge/studio/StudioLayout.module.css";

interface Portfolio3ColumnStageProps {
  item: PortfolioItem;
  lang: Language;
  currentStepIndex?: number;
  onStepChange?: (index: number) => void;
  onSelectItem?: (slug: string) => void;
  onShowToast?: (title: string, content: string) => void;
  onSelectConcept?: (concept: TheoryConcept) => void;
}

export function Portfolio3ColumnStage({
  item,
  lang,
  currentStepIndex = 0,
  onSelectItem: _onSelectItem,
  onShowToast: _onShowToast,
  onSelectConcept,
}: Portfolio3ColumnStageProps) {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <main className={styles.studioStage} aria-label="Portfolio Main Stage Viewport">
      <div className={styles.visualStageHeader}>
        <div className={styles.breadcrumbRow}>
          <span>{item.category[lang]}</span><span className={styles.visualHeaderPulse} />
          <span>{item.level[lang]}</span>
        </div>
        <h1 className={styles.lessonHeading}>{item.title[lang]}</h1>
      </div>

      <section className={styles.interactiveCanvasCard}>
        <div className={styles.visualCanvasToolbar}><Play size={12} fill="currentColor" /> {lang === "vi" ? "TƯƠNG TÁC" : "INTERACTIVE"}</div>
        <StudioVisualStory
          item={item}
          lang={lang}
          currentStepIndex={currentStepIndex}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((playing) => !playing)}
          onReset={() => setIsPlaying(true)}
          onSelectConcept={onSelectConcept}
        />
      </section>
    </main>
  );
}
