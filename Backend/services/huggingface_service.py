import requests
from config import HUGGINGFACE_API_KEY

API_URL = "https://router.huggingface.co/v1/chat/completions"

headers = {
    "Authorization": f"Bearer {HUGGINGFACE_API_KEY}",
    "Content-Type": "application/json"
}


def ask_huggingface(prompt):

    payload = {
        "model": "Qwen/Qwen3-32B",
        "messages": [
            {
                "role": "user",
                "content": prompt
            }
        ],
        "max_tokens": 500
    }

    response = requests.post(API_URL, headers=headers, json=payload)

    response.raise_for_status()

    data = response.json()

    return data["choices"][0]["message"]["content"]