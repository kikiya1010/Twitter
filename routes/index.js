const router = require("express").Router();
const userRouter = require("./user.routes");

const getHome = (request, response, next) => {
  response.render("home");
};
const {
  listerTousLesTweets,
  afficherFormulairePourTweeter,
  sauvegarderUnTweet,
} = require("../controllers/tweet.controller");

router.post("/tweets/create", sauvegarderUnTweet);
router.get("/", listerTousLesTweets);
router.get("/tweet", afficherFormulairePourTweeter);

router.use("/user", userRouter);
router.use("/", getHome);

module.exports = router;