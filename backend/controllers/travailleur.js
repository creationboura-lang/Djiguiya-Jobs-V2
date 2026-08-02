const {
    lireTravailleurs,
    enregistrerTravailleurs
} = require("../services/database");



function inscrireTravailleur(req, res) {


    const travailleurs = lireTravailleurs();


    const {
        nom,
        telephone,
        metier
    } = req.body;



    if (!nom || !telephone || !metier) {

        return res.status(400).json({

            message: "Nom, téléphone et métier sont obligatoires"

        });

    }



    const numero = telephone.trim();



    const existe = travailleurs.find(
        (travailleur) =>
        travailleur.telephone === numero
    );


    if (existe) {

        return res.status(400).json({

            message: "Ce numéro WhatsApp est déjà enregistré"

        });

    }



    const fichiers = req.files || {};



    const nouveauTravailleur = {


        id: Date.now(),


        ...req.body,


        telephone: numero,


        photoProfil:
        fichiers.photoProfil
        ? fichiers.photoProfil[0].filename
        : null,


        nina:
        fichiers.nina
        ? fichiers.nina[0].filename
        : null,


        cv:
        fichiers.cv
        ? fichiers.cv[0].filename
        : null,


        statut: "En attente",


        date_creation:
        new Date().toISOString()


    };



    travailleurs.push(nouveauTravailleur);


    enregistrerTravailleurs(travailleurs);



    res.json({

        message:
        "Inscription travailleur enregistrée avec succès",

        travailleur:
        nouveauTravailleur

    });


}





function modifierStatutTravailleur(req, res) {


    const travailleurs = lireTravailleurs();


    const id = Number(req.params.id);

    const nouveauStatut = req.body.statut;



    const travailleur = travailleurs.find(
        (t) => t.id === id
    );



    if (!travailleur) {

        return res.status(404).json({

            message: "Travailleur introuvable"

        });

    }



    travailleur.statut = nouveauStatut;


    enregistrerTravailleurs(travailleurs);



    res.json({

        message: "Statut modifié avec succès",

        travailleur

    });


}





module.exports = {

    inscrireTravailleur,

    modifierStatutTravailleur

};
