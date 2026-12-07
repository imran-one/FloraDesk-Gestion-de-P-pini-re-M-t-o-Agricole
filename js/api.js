export async function loadPlants() {
  const response = await fetch("./plants.json");
  const data = await response.json();
  const plants = data.plants;
  return plants;
}

async function fetchJson(url) {
  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error("Erreur réseau : vérifiez votre connexion internet.");
  }

  if (!response.ok) {
    throw new Error("Le service météo est indisponible, réessayez plus tard.");
  }

  return response.json();
}

export async function getWeather(city) {0
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  const geoData = await fetchJson(geoUrl);

  if (!geoData.results) {
    throw new Error(`Ville introuvable : « ${city} ».`);
  }

  const { latitude, longitude } = geoData.results[0];
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`;
  const weatherData = await fetchJson(weatherUrl);

  return {
    temperature: weatherData.current.temperature_2m,
    wind: weatherData.current.wind_speed_10m,
    precipitation: weatherData.current.precipitation,
  };
}