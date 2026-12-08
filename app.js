const app = document.getElementById("app");

const state = JSON.parse(
    localStorage.getItem("travelReady")
) || {
    houseDeparture: [
        { text: "Lock Front Door", done: false },
        { text: "Turn Off Oven", done: false },
        { text: "Set Alarm", done: false }
    ],
    trips: [],
    shoppingLists: []
};

function save() {
    localStorage.setItem(
        "travelReady",
        JSON.stringify(state)
    );
}

function showHome() {

    app.innerHTML = `
        <div class="card">
            <h2>Travel Ready</h2>

            <button onclick="showHouse()">
                🏠 House Departure
            </button>

            <button onclick="showTrips()">
                🧳 Packing Lists
            </button>

            <button onclick="showShopping()">
                🛒 Shopping Lists
            </button>

            <button onclick="showTemplates()">
                📋 Templates
            </button>
        </div>
    `;
}

function showHouse() {

    const tasks = state.houseDeparture;

    const completed =
        tasks.filter(t => t.done).length;

    const percent =
        tasks.length === 0
            ? 0
            : Math.round(
                  (completed / tasks.length) * 100
              );

    let html = `
    <div class="card">

        <h2>🏠 House Departure</h2>

        <p>
            ${completed} of ${tasks.length}
            Complete
        </p>

        <div
          style="
            background:#ddd;
            height:12px;
            border-radius:20px;
            overflow:hidden;
            margin-bottom:16px;
          ">
            <div
              style="
                width:${percent}%;
                height:100%;
                background:#22c55e;
              ">
            </div>
        </div>
    `;

    tasks.forEach((task, index) => {

        html += `
        <div style="
             display:flex;
             align-items:center;
             gap:8px;
             margin-bottom:8px;">
             
            <input
                type="checkbox"
                ${task.done ? "checked" : ""}
                onchange="toggleTask(${index})">

            <span style="flex:1;">
                ${task.text}
            </span>

            <button
                onclick="editTask(${index})">
                ✏️
            </button>

            <button
                onclick="deleteTask(${index})">
                🗑
            </button>

        </div>
        `;
    });

    html += `

      <hr>

      <button onclick="addTask()">
          ➕ Add Task
      </button>

      <button onclick="clearChecks()">
          Clear Checks
      </button>

      <button onclick="showHome()">
          Back
      </button>

    </div>
    `;

    app.innerHTML = html;
}

function addTask() {

    const text = prompt(
        "New Task Name"
    );

    if (!text) return;

    state.houseDeparture.push({
        text: text,
        done: false
    });

    save();
    showHouse();
}

function editTask(index) {

    const current =
        state.houseDeparture[index];

    const updated = prompt(
        "Edit Task",
        current.text
    );

    if (!updated) return;

    current.text = updated;

    save();
    showHouse();
}

function deleteTask(index) {

    const confirmed = confirm(
        "Delete this task?"
    );

    if (!confirmed) return;

    state.houseDeparture.splice(
        index,
        1
    );

    save();
    showHouse();
}

function toggleTask(index) {

    state.houseDeparture[index].done =
        !state.houseDeparture[index].done;

    save();
    showHouse();
}

function clearChecks() {

    const confirmed = confirm(
        "Clear all checkbox selections?"
    );

    if (!confirmed) return;

    state.houseDeparture.forEach(
        task => task.done = false
    );

    save();
    showHouse();
}

function showTrips() {

    app.innerHTML = `
      <div class="card">
        <h2>🧳 Packing Lists</h2>
        <p>Coming next version</p>

        <button onclick="showHome()">
            Back
        </button>
      </div>
    `;
}

function showShopping() {

    app.innerHTML = `
      <div class="card">
        <h2>🛒 Shopping Lists</h2>
        <p>Coming next version</p>

        <button onclick="showHome()">
            Back
        </button>
      </div>
    `;
}

function showTemplates() {

    app.innerHTML = `
      <div class="card">
        <h2>📋 Templates</h2>
        <p>Coming next version</p>

        <button onclick="showHome()">
            Back
        </button>
      </div>
    `;
}

showHome();

if ("serviceWorker" in navigator) {

    navigator.serviceWorker.register(
        "service-worker.js"
    );
}
