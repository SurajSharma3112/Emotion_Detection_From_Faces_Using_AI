import cv2
import numpy as np
from deepface import DeepFace
from PIL import Image
import io
import os

# TensorFlow er warning log bondho kora
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'

class EmotionDetector:
    def __init__(self):
        # DeepFace prothom request e model load kore, tai ekhane just print dilam
        print("AI Model Service Initialized")

    def detect_emotion(self, image_bytes):
        try:
            # 1. Image Bytes theke NumPy Array te convert
            image = Image.open(io.BytesIO(image_bytes))
            image_np = np.array(image)

            # 2. RGB to BGR convert (OpenCV format)
            image_bgr = cv2.cvtColor(image_np, cv2.COLOR_RGB2BGR)

            # 3. DeepFace Analyze
            # enforce_detection=False dewa hoyeche jate mukh na pele crash na kore
            result = DeepFace.analyze(
                img_path=image_bgr, 
                actions=['emotion'], 
                enforce_detection=False,
                detector_backend='opencv' 
            )

            # Result list hisebe ase, prothom mukh ta nilam
            if isinstance(result, list):
                result = result[0]

            # 4. Data Extract
            dominant_emotion = result['dominant_emotion']
            confidence = result['emotion'][dominant_emotion]

            return {
                "emotion": dominant_emotion,
                # DeepFace confidence 0-100 dey, amra 0-1 format e return korbo
                "score": float(confidence) / 100
            }
            
        except Exception as e:
            # Jodi kono mukh na pay ba onno error hoy
            print(f"Prediction Error: {e}")
            return {"emotion": "neutral", "score": 0.0}