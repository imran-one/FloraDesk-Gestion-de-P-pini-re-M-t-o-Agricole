function readFormData() {
  const name = document.getElementById("name").value.trim();
  const price = document.getElementById("price").value;
  const category = document.getElementById("category").value;
  const exposition = document.getElementById("exposition").value;
  const quantity = document.getElementById("quantity").value;
  const image = document.getElementById("image").value.trim();
  return { name, category, exposition, quantity, price, image };
}
export function validatePlant(data) {
  const errors = [];
  if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(data.name)) {
    errors.push(
      "Le nom doit contenir entre 2 et 50 lettres (espaces, tirets et apostrophes autorisés).",
    );
  }
  if (!/^\d+$/.test(data.quantity)) {
    errors.push("La quantité doit être un nombre entier positif.");
  }
  if (!/^\d+(\.\d{1,2})?$/.test(data.price)) {
    errors.push("Le prix doit être un nombre positif (2 décimales maximum).");
  }
  if (data.image !== "" && !/^https?:\/\/\S+$/.test(data.image)) {
    errors.push("L'URL de l'image doit commencer par http:// ou https://.");
  }
  if (data.category == "") {
    errors.push("Veuillez choisir une catégorie.");
  }
  if (data.exposition == "") {
    errors.push("Veuillez choisir une exposition.");
  }
  return errors;
}
