/* ================= CONFIGURAÇÕES — edite aqui ================= */
const WHATSAPP = "5547997138542";
const YOUTUBE  = "https://www.youtube.com/@EscolaDeMagos";
const INSTAGRAM = "#"; // coloque aqui o link do Instagram quando criar, ex: "https://instagram.com/seuuser"
/* ============================================================== */

const SERVICOS = [
 {grupo:"g-tarot", id:"tarot-30", img:"tarot.jpg", pos:"50% 60%", nome:"Tiragem de Tarot — 30 minutos", preco:70, meta:"30 minutos",
  desc:"Tiragem de Tarot Escola de Magos. Saiba tudo que sempre quis saber sobre sua vida: passado, presente, futuro, amores, espiritual e muito mais. O tarot serve para nos mostrar nosso caminho atual e nos aconselhar."},
 {grupo:"g-tarot", id:"tarot-60", img:"tarot.jpg", pos:"50% 60%", nome:"Tiragem de Tarot — 1 hora", preco:100, meta:"1 hora",
  desc:"Tiragem de Tarot Escola de Magos. Saiba tudo que sempre quis saber sobre sua vida: passado, presente, futuro, amores, espiritual e muito mais. O tarot serve para nos mostrar nosso caminho atual e nos aconselhar."},
 {grupo:"g-tarot", id:"anjo-daemon", img:"anjo-daemon.jpg", pos:"50% 45%", nome:"Tiragem Anjo e Daemon Guardião", preco:70, meta:"Pede nome completo e data de nascimento", campos:true,
  desc:"Através do seu nome completo e data de nascimento, veremos tanto pelo seu mapa astral quanto pelas cartas as ligações energéticas com daemons e anjos próximos a você, além do seu anjo e daemon do dia de nascimento."},
 {grupo:"g-oraculos", id:"runas", img:"runas-hecate.jpg", pos:"50% 28%", nome:"Runas de Hécate", preco:130, meta:"Oráculo da Deusa",
  desc:"Runas consagradas a Hécate, nas quais a própria Deusa responde suas perguntas e dá conselhos sobre sua vida, de forma mais direta que o tarot. Descubra agora o que a Deusa tem para te falar."},
 {grupo:"g-rituais", id:"goetia", img:"goetia.jpg", pos:"50% 40%", nome:"Rito de Goetia", preco:800, meta:"Consulta prévia inclusa",
  desc:"Rituais de Goetia para quase todas as finalidades, exceto morte ou destruição extrema. Antes do ritual faremos uma consulta prévia para ver os melhores daemons para o seu caso e o melhor caminho. Mude sua realidade agora."},
 {grupo:"g-rituais", id:"angelical", img:"angelical.jpg", pos:"50% 30%", nome:"Ritual de Magia Angelical", preco:550, meta:"72 anjos e 7 arcanjos",
  desc:"Ritos de magia angelical para qualquer finalidade, exceto destruição e morte. Veremos através das cartas o melhor anjo entre os 72 anjos e os 7 arcanjos para usar no ritual. Mude sua realidade agora com os anjos cabalísticos!"}
];

const brl = v => "R$ " + v.toLocaleString("pt-BR",{minimumFractionDigits:0}) + ",00";
const $ = id => document.getElementById(id);

SERVICOS.forEach(s=>{
  const el = document.createElement("div");
  el.className = "card";
  el.innerHTML = `<img src="${s.img}" style="object-position:${s.pos||'center'}" alt="${s.nome}" loading="lazy"><h4>${s.nome}</h4><div class="meta">${s.meta}</div><p>${s.desc}</p>
    <div class="price">${brl(s.preco)}</div><button class="btn" data-id="${s.id}">CONTRATAR</button>`;
  $(s.grupo).appendChild(el);
});

$("lnk-wa").href = $("wa-float").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Olá! Vim pelo site da Escola de Magos.");
$("lnk-yt").href = YOUTUBE;
$("lnk-ig").href = INSTAGRAM;

let atual = null;
document.addEventListener("click", e=>{
  const b = e.target.closest("button[data-id]");
  if(!b) return;
  atual = SERVICOS.find(s=>s.id===b.dataset.id);
  $("m-title").textContent = atual.nome;
  $("m-price").textContent = brl(atual.preco);
  $("m-desc").textContent = atual.desc;
  $("m-nasc").style.display = atual.campos ? "block" : "none";
  $("f-nome").value = "";
  $("m-ok").checked = false; $("m-err").textContent = "";
  $("overlay").classList.add("open");
});
const fechar = ()=>$("overlay").classList.remove("open");
$("close").onclick = $("m-cancel").onclick = fechar;
$("overlay").addEventListener("click", e=>{ if(e.target.id==="overlay") fechar(); });

$("m-confirm").onclick = ()=>{
  const err = $("m-err");
  const nome = $("f-nome").value.trim();
  if(!nome){ err.textContent = "Informe seu nome completo."; return; }
  if(atual.campos && !$("f-nasc").value){ err.textContent = "Informe a data de nascimento."; return; }
  if(!$("m-ok").checked){ err.textContent = "Marque a caixa de ciência para continuar."; return; }
  let msg = "Olá! Vim pelo site da Escola de Magos e quero contratar:\n\n" +
            "Serviço: " + atual.nome + "\nValor: " + brl(atual.preco) + "\nMeu nome: " + nome;
  if(atual.campos){
    const [a,m,d] = $("f-nasc").value.split("-");
    msg += "\nData de nascimento: " + d + "/" + m + "/" + a;
  }
  window.location.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
};
