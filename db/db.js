const mongoose = require("mongoose");

function connectToDb() {
  mongoose
    .connect(process.env.DB_CONNECT, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => {
      console.log("Connect To MongoDB");
    })
    .catch((err) => {
      console.error("Error in Connecting with MongoDB:", err.message);
    });
}

module.exports = connectToDb;
