from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import types
from embedding import retrieve_chunks
import os
from dotenv import load_dotenv

load_dotenv()
app = FastAPI()

# Allow CORS (so Next.js can talk to it)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/chat")
async def chat(request: Request):
    data = await request.json()
    query = data.get("query")

    if not query:
        return {"error": "Missing query"}

    context = retrieve_chunks(query)
    context_text = "\n".join(context)
    client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
    prompt = f"""You are Hari Krishnan's AI assistant.You should give information about hari using the following context to answer accurately and politely:
            context: {context_text}
            User: {query}"""
    response=client.models.generate_content(
        model="gemini-2.5-flash",
        config=types.GenerateContentConfig(
            system_instruction="You are a chatbot who is designed to speak on behalf of Hari about his personal content."
        ),
        contents=prompt
    )
    answer = response.text.strip()

    return {"answer": answer}
