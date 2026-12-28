const UI = {
  story: ["The night of the storm", "A noite da tempestade"],
  who: ["Who is who", "Quem é quem"],
  contents: ["Contents", "Índice"],
  island: ["The four shores", "As quatro margens"],
  download: ["Play the game", "Jogar"],
  cover: ["Cover", "Capa"],
};
// The least a PC needs. Measured on a GTX 1650 Ti (130 frames a second or more at 1080p) and on an Intel UHD (17 to 45 at 720p).
const NEEDS = [
  [["System", "Sistema"], ["Windows 10 or 11, 64-bit", "Windows 10 ou 11, de 64 bits"]],
  [["Processor", "Processador"], ["Intel or AMD with 4 cores", "Intel ou AMD com 4 núcleos"]],
  [["Graphics", "Placa gráfica"], ["2 GB and DirectX 12, like a GTX 1050", "2 GB e DirectX 12, como a GTX 1050"]],
  [["Memory", "Memória"], ["8 GB of RAM", "8 GB de RAM"]],
  [["Disk", "Disco"], ["1 GB free", "1 GB livre"]],
];
// The newest release of this repository.
const GAME = "https://github.com/LeoM7812/wildpage-site/releases/latest/download/";
const SYSTEMS = {
  windows: "M1 3.6 10.6 2.3V11.4H1zM11.8 2.1 23 .6V11.4H11.8zM1 12.6h9.6v9.1L1 20.4zM11.8 12.6H23v10.8l-11.2-1.5z",
  android: "M1 18a11 11 0 0 1 5.3-9.2L4.4 5.5a.6.6 0 0 1 1-.6l2 3.3a11.4 11.4 0 0 1 9.2 0l2-3.3a.6.6 0 0 1 1 .6l-1.9 3.3A11 11 0 0 1 23 18zM7 15.2a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2zM17 15.2a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2z",
  apple: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701",
};
const system = id => `<svg class="system" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${SYSTEMS[id]}"/></svg>`;
const STORY = [
  ["On this island, some words change reality when they are written on paper made from its own trees. One sentence held up a bridge in the storms. Another told the water how far it could rise.", "Nesta ilha, há palavras que mudam a realidade quando são escritas em papel feito das suas árvores. Uma frase segurava uma ponte durante as tempestades. Outra dizia à água até onde podia subir."],
  ["So that the words would not contradict each other, they were bound into a single grimoire. Beside it lay a journal, which said who had asked for each change, and why.", "Para que as palavras não se contradissessem, juntaram-nas num só grimório. Ao lado ficava um diário, que dizia quem tinha pedido cada mudança, e porquê."],
  ["Then somebody added one sentence too many. The rivers stopped. The fire hung still in the air. A gust went through the workshop, tore the journal and scattered the pages over the island.", "Depois, alguém acrescentou uma frase a mais. Os rios pararam. O fogo ficou suspenso no ar. Uma rajada atravessou a oficina, rasgou o diário e espalhou as páginas pela ilha."],
  ["Some pages hid in machines, others in creatures. Four of them chose people who could write magic again. Six months have passed.", "Umas páginas esconderam-se em máquinas, outras em criaturas. Quatro escolheram pessoas capazes de voltar a escrever magia. Passaram seis meses."],
];
const QUESTION = ["Who wrote the last sentence?", "Quem escreveu a última frase?"];
const SHORES = [
  ["ember", "ember_reach", ["A coast of black sand, where people live inside old furnaces. The fire moves against the wind.", "Uma costa de areia negra, onde se vive dentro de antigos fornos. O fogo anda contra o vento."]],
  ["quay", "tidewrack_quay", ["A town on stilts, with a library sinking in the water. The flood gates obey the dead.", "Uma povoação sobre estacas, com uma biblioteca a afundar-se na água. As comportas obedecem aos mortos."]],
  ["bells", "bellwake_heights", ["Mills, ribbons and towers on a slope of white stone. The bells have started to lie.", "Moinhos, fitas e torres numa encosta de pedra branca. Os sinos começaram a mentir."]],
  ["briar", "briarloom_hollow", ["A village between the roots of giant trees. The orchard has started to keep people.", "Uma aldeia entre as raízes de árvores gigantes. O pomar começou a guardar pessoas."]],
];

