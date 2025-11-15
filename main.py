from flask import Flask, request, jsonify
from flask_cors import CORS
from routing import calculate_route, get_nearby_services, find_parking, get_crime_zones
from traffic_model import (
    predict_traffic,
    predict_week_pattern,
    get_aqi_and_visibility,
    sync_arrival_plan
)

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return jsonify({"status": "Backend Running"})


@app.route("/route")
def route():
    start = request.args.get("start")
    end = request.args.get("end")
    mode = request.args.get("mode", "normal")
    return jsonify(calculate_route(start, end, mode))


@app.route("/predict")
def predict():
    hour = int(request.args.get("hour"))
    return jsonify({"hour": hour, "speed": predict_traffic(hour)})


@app.route("/traffic-pattern")
def traffic_pattern():
    day = request.args.get("day")
    return jsonify(predict_week_pattern(day))


@app.route("/aqi")
def aqi():
    lat = float(request.args.get("lat"))
    lon = float(request.args.get("lon"))
    return jsonify(get_aqi_and_visibility(lat, lon))


@app.route("/nearby")
def nearby():
    lat = float(request.args.get("lat"))
    lon = float(request.args.get("lon"))
    type_ = request.args.get("type")
    return jsonify(get_nearby_services(lat, lon, type_))


@app.route("/parking")
def parking():
    lat = float(request.args.get("lat"))
    lon = float(request.args.get("lon"))
    return jsonify(find_parking(lat, lon))


@app.route("/crime-zones")
def crime():
    return jsonify(get_crime_zones())


@app.route("/sync", methods=["POST"])
def sync():
    data = request.json
    return jsonify(sync_arrival_plan(data["destination"], data["members"]))


if __name__ == "__main__":
    app.run(port=8000, debug=True)
