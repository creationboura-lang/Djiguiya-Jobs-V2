const express = require("express");

const router = express.Router();



const {

    inscrireEntreprise,

    modifierStatutEntreprise

} = require("../controllers/entreprise");



const {

    lireEntreprises

} = require("../services/entreprise");






// Inscription entreprise

router.post(

    "/",

    inscrireEntreprise

);






// Liste des entreprises

router.get(

    "/",

    (req,res)=>{


        const entreprises =
        lireEntreprises();


        res.json(entreprises);


    }

);






// Modifier le statut entreprise

router.put(

    "/:id",

    modifierStatutEntreprise

);





module.exports = router;
