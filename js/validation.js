export function readFormData(prefix = "") {
  const name = document.getElementById(prefix + "name").value.trim();
  const price = document.getElementById(prefix + "price").value;
  const category = document.getElementById(prefix + "category").value;
  const exposition = document.getElementById(prefix + "exposition").value;
  const quantity = document.getElementById(prefix + "quantity").value;
  const image = document.getElementById(prefix + "image").value.trim();
  return { name, category, exposition, quantity, price, image };
}

export function validatePlant(data) {
  const errors = [];

  if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(data.name)) {
    errors.push(
      "Le nom doit contenir entre 2 et 50 lettres (espaces, tirets et apostrophes autorisés).",
    );
  }

  if (!/^[1-9]\d*$/.test(data.quantity)) {
    errors.push("La quantité doit être un nombre entier strictement positif.");
  }

  if (!/^\d+(\.\d{1,2})?$/.test(data.price) || Number(data.price) <= 0) {
    errors.push(
      "Le prix doit être un nombre strictement positif (2 décimales maximum).",
    );
  }

  if (data.image !== "") {
    try {
      const url = new URL(data.image);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        errors.push("L'URL de l'image doit commencer par http:// ou https://.");
      }
    } catch {
      errors.push("L'URL de l'image n'est pas valide.");
    }
  }

  if (data.category === "") {
    errors.push("Veuillez choisir une catégorie.");
  }

  if (data.exposition === "") {
    errors.push("Veuillez choisir une exposition.");
  }

  return errors;
}