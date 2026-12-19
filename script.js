const botao = document.querySelector("#BaixarVideo");
const campo = document.querySelector(".LinkVideo input");

const API = "https://videodownloader-sv5t.onrender.com";

botao.addEventListener("click", async () => {
  const link = campo.value.trim();

  if (!link) {
    alert("Cole um link primeiro!");
    return;
  }

  let url;

  try {
    url = new URL(link);
  } catch {
    alert("Digite um link válido!");
    return;
  }

  if (url.protocol !== "https:") {
    alert("Utilize um endereço HTTPS.");
    return;
  }

  const plataformas = [
    "youtube.com",
    "youtu.be",
    "instagram.com",
    "facebook.com",
    "tiktok.com"
  ];

  const dominio = url.hostname.toLowerCase();

  const permitido = plataformas.some(site =>
    dominio === site || dominio.endsWith("." + site)
  );

  if (!permitido) {
    alert("Plataforma não reconhecida!");
    return;
  }

  botao.disabled = true;
  botao.textContent = "Enviando...";

  try {
    const resposta = await fetch(`${API}/api/solicitar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        link: link,
        formato: "mp3"
      })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.erro || "Erro na solicitação.");
    }

    alert(dados.mensagem);

  } catch (erro) {
    alert("Não foi possível conectar ao servidor: " + erro.message);

  } finally {
    botao.disabled = false;
    botao.textContent = "Baixar MP3";
  }
});
