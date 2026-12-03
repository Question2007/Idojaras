import 'bootstrap/dist/css/bootstrap.css'
import './style.css'
import { setupCounter } from './counter.js'


let adatok = [];
let days = ["Monday", "Thuesday", "Wednesday", "Thursday", "Friday"]
const container = document.getElementById("container")
async function init() {
  const response = await fetch("/forecast.json")
  adatok = await response.json()

  let index = 0
  for (const i of adatok) {
    const row = document.createElement("div")
    const temp = document.createElement("div")
    const weather = document.createElement("div")
    const wind = document.createElement("div")

    const card = document.createElement("div")
    const cardbody = document.createElement("div")

    const cardTitle = document.createElement("div")

    

    const img = document.createElement("img")

    img.classList.add("card-img")


    if (i.weather == "sunny") {
      img.src = "/weather/sun.png"
    }
    else if (i.weather == "rainy") {
      img.src = "/weather/rainy-day.png"
    }
    else {
      img.src = "/weather/weather.png"
    }

    cardTitle.classList.add("card-title");

    cardTitle.innerText = days[index]


    card.classList.add("card");
    card.classList.add("col");
    cardbody.classList.add("card-body")

    card.appendChild(cardbody)

    row.appendChild(card)

    temp.innerText = "Temperature: " + i.temperature + " °C";
    weather.innerText = "Weather: " + i.weather;
    wind.innerText = "Wind: " + i.wind + " km/h";

    row.classList.add("row");
  
    cardbody.appendChild(cardTitle);
    cardbody.appendChild(img);
    cardbody.appendChild(temp);

    cardbody.appendChild(weather);
    cardbody.appendChild(wind);

    card.classList.add("p-3")
    container.appendChild(card);

    index++;
  }
}



init()