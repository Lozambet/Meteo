const time = document.getElementById("time")
const luogo = document.getElementById("luogo")
const logo_img = document.getElementById("logo_img")
const search = document.getElementById("search")
const tendina = document.getElementById("tendina")
const primo = document.getElementById("#1")
const secondo = document.getElementById("#2")
const terzo = document.getElementById("#3")
const quarto = document.getElementById("#4")
const quinto = document.getElementById("#5")
const orologio = document.getElementById("orologio")
let data = await fetch('./output.json')
data = await data.json()
let response = await fetch('./comuni.json')
response = await response.json()
const comuni = response.map((x) => x.nome)
const abitanti = response.map((x) => x.popolazione)

const weatherIcons = {
  0: "meteocons:clear-day-fill",                 // Cielo sereno
  1: "meteocons:clear-day-fill",                 // Prevalentemente sereno
  2: "meteocons:partly-cloudy-day-fill",         // Parzialmente nuvoloso
  3: "meteocons:overcast-fill",                  // Coperto / nuvoloso
  45: "meteocons:fog-fill",                      // Nebbia
  48: "meteocons:fog-fill",                      // Nebbia con brina
  51: "meteocons:drizzle-fill",                  // Pioggerella debole
  53: "meteocons:drizzle-fill",                  // Pioggerella moderata
  55: "meteocons:drizzle-fill",                  // Pioggerella intensa
  56: "meteocons:sleet-fill",                    // Pioviggine gelata debole
  57: "meteocons:sleet-fill",                    // Pioviggine gelata intensa
  61: "meteocons:rain-fill",                     // Pioggia debole
  63: "meteocons:rain-fill",                     // Pioggia moderata
  65: "meteocons:extreme-rain-fill",             // Pioggia forte
  66: "meteocons:sleet-fill",                    // Pioggia gelata debole
  67: "meteocons:sleet-fill",                    // Pioggia gelata forte
  71: "meteocons:snow-fill",                     // Neve debole
  73: "meteocons:snow-fill",                     // Neve moderata
  75: "meteocons:extreme-snow-fill",             // Neve forte
  77: "meteocons:snow-fill",                     // Neve granulosa
  80: "meteocons:partly-cloudy-day-rain-fill",   // Rovesci deboli
  81: "meteocons:rain-fill",                     // Rovesci moderati
  82: "meteocons:extreme-rain-fill",             // Rovesci violenti
  85: "meteocons:partly-cloudy-day-snow-fill",   // Rovesci di neve deboli
  86: "meteocons:extreme-snow-fill",             // Rovesci di neve forti
  95: "meteocons:thunderstorms-fill",            // Temporale
  96: "meteocons:thunderstorms-rain-fill",       // Temporale con grandine debole
  99: "meteocons:thunderstorms-extreme-rain-fill"
};

function reformat_dates(lista, formato) {
    for (let i=0; i<lista.length; i++){
        const data = new Date(lista[i])
        lista[i] = new Intl.DateTimeFormat("en-GB",formato).format(data);}
    return lista}

function update_time() {
  let temp = [Date.now()]
  let temp2 = {hour: "2-digit", minute: "2-digit"}
  const orario = reformat_dates(temp, temp2)
  orologio.textContent = orario
}

update_time()
const update_time_log = setInterval(update_time, 1000)

time.textContent = data.current?.temperature_2m+' '+data.current_units?.temperature_2m
luogo.textContent = [data.location[0],data.location[1]].filter((x) => x != null).join(', ')
logo_img.setAttribute('icon', weatherIcons[data.current?.weather_code])

search.addEventListener(('input'), () => {
  let temp = [...comuni]
  temp = temp.map((x) => x.toLowerCase())
  const lowwer = [...temp]
  temp = temp.filter((comune) => comune.startsWith(search.value.toLowerCase()))
  let abit = abitanti.filter((numero, i) => temp.includes(comuni[i].toLowerCase()))
  let dict = {}
  for (let i=0; i<temp.length; i++){
    dict[temp[i]]=abit[i]}
  dict = Object.fromEntries(Object.entries(dict).sort(([, a], [, b]) => Number(b) - Number(a)))
  temp = Object.keys(dict).slice(0,5)
  let indici = temp.map((x) => lowwer.indexOf(x))
  temp = indici.map((x) => comuni[x])
  primo.textContent=temp[0]
  secondo.textContent=temp[1]
  terzo.textContent=temp[2]
  quarto.textContent=temp[3]
  quinto.textContent=temp[4]
})

search.addEventListener(('focus'), () => {
  tendina.classList.remove('hide')
  })
search.addEventListener(('blur'), () => {
  tendina.classList.add('hide')
  })

async function send_python(object, port='http://127.0.0.1:5000/', contenttype='text/plain'){
  const response = await fetch(port, {
    method:'post',
    headers: {
      'content-Type': contenttype
    },
    body: object
  })
  const output = await response.text()
  return output
}

const tendine = [primo, secondo, terzo, quarto, quinto]

tendine.forEach((x)=>x.addEventListener('mousedown', () => {
  send_python(x.textContent).then((x)=> console.log(x))
}))