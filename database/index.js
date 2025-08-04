const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb://localhost:27017/pfcs?readPreference=primary&ssl=false&directConnection=true"
  )
  .then(() => console.log(" Perfect "))
  .catch((e) => console.log(e));
