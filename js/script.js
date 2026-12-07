import { calculateKpis } from "./kips.js";
import {
  renderKpis,
  renderPlants,
  renderError,
  renderWeather,
  renderWeatherMessage,
} from "./render.js";
import { readFormData, validatePlant } from "./validation.js";
import { addPlant, updatePlant, deletePlant, getPlants } from "./plants.js";
import { applyFilters } from "./filter.js";
import { getWeather } from "./api.js";
import { getAdvice } from "./weather.js";

const form = document.getElementById("plant-form");
const dialog = document.getElementById("editDialog");
const editForm = document.getElementById("editForm");
const cherche = document.getElementById("search");
const tri = document.getElementById("tri");
const filter = document.getElementById("filter");
const city = document.getElementById("city");

function updateView() {
  const result = applyFilters(
    getPlants(),
    cherche.value,
    filter.value,
    tri.value,
  );

  renderPlants(result, handleEdit, handleDelete);
}

function refresh() {
  updateView();
  renderKpis(calculateKpis(getPlants()));
}

cherche.addEventListener("input", updateView);
tri.addEventListener("change", updateView);
filter.addEventListener("change", updateView);

function handleDelete(id) {
  if (!confirm("Supprimer cette plante ?")) return;
  deletePlant(id);
  refresh();
}

function handleEdit(plant) {
  document.getElementById("edit-name").value = plant.name;
  document.getElementById("edit-category").value = plant.category;
  document.getElementById("edit-exposition").value = plant.exposition;
  document.getElementById("edit-quantity").value = plant.quantity;
  document.getElementById("edit-price").value = plant.price;
  document.getElementById("edit-image").value = plant.image;
  renderError([], "edit-errors");

  editForm.onsubmit = (e) => {
    e.preventDefault();
    const data = readFormData("edit-");
    const errors = validatePlant(data);
    renderError(errors, "edit-errors");

    if (errors.length === 0) {
      updatePlant(plant.id, data);
      dialog.close();
      refresh();
    }
  };

  dialog.showModal();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = readFormData();
  const errors = validatePlant(data);
  renderError(errors, "error-form");

  if (errors.length === 0) {
    addPlant(data);
    refresh();
    form.reset();
  }
});

document.getElementById("cancel").addEventListener("click", () => {
  dialog.close();
});

async function showWeather() {
  const cityName = city.value.trim();

  if (cityName === "") {
    renderWeather({ temperature: "--", wind: "--" });
    renderWeatherMessage("Veuillez saisir la ville.", true);
    return;
  }

  renderWeatherMessage("Chargement...");

  try {
    const weather = await getWeather(cityName);
    renderWeather(weather);
    renderWeatherMessage(getAdvice(weather));
  } catch (error) {
    renderWeather({ temperature: "--", wind: "--" });
    renderWeatherMessage(error.message, true);
  }
}

city.addEventListener("input", (e) => {
  showWeather();
});

refresh();