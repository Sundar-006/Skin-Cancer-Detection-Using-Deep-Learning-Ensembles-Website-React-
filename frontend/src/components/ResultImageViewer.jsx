import { motion as Motion } from "framer-motion";

export default function ResultImageViewer({ img_data }) {
  return (
    <Motion.div
      className="result-card image-card"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <img src={`data:image/png;base64,${img_data}`} alt="result" className="result-image" />
    </Motion.div>
  );
}
