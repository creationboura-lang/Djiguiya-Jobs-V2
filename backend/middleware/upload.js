const multer = require("multer");
const path = require("path");


// Destination des fichiers
const stockage = multer.diskStorage({

    destination: function(req, file, cb) {

        cb(null, "uploads/");

    },


    filename: function(req, file, cb) {

        const nomUnique =
            Date.now() +
            "-" +
            file.originalname.replace(/\s+/g, "-");


        cb(null, nomUnique);

    }

});



// Filtrer les fichiers autorisés

function filtreFichier(req, file, cb) {


    const extensions = [
        ".jpg",
        ".jpeg",
        ".png",
        ".pdf"
    ];


    const extension =
        path.extname(file.originalname).toLowerCase();



    if (extensions.includes(extension)) {

        cb(null, true);

    } else {

        cb(new Error("Type de fichier non autorisé"), false);

    }


}




const upload = multer({

    storage: stockage,

    fileFilter: filtreFichier,

    limits: {

        fileSize: 5 * 1024 * 1024

    }

});



module.exports = upload;
