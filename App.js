import React, { useState } from "react";

export default function App() {
  const [file, setFile] = useState(null);
  const [showPreview, setShowPreview] = useState(true);

  // When user selects a file
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(URL.createObjectURL(selected));
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px",
      }}
    >
      <h1>Upload & Preview With Toggle</h1>

      {/* File Upload Input */}
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />

      {/* Toggle Button */}
      <button
        onClick={() => setShowPreview(!showPreview)}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          background: "#007bff",
          color: "white",
        }}
      >
        {showPreview ? "Hide Preview" : "Show Preview"}
      </button>

      {/* File Preview */}
      {file && showPreview && (
        <img
          src={file}
          alt="Preview"
          style={{
            width: "250px",
            height: "auto",
            borderRadius: "10px",
            marginTop: "10px",
            boxShadow: "0px 3px 10px rgba(0,0,0,0.2)"
          }}
        />
      )}
    </div>
  );
}
