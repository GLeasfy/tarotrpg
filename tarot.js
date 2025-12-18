const baralhoOriginal = [
  { nome: "O Louco", imagem: "images/tarot/louco.jpg" },
  { nome: "O Mago", imagem: "images/tarot/mago.jpg" },
  { nome: "A Sacerdotisa", imagem: "images/tarot/sacerdotisa.jpg" },
  { nome: "A Imperatriz", imagem: "images/tarot/imperatriz.jpg" },
  { nome: "O Imperador", imagem: "images/tarot/imperador.jpg" },
  { nome: "O Hierofante", imagem: "images/tarot/hierofante.jpg" },
  { nome: "Os Amantes", imagem: "images/tarot/amantes.jpg" },
  { nome: "A Carruagem", imagem: "images/tarot/carruagem.jpg" },
  { nome: "A Justiça", imagem: "images/tarot/justiça.jpg" },
  { nome: "O Eremita", imagem: "images/tarot/eremita.jpg" },
  { nome: "A Roda da Fortuna", imagem: "images/tarot/fortuna.jpg" },
  { nome: "A Força", imagem: "images/tarot/força.jpg" },
  { nome: "O Sacrifício", imagem: "images/tarot/sacrificio.jpg" },
  { nome: "A Morte", imagem: "images/tarot/morte.jpg" },
  { nome: "A Temperança", imagem: "images/tarot/temperança.jpg" },
  { nome: "O Diabo", imagem: "images/tarot/diabo.jpg" },
  { nome: "A Torre", imagem: "images/tarot/torre.jpg" },
  { nome: "A Estrela", imagem: "images/tarot/estrela.jpg" },
  { nome: "A Lua", imagem: "images/tarot/lua.jpg" },
  { nome: "O Sol", imagem: "images/tarot/sol.jpg" },
  { nome: "O Julgamento", imagem: "images/tarot/julgamento.jpg" },
  { nome: "O Mundo", imagem: "images/tarot/mundo.jpg" }
];

// estado da tiragem
let deckDisponivel = [...baralhoOriginal];
let cartasNaMesa = 0;

const MAX_CARTAS = 10;

const deck = document.getElementById("deck");
const table = document.getElementById("table");
const shuffleBtn = document.getElementById("shuffle");

deck.addEventListener("click", sacarCarta);
shuffleBtn.addEventListener("click", embaralhar);

function sacarCarta() {
  if (cartasNaMesa >= MAX_CARTAS) return;
  if (deckDisponivel.length === 0) return;

  const random = Math.floor(Math.random() * deckDisponivel.length);
  const escolhida = deckDisponivel[random];

  // remove do deck disponível (não repete)
  deckDisponivel.splice(random, 1);

  const card = document.createElement("div");
  card.className = "card";

  const inner = document.createElement("div");
  inner.className = "card-inner";

  const front = document.createElement("img");
  front.className = "card-front";
  front.src = escolhida.imagem;

  const back = document.createElement("img");
  back.src = "images/tarot/verso.png";

  inner.appendChild(front);
  inner.appendChild(back);
  card.appendChild(inner);

  card.style.gridColumn = (cartasNaMesa % 5) + 2;
  card.style.gridRow = cartasNaMesa < 5 ? 1 : 2;

  table.appendChild(card);

  setTimeout(() => inner.classList.add("flipped"), 50);

  card.addEventListener("click", () => {
    card.remove();
    cartasNaMesa--;
  });

  cartasNaMesa++;
}

function embaralhar() {
  table.innerHTML = "";
  cartasNaMesa = 0;
  deckDisponivel = [...baralhoOriginal];
}
