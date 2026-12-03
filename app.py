import requests
import time
import json
from geopy.geocoders import Nominatim
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

url = "https://api.open-meteo.com/v1/forecast"

with open("input.json", 'r', encoding='UTF-8') as f:
    parametri=json.load(f)

location = (Nominatim(user_agent="meteo_app").reverse((parametri['latitude'],parametri['longitude']), language='it')).raw['address']
def open_meteo(param):
    output = requests.get(url, params=param)
    output.raise_for_status()
    output=output.json()
    output['location']=location.get('village'),location.get('region'),location.get('county')
    return output

def export(what, path='output.json'):
    with open(path, 'w') as f:
        json.dump(what, f, indent=2)

data=open_meteo(parametri)

export(data)

@app.route('/', methods=['POST'])
def elabora():
    data=request.get_data(as_text=True)
    return data.upper()

if __name__ == '__main__':
    app.run(host="127.0.0.1", port=5000, debug=True)