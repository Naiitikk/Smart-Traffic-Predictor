/* BACKEND URL */
const BACKEND = "http://localhost:8000";

/* MAP INIT */
let map = L.map('map').setView([28.6139, 77.2090], 13);
let activeRoute = null;
let crimeLayers = [];
let markers = [];

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19
}).addTo(map);

/* --- UTILITIES --- */
function clearMarkers() {
    markers.forEach(m => map.removeLayer(m));
    markers = [];
}
function clearCrimeZones() {
    crimeLayers.forEach(c => map.removeLayer(c));
    crimeLayers = [];
}
function clearRoute() {
    if (activeRoute) map.removeLayer(activeRoute);
}

/* --- ROUTE + EMERGENCY --- */
async function route(mode = "normal") {
    let start = document.getElementById("start").value;
    let end = document.getElementById("end").value;

    if (!start || !end) {
        alert("Please enter start and destination.");
        return;
    }

    let res = await fetch(`${BACKEND}/route?start=${start}&end=${end}&mode=${mode}`);
    let data = await res.json();

    clearRoute();

    activeRoute = L.polyline(data.polyline, {
        color: mode === "emergency" ? "#3b82f6" : "#22c55e",
        weight: 6
    }).addTo(map);

    map.fitBounds(activeRoute.getBounds());

    alert(`ETA: ${data.eta} minutes, Distance: ${data.distance_km} km`);
}

/* --- SMART PARKING --- */
async function parking() {
    clearMarkers();

    let c = map.getCenter();
    let res = await fetch(`${BACKEND}/parking?lat=${c.lat}&lon=${c.lng}`);
    let data = await res.json();

    if (data.length === 0) {
        alert("No parking spots found.");
        return;
    }

    data.forEach(p => {
        let marker = L.marker([p.lat, p.lon])
            .addTo(map)
            .bindPopup(`
                <b>${p.name}</b><br>
                Available Slots: ${p.available}
            `);
        markers.push(marker);
    });

    alert("Parking spots loaded on the map.");
}

/* --- SYNC ARRIVAL --- */
async function syncArrival() {
    let dest = document.getElementById("sync-destination").value;
    let members = document.getElementById("sync-members").value.split("\n");

    if (!dest || members.length === 0) {
        alert("Enter destination and at least one member.");
        return;
    }

    let res = await fetch(`${BACKEND}/sync`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination: dest, members })
    });

    let data = await res.json();
    alert(`All ${data.members} members should leave in ${data.leave_in} mins.`);
}

/* --- CRIME ZONES --- */
async function loadCrime() {
    clearCrimeZones();
    let res = await fetch(`${BACKEND}/crime-zones`);
    let data = await res.json();

    data.forEach(zone => {
        let circle = L.circle([zone.lat, zone.lon], {
            radius: zone.radius,
            color: "#ff1e1e",
            fillColor: "#ff5757",
            fillOpacity: 0.4
        }).addTo(map);

        crimeLayers.push(circle);
    });

    alert("Crime hotspots added to map!");
}

/* --- NEARBY EMERGENCY SERVICES --- */
async function nearby(type) {
    clearMarkers();

    let c = map.getCenter();

    let res = await fetch(`${BACKEND}/nearby?lat=${c.lat}&lon=${c.lng}&type=${type}`);
    let data = await res.json();

    if (data.length === 0) {
        alert(`No ${type} found nearby.`);
        return;
    }

    data.forEach(loc => {
        let marker = L.marker([loc.lat, loc.lon])
            .addTo(map)
            .bindPopup(`<b>${loc.name}</b><br>${type}`);
        markers.push(marker);
    });

    alert(`${type.charAt(0).toUpperCase() + type.slice(1)} locations shown.`);
}

/* --- MY LOCATION BUTTON --- */
document.getElementById("my-location-btn").onclick = () => {
    map.locate({ setView: true, maxZoom: 16 });
};

map.on("locationfound", e => {
    L.marker(e.latlng).addTo(map)
        .bindPopup("You are here").openPopup();
});
