const app = document.getElementById("app");

let editMode = false;

const state = JSON.parse(
    localStorage.getItem("travelReady")
) || {
    houseDeparture: [
        {
            text: "Lock Front Door",
            done: false
        },
        {
            text: "Turn Off Oven",
            done: false
        },
        {
            text: "Set Alarm",
            done: false
        }
    ]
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

            <button onclick="comingSoon()">
                🧳 Packing Lists
            </button>

            <button onclick="comingSoon()">
                🛒 Shopping Lists
            </button>

            <button onclick="comingSoon()">
                📋 Templates
            </button>

        </div>
    `;
}

function toggleEditMode() {
    editMode = !editMode;
    showHouse();
}

function showHouse() {

    const tasks = state.houseDeparture;

    const completed =
        tasks.filter(t => t.done).length;

    const percent =
        tasks.length
            ? Math.round(
                (completed / tasks.length) * 100
              )
            : 0;

    let html = `
        <div class="card">

            <h2>🏠 House Departure</h2>

            <p>
                ${completed} of ${tasks.length}
                Complete
            </p>

            <div style="
                background:#ddd;
                height:12px;
                border-radius:20px;
                overflow:hidden;
                margin-bottom:16px;
            ">
                <div style="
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
            margin-bottom:12px;
            padding:8px 0;
        ">

            <input
                type="checkbox"
                ${task.done ? "checked" : ""}
                onchange="toggleTask(${index})">

            <span style="
                flex:1;
                ${task.done
                    ? 'text-decoration:line-through;color:#777'
                    : ''}
            ">
                ${task.text}
            </span>
        `;

        if (editMode) {

            html += `
                <button
                    style="
                        width:auto;
                        padding:6px 10px;
                    "
                    onclick="editTask(${index})">
                    ✏
                </button>

                <button
                    style="
                        width:auto;
                        padding:6px 10px;
                    "
                    onclick="deleteTask(${index})">
                    🗑
                </button>
            `;
        }

        html += `</div>`;
    });

    html += `

        <hr>

        <button onclick="addTask()">
            ➕ Add Task
        </button>

        <button onclick="toggleEditMode()">
            ${editMode ? "✅ Done Editing" : "✏ Edit Mode"}
        </button>

        <button onclick="clearChecks()">
            🧹 Clear Checks
        </button>

        <button onclick="showHome()">
            ← Back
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

    const text = prompt(
        "Edit Task",
        state.houseDeparture[index].text
    );

    if (!text) return;

    state.houseDeparture[index].text =
        text;

    save();
    showHouse();
}

function deleteTask(index) {

    if (
        !confirm(
            "Delete this task?"
        )
    ) {
        return;
    }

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

    state.houseDeparture.forEach(
        task => task.done = false
    );

    save();
    showHouse();
}

function comingSoon() {

    app.innerHTML = `
        <div class="card">

            <h2>Coming Soon</h2>

            <p>
                This section will be added
                in the next version.
            </p>

            <button onclick="showHome()">
                Back
            </button>

        </div>
    `;
}

showHome();

if (
    "serviceWorker" in navigator
) {
    navigator.serviceWorker.register(
        "service-worker.js"
    );
}
