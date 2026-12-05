let dataPlant = [];
function chargerDemandes() {
  fetch(`plants.json`)
    .then((respons) => {
      if (!respons.ok) {
        throw new Error(`Erreur HTTP ${respons.status}`);
      }
      return respons.json();
    })

    .then((dataPL) => {
      dataPlant = dataPL.plants;
      console.log(dataPlant);
      affichageCard(dataPlant);
      // calculetTotal(dataPlant);
      // stocktTotal(dataPlant);
      // totalReference(dataPlant);
      categoryFil(dataPlant);
      triage(dataPlant);
      rechercheNomPlant(dataPlant);
      supprimerCartPlant(dataPlant);
      ajouterPlante(dataPlant);
      modifier(dataPlant);
    });
}

chargerDemandes();

let ville = [];

function dataMeteo(ville) {
  fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=en&format=json`,
  )
    .then((resultat) => {
      if (!resultat.ok) {
        throw new Error(`Erreur HTTP ${resultat.status}`);
      }
      return resultat.json();
    })

    .then((villeData) => {
      ville = villeData.results;
      meteoVill(ville[0].longitude, ville[0].latitude, ville[0].name);
      console.log(ville);
      //  chercherVille(meteoData)
    });
}

let meteoData = [];
function meteoVill(longitude, latitude, ville) {
  fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m&current=temperature_2m,wind_speed_10m,relative_humidity_2m://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=1&language=en&format=json`,
  )
    .then((resultat) => {
      if (!resultat.ok) {
        throw new Error(`Erreur HTTP ${resultat.status}`);
      }
      return resultat.json();
    })

    .then((meteo) => {
      meteoData = meteo.current;
      console.log(meteoData);
      villeMet(ville);
    });
}

//////////////// affichage de meteo /////////////////////////////////////
let inputChercherVille = document.getElementById("rechercheVilleInput");
let infoMeto = document.getElementById("infoMeto");

let vil = document.getElementById("ville");

let humidites = document.getElementById("humidites");
let vent = document.getElementById("vent");
let Tempirature = document.getElementById("Tempirature");
let btnRechercheVille = document.getElementById("chercherVille");

function villeMet(ville) {
  console.log(ville);
  vil.textContent = `${ville}`;
  vent.textContent = `${"Humidités :" + meteoData.wind_speed_10m + "%"}`;
  humidites.textContent = `${"Vent : " + meteoData.relative_humidity_2m + "Km/h"}`;
  Tempirature.textContent = `${"Tempirature :" + meteoData.temperature_2m + "°C"}`;
}

btnRechercheVille.addEventListener("click", () => {
  dataMeteo(inputChercherVille.value);
});

//////////////// Affichage des cartes /////////////////////////////////

let cardPlants = document.getElementById("card");
function affichageCard(plants) {
  plants.forEach((card) => {
    const divCard = document.createElement("div");
    divCard.classList.add("border", "border-gray-200", "rounded-lg", "gap-3");
    cardPlants.append(divCard);
    divCard.append(
      cardPhotos(card),
      cardNom(card),
      cardPrixStock(card),
      cardCategorie(card),
      buttonCrd(card),
    );
  });
  supprimerCartPlant(plants);
  modifier(plants);
  calculetTotal(plants);
  stocktTotal(plants);
  totalReference(plants);
}

function cardPhotos(plant) {
  const cardPhoto = document.createElement("img");
  cardPhoto.classList.add("w-[270px]", "h-[215px]", "rounded-lg");

  cardPhoto.src = `${plant.image}`;

  return cardPhoto;
}

function cardNom(plants) {
  const divNom = document.createElement("div");
  divNom.classList.add("flex", "justify-between", "items-center", "m-3");
  const nomTitre = document.createElement("h2");
  nomTitre.classList.add("text-[19px]", "font-semibold");
  const enStock = document.createElement("p");
  enStock.classList.add(
    "enStock",
    "border",
    "border-gray-200",
    "rounded-lg",
    "w-[100px]",
    "bg-green-500",
    "flex",
    "justify-center",
  );
  enStock.textContent = "En stock";
  if (plants.quantity < 5) {
    enStock.classList.replace("bg-green-500", "bg-red-500");
    enStock.textContent = "Rupture";
  }

  divNom.append(nomTitre, enStock);

  nomTitre.textContent = `${plants.name}`;

  return divNom;
}

function cardPrixStock(plants) {
  const divStPr = document.createElement("div");
  divStPr.classList.add(
    "text-[17px]",
    "border-t-2",
    "broder-gray-300",
    "m-3",
    "flex",
    "justify-around",
  );
  const stock = document.createElement("p");
  const prix = document.createElement("p");

  divStPr.append(stock, prix);

  stock.textContent = `${"Stock :" + plants.quantity}`;
  prix.textContent = `${"prix :" + plants.price + "DH"}`;
  return divStPr;
}

