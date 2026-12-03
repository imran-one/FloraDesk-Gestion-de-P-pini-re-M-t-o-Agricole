export async function loadPlants() {
  const response = await fetch("./plants.json");
  const data = await response.json();
  const plants = data.plants;
  return plants;
}
