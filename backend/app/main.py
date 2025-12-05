from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.emotion_service import EmotionDetector

app = FastAPI(title="Emotion Detection API")

# React frontend (port 3000) allow korar jonno CORS setup
# --------- UPDATE THIS PART ---------
app.add_middleware(
    CORSMiddleware,
    # allow_origins=["http://localhost:3000"] <-- Eta soriye nicher ta din:
    allow_origins=["*"],  # "*" mane sobai ke allow kora (Frontend port ja iccha hok)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# ------------------------------------

# Global variable e model initialize korchi jate server start hobar somoy load hoy
detector = None

@app.on_event("startup")
def startup_event():
    global detector
    detector = EmotionDetector()

@app.get("/")
def home():
    return {"status": "Backend is running smoothly"}

@app.post("/predict")
async def predict_emotion(file: UploadFile = File(...)):
    # File validation
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    # Read bytes
    contents = await file.read()
    
    # Service call kora
    result = detector.detect_emotion(contents)
    
    if result is None:
        raise HTTPException(status_code=500, detail="Error processing image")
        
    return result

# Run command (Terminal e):
# uvicorn app.main:app --reload