function cardCategorie(plants) {
  const cardCategorie = document.createElement("p");
  cardCategorie.classList.add(
    "text-[17px]",
    "text-gray-600",
    "rounded-lg",
    "w-[150px]",
    "flex",
    "justify-center",
    "m-2",
    "bg-[#CFDAC9]",
  );
  cardCategorie.textContent = `${plants.category}`;

  return cardCategorie;
}

function buttonCrd(plants) {
  const divButton = document.createElement("div");
  divButton.classList.add("flex", "gap-2", "m-2");
  const btnModifier = document.createElement("button");
  btnModifier.classList.add(
    "modifier",
    "border",
    "border-gray-200",
    "rounded-lg",
    "w-[120px]",
    "h-[40px]",
    "bg-green-500",
  );
  btnModifier.setAttribute("data-mod", `${plants.id}`);
  const btnSupprimer = document.createElement("button");
  btnSupprimer.classList.add(
    "supprimer",
    "border",
    "border-gray-200",
    "rounded-lg",
    "w-[120px]",
    "h-[40px]",
    "bg-red-500",
  );
  btnSupprimer.setAttribute("data-sup", `${plants.id}`);

  divButton.append(btnModifier, btnSupprimer);
  btnModifier.textContent = "Modifier";
  btnSupprimer.textContent = "Supprimer";

  return divButton;
}

/////// Partie statique //////////////

function calculetTotal(plants) {
  let totalPrix = document.getElementById("totalPrix");
  const prix = document.createElement("p");
  prix.classList.add("text-[30px]", "font-bold");

  let prixTotal = plants.reduce((sum, plant) => {
    return sum + plant.price * plant.quantity;
  }, 0);

  prix.textContent = prixTotal + "DH";
  totalPrix.replaceChildren();
  totalPrix.append(prix);
}

function stocktTotal(plants) {
  let totalstock = document.getElementById("stockTotal");
  const stock = document.createElement("p");
  stock.classList.add("text-[30px]", "font-bold");

  let stockTot = plants.reduce((sum, plant) => {
    return sum + plant.quantity;
  }, 0);

  stock.textContent = stockTot;
  totalstock.replaceChildren();
  totalstock.append(stock);
}

function totalReference(plants) {
  let referenceTotal = document.getElementById("referenceTotal");
  const reference = document.createElement("p");
  reference.classList.add("text-[30px]", "font-bold");

  let refeTotal = plants.length;
  reference.textContent = refeTotal;
  referenceTotal.replaceChildren();
  referenceTotal.append(reference);
}

////////// filtrer /////////////////////

let categoryPlants = document.getElementById("category-plants");
console.log("categry : ", categoryPlants);

function categoryFil(plants) {
  categoryPlants.addEventListener("change", (e) => {
    let categoryFiltrer = plants.filter(
      (plant) => plant.category == e.target.value,
    );
    console.log(categoryFiltrer);
    cardPlants.replaceChildren();
    affichageCard(categoryFiltrer);
  });
}

//// tri par nom //////////////////////////

function triParNomAZ(plants) {
  plants.sort((plantA, plantB) => plantA.name.localeCompare(plantB.name));
}
function triParNomZA(plants) {
  plants
    .sort((plantA, plantB) => plantA.name.localeCompare(plantB.name))
    .reverse();
}
function triParCroissance(plants) {
  plants.sort((plantA, plantB) => plantA.price - plantB.price);
}
function triParDecroissance(plants) {
  plants.sort((plantA, plantB) => plantB.price - plantA.price);
}
function triParQantity(plants) {
  plants.sort((plantA, plantB) => plantA.quantity - plantB.quantity);
}

let tri = document.getElementById("tri");
function triage(plants) {
  tri.addEventListener("change", () => {
    if (tri.value == "aZ") {
      triParNomAZ(plants);
    } else if (tri.value == "zA") {
      triParNomZA(plants);
    } else if (tri.value == "croissant") {
      triParCroissance(plants);
    } else if (tri.value == "decroissant") {
      triParDecroissance(plants);
    } else if (tri.value == "quantité") {
      triParQantity(plants);
    }

    cardPlants.replaceChildren();
    affichageCard(plants);
  });
}

////// recherche des plant //////////////////////////////////////////
let recherchePlant = document.getElementById("recherchePlant");

function rechercheNomPlant(plants) {
  recherchePlant.addEventListener("input", () => {
    let nomPlant = plants.filter((plant) =>
      plant.name.toLowerCase().includes(recherchePlant.value),
    );

    cardPlants.replaceChildren();
    affichageCard(nomPlant);
  });
}

