function searchCountry () {

    var country = document.getElementById("countryName").value.trim();
    var web = "https://restcountries.conventus.de/v3.1/name/" + encodeURIComponent(country);

    if (country == "") {
        document.getElementById("showCountry").innerHTML = "Please enter a country name.";
        return;
    }

    fetch (web)
    .then (response => {
        if (!response.ok) {
            throw new Error("Country not found. Please check the spelling.");
        }
        return response.json();
    })
    .then (data => moreSteps(data) )
    .catch (error => {
        document.getElementById("showCountry").innerHTML = error.message;
    });
}

function moreSteps (data){
   var countryContainer = document.getElementById("showCountry");
   countryContainer.textContent = "" ;

   for (var a=1; a<=data.length; a++){
    var newDiv = document.createElement("div");
    newDiv.classList.add("format");
    newDiv.innerHTML = `<div>
        <h2>${data[a-1].name.common}</h2>
        <img src="${data[a-1].flags.png}" alt="${data[a-1].name.common} flag">
        <p><b>Capital:</b> ${data[a-1].capital ? data[a-1].capital[0] : "N/A"}</p>
        <p><b>Population:</b> ${data[a-1].population.toLocaleString()}</p>
        <p><b>Region:</b> ${data[a-1].region}</p>
        <p><b>Area:</b> ${data[a-1].area.toLocaleString()} km²</p>
        <p><b>Currency:</b> ${data[a-1].currencies ? Object.values(data[a-1].currencies)[0].name : "N/A"}</p>
        <button onclick="weather(${data[a-1].latlng[0]}, ${data[a-1].latlng[1]}, 'weather${a}')">More Details</button>
        <div id="weather${a}"></div>
    </div>`;
    countryContainer.appendChild(newDiv);
   }
}

function weather (latitude, longitude, place){
    var web = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m";

    fetch (web)
    .then (response => response.json() )
    .then (data => showWeather(data, place) )
    .catch (error => {
        document.getElementById(place).innerHTML = "Weather data could not be loaded.";
    });
}

function showWeather (data, place){
    var weatherContainer = document.getElementById(place);
    weatherContainer.innerHTML = `<p><b>Temperature:</b> ${data.current.temperature_2m} °C</p>
        <p><b>Feels like:</b> ${data.current.apparent_temperature} °C</p>
        <p><b>Humidity:</b> ${data.current.relative_humidity_2m}%</p>
        <p><b>Wind speed:</b> ${data.current.wind_speed_10m} km/h</p>`;
}
