from groq import Groq
from config import GROQ_API_KEY

client = Groq(api_key=GROQ_API_KEY)


def ask_groq(prompt):

    response = client.chat.completions.create(

        model="llama-3.3-70b-versatile",

        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],

        temperature=0.7,
        max_tokens=1024

    )

    return response.choices[0].message.content


def summarize_responses(groq, gemini, huggingface):

    prompt = f"""
You are an expert AI assistant.

Below are answers from three AI models.

Create ONE final answer.

Rules:

- Remove duplicate information.
- Keep the best explanation.
- Combine the strengths of all responses.
- Do NOT mention Groq, Gemini or Hugging Face.
- Return only the final answer.

Groq:
{groq}

Gemini:
{gemini}

Hugging Face:
{huggingface}
"""

    response = client.chat.completions.create(

        model="llama-3.3-70b-versatile",

        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],

        temperature=0.3,
        max_tokens=1200

    )

    return response.choices[0].message.content