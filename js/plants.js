import { removePlant } from "./inventory.js";
async function loadPlants() {
  const response = await fetch("./plants.json");
  const data = await response.json();
  const plants = data.plants;
  return plants;
}

let plants = await loadPlants();

export function addplant(plantdata){
    const newPlant = {
    id: Date.now(),
    ...plantdata,
    price: Number(plantdata.price),
    quantity: Number(plantdata.quantity),
  };
  plants.unshift(newPlant);
  return newPlant;
}

export function deletPlant(id){
    plants = removePlant(plants,id);
}

export function getPlants() {
  return plants;
}