// English unless the reader has chosen Portuguese.
let pt = 0;
try { pt = Number(localStorage.getItem("pt") ?? 0); } catch { /* No storage: the choice lasts while the page is open. */ }
const t = pair => pair[pt];
const words = html => html.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const picture = (id, alt, how = "") => `<img src="img/${id}.jpg" alt="${words(alt)}" ${how}>`;

const face = who => `<a href="#${who.id}" style="--tint:${who.tint}">${picture(who.veiled ? who.id : "face_" + who.id, "")}${who.name}</a>`;
const faces = (group, small = "") => `<h3>${t(GROUPS[group])}</h3><div class="faces ${small}">${LORE.filter(who => who.group === group).map(face).join("")}</div>`;

const shore = ([id, map, text]) => `<h2>${t(REGIONS[id])}</h2>${picture(map, "", 'class="view"')}<p>${t(text)}</p>
  <div class="faces small">${LORE.filter(who => who.home === id && who.group !== "forces").map(face).join("")}</div>`;
const opening = home => ["ember", "quay"].includes(home) ? "island" : "heights";

const chapter = (id, title) => `<li><a href="#${id}" data-page="${PAGES.findIndex(page => page.id === id)}"><span>${title}</span></a></li>`;
const first = group => LORE.find(who => who.group === group).id;

