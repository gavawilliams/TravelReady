const state = JSON.parse(
    localStorage.getItem("travelReady")
) || {
    trips:[
        {
            name:"Japan 2027",
            categories:[
                {
                    name:"Documents",
                    items:["Passport","Visa"]
                }
            ]
        }
    ]
};

function save(){
    localStorage.setItem(
        "travelReady",
        JSON.stringify(state)
    );
}

function showHome(){

    app.innerHTML = `
        <div class="card">
            <button onclick="showHouse()">
                House Departure
            </button>

            <button onclick="showTrips()">
                Packing Lists
            </button>

            <button onclick="showShopping()">
                Shopping Lists
            </button>

            <button onclick="showTemplates()">
                Templates
            </button>
        </div>
    `;
}

function showTrips(){

    let html = `
    <div class="card">
    <h2>Packing Lists</h2>
    `;

    state.trips.forEach((trip,i)=>{

        html += `
        <button onclick="openTrip(${i})">
            ${trip.name}
        </button>`;
    });

    html += `
        <button onclick="addTrip()">
            + New Trip
        </button>
    </div>`;

    app.innerHTML = html;
}

function addTrip(){

    let name = prompt("Trip Name");

    if(!name) return;

    state.trips.push({
        name:name,
        categories:[]
    });

    save();
    showTrips();
}

function openTrip(index){

    const trip = state.trips[index];

    let html = `
    <div class='card'>
    <h2>${trip.name}</h2>
    `;

    trip.categories.forEach(cat=>{

        html += `
        <div>
            <h3>${cat.name}</h3>
        </div>`;
    });

    html += `
    </div>
    `;

    app.innerHTML = html;
}

function showHouse(){

    app.innerHTML = `
    <div class="card">
        <h2>House Departure</h2>

        <label>
            <input type="checkbox">
            Lock Front Door
        </label><br>

        <label>
            <input type="checkbox">
            Turn Off Oven
        </label><br>

        <label>
            <input type="checkbox">
            Set Alarm
        </label>
    </div>`;
}

function showShopping(){

    app.innerHTML = `
    <div class="card">
    <h2>Shopping Lists</h2>
    </div>`;
}

function showTemplates(){

    app.innerHTML = `
    <div class="card">
      <h2>Templates</h2>

      International Travel<br>
      Business Trip<br>
      Beach Holiday

    </div>`;
}

showHome();

if('serviceWorker' in navigator){
    navigator.serviceWorker.register(
        'service-worker.js'
    );
}
