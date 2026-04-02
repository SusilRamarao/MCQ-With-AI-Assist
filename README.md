A simple MCQ quiz app with AI helper assistant.

#1. Adding new deck of questions in the app.
To add more topics question you can add in a specific json format
For Example test.json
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
  },
]

Then add the json in topics/index.json, with a proper title.

Now you added your deck of questions to the app.

#2. Now to make the AI assistant work, first generate api key from google gemini and add it in the quiz_ai_backend/.env file.
At present I have made it work for google gemini assistant only.

#3 RUN APP
run requirements.txt inside quiz_ai_backend then inside the folder run `uvicorn main:app --reload`
Then move to the previous folder and run `python -m http.server 5500`

