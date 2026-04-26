const express = require("express");
const path = require("path");

process.env.TZ = process.env.TZ || "Europe/Oslo";

const app = express();
const port = Number(process.env.PORT || 3000);
const publicDir = path.join(__dirname, "public");

app.disable("x-powered-by");

app.use(
  express.static(publicDir, {
    index: "index.html",
    extensions: ["html"],
    maxAge: process.env.NODE_ENV === "production" ? "7d" : 0,
  })
);

app.get("*", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.listen(port, () => {
  console.log(`mileo.live app running on port ${port}`);
});
