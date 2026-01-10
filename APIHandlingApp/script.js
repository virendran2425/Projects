document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.getElementById('city-input');
    const getWeatherBtn = document.querySelector('button'); // Matches your onclick button
    const weatherInfo = document.getElementById('weather-info');
    const errorMessage = document.getElementById('error-message');

    const API_KEY = '5f56d525d1619d0a2cd2eac4ce55588e'; // Your OpenWeatherMap API key

    getWeatherBtn.addEventListener('click', async () => {
        const city = cityInput.value.trim();

        if (!city) {
            showError('Please enter a city name');
            return;
        }

        // Hide previous results
        weatherInfo.classList.add('hidden');
        errorMessage.classList.add('hidden');

        try {
            const weatherData = await fetchWeatherInfo(city);
            displayWeatherInfo(weatherData);
        } catch (error) {
            console.error("Error fetching weather info:", error);
            showError('City not found. Please try again.');
        }
    });

    async function fetchWeatherInfo(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);

        console.log("Fetch response:", response);
        if (!response.ok) {
            throw new Error('City not found');
        }

        const data = await response.json();
        return data;
    }

    function displayWeatherInfo(data) {
        console.log("Displaying weather info:", data);
        
        const { name, main, weather } = data;
        weatherInfo.innerHTML = `
            <h3>${name}</h3>
            <p>Temperature: ${Math.round(main.temp)}°C</p>
            <p>Description: ${weather[0].description}</p>
            <p>Feels like: ${Math.round(main.feels_like)}°C</p>
            <p>Humidity: ${main.humidity}%</p>
        `;
        
        weatherInfo.classList.remove('hidden');
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
    }
});
