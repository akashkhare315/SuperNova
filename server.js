require("dotenv").config();
const app = require("./src/app.js");
const connectDB = require("./src/db/db");

connectDB();

if (process.env.NODE_ENV !== "test") {
  app.listen(3000, () => {
    console.log("server is running port on 3000");
  });
}

// ✅ EXPORT APP FOR JEST
module.exports = app;
