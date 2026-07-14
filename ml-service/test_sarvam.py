import requests
import json

url = "https://api.sarvam.ai/v1/models"
headers = {
    "api-subscription-key": "sk_lslkdcur_GEARdYYvl62SAVS8VMes8UBg"
}

try:
    response = requests.get(url, headers=headers)
    with open("sarvam_models.json", "w", encoding="utf-8") as f:
        json.dump(response.json(), f, indent=2)
except Exception as e:
    print("Error:", e)
