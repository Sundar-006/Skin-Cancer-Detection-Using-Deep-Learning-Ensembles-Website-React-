import { motion as Motion } from "framer-motion";

export default function ResultPredictionCard({
  pred,
  prob,
  malignant,
  benign,
  severity,
  severityMessage
}) {
  const isMalignant = pred && pred.toLowerCase().includes("malign");
  const guidance =
    severityMessage ||
    (severity === "High"
      ? "Immediate dermatologist review recommended."
      : severity === "Moderate"
        ? "Schedule a dermoscopy appointment soon."
        : "Continue routine monitoring and regular check-ups.");

  return (
    <Motion.div
      className="result-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <p className="eyebrow">Model verdict</p>
      <h2>
        {pred}
        <span className={isMalignant ? "badge danger" : "badge safe"}>
          {severity} severity
        </span>
      </h2>
      <p className="confidence">
        Ensemble confidence: <strong>{prob}</strong>
      </p>

      <div className="probability-stack">
        <article className="prob-card danger-card">
          <div>
            <p className="label">Malignant</p>
            <small>Probability of a malignant lesion</small>
          </div>
          <strong className="value">{malignant.toFixed(1)}%</strong>
        </article>
        <article className="prob-card safe-card">
          <div>
            <p className="label">Benign</p>
            <small>Probability of a benign lesion</small>
          </div>
          <strong className="value">{benign.toFixed(1)}%</strong>
        </article>
      </div>

      <p className="severity-message">{guidance}</p>
    </Motion.div>
  );
}
