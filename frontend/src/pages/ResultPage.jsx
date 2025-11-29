import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ResultImageViewer from "../components/ResultImageViewer";
import ResultPredictionCard from "../components/ResultPredictionCard";
import ResultButtons from "../components/ResultButtons";

function calculateFallbackScores(pred, probString) {
  const confidence = Number.parseFloat(String(probString).replace("%", "")) || 0;
  if (pred?.toLowerCase().includes("malign")) {
    return { malignant: confidence, benign: 100 - confidence };
  }
  return { malignant: 100 - confidence, benign: confidence };
}

function getSeverity(malignantScore) {
  if (malignantScore >= 70) return "High";
  if (malignantScore >= 40) return "Moderate";
  return "Low";
}

export default function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state =
    location.state || JSON.parse(window.localStorage.getItem("lastResult") || "null");

  useEffect(() => {
    if (!state) {
      const timer = setTimeout(() => navigate("/predict"), 700);
      return () => clearTimeout(timer);
    }
  }, [state, navigate]);

  if (!state) {
    return (
      <div className="page result-page empty">
        <p>No prediction found. Redirecting to the predict page…</p>
      </div>
    );
  }

  const { pred, prob, img_data, malignant_score, benign_score, severity, severity_message } =
    state;
  const fallback = calculateFallbackScores(pred, prob);
  const malignant = malignant_score ?? fallback.malignant;
  const benign = benign_score ?? fallback.benign;
  const severityLabel = severity ?? getSeverity(malignant);

  return (
    <div className="page result-page">
      <section className="page-header">
        <p className="eyebrow">Prediction Result</p>
        <h1>Review your AI-assisted assessment.</h1>
        <p>
          Share the summary with your clinician. High severity predictions should be evaluated in
          person as soon as possible.
        </p>
      </section>

      <section className="result-layout">
        <ResultImageViewer img_data={img_data} />
        <div className="result-details">
          <ResultPredictionCard
            pred={pred}
            prob={prob}
            malignant={malignant}
            benign={benign}
            severity={severityLabel}
            severityMessage={severity_message}
          />
          <ResultButtons />
        </div>
      </section>
    </div>
  );
}
