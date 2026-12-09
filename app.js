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

            <button onclick="showComingSoon('Packing Lists')">
                🧳 Packing Lists
            </button>

            <button onclick="showComingSoon('Shopping Lists')">
                🛒 Shopping Lists
            </button>

            <button onclick="showComingSoon('Templates')">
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
        tasks.length > 0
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

            <p>${percent}% Complete</p>
    `;

    tasks.forEach((task, index) => {

        html += `
            <div style="
                display:flex;
                align-items:center;
                gap:8px;
                margin-bottom:10px;
            ">

                <input
                    type="checkbox"
                    ${task.done ? "checked" : ""}
                    onchange="toggleTask(${index})">

                <span style="
                    flex:1;
                    ${task.done
                        ? "text-decoration:line-through;color:#777;"
                        : ""}
                ">
                    ${task.text}
                </span>
        `;

        if (editMode) {

            html += `
                <button
                    style="width:auto;"
                    onclick="editTask(${index})">
                    ✏
                </button>

                <button
                    style="width:auto;"
                    onclick="deleteTask(${index})">
                    🗑
                </button>
            `;
        }

        html += `
            </div>
        `;
    });

    html += `

        <hr>

        <button onclick="addTask()">
            ➕ Add Task
        </button>

        <button onclick="toggleEditMode()">
            ${editMode
                ? "✅ Done Editing"
                : "✏ Edit Mode"}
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

function toggleEditMode() {

    editMode = !editMode;

    showHouse();
}

function addTask() {

    const task = prompt(
        "Enter task name"
    );

    if (!task) return;

    state.houseDeparture.push({
        text: task,
        done: false
    });

    save();

    showHouse();
}

function editTask(index) {

    const updated = prompt(
        "Edit task",
        state.houseDeparture[index].text
    );

    if (!updated) return;

    state.houseDeparture[index].text =
        updated;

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
        "Clear all checks?"
    );

    if (!confirmed) return;

    state.houseDeparture.forEach(
        task => {
            task.done = false;
        }
    );

    save();

    showHouse();
}

function showComingSoon(name) {

    app.innerHTML = `
        <div class="card">

            <h2>${name}</h2>

            <p>
                This module will be built next.
            </p>

            <button onclick="showHome()">
                ← Back
            </button>

        </div>
    `;
}

showHome();

if ("serviceWorker" in navigator) {

    navigator.serviceWorker
        .register("service-worker.js")
        .catch(error => {
            console.log(error);
        });
}
