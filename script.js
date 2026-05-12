const STORAGE_KEY = "ai-founders-toolkit-feedback";
const form = document.getElementById("feedback-form");
const outputArea = document.getElementById("summary-output");

function loadEntries() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function renderSummary(entries) {
  outputArea.innerHTML = "";

  if (!entries || entries.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Enter the problem and feedback, then save to show the summary here.";
    outputArea.appendChild(empty);
    return;
  }

  entries.slice().reverse().forEach((entry) => {
    const record = document.createElement("article");
    record.className = "summary-card";

    const header = document.createElement("div");
    header.className = "summary-card-header";
    header.innerHTML = `
      <h3>Problem</h3>
      <p class="summary-date">${new Date(entry.createdAt).toLocaleString()}</p>
    `;

    const problemText = document.createElement("p");
    problemText.textContent = entry.problem;
    problemText.className = "summary-problem";

    const stakeholder1 = document.createElement("div");
    stakeholder1.className = "summary-section";
    stakeholder1.innerHTML = `
      <h4>Stakeholder 1</h4>
      <p><strong>Does this problem resonate with them?</strong><br>${entry.stakeholder1.resonate}</p>
      <p><strong>What aspects do they think matter most?</strong><br>${entry.stakeholder1.matter}</p>
      <p><strong>What questions or concerns come to mind?</strong><br>${entry.stakeholder1.questions}</p>
      <p><strong>What are you missing about this problem?</strong><br>${entry.stakeholder1.missing}</p>
    `;

    const stakeholder2 = document.createElement("div");
    stakeholder2.className = "summary-section";
    stakeholder2.innerHTML = `
      <h4>Stakeholder 2</h4>
      <p><strong>Does this problem resonate with them?</strong><br>${entry.stakeholder2.resonate}</p>
      <p><strong>What aspects do they think matter most?</strong><br>${entry.stakeholder2.matter}</p>
      <p><strong>What questions or concerns come to mind?</strong><br>${entry.stakeholder2.questions}</p>
      <p><strong>What are you missing about this problem?</strong><br>${entry.stakeholder2.missing}</p>
    `;

    record.appendChild(header);
    record.appendChild(problemText);
    record.appendChild(stakeholder1);
    record.appendChild(stakeholder2);
    outputArea.appendChild(record);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const problem = document.getElementById("problem").value.trim();
  const stakeholder1Resonate = document.getElementById("stakeholder1-resonate").value.trim();
  const stakeholder1Matter = document.getElementById("stakeholder1-matter").value.trim();
  const stakeholder1Questions = document.getElementById("stakeholder1-questions").value.trim();
  const stakeholder1Missing = document.getElementById("stakeholder1-missing").value.trim();
  const stakeholder2Resonate = document.getElementById("stakeholder2-resonate").value.trim();
  const stakeholder2Matter = document.getElementById("stakeholder2-matter").value.trim();
  const stakeholder2Questions = document.getElementById("stakeholder2-questions").value.trim();
  const stakeholder2Missing = document.getElementById("stakeholder2-missing").value.trim();

  if (
    !problem ||
    !stakeholder1Resonate ||
    !stakeholder1Matter ||
    !stakeholder1Questions ||
    !stakeholder1Missing ||
    !stakeholder2Resonate ||
    !stakeholder2Matter ||
    !stakeholder2Questions ||
    !stakeholder2Missing
  ) {
    return;
  }

  const entries = loadEntries();
  const entry = {
    problem,
    stakeholder1: {
      resonate: stakeholder1Resonate,
      matter: stakeholder1Matter,
      questions: stakeholder1Questions,
      missing: stakeholder1Missing,
    },
    stakeholder2: {
      resonate: stakeholder2Resonate,
      matter: stakeholder2Matter,
      questions: stakeholder2Questions,
      missing: stakeholder2Missing,
    },
    createdAt: new Date().toISOString(),
  };

  entries.push(entry);
  saveEntries(entries);
  renderSummary(entries);
  form.reset();
});

renderSummary(loadEntries());
