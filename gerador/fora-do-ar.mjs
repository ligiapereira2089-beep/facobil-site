// Páginas publicadas enquanto o site está fora do ar (conteudo/estado.json com "no_ar": false).
const esc = (t) => String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function paginasForaDoAr(conteudo) {
  const g = conteudo.geral;
  // endereço completo: o 404 também é servido em subpastas, onde um caminho relativo falharia
  const base = String(g.dominio || "").replace(/\/$/, "");
  const html = `<!DOCTYPE html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(g.nome_empresa)} | Site em preparação</title>
<link rel="icon" href="${esc(base)}/favicon.png" type="image/png">
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#424242;color:#fff;font-family:"Open Sans",system-ui,sans-serif;text-align:center}
main{padding:2rem}
img{max-width:min(260px,70vw);height:auto}
h1{font-size:1.75rem;margin:2rem 0 .5rem}
p{margin:0;font-size:1.05rem}
</style>
</head>
<body>
<main>
<img src="${esc(base)}/${esc(g.logotipo_cabecalho)}" alt="${esc(g.nome_empresa)}">
<h1>Site em preparação</h1>
<p lang="en">Website under construction</p>
</main>
</body>
</html>
`;
  // sem bloquear os motores de busca: precisam de ler o "noindex" para retirar as páginas
  return { "index.html": html, "404.html": html, "en/index.html": html, "robots.txt": "User-agent: *\nAllow: /\nDisallow: /admin/\n" };
}
