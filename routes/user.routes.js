const router = require("express").Router();
const {
  afficherInscription,
  afficherConnexion,
  nouvelleInscription,
  verifierConnexion,
} = require("../controllers/user.controller");

router.get("/connexion", afficherConnexion);
router.post("/connexion", verifierConnexion);
router.get("/inscription", afficherInscription);
router.post("/inscription", nouvelleInscription);

module.exports = router;
