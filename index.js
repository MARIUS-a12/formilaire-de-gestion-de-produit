// // gestionnaire de produit
// // alert("")
// class produit{
//     constructor(nom,quantite,prix){
//         this.nom = nom,
//         this.quantite = quantite,
//         this.prix = prix;

//     }
//     calculTotal(){
//         return this.quantite * this.prix;
//     } 
//     affiche(){
      
//       return `${this.nom} ${this.quantite} ${this.prix} `;
      
//     }
// }
//  let nomprod = document.querySelector("#nomprod");

//  let qteProd = document.querySelector("#qteProd");
//  let prixprod = document.querySelector("#prixprod");
//  let button = document.querySelector(".btn");
// //  let table = document.querySelectorAll("table");
// //  console.log(table);
// //  let td1 = table[0];


 
//  button.addEventListener("click", function (e){
//     e.preventDefault();


//     let nom = nomprod.value.trim();
//     let quantite = parseInt(qteProd.value);
//     let prix = parseInt(prixprod.value);

//     if(nom === "" || qteProd.value.trim() === "" || prixprod.value.trim() === "" || quantite <= 0 || prix <= 0){
//         alert("Veuillez entrer un produit, une quantité et un prix valide");
//         return;
//     }
     
//     let produit1 = new produit(nom, quantite, prix);
    
//     let corps = document.querySelector("tbody");
//     let nouvelleLigne = document.createElement("tr");
     
//     nouvelleLigne.innerHTML = `
//         <td>${produit1.nom}</td>
//         <td>${produit1.quantite}</td>
//         <td>${produit1.prix}</td>
//         <td>${produit1.calculTotal()}</td>
//         <td><button type="button" class="btn-modifier">Modifier</button></td>
//         <td><button type="button" class="btn-supprimer">Supprimer</button></td>
//     `;
    
//     corps.appendChild(nouvelleLigne);
    
//     // Vider le formulaire après l'ajout
//     nomprod.value = ""; 
//     qteProd.value = "";
//     prixprod.value = "";
//  });

// // Délégation d'événements pour Modifier et Supprimer
// let corps = document.querySelector("tbody");
// corps.addEventListener("click", function (e) {
//     let ligne = e.target.closest("tr");
//     if (!ligne) return;

//     // Bouton Supprimer
//     if (e.target.classList.contains("btn-supprimer")) {
//         ligne.remove();
//         return;
//     }

//     // Bouton Modifier
//     if (e.target.classList.contains("btn-modifier")) {
//         let cellules = ligne.querySelectorAll("td");
//         let nom = cellules[0].textContent;
//         let quantite = cellules[1].textContent;
//         let prix = cellules[2].textContent;

//         // Remplacer par des champs éditables
//         cellules[0].innerHTML = `<input type="text" value="${nom}" class="edit-nom">`;
//         cellules[1].innerHTML = `<input type="number" value="${quantite}" class="edit-quantite">`;
//         cellules[2].innerHTML = `<input type="number" value="${prix}" class="edit-prix">`;
//         cellules[3].textContent = "...";
//         cellules[4].innerHTML = `<button type="button" class="btn-valider">Valider</button>`;
//         return;
//     }

//     // Bouton Valider (après modification)
//     if (e.target.classList.contains("btn-valider")) {
//         let cellules = ligne.querySelectorAll("td");
//         let nouveauNom = cellules[0].querySelector("input").value.trim();
//         let nouvelleQuantite = parseInt(cellules[1].querySelector("input").value);
//         let nouveauPrix = parseInt(cellules[2].querySelector("input").value);

//         if (nouveauNom === "" || nouvelleQuantite <= 0 || nouveauPrix <= 0) {
//             alert("Veuillez entrer des valeurs valides");
//             return;
//         }

//         let total = nouvelleQuantite * nouveauPrix;
//         cellules[0].textContent = nouveauNom;
//         cellules[1].textContent = nouvelleQuantite;
//         cellules[2].textContent = nouveauPrix;
//         cellules[3].textContent = total;
//         cellules[4].innerHTML = `<button type="button" class="btn-modifier">Modifier</button>`;
//     }
// });

// creation de ma classe produit
class produit{
    constructor(nom, quantite, prix){
        this.nom = nom,
        this.quantite = quantite
    };
    // calculer le prix de chaque produit saisi
    calculTotal(){
        return this.quantite * this.prix;
    }; 
    
};

