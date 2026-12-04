export function sortPlants(plants, options) {
    const sortedPlants=[...plants];
  switch (options) {
    case "quantity":
        sortedPlants.sort((a,b)=>a.quantity - b.quantity);
        break;
    case "title-asc":
      sortedPlants.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "title-desc":
      sortedPlants.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "prix-asc":
      sortedPlants.sort((a, b) => a.price - b.price);
      break;
    case "prix-desc":
      sortedPlants.sort((a, b) => b.price - a.price);
      break;
  }
  return sortedPlants;
}

export function filterPlants(plants, options) {
  if (options !== "all") {
    const planFiltere = plants.filter((plant) => plant.category === options);
    return planFiltere;
  }
  return plants;
}

export function cherchePlants(plants,cherche){
    if (cherche.trim()==""){
        return plants;
    }
    return plants.filter((plant)=> plant.name.toLowerCase().includes(cherche.toLowerCase().trim())|| (plant.scientificName || "").toLowerCase().includes(cherche.toLowerCase().trim()));
}
