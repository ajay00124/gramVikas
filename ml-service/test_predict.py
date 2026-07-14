import google.generativeai as genai
import os
import sys
from dotenv import load_dotenv

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyAcw2TQhv0zQk9utBrxzfkIUKAgtcktdoU")
genai.configure(api_key=GEMINI_API_KEY)

image_part = {
    "mime_type": "image/jpeg",
    "data": b'\xff\xd8\xff\xe0\x00\x10JFIF\x00\x01\x01\x00\x00\x01\x00\x01\x00\x00\xff\xdb\x00C\x00\x08\x06\x06\x07\x06\x05\x08\x07\x07\x07\t\t\x08\n\x0c\x14\r\x0c\x0b\x0b\x0c\x19\x12\x13\x0f\x14\x1d\x1a\x1f\x1e\x1d\x1a\x1c\x1c $.\' ",#\x1c\x1c(7),01444\x1f\'9=82<.342\xff\xc0\x00\x0b\x08\x00\x01\x00\x01\x01\x01\x11\x00\xff\xc4\x00\x1f\x00\x00\x01\x05\x01\x01\x01\x01\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x01\x02\x03\x04\x05\x06\x07\x08\t\n\x0b\xff\xda\x00\x08\x01\x01\x00\x00\x0f\x00\x7f\x00\xff\xd9'
}

with open("error.log", "w") as f:
    try:
        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(["What is this?", image_part])
        f.write(f"Success: {response.text}\n")
    except Exception as e:
        f.write(f"Error: {str(e)}\n")
        
    try:
        model2 = genai.GenerativeModel("gemini-2.0-flash")
        response2 = model2.generate_content(["What is this?", image_part])
        f.write(f"Success 2: {response2.text}\n")
    except Exception as e:
        f.write(f"Error 2: {str(e)}\n")
