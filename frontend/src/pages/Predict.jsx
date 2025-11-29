import UploadBox from "../components/UploadBox";

const tips = [
  "Use natural daylight or diffuse lighting—avoid harsh shadows.",
  "Keep the camera perpendicular to the skin for accurate texture capture.",
  "Clean the lens to prevent glare artifacts that can confuse the models."
];

export default function Predict() {
  return (
    <div className="page predict-page">
      <section className="page-header">
        <p className="eyebrow">Prediction Lab</p>
        <h1>Upload a lesion photo for instant AI assistance.</h1>
        <p>
          Images stay on your device until you submit them. We only store them in memory long
          enough to generate a prediction and annotated preview.
        </p>
      </section>

      <section className="upload-panel">
        <div className="upload-box-wrapper">
          <UploadBox />
        </div>
        <aside className="upload-tips">
          <h3>Best results checklist</h3>
          <ul className="plain-list">
            {tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
          <p className="disclaimer">
            Result confidence reflects model agreement and is not a clinical decision.
          </p>
        </aside>
      </section>
    </div>
  );
}

