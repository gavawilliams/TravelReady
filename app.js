lookconst app = document.getElementById("app");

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

    app.innerHTML = `
        <div class="card">

            <h2>House Departure</h2>

            <p>Test Screen Working</p>

            <button onclick="showHome()">
                Back
            </button>

        </div>
    `;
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
