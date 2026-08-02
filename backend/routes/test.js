const express = require("express");

const router = express.Router();


router.get("/", (req, res) => {

    res.json({
        message: "API Djiguiya Jobs V2 opérationnelle"
    });

});


module.exports = router;
