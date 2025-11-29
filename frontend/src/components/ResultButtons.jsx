import { useNavigate } from "react-router-dom";
export default function ResultButtons() {
  const nav = useNavigate();
  return (
    <div className="result-actions">
      <button
        className="secondary-btn full-width"
        type="button"
        onClick={() => window.print()}
      >
        Print Report
      </button>
      <button
        className="primary-btn full-width"
        onClick={() => {
          localStorage.removeItem("lastResult");
          nav("/predict");
        }}
      >
        Test Another Image
      </button>
      <button className="secondary-btn full-width" onClick={() => nav("/about")}>
        Review Prevention Tips
      </button>
    </div>
  );
}