// =======================================================================
let nomprod = document.querySelector("#nomprod");
let Qtepro = document.querySelector("#qteProd");
let prixprod = document.querySelector("#prixprod");
let button = document.querySelector(".btn");
let table = document.querySelector("table");
console.log(prixprod);
let td1 = table[0];
console.log(td1);

// ecouteur d"evenement
button.addEventListener("click", function(e) {
    e.preventDefault();
        
    //  je vais affecter mes champs input a mes variables nom , quantite, prix
    try{
        let nom = nomprod.value.trim();
        let quantite = parseInt(Qtepro.value);
        let prix  = parseInt(prixprod.value);
        // verifier si les sont vide
        if(nom ==="" || Qtepro.value.trim() === "" || prixprod.value.trim() ==="" || quantite <= 0 || prix <=0){
            alert("Veuillez saisir un produit, une qunatite ou un prix valide");
            return;
        };
        // creation de mon objet produit
          let produitCreer = new produit(nom, quantite, prix);
        let tbody = document.querySelector("tbody");
        console.log(tbody)
        const nouvelleLigne = document.createElement("tr");
        nouvelleLigne.innerHTML =`
        <td>${produitCreer.nom}</td>
        <td>${produitCreer.quantite}</td>
        <td>${produitCreer.prix}</td>
        <td>${produitCreer.calculTotal()} </td>
        <td><button type="button" class="btn-modifier">Modifier</button></td>
        <td><button type="button" class="btn-supprimer">Supprimer</button></td>
        `; 
        tbody.appendChild(nouvelleLigne);
        table.appendChild(tbody);
        // vider les champs
        Qtepro.value ="";
        nomprod.value ="";
        prixprod.value ="";
    }catch(e){
        console.log(e)
    };
});

// =====================================
// délégation d'evenement pour modifier ou supprimer les données lorsque je clique
// sur le button modifier
let tbody = document.querySelector("tbody");
tbody.addEventListener("click", function(e){
    e.preventDefault();
    try{
        // selectionner toute la ligne lorsque je clique sur une colonne qui a été ajouté
        let ligne = e.target.closest("tr");
        console.log("ligne", ligne);
        if(!ligne) return;
        console.log(ligne)

        // button supprimer
        // si je clique sur supprimer
        if(e.target.classList.contains("btn-supprimer")){
            ligne.remove();
            return;
        }
        // button modifier 
        if(e.target.classList.contains("btn-modifier")){
            // je vais recuperer les colonnes de mon tableau
            let cellules = ligne.querySelectorAll("td");
            console.log("cellule", cellules);
            // nom reçoit la première colonne ajoutée
            let nom = cellules[0].textContent;
            let quantite = cellules[1].textContent;
            let prix = cellules[2].textContent;

            // rendre mes colonnes par des champs editables
            cellules[0].innerHTML = ` <input type="text" value="${nom}" class="edit-nom" >`;
            cellules[1].innerHTML = ` <input type="text" value="${quantite}" class="edit-quantite" >`;
            cellules[2].innerHTML = ` <input type="text" value="${prix}" class="edit-prix">`;
            cellules[3].textContent = ` ...`;
            cellules[4].innerHTML = `<button type="button" class="btn-valider">Valider</button>`;
            return;
        };
        //  button de validation
        if(e.target.classList.contains("btn-valider")){
            // cette condition permet de verifier si j'ai cliqué sur le bouton valider
            let cellules = ligne.querySelectorAll("td");
            let nouveauNom = cellules[0].querySelector("input").value.trim();
            let nouvelleQuantite = parseInt(cellules[1].querySelector("input").value);
            let nouveauPrix = parseInt(cellules[2].querySelector("input").value);
            if(nouveauNom === ""  || nouvelleQuantite <= 0 || nouveauPrix <= 0){
                alert("Le prix est incorrect!");
                console.log("salut les gens")
                return;
            }
            let Total = nouvelleQuantite * nouveauPrix;
            cellules[0].textContent = nouveauNom;
            cellules[1].textContent = nouvelleQuantite;
            cellules[2].textContent = nouveauPrix;
            cellules[3 ].textContent = Total;
            cellules[4].innerHTML = ` <button type="button"  class="btn-modifier" >Modifier</button>`;
        };
    }catch(e){
        console.log(e);
    }
});
