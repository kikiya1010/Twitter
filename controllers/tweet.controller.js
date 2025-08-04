const Tweet = require("../database/models/tweet.model");

const listerTousLesTweets = (request, response, next) => {
  Tweet.find({})
    .sort({ _id: -1 })
    .then((listeDeTweets) =>
      response.render("list-tweet", { tweets: listeDeTweets })
    )
    .catch((err) => {
      console.log(err);
      response.end();
    });
};

const afficherFormulairePourTweeter = (request, response, next) => {
  response.render("tweet-form");
};

const sauvegarderUnTweet = (request, response, next) => {
  const tweetBody = request.body;
  console.log90
  const newTweet = new Tweet(tweetBody);

  newTweet
    .save()
    .then((tweetEnregistre) => {
      response.redirect("/");
    })
    .catch((err) => {
      console.log(err);
      response.end();
    });
};

module.exports = {
  listerTousLesTweets,
  afficherFormulairePourTweeter,
  sauvegarderUnTweet,
};
