Ecco la mappa completa e rapida dei **parametri** che puoi usare in **Open-Meteo** (`/v1/forecast`), divisa tra **parametri di controllo** (posizione, tempo, unità) e **variabili meteo** (che inserisci come stringhe separate da virgola dentro `"current"`, `"hourly"`, `"daily"` o `"minutely_15"`).

---

### 1. Parametri di controllo (dove, quando e come)

* `latitude` — Latitudine in gradi decimali (obbligatorio, es. `45.72`).
* `longitude` — Longitudine in gradi decimali (obbligatorio, es. `9.69`).
* `timezone` — Fuso orario IANA (es. `"Europe/Rome"`) o `"auto"` per rilevarlo dalle coordinate.
* `forecast_days` — Giorni di previsione futuri da `0` a `16` (default `7`).
* `past_days` — Giorni passati da includere da `0` a `92` (default `0`).
* `forecast_hours` — Limita la previsione a un numero specifico di ore da ora.
* `past_hours` — Include un numero specifico di ore passate.
* `start_date` / `end_date` — Intervallo date fisso in formato `"YYYY-MM-DD"`.
* `start_hour` / `end_hour` — Intervallo orario fisso in formato `"YYYY-MM-DDTHH:MM"`.
* `temperature_unit` — Unità temperatura: `"celsius"` (default) o `"fahrenheit"`.
* `wind_speed_unit` — Unità vento: `"kmh"` (default), `"ms"`, `"mph"` o `"kn"`.
* `precipitation_unit` — Unità precipitazioni: `"mm"` (default) o `"inch"`.
* `timeformat` — Formato data/ora: `"iso8601"` (default) o `"unixtime"`.
* `elevation` — Altitudine in metri per correzioni locali (o `"nan"` per disattivare il downscaling).
* `cell_selection` — Preferenza griglia modello: `"land"` (default), `"sea"` o `"nearest"`.
* `models` — Modello meteo specifico (default `"auto"` usa il mix migliore per la zona).

---

### 2. Variabili per `current` (condizioni attuali)

* `temperature_2m` — Temperatura dell'aria a 2 metri dal suolo.
* `apparent_temperature` — Temperatura percepita (considera vento, umidità e radiazione).
* `relative_humidity_2m` — Umidità relativa a 2 metri in percentuale.
* `is_day` — Indica se è giorno (`1`) o notte (`0`).
* `precipitation` — Precipitazioni totali attuali (pioggia + rovesci + neve).
* `rain` — Pioggia vera e propria.
* `showers` — Rovesci localizzati.
* `snowfall` — Nevicata recente/attuale.
* `weather_code` — Codice numerico WMO che riassume la condizione meteo (sereno, pioggia, nebbia, temporale, ecc.).
* `cloud_cover` — Copertura nuvolosa totale in percentuale.
* `pressure_msl` — Pressione atmosferica ridotta al livello del mare (hPa).
* `surface_pressure` — Pressione atmosferica al suolo (hPa).
* `wind_speed_10m` — Velocità del vento a 10 metri.
* `wind_direction_10m` — Direzione di provenienza del vento a 10 metri in gradi.
* `wind_gusts_10m` — Raffiche di vento a 10 metri.

---

### 3. Variabili per `hourly` (serie ora per ora)

Include quasi tutte quelle di `current` più:

* `dew_point_2m` — Punto di rugiada a 2 metri (indica quanto l'aria è vicina alla saturazione/condensa).
* `precipitation_probability` — Probabilità di precipitazione nell'ora in percentuale.
* `snow_depth` — Profondità del manto nevoso al suolo.
* `visibility` — Visibilità orizzontale in metri.
* `uv_index` / `uv_index_clear_sky` — Indice UV reale e con cielo sereno.
* `sunshine_duration` — Secondi di sole diretto nell'ora.
* `shortwave_radiation` — Radiazione solare a onda corta (utile per fotovoltaico).
* `evapotranspiration` / `et0_fao_evapotranspiration` — Evapotraspirazione (consumo idrico di suolo e piante).
* `vapour_pressure_deficit` — Deficit di pressione di vapore (VPD, usato molto in agricoltura/serre).
* `cape` — Energia potenziale convettiva disponibile (indica potenziale di temporali).
* `wind_speed_80m` / `wind_speed_120m` / `wind_speed_180m` — Velocità del vento in quota (e relative direzioni `wind_direction_...`).
* `temperature_80m` / `temperature_120m` / `temperature_180m` — Temperatura dell'aria in quota.
* `soil_temperature_0cm` / `6cm` / `18cm` / `54cm` — Temperatura del suolo alle varie profondità.
* `soil_moisture_0_to_1cm` / `1_to_3cm` / `3_to_9cm` / `9_to_27cm` / `27_to_81cm` — Umidità volumetrica del suolo alle varie profondità.

---

### 4. Variabili per `daily` (riepilogo giornaliero)

* `weather_code` — Condizione meteo prevalente del giorno.
* `temperature_2m_max` / `temperature_2m_min` / `temperature_2m_mean` — Temperatura massima, minima e media giornaliera.
* `apparent_temperature_max` / `min` / `mean` — Temperatura percepita massima, minima e media del giorno.
* `precipitation_sum` — Precipitazione totale giornaliera (pioggia + rovesci + neve).
* `rain_sum` — Pioggia totale giornaliera.
* `showers_sum` — Rovesci totali giornalieri.
* `snowfall_sum` — Neve fresca totale accumulata nel giorno.
* `precipitation_hours` — Numero di ore con precipitazioni nella giornata.
* `precipitation_probability_max` / `min` / `mean` — Probabilità di precipitazione massima, minima e media del giorno.
* `sunrise` / `sunset` — Orari di alba e tramonto.
* `daylight_duration` — Durata totale della luce diurna in secondi.
* `sunshine_duration` — Durata totale del soleggiamento diretto nel giorno.
* `uv_index_max` / `uv_index_clear_sky_max` — Indice UV massimo giornaliero.
* `wind_speed_10m_max` — Velocità massima del vento a 10 metri.
* `wind_gusts_10m_max` — Raffica di vento massima a 10 metri.
* `wind_direction_10m_dominant` — Direzione del vento dominante nella giornata.
* `shortwave_radiation_sum` — Radiazione solare totale cumulata nella giornata.
* `et0_fao_evapotranspiration` — Evapotraspirazione giornaliera totale.

---

### 5. Variabili per `minutely_15` (ogni 15 minuti)

Disponibile soprattutto in Europa centrale e Nord America sui modelli ad alta risoluzione: include variabili come `temperature_2m`, `dew_point_2m`, `precipitation`, `rain`, `snowfall`, `snowfall_height`, `freezing_level_height` (quota dello zero termico), `sunshine_duration`, `weather_code`, `wind_speed_80m`, `wind_direction_80m`, `wind_gusts_10m`, `visibility`, `cape`, `lightning_potential` (potenziale fulmini) e `is_day`.