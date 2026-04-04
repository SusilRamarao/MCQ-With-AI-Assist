let questions = [];
let timeLeft = 0;
let timer = null;

const quizForm = document.getElementById("quizForm");
const timerEl = document.getElementById("timer");
const submitBtn = document.getElementById("submitBtn");
const resultEl = document.getElementById("result");

const topicId = localStorage.getItem("currentTopic");
const topicFile = localStorage.getItem("currentTopicFile");

if (!topicId || !topicFile) {
  alert("No topic selected");
  window.location.href = "index.html";
}

const topicTitleEl = document.getElementById("topicTitle");
const topicTitle = localStorage.getItem("currentTopicTitle");

if (topicTitleEl && topicTitle) {
  topicTitleEl.textContent = topicTitle;
}


/* Load config and topic, then start quiz */
Promise.all([
  fetch("config.json").then(r => r.json()),
  fetch(`topics/${topicFile}`).then(r => r.json())
])
.then(([config, topicQuestions]) => {
  timeLeft = config.timeLimitSeconds;
  questions = topicQuestions;

  renderQuestions();
  submitBtn.hidden = false;
  startTimer();
})
.catch(err => {
  console.error(err);
  alert("Failed to load quiz data");
});

/* Timer */
function startTimer() {
  updateTimer();
  timer = setInterval(() => {
    timeLeft--;
    updateTimer();

    if (timeLeft <= 0) {
      clearInterval(timer);
      evaluate();
    }
  }, 1000);
}

function updateTimer() {
  const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");
  timerEl.textContent = `Time: ${m}:${s}`;
}

/* Render questions */
function renderQuestions() {
  quizForm.innerHTML = "";
  resultEl.innerHTML = "";

  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "card bg-dark text-light mb-4 shadow-sm";

    div.innerHTML = `
      <div class="card-body">
        <h5 class="card-title">Q${i + 1}</h5>
        <p class="card-text">${q.question}</p>
      </div>
    `;

    if (q.code) {
      const codeBlock = document.createElement("pre");
      codeBlock.className = "code mt-2";
      codeBlock.textContent = q.code;
      div.querySelector(".card-body").appendChild(codeBlock);
    }

    q.options.forEach((opt, idx) => {
      div.querySelector(".card-body").innerHTML += `
        <div class="form-check">
          <input class="form-check-input" type="radio"
            name="q${i}" value="${idx}" id="q${i}_${idx}">
          <label class="form-check-label" for="q${i}_${idx}">
            ${opt}
          </label>
        </div>
      `;
    });

    quizForm.appendChild(div);
  });
}

function toggleAIBox(i) {
  const box = document.getElementById(`aiBox${i}`);
  box.style.display = box.style.display === "none" ? "block" : "none";
}

async function askAI(i, presetQuery = null) {
  const q = questions[i];

  const selected = document.querySelector(`input[name="q${i}"]:checked`);
  const userAnswer = selected ? Number(selected.value) : null;

  const userQuery = presetQuery || document.getElementById(`aiInput${i}`).value;

  const responseBox = document.getElementById(`aiResponse${i}`);
  responseBox.style.display = "block";
  responseBox.innerHTML = "Thinking...";

  try {
    const res = await fetch("http://127.0.0.1:8000/ask-ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        question: q.question,
        options: q.options,
        correct_answer: q.options[q.answer],
        explanation: q.explanation || "",
        user_selected: userAnswer !== null ? q.options[userAnswer] : null,
        user_query: userQuery
      })
    });

    const data = await res.json();
    // Format the AI response: split by double newlines or single newlines, wrap in <p> tags
    let formatted = data.answer
      ? data.answer
          .split(/\n{2,}/) // split by double newlines (paragraphs)
          .map(paragraph => paragraph.trim())
          .filter(Boolean)
          .map(paragraph =>
            paragraph
              .split(/\n/) // split by single newlines (line breaks)
              .map(line => line.trim())
              .filter(Boolean)
              .map(line => `<p>${line}</p>`)
              .join("")
          )
          .join("")
      : "";
    responseBox.innerHTML = formatted || "No response.";

  } catch (err) {
    responseBox.innerHTML = "Error connecting to AI.";
    console.error(err);
  }
}

/* Submit */
submitBtn.onclick = () => {
  clearInterval(timer);
  evaluate();
};

/* Evaluation */

function evaluate() {
  let score = 0;

  questions.forEach((q, i) => {
    const questionDiv = quizForm.children[i];
    const body = questionDiv.querySelector(".card-body");

    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    const userAnswer = selected ? Number(selected.value) : null;

    const resultDiv = document.createElement("div");

    if (userAnswer === q.answer) {
      score++;
      resultDiv.className = "alert alert-success mt-3";
      resultDiv.innerHTML = "Correct";
    } else {
      resultDiv.className = "alert alert-danger mt-3";
      resultDiv.innerHTML = `
         Wrong<br>
        <b>Your answer:</b> ${
          userAnswer !== null ? q.options[userAnswer] : "Not answered"
        }<br>
        <b>Correct answer:</b> ${q.options[q.answer]}
      `;
    }

    body.appendChild(resultDiv);

    // Explanation
    if (q.explanation) {
      const exp = document.createElement("div");
      exp.className = "alert alert-info mt-2";
      exp.innerHTML = `<b>Explanation:</b> ${q.explanation}`;
      body.appendChild(exp);
    }

    // ✅ AI Section (CORRECT WAY)
    const aiDiv = document.createElement("div");
    aiDiv.className = "mt-3";

    aiDiv.innerHTML = `
      <button type="button" class="btn btn-outline-info btn-sm"
        onclick="toggleAIBox(${i})">
        Ask AI
      </button>

      <div id="aiBox${i}" class="mt-2" style="display:none;">
        <input
          type="text"
          id="aiInput${i}"
          class="form-control mb-2"
          placeholder="Ask something..."
        />

        <div class="d-flex gap-2 mb-2">
          <button type="button" class="btn btn-sm btn-secondary"
            onclick="askAI(${i}, 'Explain this concept simply')">
            Explain
          </button>

          <button type="button" class="btn btn-sm btn-secondary"
            onclick="askAI(${i}, 'Why is my answer wrong?')">
            Why wrong?
          </button>
        </div>

        <div id="aiResponse${i}" class="alert alert-dark mt-2" style="display:none;"></div>
      </div>
    `;

    body.appendChild(aiDiv);
  });

  resultEl.innerHTML = `
    <div class="alert alert-primary">
      <b>Score:</b> ${score} / ${questions.length}
    </div>
  `;

  submitBtn.disabled = true;

  const previous = localStorage.getItem(`score_${topicId}`);
  if (!previous || score > Number(previous.split("/")[0])) {
    localStorage.setItem(
      `score_${topicId}`,
      `${score}/${questions.length}`
    );
  }

  document.querySelectorAll("input[type=radio]").forEach(r => {
    r.disabled = true;
  });
}
