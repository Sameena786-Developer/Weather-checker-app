 const API_KEY = "83e14f3c7b2768460e120b93d9b1a6d8";
        const cityInput = document.getElementById('cityInput');
        const searchBtn = document.getElementById('searchBtn');
        const weatherResult = document.getElementById('weatherResult');
        const messageBox = document.getElementById('messageBox');
        const messageText = document.getElementById('messageText');
        const cityNameEl = document.getElementById('cityName');
        const weatherIconEl = document.getElementById('weatherIcon');
        const weatherConditionEl = document.getElementById('weatherCondition');
        const temperatureEl = document.getElementById('temperature');
        const humidityEl = document.getElementById('humidity');
        const windSpeedEl = document.getElementById('windSpeed');

        // Function to get weather data
        const getWeatherData = async (city) => {
            const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
            
            // Hide previous results and messages
            weatherResult.classList.add('hidden');
            messageBox.classList.add('hidden');
            
            try {
                const response = await fetch(apiUrl);
                if (!response.ok) {
                    throw new Error('City not found');
                }
                const data = await response.json();
                displayWeather(data);
            } catch (error) {
                console.error(error);
                messageBox.classList.remove('hidden');
                messageText.textContent = "Please enter a correct city name.";
            }
        };

        // Function to display weather data
        const displayWeather = (data) => {
            // Capitalize first letter of city name
            const capitalizedCityName = data.name.charAt(0).toUpperCase() + data.name.slice(1);
            cityNameEl.textContent = capitalizedCityName;
            
            weatherConditionEl.textContent = data.weather[0].main;
            temperatureEl.textContent = `${Math.round(data.main.temp)}°C`;
            humidityEl.textContent = `${data.main.humidity}%`;
            windSpeedEl.textContent = `${Math.round(data.wind.speed)} km/h`;
            
            // Set weather icon based on weather condition
            const weatherCondition = data.weather[0].main.toLowerCase();
            let iconClass = 'fas ';
            switch (weatherCondition) {
                case 'clear':
                    iconClass += 'fa-sun text-yellow-500';
                    break;
                case 'clouds':
                    iconClass += 'fa-cloud text-gray-500';
                    break;
                case 'rain':
                    iconClass += 'fa-cloud-showers-heavy text-blue-500';
                    break;
                case 'drizzle':
                    iconClass += 'fa-cloud-rain text-blue-400';
                    break;
                case 'thunderstorm':
                    iconClass += 'fa-bolt text-yellow-600';
                    break;
                case 'snow':
                    iconClass += 'fa-snowflake text-blue-200';
                    break;
                case 'mist':
                case 'haze':
                case 'fog':
                    iconClass += 'fa-smog text-gray-400';
                    break;
                default:
                    iconClass += 'fa-question-circle text-gray-500';
                    break;
            }
            weatherIconEl.className = `${iconClass} weather-icon mb-4`;
            
            weatherResult.classList.remove('hidden');
        };

        // Event listener for the search button
        searchBtn.addEventListener('click', () => {
            const city = cityInput.value.trim();
            if (city) {
                getWeatherData(city);
            } else {
                messageBox.classList.remove('hidden');
                messageText.textContent = "Please enter a city name.";
            }
        });

        // Event listener for the 'Enter' key on the input field
        cityInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                searchBtn.click();
            }
        });