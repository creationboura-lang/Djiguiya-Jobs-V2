document.addEventListener("DOMContentLoaded", () => {


const form = document.getElementById("formTravailleur");



if (form) {


form.addEventListener("submit", async (e) => {


e.preventDefault();



// On récupère tout le formulaire avec les fichiers

const donnees = new FormData(form);



try {



const response = await fetch(

"http://localhost:3000/api/travailleurs",

{

method: "POST",

body: donnees

}

);



const resultat = await response.json();



alert(resultat.message);



if (response.ok) {

form.reset();

}



}

catch(error) {


console.log(error);

alert("Erreur de connexion au serveur");


}



});


}




// Aperçu photo profil

const photoProfil = document.getElementById("photoProfil");

const previewPhoto = document.getElementById("previewPhoto");



if(photoProfil && previewPhoto){


photoProfil.addEventListener("change", function(){


const fichier = this.files[0];


if(fichier){

previewPhoto.src = URL.createObjectURL(fichier);

previewPhoto.style.display = "block";

}


});


}



});
