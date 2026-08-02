const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 3000;


// Middlewares

app.use(cors());

app.use(express.json());


// Accès aux fichiers uploadés

app.use(
    "/uploads",
    express.static("uploads")
);



// Routes

const testRoute = require("./routes/test");

const travailleursRoute = require("./routes/travailleurs");

const entreprisesRoute = require("./routes/entreprises");




// Utilisation des routes

app.use(
    "/api/test",
    testRoute
);


app.use(
    "/api/travailleurs",
    travailleursRoute
);


app.use(
    "/api/entreprises",
    entreprisesRoute
);




// Accueil serveur

app.get("/", (req,res)=>{

    res.json({

        message:
        "🚀 Serveur Djiguiya Jobs V2 fonctionne !"

    });

});




// Démarrage

app.listen(PORT, ()=>{


    console.log(
        `Serveur lancé sur le port ${PORT}`
    );


});
