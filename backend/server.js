import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import multer from 'multer';
import axios from 'axios';
import FormData from 'form-data';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Set up Google GenAI
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Set up Multer for image uploads (stored in memory for forwarding)
const upload = multer({ storage: multer.memoryStorage() });

// --- MongoDB Setup (Mocked/Optional for Hackathon) ---
// In a real app, uncomment this:
// mongoose.connect(process.env.MONGODB_URI)
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.log('MongoDB error:', err));

// Database Model for logging usage (Optional)
const LogSchema = new mongoose.Schema({
  action: String,
  timestamp: { type: Date, default: Date.now }
});
const Log = mongoose.model('Log', LogSchema);

const logAction = async (action) => {
  try {
    if (mongoose.connection.readyState === 1) {
      await new Log({ action }).save();
    }
  } catch (error) {
    console.error('Logging error:', error);
  }
};

// --- ROUTES ---

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Backend is running' });
});

// FEATURE 1: Crop Disease Detection
app.post('/api/predict', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    logAction('crop_prediction_requested');

    // Forward image to Python ML Service
    const formData = new FormData();
    formData.append('file', req.file.buffer, {
      filename: req.file.originalname || 'image.jpg',
      contentType: req.file.mimetype || 'image/jpeg',
    });

    try {
      const mlResponse = await axios.post(process.env.ML_SERVICE_URL || 'http://localhost:8000/predict', formData, {
        headers: formData.getHeaders(),
        timeout: 60000, // 60 second timeout for Gemini Vision
      });
      return res.json(mlResponse.data);
    } catch (mlError) {
      console.error('ML Service Error:', mlError.response?.data || mlError.message);
      const errorMsg = mlError.response?.data?.detail || mlError.message || 'ML Service unavailable';
      return res.status(500).json({
        disease: "Service Error",
        confidence: "0%",
        treatment: `Crop analysis service error: ${errorMsg}`,
        model: "Error"
      });
    }

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error processing image' });
  }
});

// FEATURE 2: Voice-Based Scheme Assistant
app.post('/api/ask', async (req, res) => {
  try {
    const { query, language = 'English' } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    logAction('scheme_query_requested');

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        reply: `API Key not configured. Please add GEMINI_API_KEY to your backend .env file. For now, here is a mock response: The government provides PM Kisan Samman Nidhi of ₹6000 per year.`
      });
    }

    const agriculturalContext = `
    Agricultural Context (India 2026):
    - Season: Summer / Zaid (March-June).
    - Weather: Extreme heatwave alert (+7°C normal).
    - Key Guidelines (State/Central):
      * Mango: Irrigation immediately after fruit set (4-6 drippers, 2h daily in TS/AP). Basin cleaning and pest control (Imidacloprid/Neem oil).
      * Irrigation: Focus on drip/micro-irrigation (PMKSY scheme).
      * Crop Choice: Focus on pulses (Moong/Urad) and oilseeds (Sunflower) as per central guidelines.
      * State Support: Rythu Bandhu (TS), Rythu Bharosa (AP) for investment support.
    `;

    const prompt = `Act as a rural government agricultural expert and scheme assistant. 
    Use the following updated context to provide advice: ${agriculturalContext}
    
    Query: "${query}". 
    The entire response MUST be in ${language}. DO NOT mix languages. Provide practical, step-by-step suggestions for cultivation and maintenance. Ensure clear and natural language suitable for farmers.`;

    const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const response = await model.generateContent(prompt);

    res.json({ reply: response.response.text() });
  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: 'Failed to fetch response from AI' });
  }
});

// FEATURE 2.1: Speech-To-Text (Sarvam API)
app.post('/api/speech-to-text', upload.single('audio'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file uploaded' });
    }

    logAction('speech_to_text_requested');

    const sarvamApiKey = 'sk_lslkdcur_GEARdYYvl62SAVS8VMes8UBg';

    const formData = new FormData();
    formData.append('file', req.file.buffer, {
      filename: 'audio.wav',
      contentType: req.file.mimetype || 'audio/wav',
    });

    // As per Sarvam's Speech-to-Text translate docs (Indie language to English)
    const sarvamResponse = await axios.post('https://api.sarvam.ai/speech-to-text-translate', formData, {
      headers: {
        ...formData.getHeaders(),
        'api-subscription-key': sarvamApiKey
      }
    });

    res.json({ transcript: sarvamResponse.data.transcript });
  } catch (error) {
    console.error('Sarvam STT Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to transcribe audio' });
  }
});

