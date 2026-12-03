let dataPlant=[]
function chargerDemandes() {
  fetch(`plants.json`)
  .then((respons)=>{
    if (!respons.ok) {
    throw new Error(`Erreur HTTP ${respons.status}`)
    }
      return respons.json();
    
  })

  .then((dataPL)=>{
    dataPlant =dataPL.plants;
    console.log(dataPlant)
    affichageCard(dataPlant)
    calculetTotal(dataPlant)
    stocktTotal(dataPlant)
    totalReference(dataPlant) 
    categoryFil(dataPlant)
    triage(dataPlant)
    rechercheNomPlant(dataPlant)
    supprimerCartPlant (dataPlant)
    // ajouterPlante(dataPlant)
    modifier(dataPlant)
  })

  
}


chargerDemandes()





//////////////// Affichage des cartes ///////////////////

let cardPlants = document.getElementById("card")
function affichageCard(plants) {
    
    plants.forEach(card => {
        const divCard = document.createElement("div")
        divCard.classList.add("border" ,"border-gray-200" ,"rounded-lg" ,"gap-3")
        cardPlants.append(divCard)
        divCard.append(cardPhotos(card), cardNom(card), cardPrixStock(card), cardCategorie(card),buttonCrd(card) )
    });
    supprimerCartPlant(plants)
        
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
        enStock.classList.add("enStock","border" ,"border-gray-200" ,"rounded-lg" ,"w-[100px]" ,"bg-green-500" ,"flex" ,"justify-center")
         if (plants.qantity < 5) {
                enStock.classList.replace("bg-green-500" , "bg-red-500")
                enStock.textContent("Rupture")
             }   
    divNom.append(nomTitre , enStock)
    

    nomTitre.textContent=`${plants.name}`
    enStock.textContent=("En stock")
    return divNom
}

// function enStock(plants){
//     const stock= document.querySelectorAll(".enStock")
//     stock.forEach((plants)=>{
//         if (plants.qantity < 5) {
//         stock.classList.replace("bg-green-500" , "bg-red-500")
//         stock.textContent("Rupture")
//     }
//     affichageCard()
//     })
    
// }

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

function buttonCrd(plants) {
    const divButton = document.createElement("div")
        divButton.classList.add("flex" ,"gap-2" ,"m-2")
    const btnModifier = document.createElement("button")
        btnModifier.classList.add("modifier","border" ,"border-gray-200" ,"rounded-lg" ,"w-[120px]" ,"h-[40px]" ,"bg-green-500")
        btnModifier.setAttribute("data-mod",`${plants.id}`)
    const btnSupprimer = document.createElement("button")
        btnSupprimer.classList.add("supprimer","border" ,"border-gray-200" ,"rounded-lg" ,"w-[120px]" ,"h-[40px]" ,"bg-red-500")
        btnSupprimer.setAttribute("data-sup",`${plants.id}`)

        divButton.append(btnModifier , btnSupprimer)
    btnModifier.textContent="Modifier"
    btnSupprimer.textContent="Supprimer"

    return divButton
    
}

/////// Partie statique //////////////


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

/////// Ajouter une plante ///////////////

let form = document.forms["formulaire"]
let btnAjouterPlante = document.getElementById("btnAjouterPlante")
let formulaire = document.getElementById("enregistrements")
let nom = document.getElementById("enregistrementNom")
let annuler = document.getElementById("annuler")

btnAjouterPlante.addEventListener('click',()=>{
    formulaire.classList.remove("hidden")
})

nom.addEventListener("click",()=>{
  formulaire.classList.add("hidden")
  ajouterPlante()
  
})

annuler.addEventListener("click",()=>{
  formulaire.classList.add("hidden")
  
})
function ajouterPlante() {
  
    formulaire.addEventListener("submit",()=>{
            let id =  Date.now()
            let plant = {
                id:  id,
                name: form.nom.value,
                scientificName: form.nomScienrific.value,
                category: form.category.value,
                exposition: form.exposition.value,
                watering: form.watering.value,
                quantity: form.qantity.value,
                price: form.prix.value,
        
            }
                dataPlant.push(plant)
                affichageCard(dataPlant)
                console.log("hgdfghsf")
        }) 
    }
    
   



    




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

//// tri par nom //////////////////////////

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

////// recherche des plant //////////////////////////////////////////
let recherchePlant = document.getElementById("recherchePlant")

function rechercheNomPlant(plants) {
    recherchePlant.addEventListener("input" ,()=>{
          let nomPlant = plants.filter(plant=>
        plant.name.toLowerCase().includes(recherchePlant.value)
    )

     cardPlants.replaceChildren()
    affichageCard(nomPlant)
    })
    
}


////////// supprimer //////////////////



function supprimerCartPlant(plants) {
  let btnSupprimer= document.querySelectorAll(".supprimer")  
    btnSupprimer.forEach(btnSup =>{
      btnSup.addEventListener("click", ()=>{
            
            let supId = btnSup.dataset.sup
            let plante = plants.findIndex(plant => plant.id == supId)
            if (plante !== -1) {
                plants.splice(plante, 1);
                cardPlants.replaceChildren()
                affichageCard(plants);
            }
        alert("Plant supprimer avec succes");
      })
    })

}
/////////// modifier ///////////

function modifier(plants) {
    
    let btnModifier = document.querySelectorAll(".modifier")
        btnModifier.forEach(btnMod =>{
            btnMod.addEventListener("click", ()=>{
                
                let mod = btnMod.dataset.mod
                let plante = plants.find(plant => plant.id == mod)
            //    console.log(plante)
            //    console.log(form);
               
            if (plante !== -1) {
                    form.nom.value = plante.name 
                    form.nomScienrific.value = plante.scientificName
                    form.category.value = plante.category
                    form.exposition.value = plante.exposition
                    form.watering.value = plante.watering
                    form.qantity.value = plante.quantity
                    form.prix.value = plante.price
                    }
            })
        })

    
}









