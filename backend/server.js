const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("VideoDownloader Backend online!");
});

app.get("/api/status", (req, res) => {
  res.json({
    status: "online",
    projeto: "VideoDownloader",
    formato: "MP3"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor iniciado na porta ${PORT}`);
});
