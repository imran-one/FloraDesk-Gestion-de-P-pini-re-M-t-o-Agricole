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

export function updatePlant(id, data){
    plants = plants.map((plant) => plant.id === id ? { ...plant, ...data, price: Number(data.price),
          quantity: Number(data.quantity) } : plant);
}

export function getPlants() {
  return plants;
}