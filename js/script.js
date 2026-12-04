import { calculateKpis } from "./kips.js";
import { renderKpis, renderPlants, renderError } from "./render.js";
import { readFormData, validatePlant } from "./validation.js";
import { addplant, updatePlant, getPlants } from "./plants.js";

const form = document.getElementById("plant-form");
const dialog = document.getElementById("editDialog");
const editForm = document.getElementById("editForm");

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
      renderPlants(getPlants(), handleEdit);
      renderKpis(calculateKpis(getPlants()));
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
    addplant(data);
    renderPlants(getPlants(), handleEdit);
    renderKpis(calculateKpis(getPlants()));
    form.reset();
  }
});

document.getElementById("cancel").addEventListener("click", () => {
  dialog.close();
});

function init() {
  renderPlants(getPlants(), handleEdit);
  renderKpis(calculateKpis(getPlants()));
}
init();