/////// Ajouter une plante ///////////////

let form = document.forms["formulaire"];
let btnAjouterPlante = document.getElementById("btnAjouterPlante");
let formulaire = document.getElementById("enregistrements");
let nom = document.getElementById("enregistrementNom");
let annuler = document.getElementById("annuler");

btnAjouterPlante.addEventListener("click", () => {
  formulaire.classList.remove("hidden");
});

nom.addEventListener("click", () => {
  formulaire.classList.add("hidden");
});

annuler.addEventListener("click", () => {
  formulaire.classList.add("hidden");
});
function ajouterPlante(plants) {
  nom.addEventListener("click", (e) => {
    e.preventDefault();
    let id = Date.now();
    let plant = {
      id: id,
      name: form.nom.value,
      scientificName: form.nomScienrific.value,
      category: form.category.value,
      exposition: form.exposition.value,
      watering: form.watering.value,
      quantity: form.qantity.value,
      price: form.prix.value,
    };

    // plants.push(plant);

    if (validationForm(plant)) {
      plants.push(plant);
    }
    affichageCard(plants);
  });
}

///// validatoion //////////////////

function validationForm(objet) {
  try {
    validationLetre(objet.name);
    validationLetre(objet.scientificName);
    validationprix(objet.price);
    validationQantity(objet.quantity);
    return true
  } catch (error) {
    console.error(error);

    let errorInNewPlant = document.createElement("div");
    errorInNewPlant.innerText = "Invalid Plant";
    errorInNewPlant.style.cssText =
      "font-weight: bold; color: red; display: flex; align-items: start";
    cardPlants.appendChild(errorInNewPlant);
  }
}

function validationLetre(input) {
  let nomRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/;
  if (!nomRegex.test(input)) {
    throw new Error("nom invalide");
  }
  return nomRegex.test(input);
}

function validationprix(input) {
  let prixRegex = /^(?:0|[1-9]\d*)(?:[.,]\d{1,2})?$/;
  if (!prixRegex.test(input)) {
    throw new Error("Entrez un nombre entier ");
  }

  return prixRegex.test(input);
}

function validationQantity(input) {
  let quantityRegex = /^(0|[1-9]\d*)$/;
  if (!quantityRegex.test(input)) {
    throw new Error("Entrez un nombre entier");
  }
  return quantityRegex.test(input);
}

////////// supprimer //////////////////

function supprimerCartPlant(plants) {
  let btnSupprimer = document.querySelectorAll(".supprimer");
  btnSupprimer.forEach((btnSup) => {
    btnSup.addEventListener("click", () => {
      let supId = btnSup.dataset.sup;
      let plante = plants.findIndex((plant) => plant.id == supId);
      if (plante !== -1) {
        plants.splice(plante, 1);
        cardPlants.replaceChildren();
        affichageCard(plants);
      }
      alert("Plant supprimer avec succes");
    });
  });
}
/////////// modifier ///////////

let formModifier = document.getElementById("formModifier");
let modifierbtn = document.getElementById("modifier");
let annulerMod = document.getElementById("annulerMod");
let formulaireMod = document.getElementById("formulaireMod");

function modifier(plants) {
  let btnModifier = document.querySelectorAll(".modifier");
  btnModifier.forEach((btnMod) => {
    btnMod.addEventListener("click", () => {
      formModifier.classList.remove("hidden");

      let mod = btnMod.dataset.mod;
      let plante = plants.find((plant) => plant.id == mod);

      if (plante !== -1) {
        formulaireMod.nom.value = plante.name;
        formulaireMod.nomScienrific.value = plante.scientificName;
        formulaireMod.category.value = plante.category;
        formulaireMod.exposition.value = plante.exposition;
        formulaireMod.watering.value = plante.watering;
        formulaireMod.qantity.value = plante.quantity;
        formulaireMod.prix.value = plante.price;
      }
      formModifiervalue(plante);
      affichageCard(plants);
    });
  });
}

function formModifiervalue(plant) {
  modifierbtn.addEventListener("click", () => {
    formModifier.classList.add("hidden");

    plant.name = formulaireMod.nom.value;
    plant.scientificName = formulaireMod.nomScienrific.value;
    plant.category = formulaireMod.category.value;
    plant.exposition = formulaireMod.exposition.value;
    plant.watering = formulaireMod.watering.value;
    plant.quantity = formulaireMod.qantity.value;
    plant.price = formulaireMod.prix.value;
    console.log(plant);

    cardPlants.replaceChildren();
    affichageCard(dataPlant);
  });
}
