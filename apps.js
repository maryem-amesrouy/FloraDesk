
function chargerDemandes() {
  fetch(`plants.json`)
  .then((respons)=>{
    if (!respons.ok) {
    throw new Error(`Erreur HTTP ${respons.status}`)
    }
      return respons.json();
    
  })
  .then((data)=>{
    const dataPlant =data.plants;
    console.log(dataPlant)
    affichageCard(dataPlant)
    calculetTotal(dataPlant)
    stocktTotal(dataPlant)
    totalReference(dataPlant) 
    categoryFil(dataPlant)
    triage(dataPlant)
  })

  
}


chargerDemandes()





//////////////// Affichage des cartes

let cardPlants = document.getElementById("card")
function affichageCard(plants) {
    
    plants.forEach(card => {
        const divCard = document.createElement("div")
        divCard.classList.add("border" ,"border-gray-200" ,"rounded-lg" ,"gap-3")
        cardPlants.append(divCard)
        divCard.append(cardPhotos(card), cardNom(card), cardPrixStock(card), cardCategorie(card),buttonCrd(card) )
    });
    
    

}

function cardPhotos(plant) {
    const cardPhoto= document.createElement("img")
         cardPhoto.classList.add("w-[270px]", "h-[215px]"  ,"rounded-lg" )
    
    cardPhoto.src=`${plant.image}`

    return cardPhoto
    
}

function cardNom(plants) {
    const divNom = document.createElement("div")
         divNom.classList.add("flex", "justify-between" ,"items-center" ,"m-3")
    const nomTitre = document.createElement("h2")
        nomTitre.classList.add("text-[19px]", "font-semibold")
    const enStock = document.createElement("p")
    enStock.classList.add("border" ,"border-gray-200" ,"rounded-lg" ,"w-[100px]" ,"bg-green-500" ,"flex" ,"justify-center")

    divNom.append(nomTitre , enStock)

    nomTitre.textContent=`${plants.name}`
    enStock.textContent=("En stock")


    return divNom
}

function  cardPrixStock(plants) {
    const divStPr = document.createElement("div")
        divStPr.classList.add("text-[17px]" ,"border-t-2" ,"broder-gray-300" ,"m-3" ,"flex" ,"justify-around")
    const stock = document.createElement("p")
    const prix = document.createElement("p")

    divStPr.append(stock , prix)
    
    stock.textContent=`${"Stock :"+plants.quantity}`
    prix.textContent=`${"prix :"+plants.price + "DH"}`
    return divStPr
}

function cardCategorie(plants) {
    const cardCategorie = document.createElement("p")
        cardCategorie.classList.add("text-[17px]" ,"text-gray-600"  ,"rounded-lg" ,"w-[150px]" ,"flex" ,"justify-center" ,"m-2" ,"bg-[#CFDAC9]")
    cardCategorie.textContent=`${plants.category}`

    return cardCategorie
}

function buttonCrd() {
    const divButton = document.createElement("div")
        divButton.classList.add("flex" ,"gap-2" ,"m-2")
    const btnModifier = document.createElement("button")
        btnModifier.classList.add("border" ,"border-gray-200" ,"rounded-lg" ,"w-[120px]" ,"h-[40px]" ,"bg-green-500")
    const btnSupprimer = document.createElement("button")
        btnSupprimer.classList.add("border" ,"border-gray-200" ,"rounded-lg" ,"w-[120px]" ,"h-[40px]" ,"bg-red-500")
    divButton.append(btnModifier , btnSupprimer)
    btnModifier.textContent="Modifier"
    btnSupprimer.textContent="Supprimer"

    return divButton
    
}

/////// Partie statique


function calculetTotal(plants) {
    let totalPrix = document.getElementById("totalPrix")
        const prix = document.createElement("p")
        prix.classList.add("text-[30px]" ,"font-bold")
        
       
       let prixTotal = plants.reduce((sum , plant)=>{
            return sum + (plant.price * plant.quantity)
        }, 0)
        
        prix.textContent = prixTotal + "DH"
        totalPrix.append(prix)

}

function stocktTotal(plants) {
    let totalstock = document.getElementById("stockTotal")
        const stock = document.createElement("p")
        stock.classList.add("text-[30px]" ,"font-bold")
        
       
       let stockTot = plants.reduce((sum , plant)=>{
            return sum + plant.quantity
        }, 0)
        
        stock.textContent = stockTot 
        totalstock.append(stock)

    
}

function totalReference(plants) {
    let referenceTotal = document.getElementById("referenceTotal")
    const reference = document.createElement("p")
    reference.classList.add("text-[30px]" ,"font-bold")

    let refeTotal = (plants.length)
    reference.textContent= refeTotal

    referenceTotal.append(reference)
}

/////// Ajouter une plante

let btnAjouterPlante = document.getElementById("btnAjouterPlante")
let formulaire = document.getElementById("enregistrement")
let nom = document.getElementById("enregistrementNom")

btnAjouterPlante.addEventListener('click',()=>{
    formulaire.classList.remove("hidden")
})


nom.addEventListener("click",()=>{
  formulaire.classList.add("hidden")
  
})

////////// filtrer /////////////////////

let category = document.getElementById("category")
function categoryFil(plants) {
    category.addEventListener("change", ()=>{
    let categoryFiltrer = plants.filter((plant)=> 
        plant.category == category.value

)
    cardPlants.replaceChildren()
    affichageCard(categoryFiltrer)

})
   
}



function triParNomAZ(plants) {
    plants.sort((plantA , plantB)=>plantA.name.localeCompare(plantB.name))
    
}
function triParNomZA(plants) {
    plants.sort((plantA , plantB)=>plantA.name.localeCompare(plantB.name)).reverse()
    
}
function triParCroissance(plants) {
    plants.sort((plantA , plantB)=> plantA.price - plantB.price)
    
}
function triParDecroissance(plants) {
    plants.sort((plantA , plantB)=> plantB.price - plantA.price)
    
}


let tri = document.getElementById("tri")
function triage(plants) {
    tri.addEventListener("change",()=>{
        if (tri.value == 'aZ') {
            triParNomAZ(plants)
        }else if (tri.value == 'zA') {
            triParNomZA(plants)
        }else if(tri.value == 'croissance'){
            triParCroissance(plants)
        }else if (tri.value == decroissant){
            triParDecroissance(plants)
        }
        cardPlants.replaceChildren()
     affichageCard(plants)
    })


}


let recherchePlant = document.getElementById("recherchePlant")







