from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
import os
import google.generativeai as genai

from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Gemini setup
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-3.1-flash-lite-preview")

class Query(BaseModel):
    question: str
    options: list[str]
    correct_answer: str
    explanation: str
    user_selected: str | None = None
    user_query: str | None = None


@app.post("/ask-ai")
async def ask_ai(query: Query):
    prompt = f"""
    Question: {query.question}
    Options: {query.options}
    Correct Answer: {query.correct_answer}
    User Selected: {query.user_selected}
    Explanation: {query.explanation}

    User Question: {query.user_query}

    Explain clearly.
    If the user selected wrong, explain why.
    Keep it simple and helpful.
    """

    try:
        response = model.generate_content(prompt)
        return {"answer": response.text}

    except Exception as e:
        return {"answer": f"Error: {str(e)}"}