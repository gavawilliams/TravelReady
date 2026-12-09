const app = document.getElementById("app");

app.innerHTML = `
<div class="card">
    <h2>Travel Ready</h2>

    <button id="houseBtn">
        🏠 House Departure
    </button>
</div>
`;

document
    .getElementById("houseBtn")
    .addEventListener("click", () => {

        app.innerHTML = `
            <div class="card">
                <h2>House Departure</h2>

                <p>Success!</p>
            </div>
        `;
    });
