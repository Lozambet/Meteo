import requests
import time
import json
from geopy.geocoders import Nominatim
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

data=open_meteo(parametri)

with open('output.json', 'w') as f:
    json.dump(data, f, indent=2)