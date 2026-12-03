export function removePlant(plants, id) {
  return plants.filter(plant=> plant.id != id);
}