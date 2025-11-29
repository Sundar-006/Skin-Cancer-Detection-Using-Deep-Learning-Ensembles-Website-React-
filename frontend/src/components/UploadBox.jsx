import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { uploadImage } from "../services/api";

export default function UploadBox() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef();
  const navigate = useNavigate();

  function onFileChange(e) {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    const url = URL.createObjectURL(f);
    setPreview(url);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!file) {
      alert("Choose an image first.");
      return;
    }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("image", file);
      const data = await uploadImage(fd);
      localStorage.setItem("lastResult", JSON.stringify(data));
      navigate("/result", { state: data });
    } catch (error) {
      alert("Upload failed: " + error.message);
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="upload-form">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={onFileChange}
        style={{ display: "none" }}
      />
      <div
        className="upload-area"
        onClick={() => inputRef.current?.click()}
      >
        {preview ? (
          <img src={preview} alt="Preview" style={{ maxWidth: "100%", borderRadius: "16px" }} />
        ) : (
          <>
            <p>Click to browse or drop an image</p>
            <span className="hint">PNG, JPG up to 25MB</span>
          </>
        )}
      </div>
      <div className="button-group" style={{ marginTop: 20 }}>
        <button type="submit" className="primary-btn" disabled={loading}>
          {loading ? "Predicting..." : "Predict"}
        </button>
        <button
          type="button"
          className="secondary-btn"
          onClick={() => {
            setFile(null);
            setPreview(null);
            inputRef.current.value = null;
          }}
          disabled={loading}
        >
          Clear
        </button>
      </div>
    </form>
  );
}