// Each opening of the book: what is on the left and on the right. The cover has no left.
const PAGES = [
  { id: "cover", title: () => t(UI.cover), r: () => ["cover", `<div><h1>Wildpage</h1><p class="sub">${t(["The Torn Journal", "O Diário Rasgado"])}</p>
    <p>${t(["On this island, words shape reality.<br>One night, the journal tore apart. And magic lost its way.", "Nesta ilha, as palavras mudam a realidade.<br>Uma noite, o diário rasgou-se. E a magia perdeu o rumo."])}</p>
    <a class="open" href="#download">${t(UI.download)} ↗</a> <a class="open plain" href="#contents">${t(["Open the journal", "Abrir o diário"])}</a>
    <nav class="starters" aria-label="${t(["Meet the mages", "Conhece os magos"])}">
      ${["cael", "neria", "siro", "iria"].map(id => {
        const mage = LORE.find(person => person.id === id);
        return `<a href="#${id}"><img src="img/face_${id}.jpg" alt="">${mage.name}</a>`;
      }).join("")}
    </nav></div>`] },
  { id: "contents", title: () => t(UI.contents),
    l: () => ["", `<h2>${t(UI.contents)}</h2><ol class="contents">${chapter("story", t(UI.story))}${chapter("who", t(UI.who))}
      ${Object.keys(GROUPS).map(group => chapter(first(group), t(GROUPS[group]))).join("")}${chapter("island", t(UI.island))}${chapter("download", t(UI.download))}</ol>`],
    r: () => ["", `<h3>${t(["Four people can write magic again", "Quatro pessoas voltaram a escrever magia"])}</h3><div class="faces four">${LORE.slice(0, 4).map(face).join("")}</div>
      <p class="hint">${t(["Turn the pages with your finger, with the edge of the page, or with the arrow keys.", "Vira as folhas com o dedo, pela ponta da folha ou com as setas do teclado."])}</p>`] },
  { id: "story", title: () => t(UI.story),
    l: () => ["", `<h2>${t(UI.story)}</h2><p>${t(STORY[0])}</p>${picture("first_crossing", "", 'class="strip"')}<p>${t(STORY[1])}</p>`],
    r: () => ["", `<p>${t(STORY[2])}</p>${picture("letters_in_the_wind", "", 'class="strip"')}<p>${t(STORY[3])}</p><p><br></p><blockquote>${t(QUESTION)}</blockquote>`] },
  { id: "who", title: () => t(UI.who),
    l: () => ["", `<h2>${t(UI.who)}</h2>${faces("mages")}`],
    r: () => ["", faces("people", "small") + faces("between", "small") + faces("forces", "small")] },
  ...LORE.map(who => ({ id: who.id, title: () => who.name, tint: who.tint, group: who.group,
    l: () => ["art", picture(who.id, who.veiled ? "" : who.name, 'class="glued"')],
    r: () => ["", `<h2>${who.name}</h2><p class="kind">${t(who.kind)}${who.home ? ` · <a href="#${who.home === "court" ? "story" : opening(who.home)}">${t(REGIONS[who.home])}</a>` : ""}</p>
      ${who.quote ? `<blockquote>${t(["“", "“"])}${words(t(who.quote))}”${who.by ? `<cite>${who.by}</cite>` : ""}</blockquote>` : ""}
      ${t(who.text).split("\n").map(line => `<p>${words(line)}</p>`).join("")}
      ${who.spells ? `<ul class="spells">${who.spells.map(spell => `<li>${t(spell)}</li>`).join("")}</ul>` : ""}`] })),
  { id: "island", title: () => t(UI.island), l: () => ["", shore(SHORES[0])], r: () => ["", shore(SHORES[1])] },
  { id: "heights", group: "island", title: () => `${t(REGIONS.bells)}, ${t(REGIONS.briar)}`, l: () => ["", shore(SHORES[2])], r: () => ["", shore(SHORES[3])] },
  { id: "download", title: () => t(UI.download),
    l: () => ["", `<h2>${t(UI.download)}</h2><p>${t(["Choose Cael, Néria, Íria or Siro, and take their book to the island.", "Escolhe Cael, Néria, Íria ou Siro, e leva o seu livro para a ilha."])}</p>
      <p><a class="open" href="play/">${t(["Play in the browser", "Jogar no browser"])}</a></p>
      <p class="hint">${t(["On a computer, with Chrome or Edge. The first time it brings about 120 MB and keeps them in the browser. The light is simpler than in the game you download.", "Num computador, com o Chrome ou o Edge. Da primeira vez traz cerca de 120 MB, que ficam guardados no browser. A luz é mais simples do que no jogo que se descarrega."])}</p>
      <p><a class="open" href="${GAME}Wildpage-windows.zip">${system("windows")}Windows · 219 MB</a> <a class="open" href="${GAME}Wildpage-mac.zip">${system("apple")}Mac · 241 MB</a> <a class="open" href="${GAME}Wildpage.apk">${system("android")}Android · 395 MB</a></p>
      <p class="soon">${t(["Not ready yet:", "Ainda por fazer:"])} <span>${system("apple")}iPhone</span></p>
      <p class="hint">${t(["The game is free, in English and Portuguese. This is an early version, so you may find mistakes.", "O jogo é grátis, em português e em inglês. É uma versão inicial, por isso podes encontrar erros."])}</p>`],
    r: () => ["", `<h3>${t(["What your PC needs at least", "O mínimo que o PC precisa"])}</h3>
      <dl class="needs">${NEEDS.map(([part, least]) => `<dt>${t(part)}</dt><dd>${t(least)}</dd>`).join("")}</dl>
      <p class="hint">${t(["On weaker graphics, like Intel UHD, the game opens but is not smooth.", "Em placas mais fracas, como a Intel UHD, o jogo abre mas não corre bem."])}</p>
      <h3>Windows</h3><p>${t(["Take the Wildpage folder out of the zip file and open Wildpage.exe. Windows may say that it does not know the game, because it is not signed. To go on, choose “More info” and then “Run anyway”.", "Tira a pasta Wildpage do ficheiro zip e abre o Wildpage.exe. O Windows pode dizer que não conhece o jogo, porque não está assinado. Para continuar, escolhe “Mais informações” e depois “Executar mesmo assim”."])}</p>`] },
  { id: "install", group: "download", title: () => "Mac, Android", l: () => ["", `<h2>Mac</h2><p>${t(["Open the zip file and move Wildpage to Applications. The Mac will stop it the first time, because it is not signed by Apple. Go to System Settings, Privacy & Security, and choose “Open Anyway”. It needs macOS 13 with an Apple chip, or macOS 11 with an Intel one. This version has not been tried on a real Mac yet.", "Abre o ficheiro zip e passa o Wildpage para as Aplicações. O Mac bloqueia-o na primeira vez, porque não está assinado pela Apple. Vai às Definições do Sistema, Privacidade e segurança, e escolhe “Abrir mesmo assim”. Precisa do macOS 13 com um chip Apple, ou do macOS 11 com um Intel. Esta versão ainda não foi experimentada num Mac verdadeiro."])}</p>`], r: () => ["", `<h2>Android</h2><p>${t(["Open the file on your phone and let the browser install it. Android will ask you first. The phone needs a 64-bit processor and Vulkan. This version has not been tried on a real phone yet.", "Abre o ficheiro no telemóvel e deixa o browser instalá-lo. O Android pergunta primeiro. O telemóvel precisa de um processador de 64 bits e de Vulkan. Esta versão ainda não foi experimentada num telemóvel verdadeiro."])}</p>
      <p class="unwritten">${t(["The next page has yet to be written.", "A próxima página ainda está por escrever."])}</p><p>${t(["Wildpage is still being made.", "O Wildpage ainda está a ser feito."])}</p>
      <p><a href="#cover">${t(["Close the book", "Fechar o livro"])}</a></p>`] },
];