// FEATURE 2.2: Text-To-Speech (Sarvam API)
app.post('/api/text-to-speech', async (req, res) => {
  try {
    const { text, targetLanguageCode = 'hi-IN' } = req.body; // Defaulting to Hindi for now

    if (!text) {
      return res.status(400).json({ error: 'Text is required for TTS' });
    }

    logAction('text_to_speech_requested');

    const sarvamApiKey = 'sk_lslkdcur_GEARdYYvl62SAVS8VMes8UBg';

    const ttsData = {
      inputs: [text],
      target_language_code: targetLanguageCode,
      speaker: "meera",// Use standard female voice
      pitch: 0,
      pace: 1.05,
      loudness: 1.5,
      speech_sample_rate: 8000,
      enable_preprocessing: true,
      model: "bulbul:v1"
    };

    const sarvamResponse = await axios.post('https://api.sarvam.ai/text-to-speech', ttsData, {
      headers: {
        'Content-Type': 'application/json',
        'api-subscription-key': sarvamApiKey
      }
    });

    // Sarvam returns { audios: ["base64string"] }
    const audioBase64 = sarvamResponse.data.audios[0];

    res.json({ audio: audioBase64 });
  } catch (error) {
    console.error('Sarvam TTS Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to synthesize speech' });
  }
});

// FEATURE 2.3: Text Translation using Gemini
app.post('/api/translate', async (req, res) => {
  try {
    const { text, targetLanguage } = req.body;
    if (!text || !targetLanguage) {
      return res.status(400).json({ error: 'text and targetLanguage are required' });
    }

    // If already English or no key, return as-is
    if (targetLanguage.toLowerCase() === 'english' || !process.env.GEMINI_API_KEY) {
      return res.json({ translatedText: text });
    }

    const model = ai.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const prompt = `Translate the following text to ${targetLanguage}. 
    The output MUST be ENTIRELY in ${targetLanguage}. DO NOT include any English words if the target language is not English. 
    Return ONLY the translated text, no explanations, no quotes, no markdown:

    ${text}`;
    const response = await model.generateContent(prompt);
    const translatedText = response.response.text().trim();

    res.json({ translatedText });
  } catch (error) {
    console.error('Translation Error:', error);
    // Fallback: return original text so TTS still works
    res.json({ translatedText: req.body.text });
  }
});


// FEATURE 3: Emergency Support (Hospitals)
app.get('/api/emergency', async (req, res) => {
  try {
    const { lat, lng } = req.query;

    logAction('emergency_hospitals_requested');

    if (!lat || !lng) {
      return res.status(400).json({ error: 'Latitude and Longitude are required' });
    }

    if (!process.env.GOOGLE_MAPS_API_KEY) {
      // Mock response if API key is not set
      return res.json({
        hospitals: [
          {
            name: "Rural Government Hospital (Mock)",
            address: "Main Village Road, Block 4",
            distance: "2.5 km",
            link: `https://www.google.com/maps/search/hospital/@${lat},${lng},14z`
          },
          {
            name: "Community Health Center (Mock)",
            address: "Near Panchayat Bhawan",
            distance: "4.1 km",
            link: `https://www.google.com/maps/search/hospital/@${lat},${lng},14z`
          }
        ]
      });
    }

    // Call Google Maps Places API (Nearby Search)
    const googleMapsUrl = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=5000&type=hospital&key=${process.env.GOOGLE_MAPS_API_KEY}`;

    const response = await axios.get(googleMapsUrl);

    if (response.data.status !== 'OK' && response.data.status !== 'ZERO_RESULTS') {
      throw new Error('Google Maps API Error: ' + response.data.status);
    }

    const hospitals = response.data.results.slice(0, 3).map(place => ({
      name: place.name,
      address: place.vicinity,
      distance: "See Map", // To get exact distance we'd need Distance Matrix API, keeping it simple for hackathon
      link: `https://www.google.com/maps/search/?api=1&query=${place.geometry.location.lat},${place.geometry.location.lng}&query_place_id=${place.place_id}`
    }));

    res.json({ hospitals });

  } catch (error) {
    console.error('Emergency API Error:', error);
    res.status(500).json({ error: 'Failed to fetch nearby hospitals' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Backend server running on port ${port}`);
});
