import React, { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import { detectEmotion } from "../api/api"; // Make sure path is correct

const CameraFeed = ({ onResult }) => {
  const webcamRef = useRef(null);
  const [isAutoMode, setIsAutoMode] = useState(false);
  const [processing, setProcessing] = useState(false);

  // 1. Chobi tola ebong Backend-e pathano
  const capture = async () => {
    if (webcamRef.current) {
      // Screenshot neowa (Base64 format)
      const imageSrc = webcamRef.current.getScreenshot();
      
      if (imageSrc && !processing) {
        setProcessing(true); // Double request atkanor jonno flag
        try {
          // API Call
          const data = await detectEmotion(imageSrc);
          if (data) {
            // Parent component (App.jsx) ke result pathano
            onResult(data);
          }
        } catch (error) {
          console.error("Error:", error);
        }
        setProcessing(false);
      }
    }
  };

  // 2. Auto-Detect Logic (Interval)
  useEffect(() => {
    let interval;
    if (isAutoMode) {
      // Prottek 1.5 second por por capture korbe (DeepFace ektu heavy tai time nilam)
      interval = setInterval(() => {
        capture();
      }, 1500); 
    }
    return () => clearInterval(interval); // Cleanup
  }, [isAutoMode]);

  return (
    <div className="camera-container">
      <div className="webcam-wrapper">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          width="100%"
          videoConstraints={{ facingMode: "user" }}
        />
      </div>
      
      {/* Control Buttons */}
      <div className="controls">
        <button 
          className={isAutoMode ? "btn stop" : "btn start"} 
          onClick={() => setIsAutoMode(!isAutoMode)}
        >
          {isAutoMode ? "⏹ Stop Auto-Detect" : "▶ Start Auto-Detect"}
        </button>
        
        {!isAutoMode && (
          <button className="btn capture" onClick={capture} disabled={processing}>
            {processing ? "Analyzing..." : "📸 Capture Manual"}
          </button>
        )}
      </div>
    </div>
  );
};

export default CameraFeed;