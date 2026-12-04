import { deletPlant, getPlants } from "./plants.js";
import { calculateKpis } from "./kips.js";

export function renderError(errors,listid){
  const listErrors = document.getElementById(listid);
  listErrors.replaceChildren();

  errors.forEach((error)=>{
    const li = document.createElement('li');
    li.textContent = error;

    listErrors.append(li);
  });
}

export function renderKpis(kpis){
    const count = document.getElementById('kpi-count');
    const value = document.getElementById('kpi-value');
    const stock = document.getElementById('kpi-stock');

    count.textContent = kpis.count;
    value.textContent = kpis.totalValue;
    stock.textContent = kpis.totalStock;
}

export function renderPlants(plants, onEdit) {
  const lists = document.getElementById("list-plants");
  lists.replaceChildren();

  plants.forEach((plant) => {
    const list = document.createElement("li");
    const name = document.createElement("h3");
    const category = document.createElement("p");
    const price = document.createElement("p");
    const exposition = document.createElement("p");
    const img = document.createElement("img");
    const stock = document.createElement("p");
    const actions = document.createElement("div");
    const delet = document.createElement("button");
    const edit = document.createElement("button");

    list.className =
      "bg-gray-300 p-5 rounded-[10px] flex flex-col gap-3 transition duration-300 hover:scale-105";
    img.className = "w-full h-[220px] object-cover rounded-[10px]";
    name.className = "text-[#2e7d32] text-lg font-bold";
    category.className = "text-sm";
    exposition.className = "text-sm";
    price.className = "font-bold";
    stock.className = "text-sm";
    edit.className =
      "bg-[#2e7d32] text-white px-3 py-2 rounded-[5px] cursor-pointer transition duration-300 hover:bg-[#1b5e20]";
    delet.className =
      "bg-red-600 text-white px-3 py-2 rounded-[5px] cursor-pointer transition duration-300 hover:bg-red-800";

    img.src = plant.image;
    img.alt = plant.name;
    name.textContent = plant.name;
    category.textContent = `Catégorie: ${plant.category}`;
    exposition.textContent = `Exposition: ${plant.exposition}`;
    price.textContent = `Prix: ${plant.price} MAD`;
    stock.textContent = `Stock: ${plant.quantity}`;
    delet.textContent = "Supprimer";
    edit.textContent = "Modifier";
    actions.className = "flex gap-2 mt-auto";

    actions.append(edit, delet);

    list.append(img, name, category, exposition, price, stock);
    if (plant.quantity <= 5) {
      const badge = document.createElement("span");
      badge.className =
        "bg-orange-500 text-white text-sm font-bold px-2 py-1 rounded self-start";
      badge.textContent = "Stock critique";
      list.append(badge);
    }

    list.append(actions);
    edit.addEventListener("click",()=> onEdit(plant));
    delet.addEventListener("click",()=>{
        if (confirm("Supprimer cette plante ?")){
        deletPlant(plant.id)
        renderPlants(getPlants(), onEdit);
        renderKpis(calculateKpis(getPlants()));
        }
    });
    lists.append(list);
  });
}