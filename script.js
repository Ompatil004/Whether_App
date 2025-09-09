const apiKey = "1ea84c813ac44f2bbc9102521252307"; 

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();

    const iconMap = {
      Sunny: "☀️",
      Clear: "🌙",
      Cloudy: "☁️",
      PartlyCloudy: "⛅",
      Overcast: "☁️",
      Rain: "🌧️",
      LightRain: "🌦️",
      HeavyRain: "🌧️",
      Thunderstorm: "⛈️",
      Snow: "❄️",
      Mist: "🌫️",
      Fog: "🌫️",
    };

    const condition = data.current.condition.text;
    const emoji =
      iconMap[condition.replace(/\s+/g, "")] || "";

    document.getElementById("cityName").innerText = `${data.location.name}, ${data.location.country}`;
    document.getElementById("temperature").innerText = `🌡️ Temperature: ${data.current.temp_c}°C`;
    document.getElementById("description").innerText = `📖 Condition: ${condition}`;
    document.getElementById("humidity").innerText = `💧 Humidity: ${data.current.humidity}%`;
    document.getElementById("wind").innerText = `💨 Wind: ${data.current.wind_kph} km/h`;
    document.getElementById("weatherIcon").innerText = emoji;

    document.getElementById("weatherCard").style.display = "block";
  } catch (error) {
    alert("❌ Error: " + error.message);
    document.getElementById("weatherCard").style.display = "none";
  }
}
