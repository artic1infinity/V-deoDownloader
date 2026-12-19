const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors({
  origin: "https://artic1infinity.github.io"
}));

app.use(express.json());

// Rota principal
app.get("/", (req, res) => {
  res.send("VideoDownloader Backend online!");
});

// Status da API
app.get("/api/status", (req, res) => {
  res.json({
    status: "online",
    projeto: "VideoDownloader",
    formato: "MP3"
  });
});

// Receber solicitação
app.post("/api/solicitar", (req, res) => {
  const { link, formato } = req.body;

  if (!link) {
    return res.status(400).json({
      erro: "Link não informado."
    });
  }

  if (formato !== "mp3") {
    return res.status(400).json({
      erro: "Formato não permitido."
    });
  }

  res.json({
    status: "recebido",
    mensagem: "Solicitação recebida pelo VideoDownloader!",
    formato: "MP3"
  });
});

// Inicialização
app.listen(PORT, "0.0.0.0", () => {
  console.log(`VideoDownloader iniciado na porta ${PORT}`);
});
