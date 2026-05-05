import { useState } from "react";
import axios from "axios";

function FileUpload({ setReady, setFileName }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please choose a PDF file first.");
      return;
    }

    try {
      setUploading(true);
      setMessage("Processing PDF...");

      const formData = new FormData();
      formData.append("file", file);

      await axios.post("http://127.0.0.1:5000/api/upload", formData);

      setReady(true);
      setFileName(file.name);
      setMessage("PDF uploaded successfully. You can chat now.");
    } catch (error) {
      console.error(error);
      setReady(false);
      setMessage("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0] || null;
    setFile(selected);
    setReady(false);
    setMessage(selected ? "File selected. Click process." : "");
    if (selected) setFileName(selected.name);
  };

  return (
    <div className="upload-box">
      <label className="upload-dropzone">
        <input type="file" accept=".pdf" onChange={handleFileChange} />
        <div className="upload-icon">↑</div>
        <div className="upload-title">
          {file ? file.name : "Drop your PDF here or click to browse"}
        </div>
        <div className="upload-subtitle">
          Supports one PDF document for this demo
        </div>
      </label>

      <button
        className="primary-button"
        onClick={handleUpload}
        disabled={uploading}
      >
        {uploading ? "Processing..." : "Process PDF"}
      </button>

      {message && <div className="helper-message">{message}</div>}
    </div>
  );
}

export default FileUpload;