const book = document.getElementById("book");
const narrow = matchMedia("(max-width: 820px)");
const still = matchMedia("(prefers-reduced-motion: reduce)");
let at = 0;
let turning = null;

const make = (kind, html = "") => Object.assign(document.createElement("div"), { className: kind, innerHTML: html });

function side(i, which) {
  if (!PAGES[i][which]) return null;
  const [kind, html] = PAGES[i][which]();
  const page = make(`page ${which} ${kind}`, html);
  if (PAGES[i].tint) page.style.setProperty("--tint", PAGES[i].tint);
  return page;
}

// Everything on one leaf, for a phone.
function sheet(i) {
  const whole = make("sheet");
  whole.append(...["l", "r"].map(which => side(i, which)).filter(page => page && page.innerHTML));
  return whole;
}

function half(kind, page) {
  const place = make("half " + kind);
  if (page) place.append(page);
  return place;
}

const lay = (left, right) => narrow.matches ? [half("whole", sheet(right))] : [half("l", side(left, "l")), half("r", side(right, "r"))];

function appear() {
  if (!still.matches) book.animate({ opacity: [0, 1] }, 350);
}

function show(i) {
  at = i;
  book.replaceChildren(...lay(i, i));
  // The cover fills the screen, so it comes in softly after the book has closed.
  if (i === 0 && !book.classList.contains("closed")) appear();
  book.classList.toggle("closed", i === 0);
  const name = PAGES[i].title();
  document.documentElement.lang = pt ? "pt-PT" : "en";
  document.title = i ? `${name} · Wildpage` : "Wildpage";
  document.getElementById("where").textContent = name;
  for (const [id, to, arrow] of [["before", i - 1, "‹\u00a0"], ["after", i + 1, "\u00a0›"]]) {
    const link = document.getElementById(id);
    if (PAGES[to]) {
      link.href = "#" + PAGES[to].id;
      link.textContent = id === "before" ? arrow + PAGES[to].title() : PAGES[to].title() + arrow;
    } else link.removeAttribute("href");
  }
  const play = document.getElementById("play");
  play.textContent = t(UI.download);
  document.getElementById("menu").textContent = t(UI.contents);
  document.getElementById("menu").style.visibility = i < 2 ? "hidden" : "";
  const language = document.getElementById("language");
  language.textContent = pt ? "English" : "Português";
  language.lang = pt ? "en" : "pt-PT";
  const here = PAGES[i].group ?? PAGES[i].id;
  document.getElementById("tabs").innerHTML = [["story", "story", UI.story], ...Object.entries(GROUPS).map(([group, name]) => [group, first(group), name]), ["island", "island", UI.island]]
    .map(([key, id, name]) => `<a href="#${id}" ${key === here ? 'aria-current="true"' : ""}>${t(name)}</a>`).join("");
}

