const topicList = document.getElementById("topicList");

fetch("topics/index.json")
  .then(res => res.json())
  .then(topics => {
    topics.forEach(t => {
      const highScore =
        localStorage.getItem(`score_${t.id}`) || "Not attempted";

      const li = document.createElement("li");
      li.className =
  "list-group-item bg-dark text-light d-flex justify-content-between align-items-center py-3 mb-3 border border-secondary border-start border-4 rounded";



      li.innerHTML = `
        <div>
          <h5 class="mb-1">${t.title}</h5>
          <small class="text-secondary">
            High Score: ${highScore}
          </small>
        </div>

        <div>
          <button class="btn btn-success me-2"
            onclick="startQuiz('${t.id}', '${t.file}', '${t.title}')">
            Start
          </button>
          <button class="btn btn-outline-danger"
            onclick="resetScore('${t.id}')">
            Reset
          </button>
        </div>
      `;

      topicList.appendChild(li);
    });
  });


function startQuiz(topicId, file, title) {
  localStorage.setItem("currentTopic", topicId);
  localStorage.setItem("currentTopicFile", file);
  localStorage.setItem("currentTopicTitle", title);
  window.location.href = "quiz.html";
}

function resetScore(topicId) {
  localStorage.removeItem(`score_${topicId}`);
  location.reload();
}
