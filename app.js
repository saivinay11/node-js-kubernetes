const express = require("express");
const app = express();

const APP_NAME = process.env.APP_NAME || "k8s-demo-app";
const APP_ENV = process.env.APP_ENV || "dev";

app.get("/", (req, res) => {
  res.json({
    app: APP_NAME,
    environment: APP_ENV,
    message: "Kubernetes deployment successful 🚀"
  });
});

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.listen(3000, () => {
  console.log("App running on port 3000");
});
