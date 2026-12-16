"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import InfoTooltip from "./InfoTool";
import {
  FaArrowsAltH,
  FaArrowsAltV,
  FaCheck,
  FaChevronLeft,
  FaChevronRight,
  FaClipboardCheck,
  FaFilm,
  FaLayerGroup,
  FaPlus,
  FaRegWindowMaximize,
  FaRulerCombined,
  FaThLarge,
  FaTools,
  FaTrashAlt,
} from "react-icons/fa";
import styles from "../styles/EstimatorPro.module.css";

import { accessOptions, films, issue, stoneFilm, type Estimate, type SurfaceData } from "@/lib/estimate-input";

const equipmentOptions = accessOptions.map(type => ({ type }));
function track(action: string) {
  (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", "estimator_" + action);
}

const steps = [
  { label: "Project", icon: FaLayerGroup },
  { label: "Review", icon: FaClipboardCheck },
];

type SurfaceType = SurfaceData["surface"];
const createSurface = (surface: SurfaceType): SurfaceData => ({
  surface, quantity: "1", length: "", width: "", film: surface === "Stone" ? stoneFilm : "",
});

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    minimumFractionDigits: 2,
  }).format(value);

const EstimatorPro = ({ standalone = false }: { standalone?: boolean }) => {
  const Heading = standalone ? "h1" : "h2";
  const [activeStep, setActiveStep] = useState(0);
  const [furthestStep, setFurthestStep] = useState(0);
  const [surfaceData, setSurfaceData] = useState<SurfaceData[]>([
    createSurface("Window"),
  ]);
  const [selectedEquipment, setSelectedEquipment] = useState(
    equipmentOptions[0]
  );
  const [result, setResult] = useState<{key: string; price?: Estimate}>();
  const [retry, setRetry] = useState(0);
  const started = React.useRef(false);
  const windows = surfaceData.some(item => item.surface === "Window");
  const stone = surfaceData.some(item => item.surface === "Stone");
  const totalSurfaces = surfaceData.reduce((total, item) => total + Number(item.quantity), 0);
  const validationMessage = issue(surfaceData);
  const key = validationMessage ? "" : JSON.stringify({cards: surfaceData, access: selectedEquipment.type});
  const price = result?.key === key ? result?.price : undefined;
  const failed = result?.key === key && !price;

  React.useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch("/api/estimate", {
          method: "POST", headers: {"Content-Type": "application/json"}, body: key, signal: controller.signal,
        });
        if (!response.ok) throw new Error();
        const price: Estimate = await response.json();
        if (!controller.signal.aborted) setResult({key, price});
      } catch {
        if (!controller.signal.aborted) setResult({key});
      }
    }, 150);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [key, retry]);

  function change(cards: SurfaceData[]) {
    if (!started.current) { track("start"); started.current = true; }
    if (!cards.some(card => card.surface === "Window")) setSelectedEquipment(equipmentOptions[0]);
    setSurfaceData(cards);
  }
  function updateSurface(index: number, field: keyof Omit<SurfaceData,"surface">, value: string) {
    change(surfaceData.map((card,i) => i === index ? {...card, [field]: value} : card));
  }
  const addSurfaceGroup = (surface: SurfaceType) => {
    if (surfaceData.length < 20) change([...surfaceData, createSurface(surface)]);
  };
  const removeSurfaceGroup = (index: number) => change(surfaceData.filter((_,i) => i !== index));
  const goToNextStep = () => {
    if (!price) return;
    if (!furthestStep) track("complete");
    setFurthestStep(1);
    setActiveStep(1);
  };
  const details = [
    "I'd like an estimate in Calgary or the surrounding area.",
    ...surfaceData.map(c => c.quantity + " × " + c.surface + ": " + c.width + " × " + c.length + " in, " + c.film),
    ...(windows ? ["Access: " + selectedEquipment.type] : []),
    "Location:", "Surface material:", "Project goals:", "I’ll attach photos.",
  ].join("\n");
  const send = "https://wa.me/14034701687?text=" + encodeURIComponent(details);
  const product = windows ? "4c7126e2-814f-423e-bd00-a383b1be9c72" : "36313560-64bb-4834-b488-5387d1cbc551";
  const booking = windows && stone
    ? "https://wa.me/14034701687?text=" + encodeURIComponent("Please arrange a joint consultation.\n" + details)
    : "https://tintitpro.setmore.com/book?products=" + product + "&staff=8e93b868-8097-400a-815e-d55d1a47ab9c&staffSelected=false&step=additional-products&type=service";

  return (
    <section className={styles.estimatorSection} aria-labelledby="estimator-title">
      <div className={styles.estimatorShell}>
        <header className={styles.estimatorHeader}>
          <div>
            <span className={styles.eyebrow}>Instant estimate</span>
            <Heading id="estimator-title">Estimator Pro</Heading>
            <p className={styles.headerSubtitle}>Get a preliminary estimate for architectural window film or TuffSkin® surface protection in Calgary.</p>
          </div>
          <div className={styles.headerMeta}>
            <InfoTooltip />
          </div>
        </header>

        <nav className={styles.progressNav} aria-label="Estimate progress">
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            const isComplete = index < activeStep || index < furthestStep;
            const isAccessible = index === 0 || (index <= furthestStep && !!price);
            const StepIcon = step.icon;

            return (
              <button
                type="button"
                key={step.label}
                onClick={() => setActiveStep(index)}
                className={`${styles.progressStep} ${
                  isActive ? styles.progressStepActive : ""
                } ${isComplete ? styles.progressStepComplete : ""}`}
                disabled={!isAccessible}
                aria-current={isActive ? "step" : undefined}
              >
                <span className={styles.stepNumber}>
                  {isComplete && !isActive ? <FaCheck aria-hidden="true" /> : <StepIcon aria-hidden="true" />}
                </span>
                <strong>{step.label}</strong>
              </button>
            );
          })}
        </nav>

        <div className={styles.estimatorBody}>
          <div className={styles.stagePanel}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className={styles.stageContent}
              >
                {activeStep === 0 && (
                  <div>
                    <div className={styles.stageHeading}>
                      <span>Section 1 of 2</span>
                      <h3>Build your project</h3>
                      <p>Group identical surfaces by quantity. Add a card for each different size or product.</p>
                    </div>

                    <div className={styles.surfaceSetupGrid}>
                      {surfaceData.map((item, index) => (
                        <SurfaceSetupCard
                          key={`${item.surface}-${index}`}
                          item={item}
                          index={index}
                          onQuantityChange={(value) =>
                            updateSurface(index, "quantity", value)
                          }
                          onMeasurementChange={(field, value) =>
                            updateSurface(index, field, value)
                          }
                          onFilmChange={(value) => updateSurface(index, "film", value)}
                          onRemove={() => removeSurfaceGroup(index)}
                        />
                      ))}
                    </div>

                    <div className={styles.addSurfaceRow}>
                      <button type="button" disabled={surfaceData.length >= 20} onClick={() => addSurfaceGroup("Window")}>
                        <FaPlus aria-hidden="true" /> Windows
                      </button>
                      <button type="button" disabled={surfaceData.length >= 20} onClick={() => addSurfaceGroup("Stone")}>
                        <FaPlus aria-hidden="true" /> Stone Surfaces
                      </button>
                      <span>
                        <strong>{totalSurfaces}</strong> total
                      </span>
                    </div>
                  </div>
                )}

                {activeStep === 1 && (
                  <div>
                    <div className={styles.stageHeading}>
                      <span>Section 2 of 2</span>
                      <h3>Final check</h3>
                      {windows && <p>Will your project require specialized access equipment?</p>}
                    </div>

                    {windows && <fieldset className={styles.equipmentFieldset}>
                      <legend><FaTools aria-hidden="true" /> Access</legend>
                      <div className={styles.equipmentGrid}>
                        {equipmentOptions.map((equipment) => {
                          const isSelected = selectedEquipment.type === equipment.type;
                          return (
                            <label
                              className={`${styles.equipmentCard} ${
                                isSelected ? styles.equipmentCardSelected : ""
                              }`}
                              key={equipment.type}
                            >
                              <input
                                type="radio"
                                name="equipment"
                                value={equipment.type}
                                checked={isSelected}
                                onChange={() => setSelectedEquipment(equipment)}
                              />
                              <span className={styles.equipmentCheck}>
                                {isSelected && <FaCheck aria-hidden="true" />}
                              </span>
                              <strong>{equipment.type}</strong>

                            </label>
                          );
                        })}
                      </div>
                    <small>Our team will confirm access and equipment. Not sure? <a href={send}>Send us your project details.</a></small></fieldset>}

                    <div className={styles.reviewBlock}>
                      <div><span>Surfaces</span><strong>{totalSurfaces}</strong></div>
                      {windows && <div><span>Access</span><strong>{selectedEquipment.type}</strong></div>}
                    </div>
                    <p className={styles.guidance}>Preliminary estimates are for budgeting purposes only. Final pricing is subject to verified measurements, material requirements, surface condition, glass compatibility, accessibility and installation complexity.</p>
                    <p className={styles.guidance}>On-site consultations are $75 + GST and are credited toward your project if you proceed. Additional fees may apply outside Calgary.</p>
                    <a href={send} onClick={() => track("details_click")}>Send Project Details</a>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {activeStep === 0 && <p className={styles.guidance}>Security, specialty decorative or premium solar film, or glass coatings? <a href="https://wa.me/14034701687?text=Please%20help%20me%20choose%20a%20specialty%20product">Send Project Details</a></p>}
            {validationMessage && (
              <p className={styles.validationMessage} role="alert">
                {validationMessage}
              </p>
            )}

            <div className={styles.stageActions}>
              {activeStep > 0 ? (
                <button type="button" className={styles.secondaryButton} onClick={() => setActiveStep(0)}>
                  <FaChevronLeft aria-hidden="true" /> Back
                </button>
              ) : (
                <span />
              )}

              {activeStep < steps.length - 1 ? (
                <button type="button" className={styles.primaryButton} disabled={!price} onClick={goToNextStep}>
                  Continue <FaChevronRight aria-hidden="true" />
                </button>
              ) : (
                <a
                  href={booking} onClick={() => track("consultation_click")}
                  className={styles.primaryButton}
                >
                  Request a Consultation <FaClipboardCheck aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <aside className={styles.estimatePanel} aria-live="polite">
            <div className={styles.estimatePanelTop}>
              <span>Preliminary estimate</span>
              <FaRulerCombined aria-hidden="true" />
            </div>
            {price ? <>
              <dl className={styles.breakdown}>
                <div><dt>Subtotal</dt><dd>{formatCurrency(price.subtotal / 100)} CAD</dd></div>
                <div><dt>GST (5%)</dt><dd>{formatCurrency(price.gst / 100)}</dd></div>
              </dl>
              <span>Estimated total · CAD</span>
              <strong className={styles.estimateTotal}>{formatCurrency(price.total / 100)}</strong>
              <small>Final pricing is confirmed after project review.</small>
            </> : failed ? <button type="button" onClick={() => {setResult(undefined); setRetry(n => n+1);}}>Estimate unavailable. Retry</button>
              : <small>{key ? "Calculating…" : "Complete each card to see your total including GST."}</small>}
            <dl className={styles.projectFacts}>
              <div><dt>Surfaces</dt><dd>{totalSurfaces}</dd></div>
              {windows && <div><dt>Access</dt><dd>{selectedEquipment.type}</dd></div>}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
};

interface SurfaceSetupCardProps {
  item: SurfaceData;
  index: number;
  onQuantityChange: (value: string) => void;
  onMeasurementChange: (field: "length" | "width", value: string) => void;
  onFilmChange: (value: string) => void;
  onRemove: () => void;
}

const SurfaceSetupCard = ({
  item,
  index,
  onQuantityChange,
  onMeasurementChange,
  onFilmChange,
  onRemove,
}: SurfaceSetupCardProps) => (
  <article className={styles.surfaceSetupCard}>
    <header className={styles.surfaceSetupHeader}>
      <span className={styles.quantityIcon}>
        {item.surface === "Window" ? <FaRegWindowMaximize aria-hidden="true" /> : <FaThLarge aria-hidden="true" />}
      </span>
      <div>
        <strong>{item.surface === "Window" ? "Windows" : "Stone Surfaces"}</strong>
        <small>
          {item.quantity} {item.surface.toLowerCase()}
          {item.quantity === "1" ? "" : "s"}
        </small>
      </div>
      <button type="button" onClick={onRemove} aria-label={`Remove ${item.surface} card`}>
        <FaTrashAlt aria-hidden="true" />
      </button>
    </header>

    <div className={styles.batchQuantity}>
      <span>Quantity</span>
      <div className={styles.counterControl}>
        <button
          type="button"
          onClick={() => onQuantityChange(String(Math.max(1, Number(item.quantity) - 1)))}
          aria-label={`Reduce ${item.surface} quantity`}
        >
          −
        </button>
        <input
          type="number"
          min="1"
          max="20"
          value={item.quantity}
          onChange={(event) => onQuantityChange(event.target.value)}
          aria-label={`${item.surface} quantity for this size`}
        />
        <button
          type="button"
          onClick={() => onQuantityChange(String(Number(item.quantity) + 1))}
          aria-label={`Increase ${item.surface} quantity`}
        >
          +
        </button>
      </div>
    </div>

    <div className={styles.measurementGrid}>
      <MeasurementInput
        id={`width-${index}`}
        icon={<FaArrowsAltH aria-hidden="true" />}
        label="Width"
        value={item.width}
        onChange={(value) => onMeasurementChange("width", value)}
      />
      <MeasurementInput
        id={`length-${index}`}
        icon={<FaArrowsAltV aria-hidden="true" />}
        label={item.surface === "Window" ? "Height" : "Length"}
        value={item.length}
        onChange={(value) => onMeasurementChange("length", value)}
      />
    </div>

    <label className={styles.filmPicker}>
      <FaFilm aria-hidden="true" />
      <span>
        <small>Film type</small>
        <select value={item.film} onChange={(event) => onFilmChange(event.target.value)}>
          {item.surface === "Window" && <option value="">Select film type</option>}
          {(item.surface === "Window" ? films : [stoneFilm]).map(film => <option key={film}>{film}</option>)}
        </select>
      </span>
    </label>
    <p className={styles.guidance}>{item.surface === "Window"
      ? "Not all films are compatible with every window. For triple-pane glass we offer exterior films only, subject to compatibility. Our team will confirm suitability."
      : "Enter each countertop, island, vanity, table or backsplash separately. TuffSkin® is for natural stone such as marble and onyx. For engineered surfaces, contact us for a tailored recommendation."}</p>
  </article>
);

interface MeasurementInputProps {
  id: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const MeasurementInput = ({ id, icon, label, value, onChange }: MeasurementInputProps) => (
  <div className={styles.measurementField}>
    <span className={styles.measurementHeader}>
      <span className={styles.measurementLabel}>{icon}{label}</span>
      <label><input className={styles.dimension} type="number" min="0.000001" max="240" step="any" inputMode="decimal" placeholder="—" aria-label={`${label} in inches`} value={value} onChange={e => onChange(e.target.value)} /> in</label>
    </span>
    <input
      id={id}
      type="range"
      min="0"
      max="240"
      step="any"
      aria-label={`${label} slider in inches`}
      value={value === "" ? 0 : value}
      aria-valuetext={value === "" ? "Not set" : `${value} inches`}
      style={
        {
          "--slider-progress": `${(Math.min(240, Math.max(0, Number(value))) / 240) * 100}%`,
        } as React.CSSProperties
      }
      onChange={(event) => onChange(String(Math.round(Number(event.currentTarget.value) * 8) / 8))}
    />
    <span className={styles.measurementScale} aria-hidden="true">
      <small>0</small>
      <small>240 in</small>
    </span>
  </div>
);

export default EstimatorPro;
