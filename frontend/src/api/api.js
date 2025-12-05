import axios from 'axios';

const API_URL = "http://127.0.0.1:8000";

// 1. Webcam-er jonno (Base64 URL theke Blob)
export const detectEmotion = async (imageSrc) => {
  try {
    const blob = await fetch(imageSrc).then((res) => res.blob());
    return await sendFileToBackend(blob);
  } catch (error) {
    console.error("Webcam API Error:", error);
    return null;
  }
};

// 2. Upload kora File-er jonno (Notun Feature)
export const detectEmotionFromFile = async (file) => {
  try {
    return await sendFileToBackend(file);
  } catch (error) {
    console.error("Upload API Error:", error);
    return null;
  }
};

// Common Helper Function (Code reuse korar jonno)
const sendFileToBackend = async (fileBlob) => {
  const formData = new FormData();
  formData.append("file", fileBlob, "image.jpg");

  const response = await axios.post(`${API_URL}/predict`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};