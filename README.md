# 🌾 Gramvikash – Unified AI Rural Assistance Platform

A comprehensive, voice-first AI-powered application designed for rural assistance, optimized for a 24-hour hackathon demo.

## Features

1. **🌿 Crop Disease Detection**
   - Upload an image of an infected crop leaf.
   - The platform uses a (mocked/simulated) MobileNet transfer learning CNN to detect diseases and provide confidence percentages and treatment suggestions.

2. **🎤 Voice-Based Government Scheme Assistant**
   - A voice-enabled conversational assistant using the browser's Web Speech API for Speech-to-Text and Text-to-Speech.
   - Powered by the powerful Google Gemini AI to analyze user queries in simple, accessible language.

3. **🚨 Emergency Location & Nearby Hospital Finder**
   - Captures user's precise GPS coordinates.
   - Queries the Google Maps API to instantly locate and list the top 3 nearest hospitals/clinics with options to open directions directly in Google Maps.

## Tech Stack Overview

- **Frontend:** React + Vite, built with modern Tailwind CSS for a rural-friendly, minimal-text UI optimized for mobile devices.
- **Backend Gateway:** Node.js + Express, handling image forwarding to ML services and mediating external API calls securely.
- **ML Service:** Python-based FastAPI microservice created to run Image Classification Models (e.g., TensorFlow MobileNetV2).
- **External Dependencies:** Google Gemini API (for Scheme Assistant), Google Maps Places API (for Hospital searches), Web Speech API.

## Project Structure

```
Gramvikash/
│
├── frontend/               # React + Vite application (UI)
│   ├── src/
│   │   ├── components/     # UI Components (Feature cards, Voice chat, Emergency)
│   │   ├── App.jsx         # Main layout route
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/                # Node.js + Express
│   ├── server.js           # Main gateway routing logic
│   ├── .env                # API Keys (Gemini, Google Maps)
│   └── package.json
│
└── ml-service/             # FastAPI + Python Models
    ├── main.py             # Inference API wrapper
    ├── requirements.txt    # Python dependencies
    └── Model               # (Mock) Logic for classifying crop diseases
```

## Running the Application Locally

### 1. Backend Gateway
1. Navigate to `/backend`.
2. Run `npm install` to install dependencies.
3. Make a copy of `.env.example` as `.env` and fill in your details:
   - `GEMINI_API_KEY`: Required for the Scheme Assistant.
   - `GOOGLE_MAPS_API_KEY`: Required for the Hospital Locator.
4. Start the server using `npm run dev`. It runs on `http://localhost:5000`.

### 2. ML Microservice
1. Navigate to `/ml-service`.
2. It's recommended to create a virtual environment: `python -m venv venv`.
3. Activate it and install dependencies: `pip install -r requirements.txt`.
4. Run the API: `uvicorn main:app --reload`. It runs on `http://localhost:8000`.

### 3. Frontend UI
1. Navigate to `/frontend`.
2. Run `npm install` to install dependencies.
3. Start the dev server: `npm run dev`.
4. Open the application link provided by Vite (e.g., `http://localhost:5173`) in your Mobile or Desktop browser.

## Deployment Notes

To deploy exactly as required for the final demo:
- **Frontend**: Deploy to Vercel simply by linking this GitHub repository and changing the root directory to `frontend`.
- **Backend Gateway**: Deploy to Render (Web Service). Remember to configure your `.env` variables under Environment in the Render dashboard. Make sure to update the frontend's hardcoded proxy to the Render URL.
- **ML Service**: Deploy to Render (Web Service). Run command should be `uvicorn main:app --host 0.0.0.0 --port 10000`. Set `ML_SERVICE_URL` in the backend service pointing to this URL.
