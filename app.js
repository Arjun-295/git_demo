let express = require("express");
let authRouter = require("./routes/authRouter.js");

let app = express();

app.use(express.json());

app.use("/auth", authRouter);

app.use((err, req, res, next) => {
  console.log("It shows error", err);
  res.status(500).json({
    err: "Error occured",
    msg: err.message,
  });
});

module.exports = app;
