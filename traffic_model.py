import random

def predict_traffic(hour):
    return random.randint(10, 40) if hour in [8,9,17,18] else random.randint(30, 60)

def predict_week_pattern(day):
    if day == "weekday":
        return {"rush": ["8-11 AM", "5-8 PM"], "level": "High"}
    return {"rush": ["11 AM - 2 PM", "7-9 PM"], "level": "Moderate"}

def get_aqi_and_visibility(lat, lon):
    return {
        "aqi": random.randint(50, 200),
        "visibility": random.choice([2000, 5000, 8000])
    }

def sync_arrival_plan(dest, members):
    return {
        "destination": dest,
        "members": len(members),
        "leave_in": 15
    }
