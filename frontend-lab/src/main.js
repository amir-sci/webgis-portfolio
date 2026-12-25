import "./style.css";


// ==================================================
// 1. Initial Data
// ==================================================

const initialStations = [

    {
        id: "st-101",
        name: "El Goli",
        longitude: 46.3687,
        latitude: 38.0105,
        availableBikes: 12,
        isActive: true
    },

    {
        id: "st-102",
        name: "Valiasr",
        longitude: 46.2919,
        latitude: 38.0800,
        availableBikes: 0,
        isActive: true
    },

    {
        id: "st-103",
        name: "University",
        longitude: 46.2500,
        latitude: 38.0600,
        availableBikes: 8,
        isActive: false
    },

    {
        id: "st-104",
        name: "Airport",
        longitude: 46.2350,
        latitude: 38.1330,
        availableBikes: 17,
        isActive: true
    }

];


// ==================================================
// 2. Application State
// ==================================================

let stations = initialStations.map(station => ({
    ...station
}));


// ==================================================
// 3. DOM Elements
// ==================================================

const stationForm =
    document.querySelector("#station-form");

const stationTableBody =
    document.querySelector("#station-table-body");

const searchInput =
    document.querySelector("#search-input");

const statusFilter =
    document.querySelector("#status-filter");

const emptyState =
    document.querySelector("#empty-state");

const formMessage =
    document.querySelector("#form-message");

const stationCount =
    document.querySelector("#station-count");

const activeCount =
    document.querySelector("#active-count");

const bicycleTotal =
    document.querySelector("#bicycle-total");


const requiredElements = [

    stationForm,
    stationTableBody,
    searchInput,
    statusFilter,
    emptyState,
    formMessage,
    stationCount,
    activeCount,
    bicycleTotal

];


if (requiredElements.some(element => element === null)) {

    throw new Error(
        "Required DOM elements were not found."
    );

}


// ==================================================
// 4. Utility: Show Message
// ==================================================

function setMessage(message) {

    formMessage.textContent = message;

}


// ==================================================
// 5. Utility: Create Table Cell
// ==================================================

function createCell(value) {

    const cell = document.createElement("td");

    cell.textContent = String(value);

    return cell;

}


// ==================================================
// 6. Create Status Badge
// ==================================================

function createStatusBadge(isActive) {

    const badge = document.createElement("span");

    badge.classList.add("status-badge");

    if (isActive) {

        badge.classList.add("status-active");

        badge.textContent = "Active";

    } else {

        badge.classList.add("status-inactive");

        badge.textContent = "Inactive";

    }

    return badge;

}


// ==================================================
// 7. Create Station Table Row
// ==================================================

function createStationRow(station) {

    const row = document.createElement("tr");

    row.dataset.stationId = station.id;


    // Station Name

    const nameCell = createCell(station.name);


    // Coordinates

    const coordinates = [

        station.latitude.toFixed(4),

        station.longitude.toFixed(4)

    ].join(", ");


    const coordinatesCell = createCell(coordinates);


    // Available Bicycles

    const bicyclesCell = createCell(
        station.availableBikes
    );


    // Status

    const statusCell = document.createElement("td");

    statusCell.append(
        createStatusBadge(station.isActive)
    );


    // Actions

    const actionCell = document.createElement("td");

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";

    deleteButton.className = "delete-button";

    deleteButton.dataset.action = "delete";

    deleteButton.textContent = "Delete";

    deleteButton.setAttribute(
        "aria-label",
        `Delete ${station.name}`
    );


    actionCell.append(deleteButton);


    // Append All Cells

    row.append(

        nameCell,

        coordinatesCell,

        bicyclesCell,

        statusCell,

        actionCell

    );

    return row;

}


// ==================================================
// 8. Filter Stations
// ==================================================

function getFilteredStations() {

    const query = searchInput.value
        .trim()
        .toLocaleLowerCase();

    const selectedStatus = statusFilter.value;


    return stations.filter(station => {

        const matchesSearch = station.name
            .toLocaleLowerCase()
            .includes(query);


        const matchesStatus =

            selectedStatus === "all" ||

            (
                selectedStatus === "active" &&
                station.isActive
            ) ||

            (
                selectedStatus === "inactive" &&
                !station.isActive
            );


        return matchesSearch && matchesStatus;

    });

}


// ==================================================
// 9. Render Stations
// ==================================================

