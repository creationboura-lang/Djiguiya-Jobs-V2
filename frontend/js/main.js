document.addEventListener("DOMContentLoaded", function () {


    // Bouton Travailleur depuis la page accueil

    const btnTravailleur = document.getElementById("btnTravailleur");

    if (btnTravailleur) {

        btnTravailleur.addEventListener("click", function () {

            window.location.href = "pages/inscription-travailleur.html";

        });

    }



    // Bouton Entreprise

    const btnEntreprise = document.getElementById("btnEntreprise");

    if (btnEntreprise) {

        btnEntreprise.addEventListener("click", function () {

            alert("Inscription entreprise bientôt disponible.");

        });

    }



    // Aperçu photo profil

    const photoProfil = document.getElementById("photoProfil");
    const previewPhoto = document.getElementById("previewPhoto");


    if (photoProfil && previewPhoto) {

        photoProfil.addEventListener("change", function () {

            const fichier = this.files[0];


            if (fichier) {

                previewPhoto.src = URL.createObjectURL(fichier);
                previewPhoto.style.display = "block";

            }

        });

    }




    // Système étapes formulaire

    const etapes = document.querySelectorAll(".etape");

    const suivant = document.getElementById("suivant1");

    const retour = document.getElementById("retour1");



    if (suivant) {

        suivant.addEventListener("click", function (e) {

            e.preventDefault();


            if (etapes.length > 1) {

                etapes[0].classList.remove("active");

                etapes[1].classList.add("active");

            }

        });

    }



    if (retour) {

        retour.addEventListener("click", function (e) {

            e.preventDefault();


            if (etapes.length > 1) {

                etapes[1].classList.remove("active");

                etapes[0].classList.add("active");

            }

        });

    }




    // Envoi formulaire (préparation API)

    const form = document.getElementById("formTravailleur");


    if (form) {

        form.addEventListener("submit", function(e){

            e.preventDefault();

            alert("Formulaire prêt. Connexion au serveur à l'étape suivante.");

        });

    }



});