// Lifts the leaf between this opening and another. set(0) is where it starts and set(1) where it lands.
function lift(to) {
  const from = at;
  const on = to > from;
  const leaf = make("leaf");
  leaf.setAttribute("aria-hidden", "true");
  if (narrow.matches) leaf.append(sheet(on ? from : to));
  else leaf.append(side(Math.min(from, to), "r"), side(Math.max(from, to), "l"));
  book.replaceChildren(...lay(Math.min(from, to), Math.max(from, to)), leaf);
  // On a phone only one of the two is seen under the leaf.
  if (narrow.matches) book.firstChild.replaceChildren(sheet(on ? to : from));
  // A turning leaf has the size of the book, also when it is the cover.
  if (from === 0) appear();
  book.classList.remove("closed");
  let done = 0;
  const set = amount => {
    done = Math.max(0, Math.min(1, amount));
    leaf.style.transform = `rotateY(${-180 * (on ? done : 1 - done)}deg)`;
  };
  set(0);
  return { to, set, get done() { return done; } };
}

function land(turn, there) {
  const start = turn.done;
  const long = 750 * Math.abs((there ? 1 : 0) - start);
  const began = performance.now();
  const from = at;
  turning = { finish() { cancelAnimationFrame(this.frame); turning = null; show(there ? turn.to : from); } };
  const step = now => {
    const part = long ? Math.min(1, Math.max(0, (now - began) / long)) : 1;
    const eased = part < .5 ? 2 * part * part : 1 - 2 * (1 - part) ** 2;
    turn.set(start + ((there ? 1 : 0) - start) * eased);
    if (part < 1) turning.frame = requestAnimationFrame(step);
    else turning.finish();
  };
  turning.frame = requestAnimationFrame(step);
}

function go(to) {
  turning?.finish();
  if (to === at) return;
  const inside = book.contains(document.activeElement);
  if (still.matches) show(to);
  else land(lift(to), true);
  // The link that was pressed is gone with its page.
  if (inside) book.focus({ preventScroll: true });
}

const wanted = () => Math.max(0, PAGES.findIndex(page => page.id === location.hash.slice(1)));
addEventListener("hashchange", () => go(wanted()));
const step = by => { if (PAGES[wanted() + by]) location.hash = PAGES[wanted() + by].id; };

addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowRight") step(1);
  else if (event.key === "ArrowLeft") step(-1);
  else if (event.key === "Escape" && at > 1) location.hash = "contents";
});

// Turning by hand: a finger anywhere, the mouse from the outer edge so that words can still be selected.
let drag = null;
book.addEventListener("pointerdown", event => {
  if (turning || drag || still.matches || event.button) return;
  const box = book.getBoundingClientRect();
  const across = (event.clientX - box.left) / box.width;
  if (event.pointerType === "mouse" && across > .1 && across < .9) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, wide: box.width * (narrow.matches ? 1 : .8), turn: null };
});
addEventListener("pointermove", event => {
  if (event.pointerId !== drag?.id) return;
  const x = event.clientX - drag.x;
  if (!drag.turn) {
    if (Math.abs(x) < 10) return;
    const to = at + (x < 0 ? 1 : -1);
    if (Math.abs(event.clientY - drag.y) > Math.abs(x) || !PAGES[to]) { drag = null; return; }
    drag.on = x < 0 ? -1 : 1;
    drag.turn = lift(to);
    book.setPointerCapture(event.pointerId);
    getSelection().removeAllRanges();
  }
  drag.turn.set(x * drag.on / drag.wide);
});
function release(event) {
  if (event.pointerId !== drag?.id) return;
  const { turn } = drag;
  drag = null;
  if (!turn) return;
  const there = event.type === "pointerup" && turn.done > .18;
  land(turn, there);
  if (there) history.pushState(null, "", "#" + PAGES[turn.to].id);
  // The click that ends a drag must not open a link.
  const stop = click => { click.preventDefault(); click.stopPropagation(); };
  addEventListener("click", stop, { capture: true, once: true });
  setTimeout(() => removeEventListener("click", stop, true));
}
addEventListener("pointerup", release);
addEventListener("pointercancel", release);
book.addEventListener("dragstart", event => event.preventDefault());

document.getElementById("language").addEventListener("click", () => {
  turning?.finish();
  pt = 1 - pt;
  try { localStorage.setItem("pt", pt); } catch { /* Same as above. */ }
  show(at);
});
narrow.addEventListener("change", () => { turning?.finish(); show(at); });
show(wanted());
