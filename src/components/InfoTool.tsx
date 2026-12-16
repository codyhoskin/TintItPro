"use client";

import React, { useEffect, useRef, useState } from "react";
import { FaCheck, FaInfoCircle, FaTimes } from "react-icons/fa";
import styles from "../styles/InfoTool.module.css";

const estimatorSteps = [
  {
    title: "Add your surfaces",
    description:
      "Select windows or stone surfaces. Add a separate card for each different size or product.",
  },
  {
    title: "Enter measurements",
    description:
      "Enter approximate dimensions in inches, quantity and preferred film type.",
  },
  {
    title: "Confirm access",
    description:
      "For window film projects, select any access equipment you think may be needed. Our team will confirm suitability.",
  },
  {
    title: "Review your estimate",
    description:
      "Review your preliminary estimate, send us your project details or request a consultation.",
  },
];

const InfoTooltip: React.FC = () => {
  const [showInfo, setShowInfo] = useState(false);
  const infoWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showInfo) return;
    const trigger = infoWrapperRef.current?.querySelector("button");
    infoWrapperRef.current?.querySelector<HTMLButtonElement>('[role="dialog"] button')?.focus({preventScroll:true});

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        infoWrapperRef.current &&
        !infoWrapperRef.current.contains(event.target as Node)
      ) {
        setShowInfo(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setShowInfo(false); trigger?.focus(); }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [showInfo]);

  return (
    <div className={styles.infoWrapper} ref={infoWrapperRef} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setShowInfo(false); }}>
      <button
        type="button"
        className={styles.infoButton}
        aria-expanded={showInfo}
        aria-controls="estimator-how-it-works"
        onClick={() => setShowInfo((current) => !current)}
      >
        <FaInfoCircle aria-hidden="true" />
        How it works
      </button>

      <div
        id="estimator-how-it-works"
        className={`${styles.infoPanel} ${showInfo ? styles.infoPanelOpen : ""}`}
        aria-hidden={!showInfo}
        role="dialog"
        aria-label="How to use Estimator Pro"
      >
        <div className={styles.panelHeading}>
          <div>
            <span>Estimator guide</span>
            <strong>How to use Estimator Pro</strong>
          </div>
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => { setShowInfo(false); infoWrapperRef.current?.querySelector("button")?.focus(); }}
            aria-label="Close estimator guide"
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>

        <ol className={styles.stepList}>
          {estimatorSteps.map((step, index) => (
            <li key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div className={styles.stepCopy}>
                <strong>{step.title}</strong>
                <p>{step.description}</p>
              </div>
              <FaCheck aria-hidden="true" />
            </li>
          ))}
        </ol>

        <div className={styles.infoNote}>
          <strong>Triple-pane glass</strong>
          <p>Exterior film options only, subject to compatibility.</p>
        </div>

        <p className={styles.disclaimer}>
          On-site consultations: $75 + GST, credited toward your project if you proceed.
        </p>
      </div>
    </div>
  );
};

export default InfoTooltip;
