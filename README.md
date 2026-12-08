# 🌿 FloraDesk — Gestion de stock d'une pépinière

**FloraDesk** est une application web 100 % **Vanilla JavaScript** (sans framework) qui permet à l'équipe d'une pépinière de suivre son inventaire de plantes, de gérer le stock (ajout, modification, suppression) et de consulter la météo locale pour adapter l'entretien.

> Projet réalisé en travail individuel du 30/11/2026 au 04/12/2026.

---

## 📋 Sommaire

1. [Fonctionnalités](#-fonctionnalités)
2. [Technologies](#-technologies)
3. [Structure du projet](#-structure-du-projet)
4. [Installation et lancement](#-installation-et-lancement)
5. [Données (plants.json)](#-données-plantsjson)
6. [Règles de validation](#-règles-de-validation)
7. [API météo](#-api-météo)
8. [Architecture du code](#-architecture-du-code)
9. [Responsive et accessibilité](#-responsive-et-accessibilité)
10. [Scénario de tests manuels](#-scénario-de-tests-manuels)
11. [Limites et améliorations possibles](#-limites-et-améliorations-possibles)

---

## ✨ Fonctionnalités

### Tableau de bord (KPIs dynamiques)
Calculés avec `filter` et `reduce` et mis à jour après chaque ajout, modification ou suppression :

| Indicateur | Calcul |
|---|---|
| Nombre de plantes | Références dont la quantité est supérieure à 0 |
| Stock total | Somme des quantités |
| Valeur du stock | Somme de `quantité × prix unitaire` (en DH) |

Avec le jeu de données fourni : **115** références, **3 385** unités, **438 979 DH**.

### Gestion de l'inventaire (CRUD)
- **Chargement** initial depuis `plants.json` avec `fetch` (`async / await`), puis manipulation en mémoire.
- **Affichage** : grille responsive de cartes (image, nom, catégorie, exposition, prix, stock), sans rechargement de page.
- **Alerte « Stock critique »** : badge orange affiché automatiquement sur la carte dès que `quantité <= 5`.
- **Ajout** : formulaire validé par Regex (nom, catégorie, exposition, quantité, prix, URL de l'image facultative), avec messages d'erreur sous le formulaire.
- **Modification** : fenêtre modale (`<dialog>`) pré-remplie avec les données de la plante, avec la même validation ; la mise à jour du state et du DOM est immédiate.
- **Suppression** : retrait de la plante après confirmation.

### Recherche, filtre et tri
- **Recherche** dynamique par nom commun **ou** nom scientifique.
- **Filtre** par catégorie (Aromatique, Plante d'intérieur, Arbre fruitier, Succulente, Plante ornementale).
- **Tri** par quantité, nom (A-Z / Z-A) et prix (croissant / décroissant).
- Les trois critères se combinent (recherche → filtre → tri) et restent actifs après un ajout, une modification ou une suppression.
- **Empty state** : le message « Aucune plante trouvée. » s'affiche quand aucun résultat ne correspond.

### Météo de la pépinière (API Open-Meteo, sans clé)
- Saisie de **n'importe quelle ville** (bouton ou touche Entrée).
- Affichage de la **température**, de la **vitesse du vent** et d'un **conseil d'entretien**.
- États d'interface : **chargement** (« Chargement... »), **erreur** réseau ou ville introuvable (message en rouge), champ vide.

---

## 🛠 Technologies

- **HTML5** sémantique
- **Tailwind CSS** (via CDN) pour le style et le responsive
- **JavaScript ES6+** : modules (`import` / `export`), `async / await`, `fetch`, `try / catch`, `map`, `filter`, `reduce`
- **JSON** comme source de données
- **API Open-Meteo** (géocodage + prévisions), gratuite et sans clé
- **Git / GitHub** avec commits conventionnels

Aucun framework JavaScript n'est utilisé.

---

## 📁 Structure du projet

```
FloraDesk/
├── index.html          # Page unique (structure et classes Tailwind)
├── plants.json         # Données initiales (120 plantes)
├── README.md
└── js/
    ├── script.js       # Point d'entrée : relie les modules et les événements
    ├── api.js          # Appels réseau : loadPlants, getWeather
    ├── plants.js       # State en mémoire : addPlant, deletePlant, updatePlant, getPlants
    ├── inventory.js    # removePlant (fonction pure)
    ├── filter.js       # applyFilters : recherche, filtre par catégorie, tri
    ├── kips.js         # calculateKpis (filter / reduce)
    ├── validation.js   # readFormData, validatePlant (Regex)
    ├── render.js       # Affichage DOM : cartes, KPIs, erreurs, météo
    └── weather.js      # getAdvice : conseil d'entretien selon la météo
```

---

## 🚀 Installation et lancement

Aucune installation n'est nécessaire (pas de `npm`).

> ⚠️ L'application utilise les **modules ES** et `fetch` : elle doit être servie par un **serveur HTTP local**. Ouvrir `index.html` par double-clic (`file://`) ne fonctionne pas.

1. Cloner le dépôt :
   ```bash
   git clone <URL-DU-DEPOT>
   cd FloraDesk
   ```
2. Lancer un serveur local, au choix :
   - **VS Code** : extension *Live Server*, puis clic droit sur `index.html` → *Open with Live Server*
   - **Python** : `python -m http.server 5500` puis ouvrir `http://localhost:5500`
   - **Node.js** : `npx serve`
3. Une **connexion internet** est requise pour Tailwind (CDN), les images des plantes et l'API météo.

---

## 🗂 Données (plants.json)

Le fichier contient un objet `{ "plants": [ ... ] }` de **120 plantes** réparties en **5 catégories** (24 par catégorie). Exemple :

```json
{
  "id": "plt-001",
  "name": "Menthe Verte",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 46,
  "price": 15,
  "image": "https://images.unsplash.com/..."
}
```

Les plantes ajoutées depuis le formulaire reçoivent un `id` unique (`Date.now()`), et `quantity` et `price` sont convertis en nombres. Elles n'ont pas de `scientificName` : la recherche en tient compte.

---

## ✅ Règles de validation

La validation native du navigateur est désactivée (`novalidate`) : toutes les règles sont gérées en JavaScript, pour le formulaire d'ajout comme pour la modale de modification.

| Champ | Règle | Regex / contrôle |
|---|---|---|
| Nom | 2 à 50 caractères : lettres (accents inclus), espaces, tirets, apostrophes | `/^[A-Za-zÀ-ÿ' -]{2,50}$/` |
| Quantité | Entier strictement positif | `/^[1-9]\d*$/` |
| Prix | Nombre strictement positif, 2 décimales maximum | `/^\d+(\.\d{1,2})?$/` et valeur > 0 |
| URL de l'image | Facultative ; si renseignée, URL `http://` ou `https://` valide | contrôle via `new URL(...)` |
| Catégorie | Obligatoire | valeur non vide |
| Exposition | Obligatoire | valeur non vide |

Les messages d'erreur sont affichés en français sous le formulaire concerné.

---

## 🌦 API météo

Deux requêtes `fetch` successives à **Open-Meteo** (gratuit, sans clé API) :

1. **Géocodage** : nom de la ville → latitude et longitude
   `https://geocoding-api.open-meteo.com/v1/search?name=<ville>&count=1`
2. **Prévisions** : coordonnées → météo actuelle
   `https://api.open-meteo.com/v1/forecast?latitude=..&longitude=..&current=temperature_2m,wind_speed_10m,precipitation`

### Conseils d'entretien (`getAdvice`)

| Condition (dans cet ordre) | Conseil |
|---|---|
| Précipitations > 0 mm | Risque de pluie : réduire l'arrosage extérieur |
| Température ≥ 35 °C | Forte chaleur : surveiller l'hydratation des plantes |
| Vent ≥ 40 km/h | Vent fort : protéger les jeunes plants |
| Température ≤ 5 °C | Risque de froid : mettre les plantes sensibles à l'abri |
| Sinon | Conditions normales : arrosage habituel |

### Gestion des erreurs
- Ville introuvable → « Ville introuvable : « … » »
- Réseau coupé → « Erreur réseau : vérifiez votre connexion internet. »
- Service indisponible → « Le service météo est indisponible, réessayez plus tard. »
- Champ vide → « Veuillez saisir ou choisir une ville. »

Le bouton est désactivé pendant le chargement pour éviter les requêtes en double.

---

## 🧱 Architecture du code

Le code sépare les **données**, l'**API** et le **rendu DOM** :

- **Données / logique** (sans DOM) : `plants.js`, `inventory.js`, `filter.js`, `kips.js`, `weather.js`, `validation.js` (partie `validatePlant`).
- **API** : `api.js` (`fetchJson` centralise la gestion des erreurs réseau).
- **Rendu DOM** : `render.js` ne fait qu'afficher ; les actions (modifier, supprimer) lui sont transmises par `script.js` sous forme de fonctions (`onEdit`, `onDelete`), ce qui évite les dépendances circulaires.
- **Orchestration** : `script.js` relie les événements aux modules. `refresh()` met à jour la liste (avec recherche, filtre et tri actifs) et les KPIs.

Les fonctions de calcul, de filtre et de validation sont **pures** : elles reçoivent des données et retournent un résultat, sans toucher à la page ni modifier le tableau d'origine.

---

## 📱 Responsive et accessibilité

**Responsive (Mobile First avec Tailwind)**

| Écran | Largeur | Mise en page |
|---|---|---|
| Mobile | < 768 px | Une colonne, champs l'un sous l'autre |
| Tablette | ≥ 768 px (`md:`) | Recherche / filtre / tri sur une ligne, grille de 2 colonnes |
| Desktop | ≥ 1024 px (`lg:`) | Tableau de bord et météo à gauche, formulaire à droite, grille de 3 colonnes |

**Accessibilité**
- Balises sémantiques : `header`, `main`, `section`, `footer`, `form`, `ul / li`, `dialog`.
- Chaque champ possède un `<label>` associé par `for` / `id`.
- Les images ont un attribut `alt`.
- Retour visuel immédiat : états de survol, messages d'erreur en rouge, badge « Stock critique ».

---

## 🧪 Scénario de tests manuels

| # | Action | Résultat attendu |
|---|---|---|
| 1 | Ouvrir la page | 120 cartes, KPIs : 115 / 3 385 / 438 979 DH |
| 2 | Repérer les cartes avec quantité ≤ 5 | Badge « Stock critique » visible |
| 3 | Ajouter une plante valide | Carte ajoutée en tête de liste, KPIs mis à jour, formulaire vidé |
| 4 | Ajouter avec champs vides / invalides | Messages d'erreur, aucune plante ajoutée |
| 5 | Cliquer sur « Modifier », changer le prix, enregistrer | Seule cette carte change, la valeur du stock est recalculée |
| 6 | « Modifier » puis « Annuler » | Modale fermée, aucune modification |
| 7 | Cliquer sur « Supprimer » puis refuser | Rien ne change |
| 8 | « Supprimer » puis confirmer | Carte retirée, KPIs mis à jour |
| 9 | Taper `men` dans la recherche | 5 plantes dont le nom commun **ou** scientifique contient « men » (Menthe Verte, Menthe Poivrée…) |
| 10 | Choisir une catégorie, puis supprimer une plante | Le filtre reste actif |
| 11 | Trier par prix, titre, quantité | Ordre correct |
| 12 | Rechercher `zzzz` | « Aucune plante trouvée. » |
| 13 | Météo : `Rabat` | Température, vent et conseil affichés |
| 14 | Météo : `zzzzzz` | « Ville introuvable » en rouge |
| 15 | Météo : réseau coupé | « Erreur réseau » en rouge |
| 16 | Réduire la fenêtre à 375 px, 768 px, 1024 px | Mise en page adaptée, sans défilement horizontal |

---

## 🔭 Limites et améliorations possibles

- **Pas de persistance** : les modifications sont gardées en mémoire et perdues au rechargement de la page. Piste : sauvegarde dans `localStorage` (inventaire et dernière ville météo).
- Une quantité de `0` est refusée par la validation (quantité strictement positive).
- Le géocodage retient le premier résultat : une ville au nom très courant peut correspondre à un autre pays.
- Pistes bonus : déploiement (GitHub Pages / Netlify / Vercel), suivi d'arrosage par dates, module de vente rapide, export CSV.
