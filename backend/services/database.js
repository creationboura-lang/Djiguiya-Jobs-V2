const fs = require("fs");
const path = require("path");

const cheminTravailleurs = path.join(
    __dirname,
    "../../database/travailleurs.json"
);


function lireTravailleurs() {

    const donnees = fs.readFileSync(
        cheminTravailleurs,
        "utf8"
    );

    return JSON.parse(donnees);

}


function enregistrerTravailleurs(travailleurs) {

    fs.writeFileSync(
        cheminTravailleurs,
        JSON.stringify(travailleurs, null, 2)
    );

}


module.exports = {
    lireTravailleurs,
    enregistrerTravailleurs
};
