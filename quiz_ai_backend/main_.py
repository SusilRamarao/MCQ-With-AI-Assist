from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
import os
from openai import OpenAI

from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

app = FastAPI()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for dev only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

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

    Explain clearly and concisely.
    If user selected wrong, explain why it is wrong.
    Give intuitive understanding.
    """

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "user", "content": prompt}
        ]
    )

    return {"answer": response.choices[0].message.content}