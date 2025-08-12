const btn = document.getElementById('btn');
const cityInput = document.getElementById('city');
const result = document.getElementById('result');

const API_KEY = '38bcdd8715dba7d6d0f0f000202d1711'; // Replace with your actual API key

btn.onclick = async () => {
    const city = cityInput.value.trim();
    if (!city) {
        result.innerHTML = '<p>Please enter a city</p>';
        return;
    }
    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
        const data = await res.json();
        if (data.cod !== 200) {
            result.innerHTML = '<p>City not found</p>';
            return;
        }
        result.innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Feels like: ${data.main.feels_like}°C</p>
            <p>Condition: ${data.weather[0].description}</p>
        `;
    } catch (error) {
        console.error(error);
        result.innerHTML = '<p>Error fetching weather data</p>';
    }
};
