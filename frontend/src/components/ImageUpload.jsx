import React, { useState } from "react";
import { detectEmotionFromFile } from "../api/api";
import { UploadCloud, Image as ImageIcon, Loader2 } from "lucide-react";

const ImageUpload = ({ onResult }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      onResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;
    setLoading(true);
    const data = await detectEmotionFromFile(selectedImage);
    if (data) onResult(data);
    setLoading(false);
  };

  return (
    <div className="upload-container">
      {!previewUrl ? (
        <>
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleFileChange} 
            id="file-upload"
            style={{ display: 'none' }} 
          />
          <label htmlFor="file-upload" className="upload-label">
            <UploadCloud size={40} style={{ marginBottom: '10px' }} />
            <div>Click to Upload Image</div>
          </label>
        </>
      ) : (
        <div className="image-preview-wrapper">
          <img src={previewUrl} alt="Preview" className="uploaded-img" />
          <button className="close-btn" onClick={() => { setPreviewUrl(null); setSelectedImage(null); }}>×</button>
        </div>
      )}

      <button 
        className="btn capture" 
        onClick={handleAnalyze} 
        disabled={!selectedImage || loading}
        style={{ marginTop: '20px', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}
      >
        {loading ? <><Loader2 className="spin" size={20}/> Analyzing...</> : "🔍 Analyze Emotion"}
      </button>
    </div>
  );
};

export default ImageUpload;