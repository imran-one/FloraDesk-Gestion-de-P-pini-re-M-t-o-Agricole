import { calculateKpis } from "./kips.js";
import { renderKpis, renderPlants, renderError } from "./render.js";
import { readFormData, validatePlant } from "./validation.js";
import { addplant , getPlants} from "./plants.js";

const form = document.getElementById("plant-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = readFormData();
  const errors = validatePlant(data);

  renderError(errors);

  if (errors.length === 0) {
    addplant(data);
    renderPlants(getPlants());
    renderKpis(calculateKpis(getPlants()));
    form.reset();
  }
});
function init() {
  renderPlants(getPlants());
  const kpis = calculateKpis(getPlants());
  renderKpis(kpis);
}
init();
