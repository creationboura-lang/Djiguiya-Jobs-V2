const fs = require("fs");
const path = require("path");

const fichier = path.join(
    __dirname,
    "../../database/travailleurs.json"
);


function inscrireTravailleur(req, res) {

    const travailleurs = JSON.parse(
        fs.readFileSync(fichier, "utf8")
    );


    const nouveauTravailleur = {

        id: Date.now(),

        nom: req.body.nom,
        telephone: req.body.telephone,
        ville: req.body.ville,
        metier: req.body.metier,
        experience: req.body.experience,

        statut: "En attente",

        date_creation: new Date()
    };


    travailleurs.push(nouveauTravailleur);


    fs.writeFileSync(
        fichier,
        JSON.stringify(travailleurs, null, 2)
    );


    res.json({

        succes: true,

        message:
        "Travailleur enregistré avec succès",

        travailleur:
        nouveauTravailleur

    });

}


module.exports = {
    inscrireTravailleur
};
