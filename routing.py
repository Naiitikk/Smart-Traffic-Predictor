CITY = {"lat": 28.6139, "lon": 77.2090}

def calculate_route(start, end, mode):
    return {
        "start": start,
        "end": end,
        "mode": mode,
        "eta": 18 if mode == "normal" else 9,
        "distance_km": 10.2,
        "steps": [
            "Start moving north",
            "Turn right after 500m",
            "Continue straight for 3km",
            "Reach destination"
        ],
        "polyline": [
            [CITY["lat"], CITY["lon"]],
            [CITY["lat"] + 0.01, CITY["lon"] + 0.01]
        ]
    }


def get_nearby_services(lat, lon, type_):
    demo = {
        "hospital": [{"name": "City Hospital", "lat": lat+0.001, "lon": lon+0.002}],
        "police": [{"name": "Police Station", "lat": lat-0.001, "lon": lon+0.003}],
        "fire": [{"name": "Fire Station", "lat": lat+0.002, "lon": lon-0.002}]
    }
    return demo.get(type_, [])


def find_parking(lat, lon):
    return [
        {"name": "Mall Parking", "lat": lat+0.001, "lon": lon+0.001, "available": 30},
        {"name": "Public Parking", "lat": lat-0.001, "lon": lon+0.002, "available": 12},
    ]


def get_crime_zones():
    return [
        {"lat": CITY["lat"]+0.004, "lon": CITY["lon"]+0.003, "radius": 350},
        {"lat": CITY["lat"]-0.004, "lon": CITY["lon"]+0.004, "radius": 250}
    ]
