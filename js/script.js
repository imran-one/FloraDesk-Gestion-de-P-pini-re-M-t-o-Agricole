import {calculateKpis} from "./kips.js";
import { renderKpis } from "./render.js";
import { loadPlants } from "./api.js";
import { renderPlants } from "./render.js";

async function init() {
  const plants = await loadPlants();
  renderPlants(plants);
  const kpis = calculateKpis(plants);
  renderKpis(kpis);
}
init();
