const URL = "https://api.openweathermap.org/data/2.5/weather";

async function weather() {
    const city = document.getElementById("cityInput").value;
    const display = document.getElementById("display");

    if (!city) {
        display.innerHTML = "Please enter a city name";
        return;
    }
    
    const url = `${URL}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try { 
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found");
        
        const data = await response.json();
        display.innerHTML = `${data.name}: ${data.main.temp}°C`;
    } catch (error) {
        display.innerHTML = "Error fetching weather data";
    }
}