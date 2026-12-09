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
         
