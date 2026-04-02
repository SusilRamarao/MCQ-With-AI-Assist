# MCQ-With-AI-Assist

A simple MCQ quiz app with an AI-powered helper assistant.

---

## Features

- Multiple-choice quizzes on various topics
- Easily add new question decks
- AI assistant powered by Google Gemini for explanations and help

---

## 1. Adding a New Deck of Questions

To add more topics/questions, create a JSON file in the following format (e.g., `test.json`):

```json
[
  {
    "id": 1,
    "type": "mcq",
    "question": "What are the key features of C++?",
    "options": [
      "Garbage collection and runtime reflection",
      "Object-oriented programming, templates, STL, and dynamic memory management",
      "Pure procedural programming only",
      "Automatic memory management without destructors"
    ],
    "answer": 1,
    "explanation": "C++ supports object-oriented programming, dynamic memory management, templates, exception handling, and the Standard Template Library (STL)."
  },
  {
    "id": 2,
    "type": "mcq",
    "question": "What is encapsulation in C++?",
    "options": [
      "Bundling data and methods into a class while restricting direct access",
      "Allowing unlimited access to class members",
      "Automatic memory deallocation",
      "Function overloading mechanism"
    ],
    "answer": 0,
    "explanation": "Encapsulation bundles data and methods into a class and restricts direct access using access specifiers."
  }
]
```

1. Add your JSON file to the `topics/` directory.
2. Update `topics/index.json` to include your new deck with a proper title.

---

## 2. Setting Up the AI Assistant

1. Generate an API key from [Google Gemini](https://ai.google.com/gemini).
2. Add your API key to the `quiz_ai_backend/.env` file as follows:

   ```
   GEMINI_API_KEY=your_api_key_here
   ```

*Currently, the app supports Google Gemini as the AI assistant.*

---

## 3. Running the App

1. **Backend Setup:**
   - Navigate to `quiz_ai_backend/`.
   - Install dependencies:
     ```
     pip install -r requirements.txt
     ```
   - Start the backend server:
     ```
     uvicorn main:app --reload
     ```

2. **Frontend Setup:**
   - Move to the project root directory.
   - Start a simple HTTP server:
     ```
     python -m http.server 5500
     ```
   - Open your browser and go to [http://localhost:5500](http://localhost:5500).

---

## Contributing

Feel free to submit issues or pull requests to improve the app!

---

## License

MIT License