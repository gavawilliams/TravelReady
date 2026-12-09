const app = document.getElementById("app");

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

function showHouse() {

    const tasks = state.houseDeparture;

    let html = `
        <div class="card">

            <h2>🏠 House Departure</h2>
    `;

    tasks.forEach((task, index) => {

        html += `
            <div style="margin-bottom:12px">

                <input
                    type="checkbox"
                    ${task.done ? "checked" : ""}
                    onchange="toggleTask(${index})">

                ${task.text}

                <button onclick="editTask(${index})">
                    ✏️
                </button>

                <button onclick="deleteTask(${index})">
                    🗑
                </button>

            </div>
        `;
    });

    html += `

        <button onclick="addTask()">
            Add Task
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
