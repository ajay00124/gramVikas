from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
import os
from dotenv import load_dotenv
import json
import base64

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyAcw2TQhv0zQk9utBrxzfkIUKAgtcktdoU")
genai.configure(api_key=GEMINI_API_KEY)

app = FastAPI(title="Gramvikash ML Service", version="1.0.0")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HealthResponse(BaseModel):
    status: str

@app.get("/health", response_model=HealthResponse)
def health_check():
    return {"status": "ML Service is running"}

# Models to try in order — prefer the most recent reliable models available for this key
MODELS_TO_TRY = [
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
]

PROMPT = """You are an expert agricultural botanist and plant pathologist. Carefully analyze this crop/plant image and provide a detailed diagnosis strictly in JSON format with no markdown or extra text:
{
  "disease": "Name of the detected disease or condition, or 'Healthy Crop' if no disease found",
  "confidence": "Your confidence as a percentage (e.g., '94.2%')",
  "treatment": "Clear, practical treatment advice in 2-3 sentences covering both organic and chemical options where applicable."
}
Only return the JSON object, nothing else. Be specific and accurate."""

@app.post("/predict")
async def predict_disease(file: UploadFile = File(...)):
    """
    Endpoint for predicting crop disease using Gemini Vision.
    Tries multiple models in sequence if quota is exceeded.
    """
    try:
        contents = await file.read()

        if not contents:
            return {
                "disease": "Error",
                "confidence": "0%",
                "treatment": "No image data received. Please try again.",
                "model": "Error"
            }

        # Determine mime type
        mime_type = file.content_type or "image/jpeg"
        if mime_type not in ["image/jpeg", "image/png", "image/webp", "image/gif"]:
            mime_type = "image/jpeg"

        image_part = {
            "mime_type": mime_type,
            "data": contents
        }

        print(f"Sending image ({len(contents)} bytes, {mime_type}) to Gemini for analysis...")

        last_error = None
        response_text = None

        # Try each model until one works
        for model_name in MODELS_TO_TRY:
            try:
                print(f"Trying model: {model_name}")
                model = genai.GenerativeModel(model_name)
                response = model.generate_content([PROMPT, image_part])
                response_text = response.text.strip()
                print(f"Success with {model_name}. Response: {response_text[:200]}")
                break  # Success — stop trying other models
            except Exception as model_err:
                err_str = str(model_err)
                print(f"Model {model_name} failed: {err_str[:150]}")
                last_error = model_err
                # Retry on quota, availability, or model-not-found (404) errors
                if any(code in err_str for code in ["429", "503", "404"]) or \
                   any(kw in err_str.lower() for kw in ["quota", "unavailable", "not found", "deprecated"]):
                    continue
                else:
                    raise model_err  # Other errors — propagate immediately

        if response_text is None:
            raise Exception(f"All models exhausted. Last error: {last_error}")

        # Clean up any markdown formatting if present
        if "```" in response_text:
            response_text = response_text.replace('```json', '').replace('```', '').strip()

        parsed_data = json.loads(response_text)

        return {
            "disease": parsed_data.get("disease", "Unknown"),
            "confidence": parsed_data.get("confidence", "N/A"),
            "treatment": parsed_data.get("treatment", "N/A"),
            "model": "Gemini Vision AI"
        }

    except json.JSONDecodeError as e:
        print(f"JSON parse error: {e}. Raw text was: {response_text if 'response_text' in locals() else 'N/A'}")
        # Return raw text as treatment if JSON fails
        return {
            "disease": "Analysis Result",
            "confidence": "See details",
            "treatment": response_text if 'response_text' in locals() and response_text else "Failed to parse AI response.",
            "model": "Gemini Vision AI"
        }
    except Exception as e:
        err_msg = str(e)
        print(f"Error in /predict: {err_msg}")

        # User-friendly error messages
        if "429" in err_msg or "quota" in err_msg.lower():
            friendly = "AI analysis service is temporarily busy. Please wait a minute and try again."
        elif "image" in err_msg.lower() or "mime" in err_msg.lower():
            friendly = "Could not process this image format. Please try a JPEG or PNG photo of the crop."
        else:
            friendly = f"Analysis failed: {err_msg[:200]}"

        return {
            "disease": "Analysis Error",
            "confidence": "0%",
            "treatment": friendly,
            "model": "Error"
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
