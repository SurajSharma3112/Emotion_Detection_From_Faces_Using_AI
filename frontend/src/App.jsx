import React, { useState } from "react";
import CameraFeed from "./components/CameraFeed";
import ImageUpload from "./components/ImageUpload";
import ResultCard from "./components/ResultCard";
import { Camera, Upload, Cpu, Zap } from "lucide-react"; // Icons import
import "./App.css";

function App() {
  const [result, setResult] = useState(null);
  const [mode, setMode] = useState("camera");

  return (
    <div className="app-container">
      <header>
        <h1>
          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
            <Cpu size={40} color="#00f2ff" /> Emotion AI
          </span>
        </h1>
        <p>Advanced Neural Network for Facial Expression Recognition</p>

        {/* Modern Toggle Switch */}
        <div className="mode-toggle">
          <button 
            className={`mode-btn ${mode === "camera" ? "active" : ""}`}
            onClick={() => { setMode("camera"); setResult(null); }}
          >
            <Camera size={18} /> Live Vision
          </button>
          <button 
            className={`mode-btn ${mode === "upload" ? "active" : ""}`}
            onClick={() => { setMode("upload"); setResult(null); }}
          >
            <Upload size={18} /> Upload Analysis
          </button>
        </div>
      </header>
      
      <main className="main-content">
        <div className="left-panel">
          {mode === "camera" ? (
            <CameraFeed onResult={setResult} />
          ) : (
            <ImageUpload onResult={setResult} />
          )}
        </div>
        
        <div className="right-panel">
          <ResultCard emotionData={result} />
        </div>
      </main>
      
      <footer>
        <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
          Powered by <Zap size={14} fill="#bd00ff" stroke="none" /> <strong>FastAPI & DeepFace</strong>
        </p>
      </footer>
    </div>
  );
}

export default App;