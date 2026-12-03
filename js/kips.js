export function calculateKpis(plants) {
  const totalStock = plants.reduce((total, plant) => total + plant.quantity, 0);
  const totalValue = plants.reduce(
    (total, plant) => total + (plant.quantity * plant.price),
    0);
  const count = plants.filter((plant) => plant.quantity > 0).length;
  const kpis = {count,totalStock,totalValue};
  return kpis;
}
