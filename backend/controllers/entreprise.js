const {
    lireEntreprises,
    enregistrerEntreprises
} = require("../services/entreprise");




// Inscription entreprise

function inscrireEntreprise(req, res){


    const entreprises = lireEntreprises();


    const {
        nom_entreprise,
        telephone,
        adresse,
        domaine,
        besoin
    } = req.body;



    if(
        !nom_entreprise ||
        !telephone ||
        !domaine
    ){

        return res.status(400).json({

            message:
            "Nom entreprise, téléphone et domaine sont obligatoires"

        });

    }




    const numero = telephone.trim();



    const existe = entreprises.find(

        (entreprise)=>
        entreprise.telephone === numero

    );



    if(existe){

        return res.status(400).json({

            message:
            "Ce numéro entreprise est déjà enregistré"

        });

    }




    const nouvelleEntreprise = {

        id: Date.now(),

        nom_entreprise,

        telephone: numero,

        adresse: adresse || "",

        domaine,

        besoin: besoin || "",

        statut: "En attente",

        date_creation:
        new Date().toISOString()

    };



    entreprises.push(nouvelleEntreprise);


    enregistrerEntreprises(entreprises);



    res.json({

        message:
        "Inscription entreprise enregistrée avec succès",

        entreprise:
        nouvelleEntreprise

    });


}





// Modifier le statut entreprise (admin)

function modifierStatutEntreprise(req,res){


    const entreprises = lireEntreprises();


    const id = Number(req.params.id);



    const entreprise = entreprises.find(

        (e)=> e.id === id

    );



    if(!entreprise){

        return res.status(404).json({

            message:
            "Entreprise introuvable"

        });

    }



    entreprise.statut =
    req.body.statut;



    enregistrerEntreprises(entreprises);



    res.json({

        message:
        "Statut entreprise modifié",

        entreprise

    });


}





module.exports = {


    inscrireEntreprise,

    modifierStatutEntreprise


};