function renderStations() {

    const visibleStations = getFilteredStations();


    const fragment = document.createDocumentFragment();


    visibleStations.forEach(station => {

        const row = createStationRow(station);

        fragment.append(row);

    });


    stationTableBody.replaceChildren(fragment);


    emptyState.hidden = visibleStations.length > 0;


    updateStatistics();

}


// ==================================================
// 10. Update Statistics
// ==================================================

function updateStatistics() {

    const total = stations.length;


    const active = stations.filter(
        station => station.isActive
    ).length;


    const bicycles = stations.reduce(

        (sum, station) => {

            return sum + station.availableBikes;

        },

        0

    );


    stationCount.textContent = String(total);

    activeCount.textContent = String(active);

    bicycleTotal.textContent = String(bicycles);

}


// ==================================================
// 11. Validate Numeric Input
// ==================================================

function parseNumber(

    value,

    label,

    min,

    max,

    integer = false

) {

    if (

        typeof value !== "string" ||

        value.trim() === ""

    ) {

        return {

            valid: false,

            error: `${label} is required.`

        };

    }


    const number = Number(value);


    if (!Number.isFinite(number)) {

        return {

            valid: false,

            error: `${label} must be a finite number.`

        };

    }


    if (number < min || number > max) {

        return {

            valid: false,

            error: `${label} is outside the allowed range.`

        };

    }


    if (integer && !Number.isInteger(number)) {

        return {

            valid: false,

            error: `${label} must be an integer.`

        };

    }


    return {

        valid: true,

        value: number

    };

}


// ==================================================
// 12. Add New Station
// ==================================================

stationForm.addEventListener("submit", event => {

    event.preventDefault();

    setMessage("");


    const formData = new FormData(stationForm);


    const name = String(

        formData.get("name") ?? ""

    ).trim();


    const rawLongitude = formData.get("longitude");

    const rawLatitude = formData.get("latitude");

    const rawBikes = formData.get("bikes");


    // Validate Name

    if (name.length < 2) {

        setMessage(
            "Station name must contain at least 2 characters."
        );

        return;

    }


    // Validate Coordinates

    const longitude = parseNumber(

        rawLongitude,

        "Longitude",

        -180,

        180

    );


    const latitude = parseNumber(

        rawLatitude,

        "Latitude",

        -90,

        90

    );


    const bicycles = parseNumber(

        rawBikes,

        "Bicycles",

        0,

        Number.MAX_SAFE_INTEGER,

        true

    );


    // Collect Validation Errors

    const errors = [

        longitude,

        latitude,

        bicycles

    ]

        .filter(result => !result.valid)

        .map(result => result.error);


    if (errors.length > 0) {

        setMessage(errors.join(" "));

        return;

    }


    // Create New Station

    const newStation = {

        id: crypto.randomUUID(),

        name,

        longitude: longitude.value,

        latitude: latitude.value,

        availableBikes: bicycles.value,

        isActive: formData.has("isActive")

    };


    // Update Application State

    stations = [

        ...stations,

        newStation

    ];


    // Reset Form

    stationForm.reset();


    setMessage(
        "Station successfully added."
    );


    // Update Interface

    renderStations();

});


// ==================================================
// 13. Search Event
// ==================================================

searchInput.addEventListener("input", () => {

    renderStations();

});


// ==================================================
// 14. Filter Event
// ==================================================

statusFilter.addEventListener("change", () => {

    renderStations();

});


// ==================================================
// 15. Event Delegation: Delete Station
// ==================================================

stationTableBody.addEventListener("click", event => {


    if (!(event.target instanceof Element)) {

        return;

    }


    const deleteButton = event.target.closest(

        'button[data-action="delete"]'

    );


    if (

        !deleteButton ||

        !stationTableBody.contains(deleteButton)

    ) {

        return;

    }


    const row = deleteButton.closest(

        "tr[data-station-id]"

    );


    const stationId = row?.dataset.stationId;


    if (!stationId) {

        return;

    }


    const station = stations.find(

        item => item.id === stationId

    );


    // Remove Station

    stations = stations.filter(

        item => item.id !== stationId

    );


    setMessage(

        `${station?.name ?? "Station"} deleted.`

    );


    // Update Interface

    renderStations();

});


// ==================================================
// 16. Clear Messages During Input
// ==================================================

stationForm.addEventListener("input", () => {

    setMessage("");

});


// ==================================================
// 17. Initial Rendering
// ==================================================

renderStations();