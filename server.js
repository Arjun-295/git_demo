const app = require("./app.js");
let dotenv = require("dotenv");
dotenv.config();

app.listen(3001, "localhost", (err) => {
  if (err) {
    console.log("error occured in app");
  } else {
    console.log(`App is running on port ${process.env.PORT}`);
  }
});
