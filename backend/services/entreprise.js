const fs = require("fs");
const path = require("path");


const fichier = path.join(
    __dirname,
    "../../database/entreprises.json"
);



// Lire les entreprises

function lireEntreprises(){

    if(!fs.existsSync(fichier)){

        fs.writeFileSync(
            fichier,
            "[]"
        );

    }


    const donnees =
    fs.readFileSync(
        fichier,
        "utf8"
    );


    return JSON.parse(donnees);

}




// Enregistrer les entreprises

function enregistrerEntreprises(entreprises){


    fs.writeFileSync(

        fichier,

        JSON.stringify(
            entreprises,
            null,
            2
        )

    );


}



module.exports = {

    lireEntreprises,

    enregistrerEntreprises

};
