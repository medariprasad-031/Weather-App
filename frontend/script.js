const cityInput = document.getElementById("city");
const clearButton = document.getElementById("clear-btn");
const clearHistoryButton = document.getElementById("clear-history-btn");
const weatherImage = document.getElementById("weather-image");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const description = document.getElementById("description");
const recentCityList = document.getElementById("recent-city-list");
const searchForm = document.getElementById("search-form");

let recentCities = JSON.parse(sessionStorage.getItem("recentCities")) || [];

function displayRecentCities(){
    recentCityList.innerHTML = "";
    clearHistoryButton.addEventListener("click", function() {
        recentCities = [];
        sessionStorage.removeItem("recentCities");
        displayRecentCities();
    });

    recentCities.forEach(function(city) {
        const li = document.createElement("li");
        li.textContent = city;
        li.addEventListener("click", function(){
        cityInput.value = city;
        searchForm.requestSubmit();
        });
            recentCityList.appendChild(li);
        });
    }
    displayRecentCities();

    
    searchForm.addEventListener("submit", function(event) {
        event.preventDefault();

        clearButton.addEventListener("click", function() {
        cityInput.value = "";
        cityInput.focus();

        cityName.textContent = "";
        temperature.textContent = "";
        humidity.textContent = "";
        windSpeed.textContent = "";
        description.textContent = "";

        weatherImage.src = "";
        weatherImage.alt = "";
    });

    const city = cityInput.value;
    if (city.trim() === ""){
        alert("Please enter a city name!");
        return;
    }

    cityName.textContent = "Loading weather...";
    searchForm.querySelector("button").textContent = "Searching...";

    // Clear previous weather details
    temperature.textContent = "";
    humidity.textContent = "";
    windSpeed.textContent = "";
    description.textContent = "";

    fetch(`https://weather-app-production-05cda319.up.railway.app/api/weather/current/?city=${encodeURIComponent(city.trim())}`)
        .then(response => {
            if(!response.ok) {
                throw new Error("City not Found!");
            }
            return response.json();
        })
        .then(data => {
            cityName.textContent = data.city;
            updateCityClock(data.timezone);
            if (!recentCities.includes(data.city)) {
                recentCities.push(data.city);
            }
            if (recentCities.length > 5) {
                recentCities.shift();
            }
            sessionStorage.setItem("recentCities", JSON.stringify(recentCities));
            displayRecentCities();

            temperature.textContent = "Temperature: " + data.temperature + " °C";
            humidity.textContent = "Humidity: " + data.humidity + "%";
            windSpeed.textContent = "Wind Speed: " + data.wind_speed + " km/h";
            description.textContent = "Weather: " + data.description;
            if (data.description.toLowerCase().includes("thunder")) {
                weatherImage.src = "images/thunderstrom.png";
            }
            else if (data.description.toLowerCase().includes("rain")) {
                weatherImage.src = "images/rainy.png";
            }
            else if (data.description.toLowerCase().includes("cloud")) {
                weatherImage.src = "images/cloudy.png";
            }
            else if (data.description.toLowerCase().includes("clear")) {
                weatherImage.src = "images/sunny.png";
            }
            else {
                weatherImage.src = "images/cloudy.png";
            }

            weatherImage.alt = data.description;
            weatherImage.hidden = false;
            const weatherResult = document.getElementById("weather-result");

            weatherResult.classList.remove(
                "hot-weather",
                "cold-weather",
                "rainy-weather"
            );

            if (data.description.toLowerCase().includes("rain")) {
                weatherResult.classList.add("rainy-weather");
            }
            else if (data.temperature >= 30) {
                weatherResult.classList.add("hot-weather");
            }
            else if (data.temperature <= 15) {
                weatherResult.classList.add("cold-weather");
            }
            document.getElementById("weather-result").classList.add("show");
        })
        .catch(error => {
            cityName.textContent = error.message;
        })
        .finally(() => {
            searchForm.querySelector("button").disabled = false;
            searchForm.querySelector("button").textContent = "Search";
        });

        let cityClockInterval;

        function updateCityClock(timezone) {
            clearInterval(cityClockInterval);

            function updateTime() {
                const now = new Date();

                const cityTime = now.toLocaleTimeString("en-IN", {
                    timeZone: timezone,
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: true
                });

                const cityDate = now.toLocaleDateString("en-IN", {
                    timeZone: timezone,
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                });

                document.getElementById("current-time").textContent = cityTime;
                document.getElementById("current-date").textContent = cityDate;
            }

            updateTime();
            cityClockInterval = setInterval(updateTime, 1000);
        }
});