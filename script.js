
const apiKey ="8cb3f766cf4df5ff9dfc8076ce2d5218";

const searchBtn = document.getElementById("search-button");
const cityInput = document.getElementById("cityInput");
const cityName = document.getElementById("cityName"); 
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const locationEl = document.getElementById("location");
const weatherIcon = document.getElementById("weatherIcon");
const dateElement = document.getElementById("currentDate");


searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if(city === "") {
        alert("Please enter a city name!");
        return;
    }
    getWeather(city);

});

const now = new Date();
const options = {
    weekday: 'long',
    day: '2-digit',
    month: 'short'
}

dateElement.textContent = now.toLocaleDateString('en-GB', options);

async function getWeather(city) {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response = await fetch(url);
        if(!response.ok) throw new Error("City not found");
        const data = await response.json();

        const weatherMain = data.weather[0].main.toLowerCase();

        
        temperature.textContent = `${Math.round(data.main.temp)}°C`;
        description.textContent = data.weather[0].description;
        cityName.textContent = `${data.name}, ${data.sys.country}`;

        if(weatherMain ==="clear") {
            weatherIcon.src = "icons/sun.jpg";
        }
        else if(weatherMain ==="clouds") {
            weatherIcon.src = "icons/clouds.jpg";
        }
        else if(weatherMain ==="rain") {
            weatherIcon.src = "icons/rain.jpg";
        }
        else if(weatherMain ==="thunderstorm") {
            weatherIcon.src = "icons/thunder.jpg";
        }
        else if(weatherMain ==="snow") {
            weatherIcon.src = "icons/snow.jpg";
        }
        else if(weatherMain ==="mist" || weatherMain === "fog" || weatherMain === "haze") {
            weatherIcon.src = "icons/mist.jpg";
        }
        else {
            weatherIcon.src = "icons/clouds.jpg";
        }

    } catch (error) {
        alert(error.message);
    }
}




