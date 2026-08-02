const express = require("express");

const router = express.Router();



const {

    inscrireTravailleur,

    modifierStatutTravailleur

} = require("../controllers/travailleur");



const {

    lireTravailleurs

} = require("../services/database");



const upload = require("../middleware/upload");






// Inscription travailleur avec fichiers

router.post(

    "/",

    upload.fields([

        {
            name:"photoProfil",
            maxCount:1
        },

        {
            name:"nina",
            maxCount:1
        },

        {
            name:"cv",
            maxCount:1
        }

    ]),

    inscrireTravailleur

);








// Liste complète (réservée admin pour le moment)

router.get(

    "/",

    (req,res)=>{


        const travailleurs =
        lireTravailleurs();



        res.json(travailleurs);


    }

);








// Liste publique : uniquement travailleurs validés

router.get(

    "/valides",

    (req,res)=>{


        const travailleurs =
        lireTravailleurs();



        const valides = travailleurs.map(

            (travailleur)=>{


                if(travailleur.statut === "Validé"){


                    return {

                        nom: travailleur.nom,

                        ville: travailleur.ville,

                        metier: travailleur.metier,

                        experience: travailleur.experience,

                        photoProfil:
                        travailleur.photoProfil


                    };


                }


            }

        ).filter(Boolean);



        res.json(valides);


    }

);








// Modifier statut admin

router.put(

    "/:id",

    modifierStatutTravailleur

);







module.exports = router;
