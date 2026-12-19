const botao = document.querySelector("#BaixarVideo");
const campo = document.querySelector(".LinkVideo input");

botao.addEventListener("click", () => {
  const link = campo.value.trim();

  if (!link) {
    alert("Cole o link do vídeo primeiro!");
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

  const dominio = url.hostname.toLowerCase();

  const plataformas = [
    "youtube.com",
    "youtu.be",
    "instagram.com",
    "facebook.com",
    "tiktok.com"
  ];

  const permitido = plataformas.some(site =>
    dominio === site || dominio.endsWith("." + site)
  );

  if (!permitido) {
    alert("Plataforma não reconhecida!");
    return;
  }

  alert("Link reconhecido! Formato selecionado: MP3.");
});
