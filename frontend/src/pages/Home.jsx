import { Link } from "react-router-dom";

const heroImage = "/images/ISIC_0000071.jpg";

const stats = [
  { value: "91.4%", label: "Validation accuracy across folds" },
  { value: "25K", label: "Dermoscopic images used for training" },
  { value: "3", label: "State-of-the-art CNN models" }
];

const highlights = [
  {
    title: "Upload",
    copy: "Drop a dermoscopic image captured in good lighting. JPEG and PNG are supported."
  },
  {
    title: "Predict",
    copy: "Our ensemble runs DenseNet, InceptionV3 and Xception to stabilise predictions."
  },
  {
    title: "Review",
    copy: "We return the uploaded photo, label, confidence and severity guidance."
  }
];

export default function Home() {
  return (
    <div className="page home-page">
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">DermAI • Precision Screening</p>
          <h1>Detect skin cancer sooner with assistive AI.</h1>
          <p>
            Upload a dermoscopic image and receive an instant benign vs malignant
            suggestion, confidence score, and severity guidance to discuss with
            your dermatologist.
          </p>
          <div className="hero-ctas">
            <Link to="/predict" className="primary-btn">
              Start Prediction
            </Link>
            <Link to="/about" className="secondary-btn">
              Learn about skin cancer
            </Link>
          </div>
          <div className="stats-row">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <span>{stat.value}</span>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-media">
          <div className="hero-image-frame">
            <img src={heroImage} alt="Dermoscopic lesion example" />
          </div>
          <p className="image-caption">
            Example dermoscopic view from the ISIC archive.
          </p>
        </div>
      </section>

      <section className="info-grid">
        {highlights.map((item) => (
          <article key={item.title} className="info-card">
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </section>

      <section className="about-preview" id="about">
        <div>
          <p className="eyebrow">Why it matters</p>
          <h2>Melanoma can progress within months—screen early, often.</h2>
          <p>
            DermAI is an educational aid that helps you spot concerning lesions
            and track changes. It does not replace professional medical advice,
            but it can speed up the decision to seek care.
          </p>
        </div>
        <div className="about-actions">
          <Link to="/about" className="ghost-link">
            Explore the full guide →
          </Link>
          <Link to="/types" className="ghost-link">
            Review cancer types →
          </Link>
        </div>
      </section>

      <section className="prediction-steps" id="predict">
        <div>
          <p className="eyebrow">How it works</p>
          <h2>Built on an ensemble of clinical-grade CNNs.</h2>
          <ul>
            <li>DenseNet121 captures fine-grained pigment networks.</li>
            <li>InceptionV3 focuses on global asymmetries.</li>
            <li>Xception separates structure and color information.</li>
          </ul>
        </div>
        <div className="steps-card">
          <ol>
            <li>Capture the lesion with steady lighting.</li>
            <li>Upload securely via the Predict page.</li>
            <li>Review confidence, severity, and next steps.</li>
          </ol>
          <Link to="/predict" className="primary-btn full-width">
            Proceed to Predict
          </Link>
        </div>
      </section>
    </div>
  );
}
