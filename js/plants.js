import { loadPlants } from "./api.js";
import { removePlant } from "./inventory.js";

let plants = await loadPlants();

export function addPlant(plantdata) {
  const newPlant = {
    id: Date.now(),
    ...plantdata,
    price: Number(plantdata.price),
    quantity: Number(plantdata.quantity),
  };
  plants.unshift(newPlant);
  return newPlant;
}

export function deletePlant(id) {
  plants = removePlant(plants, id);
}

export function updatePlant(id, data) {
  plants = plants.map((plant) =>
    plant.id == id
      ? {
          ...plant,
          ...data,
          price: Number(data.price),
          quantity: Number(data.quantity),
        }
      : plant,
  );
}

export function getPlants() {
  return plants;
}