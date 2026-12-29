// MatchaBliss: menu, cup builder, cart and demo order form in plain JavaScript.

// Each item: [id, name, price, text]. Items in "photos" need a picture at images/<id>.webp.
// Items in "boards" are shown as slides beside the list, drawn in art.js.
// To use a real photo for one of them, add images/<id>.webp and write its id in PHOTO_READY.
const PHOTO_READY = [];

const SECTIONS = [
  { name: "Matcha", photos: [
    ["matcha-latte", "Matcha latte", 900, "Whisked matcha with steamed milk."],
    ["matcha-cappuccino", "Matcha cappuccino", 950, "Less milk, more foam, stronger tea."],
    ["pistachio-matcha", "Pistachio matcha", 1150, "Matcha and pistachio, warm in a glass cup."],
    ["cloud-latte", "Cloud latte", 1050, "Matcha under a spoon of soft milk foam."],
    ["cinnamon-matcha", "Cinnamon matcha", 1000, "Served with a cinnamon stick to stir."],
    ["oat-matcha", "Oat matcha latte", 1000, "Oat milk, a little sweeter and rounder."],
    ["dusted-matcha", "Dusted matcha", 950, "Finished with powder sifted at the bar."],
    ["usucha", "Usucha", 800, "Matcha and water, whisked thin. No milk."]
  ] },
  { name: "Iced", photos: [
    ["strawberry-matcha", "Strawberry matcha", 1100, "Crushed strawberries, milk and a green top."],
    ["iced-matcha", "Iced matcha", 850, "Matcha, cold water and ice. Nothing else."],
    ["boba-matcha", "Boba matcha", 1150, "Iced matcha milk with brown sugar pearls."],
    ["matcha-frappe", "Matcha frappe", 1200, "Blended with ice and finished with cream."],
    ["mint-cooler", "Mint cooler", 1000, "Matcha, lime and fresh mint over ice."],
    ["dirty-matcha", "Dirty matcha", 1100, "Both sides of the bar: matcha, milk, espresso."],
    ["slow-pour", "Slow-pour matcha", 1050, "Poured over cold milk so the layers stay."]
  ], boards: [{ items: [
    ["iced-latte", "Iced latte", 900, "Double shot, cold milk, ice."],
    ["iced-spanish", "Iced Spanish latte", 1000, "Sweetened with condensed milk."],
    ["iced-caramel", "Iced caramel macchiato", 1050, "Vanilla milk, espresso, caramel."],
    ["iced-mocha", "Iced mocha", 1050, "Dark chocolate and espresso."],
    ["iced-americano", "Iced americano", 700, "Espresso over cold water."],
    ["cold-brew", "Cold brew", 900, "Steeped overnight, never heated."]
  ] }] },
  { name: "Coffee", boards: [{ items: [
    ["espresso", "Espresso", 450, "A double, short and dark."],
    ["americano", "Americano", 600, "Espresso with hot water."],
    ["flat-white", "Flat white", 800, "Double shot, thin silky milk."],
    ["cappuccino", "Cappuccino", 850, "Equal parts coffee, milk and foam."],
    ["latte", "Caffe latte", 850, "The gentle one, mostly milk."],
    ["spanish-latte", "Spanish latte", 950, "Sweetened with condensed milk."],
    ["caramel-macchiato", "Caramel macchiato", 1000, "Vanilla milk, espresso, caramel."],
    ["mocha", "Mocha", 1000, "Dark chocolate and espresso."],
    ["v60", "V60", 900, "Filter coffee, brewed by hand."],
    ["arabic-coffee", "Arabic coffee", 750, "Light roast, cardamom, three dates."]
  ] }] },
  { name: "Caramel & more", boards: [{ items: [
    ["caramel-matcha", "Caramel matcha latte", 1050, "Matcha, warm milk, caramel at the bottom."],
    ["iced-caramel-matcha", "Iced caramel matcha", 1100, "Layered cold, with caramel down the glass."],
    ["caramel-latte", "Caramel latte", 950, "Espresso, milk and caramel sauce."],
    ["salted-caramel-brew", "Salted caramel cold brew", 1100, "Cold brew under salted caramel foam."],
    ["hazelnut-latte", "Hazelnut latte", 950, "Toasted hazelnut and double shot."],
    ["vanilla-latte", "Vanilla latte", 950, "Real vanilla, not too sweet."],
    ["pistachio-latte", "Pistachio latte", 1100, "Pistachio cream and crushed nuts."],
    ["rose-latte", "Rose latte", 1000, "Rose syrup, milk and a light shot."]
  ] }] },
  { name: "Tea", boards: [{ items: [
    ["green-tea", "Green tea", 600, "Loose leaf, brewed light."],
    ["karak", "Karak", 400, "Strong black tea, milk, cardamom."],
    ["moroccan-mint", "Moroccan mint", 650, "Green tea with a handful of mint."],
    ["hojicha", "Hojicha", 700, "Roasted green tea, low in caffeine."],
    ["genmaicha", "Genmaicha", 700, "Green tea with toasted rice."],
    ["english-breakfast", "English breakfast", 550, "Black tea, with milk if you like."],
    ["chamomile", "Chamomile", 600, "Whole flowers, no caffeine."]
  ] }] },
  { name: "Desserts", food: true, photos: [
    ["matcha-ice-cream", "Matcha ice cream", 800, "Creamy scoops with a mint leaf."],
    ["matcha-dessert-cup", "Matcha dessert cup", 900, "Whipped matcha cream, served chilled."],
    ["matcha-cream-jar", "Matcha cream jar", 950, "Cold milk under whipped matcha."],
    ["midnight-scoops", "Midnight scoops", 1000, "Matcha ice cream with dark chocolate."]
  ] },
  { name: "Food", food: true, boards: [
    { title: "Bakery", items: [
      ["croissant", "Butter croissant", 550, "Baked every morning."],
      ["zaatar-croissant", "Zaatar croissant", 650, "With zaatar and white cheese."],
      ["glazed-doughnut", "Glazed doughnut", 350, "The plain one, still the best."],
      ["matcha-doughnut", "Matcha doughnut", 450, "Dipped in matcha white chocolate."],
      ["caramel-doughnut", "Caramel doughnut", 450, "Caramel glaze with a pinch of salt."],
      ["doughnut-bites", "Doughnut bites, box of 10", 900, "Mixed flavours, made to share."],
      ["cinnamon-roll", "Cinnamon roll", 750, "Warm, with cream cheese icing."],
      ["blueberry-muffin", "Blueberry muffin", 600, "Crumble on top."],
      ["date-cake", "Date cake", 800, "Sticky, with toffee sauce."]
    ] },
    { title: "Breakfast and sandwiches", items: [
      ["egg-bagel", "Egg and cheese bagel", 850, "Toasted sesame bagel."],
      ["turkey-croissant", "Turkey croissant", 1050, "Smoked turkey and melted cheese."],
      ["halloumi-wrap", "Halloumi wrap", 950, "Grilled halloumi, tomato, mint."],
      ["chicken-pesto", "Chicken pesto sandwich", 1200, "On pressed ciabatta."],
      ["tuna-melt", "Tuna melt", 1150, "Sourdough, cheddar, pickles."],
      ["shakshuka-toast", "Shakshuka toast", 1100, "Two eggs in spiced tomato."]
    ] }
  ] }
];
const POPULAR = ["dirty-matcha", "matcha-latte", "strawberry-matcha", "boba-matcha", "pistachio-matcha", "matcha-frappe", "matcha-cream-jar"];

const MENU = SECTIONS.flatMap((section) => {
  const make = (photo) => ([id, name, price, text]) => ({ id, name, price, text, photo, food: Boolean(section.food) });
  return [
    ...(section.photos || []).map(make(true)),
    ...(section.boards || []).flatMap((board) => board.items.map((line) => make(PHOTO_READY.includes(line[0]))(line)))
  ];
});
const LARGE_EXTRA = 200;
const STORE_KEY = "matchabliss-cart";

const $ = (id) => document.getElementById(id);
const find = (id) => MENU.find((item) => item.id === id) || customCup(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const linePrice = (line) => (find(line.id).price + (line.size === "Large" ? LARGE_EXTRA : 0)) * line.qty;

/* ---------- Cup builder: choices and prices ---------- */
// A built cup is saved as an id such as "cup:iced:half:oat:boba+foam:caramel", so the cart can rebuild its name and price.
const BASES = {
  matcha: { label: "matcha", extra: 0, colour: "#7fa83a", stage: "#596a30" },
  espresso: { label: "espresso", extra: 0, colour: "#4a2613", stage: "#5b3a26" },
  half: { label: "half and half", extra: 150, colour: "#7fa83a", stage: "#7a5b3a" }
};
const MILKS = {
  fresh: { label: "", extra: 0, colour: "#fffaf0" },
  oat: { label: "oat milk", extra: 100, colour: "#f3e3c6" },
  coconut: { label: "coconut milk", extra: 100, colour: "#ffffff" },
  none: { label: "no milk", extra: 0 }
};
const EXTRAS = {
  strawberry: { label: "strawberry", extra: 200 },
  boba: { label: "boba", extra: 200 },
  foam: { label: "vanilla foam", extra: 150 }
};
const FLAVOURS = {
  plain: { label: "", extra: 0 },
  caramel: { label: "caramel", extra: 150, colour: "#c9781f" },
  vanilla: { label: "vanilla", extra: 150, colour: "#f3dca4" },
  hazelnut: { label: "hazelnut", extra: 150, colour: "#8a5528" },
  pistachio: { label: "pistachio", extra: 150, colour: "#a9bf57" },
  rose: { label: "rose", extra: 150, colour: "#e0607f" }
};
const CUP_PRICE = 850;
const rs = (amount) => `Rs ${amount.toLocaleString("en-US")}`;

function customCup(id) {
  const [kind, temp, base, milk, extraText, flavour = "plain"] = String(id).split(":");
  const extras = extraText ? extraText.split("+") : [];
  const known = kind === "cup" && ["iced", "hot"].includes(temp) && Object.hasOwn(BASES, base) &&
    Object.hasOwn(MILKS, milk) && Object.hasOwn(FLAVOURS, flavour) && extras.every((e) => Object.hasOwn(EXTRAS, e));
  if (!known) return undefined;
  const parts = [`${temp === "iced" ? "Iced" : "Hot"} ${BASES[base].label}`, MILKS[milk].label, FLAVOURS[flavour].label, ...extras.map((e) => EXTRAS[e].label)];
  const price = CUP_PRICE + BASES[base].extra + MILKS[milk].extra + FLAVOURS[flavour].extra + extras.reduce((sum, e) => sum + EXTRAS[e].extra, 0);
  return { id, name: parts.filter(Boolean).join(", "), price, custom: true, temp, base, milk, extras, flavour };
}

/* ---------- Cart storage ---------- */
let cart = [];
try {
  const saved = JSON.parse(localStorage.getItem(STORE_KEY)) || [];
  cart = saved.filter((line) => find(line.id) && line.qty > 0);
} catch { /* storage blocked: the cart still works until the page closes */ }

function saveCart() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch { /* ignore */ }
  $("cartCount").textContent = cart.reduce((sum, line) => sum + line.qty, 0);
}

/* ---------- Menu ---------- */
const card = (item) => `
  <article class="item">
    <div class="photo"><img src="images/${item.id}.webp" width="720" height="600" alt="${item.name}"></div>
    <h3>${item.name}</h3>
    <p>${item.text}</p>
    <div class="buy">
      <span class="price">${rs(item.price)}</span>
      <button class="add" type="button" data-add="${item.id}" aria-label="Add ${item.name} to cart">Add</button>
    </div>
  </article>`;

const row = (item) => `
  <li data-row="${item.id}">
    <h4>${item.name}</h4><span class="price">${rs(item.price)}</span>
    <p>${item.text}</p>
    <button class="plus" type="button" data-add="${item.id}" aria-label="Add ${item.name} to cart">+</button>
  </li>`;

const STAGES = ["coffee", "oat", "leaf", "caramel"];
const picture = (item) => item.photo
  ? `<img src="images/${item.id}.webp" alt="${item.name}">`
  : `<svg viewBox="0 0 300 300" role="img" aria-label="Drawing of ${item.name}">${ART[item.id]()}</svg>`;

// One slide for every item on the board, next to the list itself
function boardsHtml(boards) {
  const items = boards.flatMap((b) => b.items.map(([id]) => find(id)));
  const frames = items.map((item, i) => `
    <figure class="${STAGES[i % STAGES.length]} ${item.photo ? "photo-slide" : ""}" data-slide="${item.id}">
      ${picture(item)}<figcaption><b>${item.name}</b><span>${rs(item.price)}</span></figcaption>
    </figure>`).join("");
  const lists = boards.map((b) => `<div>${b.title ? `<h3>${b.title}</h3>` : ""}<ul>${b.items.map(([id]) => row(find(id))).join("")}</ul></div>`).join("");
  return `
    <div class="board">
      <div class="show" id="show">${frames}
        <button type="button" data-turn="-1" aria-label="Previous picture">&larr;</button>
        <button type="button" data-turn="1" aria-label="Next picture">&rarr;</button>
      </div>
      <div class="lists ${boards.length > 1 ? "two" : ""}">${lists}</div>
    </div>`;
}

let shown = 0;
function showSlide(i) {
  const frames = [...$("panel").querySelectorAll("[data-slide]")];
  if (!frames.length) return;
  const before = shown;
  shown = (i + frames.length) % frames.length;
  frames.forEach((frame, n) => {
    frame.classList.toggle("on", n === shown);
    frame.classList.toggle("out", n === before && n !== shown);
    frame.setAttribute("aria-hidden", n !== shown);
  });
  $("panel").querySelectorAll("[data-row]").forEach((li, n) => li.classList.toggle("on", n === shown));
}
function showItem(id) {
  const n = [...$("panel").querySelectorAll("[data-slide]")].findIndex((f) => f.dataset.slide === id);
  if (n > -1 && n !== shown) showSlide(n);
}

function panelHtml(name) {
  const section = SECTIONS.find((s) => s.name === name);
  const photos = section ? (section.photos || []).map(([id]) => id) : POPULAR;
  const boards = section ? section.boards || [] : [];
  return (photos.length ? `<div class="items ${photos.length % 2 ? "lead" : ""}">${photos.map((id) => card(find(id))).join("")}</div>` : "") +
    (boards.length ? boardsHtml(boards) : "");
}

function showSection(name) {
  document.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tab === name));
  $("panel").innerHTML = panelHtml(name);
  shown = 0;
  showSlide(0);
  // Cards and board rows arrive one after another
  $("panel").querySelectorAll(".item, .board li").forEach((el, i) => el.style.setProperty("--i", Math.min(i, 14)));
}

$("tabs").innerHTML = ["Popular", ...SECTIONS.map((s) => s.name)]
  .map((name) => `<button type="button" data-tab="${name}" aria-pressed="false">${name}</button>`).join("");
$("tabs").addEventListener("click", (event) => {
  const name = event.target.dataset.tab;
  if (!name) return;
  showSection(name);
  event.target.scrollIntoView({ block: "nearest", inline: "center" });
  const top = $("panel").getBoundingClientRect().top;
  if (top < 0) $("menu").scrollIntoView();
});

function addToCart(id) {
  const line = cart.find((l) => l.id === id && l.size === "Regular");
  if (line) line.qty += 1;
  else cart.push({ id, size: "Regular", qty: 1 });
  saveCart();
  toast(`${find(id).name} added`);
}

$("panel").addEventListener("click", (event) => {
  const { add: id, turn } = event.target.dataset;
  if (turn) { showSlide(shown + Number(turn)); return; }
  const line = event.target.closest("[data-row]");
  if (line) showItem(line.dataset.row);
  if (!id) return;
  addToCart(id);
  const slide = line && $("panel").querySelector("figure.on > :first-child");
  const inView = slide && slide.getBoundingClientRect().bottom > 120;
  flyToCart(event.target.closest(".item")?.querySelector("img") || (inView ? slide : event.target));
});
// Pointing at a line on the board shows its picture
$("panel").addEventListener("pointerover", (event) => {
  const line = event.pointerType === "mouse" && event.target.closest("[data-row]");
  if (line) showItem(line.dataset.row);
});
// The pictures move on by themselves unless someone is using the board
setInterval(() => {
  const show = $("show");
  if (!show || calm.matches || document.hidden || $("cart").open) return;
  const box = show.getBoundingClientRect();
  const visible = box.bottom > 100 && box.top < innerHeight;
  if (visible && !$("panel").querySelector(".board:hover, .board :focus-visible")) showSlide(shown + 1);
}, 2800);

// A copy of the picture shrinks into the cart button, then the count jumps
function flyToCart(source) {
  if (calm.matches) return;
  const from = source.getBoundingClientRect();
  const to = $("cartCount").getBoundingClientRect();
  const copy = source.cloneNode(true);
  copy.removeAttribute("id");
  copy.setAttribute("aria-hidden", "true");
  Object.assign(copy.style, { position: "fixed", left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`, margin: 0, zIndex: 20, borderRadius: "18px", objectFit: "cover", pointerEvents: "none" });
  document.body.append(copy);
  const x = to.left + to.width / 2 - from.left - from.width / 2;
  const y = to.top + to.height / 2 - from.top - from.height / 2;
  copy.animate([
    { transform: "none", opacity: 1 },
    { transform: `translate(${x * 0.55}px, ${y * 0.75 - 40}px) scale(.45) rotate(8deg)`, opacity: 1, offset: 0.6 },
    { transform: `translate(${x}px, ${y}px) scale(.05) rotate(14deg)`, opacity: 0.6 }
  ], { duration: 700, easing: "cubic-bezier(.45,0,.3,1)" }).finished.finally(() => {
    copy.remove();
    $("cartOpen").animate([{ transform: "scale(1)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }], { duration: 300, easing: "ease-out" });
  });
}

/* ---------- Signature slides ---------- */
const SIGNATURE = ["strawberry-matcha", "matcha-cream-jar", "boba-matcha", "mint-cooler", "slow-pour", "matcha-frappe"];
$("slides").innerHTML = SIGNATURE.map((id) => `<li><img src="images/slide-${id}.webp" width="720" height="900" alt="${find(id).name}"></li>`).join("");
const slides = [...$("slides").children];
let current = -1;

function goTo(i, smooth = true) {
  const slide = slides[(i + slides.length) % slides.length];
  $("slides").scrollTo({
    left: slide.offsetLeft - slides[0].offsetLeft,
    behavior: smooth && !calm.matches ? "smooth" : "instant"
  });
}
// Blur and size depend on how far each slide is from the middle
function focusSlides() {
  const middle = $("slides").scrollLeft + $("slides").clientWidth / 2;
  const reach = slides[1].offsetLeft - slides[0].offsetLeft;
  const start = $("slides").offsetLeft;
  let nearest = 0;
  let best = Infinity;
  slides.forEach((slide, i) => {
    const away = (slide.offsetLeft - start + slide.offsetWidth / 2 - middle) / reach;
    const far = Math.min(1, Math.abs(away));
    slide.style.setProperty("--d", far.toFixed(3));
    slide.style.setProperty("--s", Math.max(-1, Math.min(1, away)).toFixed(3));
    if (Math.abs(away) < best) { best = Math.abs(away); nearest = i; }
  });
  if (nearest === current) return;
  current = nearest;
  const item = find(SIGNATURE[current]);
  $("slideText").innerHTML = `<h3>${item.name}</h3><p>${item.text}</p><button class="button" type="button" data-add="${item.id}" aria-label="Add ${item.name} to cart">Add for ${rs(item.price)}</button>`;
}
$("slides").addEventListener("scroll", () => requestAnimationFrame(focusSlides), { passive: true });
addEventListener("resize", focusSlides);
$("slideBack").addEventListener("click", () => goTo(current - 1));
$("slideNext").addEventListener("click", () => goTo(current + 1));
$("slides").addEventListener("click", (event) => {
  const slide = event.target.closest("li");
  if (slide) goTo(slides.indexOf(slide));
});
$("slideText").addEventListener("click", (event) => {
  const id = event.target.dataset.add;
  if (!id) return;
  addToCart(id);
  flyToCart(slides[current].querySelector("img"));
});
goTo(1, false);
focusSlides();

// Moves on by itself every 4 seconds while in view, until someone touches it
let onScreen = false;
let autoplay = !calm.matches;
let resting = false;
["pointerdown", "wheel", "keydown", "focusin"].forEach((type) => $("signature").addEventListener(type, () => { autoplay = false; }, { passive: true }));
$("signature").addEventListener("pointerenter", () => { resting = true; });
$("signature").addEventListener("pointerleave", () => { resting = false; });
new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; }, { threshold: 0.5 }).observe($("slides"));
setInterval(() => { if (autoplay && onScreen && !resting && !document.hidden) goTo(current + 1); }, 4000);

/* ---------- Cup builder: the glass ---------- */
const BOTTOM = 412;
const FULL = 292;
const SVG = "http://www.w3.org/2000/svg";
const LAYERS = ["strawberry", "milk", "main", "second", "foam"];

function shape(parent, tag, attributes) {
  const el = document.createElementNS(SVG, tag);
  Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
  parent.append(el);
  return el;
}
// Every layer is a 1px tall bar; the browser stretches it to its height with a transition
const bars = Object.fromEntries(LAYERS.map((name) => [name, shape($("layers"), "rect", { x: 40, y: 0, width: 240, height: 1 })]));
[[96, 100, -14], [160, 88, 10], [128, 146, 22], [190, 138, -8]].forEach(([x, y, turn], i) => {
  const group = shape($("ice"), "g", { class: "cube", style: `--i:${i}` });
  shape(group, "rect", { x, y, width: 44, height: 44, rx: 9, transform: `rotate(${turn} ${x + 22} ${y + 22})`, fill: "#fff", "fill-opacity": 0.42, stroke: "#fff", "stroke-opacity": 0.8, "stroke-width": 2.5 });
});
for (let i = 0; i < 17; i += 1) {
  const line = Math.floor(i / 6);
  shape($("bits"), "circle", { class: "pearl", style: `--i:${i}`, cx: 103 + (i % 6) * 22.5 + (line % 2) * 10, cy: 398 - line * 19, r: 10.5, fill: "#26130b" });
}

function readCup() {
  const data = new FormData($("buildForm"));
  return customCup(["cup", data.get("temp"), data.get("base"), data.get("milk"), data.getAll("extra").join("+"), data.get("flavour")].join(":"));
}

function drawCup() {
  const cup = readCup();
  const has = (extra) => cup.extras.includes(extra);
  const parts = { strawberry: has("strawberry") ? 16 : 0, milk: cup.milk === "none" ? 0 : 42, main: 40, second: cup.base === "half" ? 34 : 0, foam: has("foam") ? 15 : 0 };
  const colours = { strawberry: "#d8475f", milk: MILKS[cup.milk].colour, main: BASES[cup.base].colour, second: "#5a2f18", foam: "#fff6e2" };
  const sum = Object.values(parts).reduce((a, b) => a + b, 0);
  let y = BOTTOM + 10;
  LAYERS.forEach((name, i) => {
    const height = (parts[name] / sum) * (FULL + 10);
    y -= height;
    if (colours[name]) bars[name].style.fill = colours[name];
    bars[name].style.transitionDelay = `${i * 90}ms`;
    bars[name].style.transform = `translateY(${y}px) scaleY(${height ? height + 1 : 0})`;
  });
  $("glass").classList.toggle("hot", cup.temp === "hot");
  $("glass").classList.toggle("boba", has("boba"));
  $("build").style.backgroundColor = BASES[cup.base].stage;
  $("glass").classList.toggle("flavoured", cup.flavour !== "plain");
  if (FLAVOURS[cup.flavour].colour) $("syrup").style.stroke = FLAVOURS[cup.flavour].colour;
  $("stream").style.fill = BASES[cup.base].colour;
  $("buildName").textContent = cup.name;
  $("buildPrice").textContent = rs(cup.price);
}

function pour() {
  if (calm.matches) return;
  $("stream").animate([
    { transform: "scaleY(0)", transformOrigin: "50% 0", opacity: 1 },
    { transform: "scaleY(1)", transformOrigin: "50% 0", opacity: 1, offset: 0.3 },
    { transform: "scaleY(1)", transformOrigin: "50% 100%", opacity: 1, offset: 0.7 },
    { transform: "scaleY(0)", transformOrigin: "50% 100%", opacity: 1 }
  ], { duration: 900, easing: "ease-in-out" });
}

$("buildForm").addEventListener("change", () => { drawCup(); pour(); });
$("buildForm").addEventListener("submit", (event) => {
  event.preventDefault();
  addToCart(readCup().id);
  flyToCart($("glass"));
});

let toastTimer;
function toast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("up");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("up"), 1800);
}

/* ---------- Cart panel ---------- */
function thumb(item) {
  if (item.photo) return `<img src="images/${item.id}.webp" width="72" height="72" alt="">`;
  if (!item.custom) return `<svg class="thumb" viewBox="20 20 260 260" aria-hidden="true">${ART[item.id]()}</svg>`;
  const milk = MILKS[item.milk].colour || BASES[item.base].colour;
  const top = item.base === "half" ? "#5a2f18" : BASES[item.base].colour;
  return `<span class="thumb" style="background:linear-gradient(${top} 35%, ${BASES[item.base].colour} 45% 60%, ${milk} 75%)"></span>`;
}

function showCart() {
  $("orderForm").hidden = cart.length === 0;
  if (!cart.length) {
    $("cartBody").innerHTML = "<p>Your cart is empty. Add something from the menu.</p>";
    return;
  }
  const total = cart.reduce((sum, line) => sum + linePrice(line), 0);
  $("cartBody").innerHTML = cart.map((line, i) => {
    const item = find(line.id);
    const size = item.food ? "" : `
      <select data-size="${i}" aria-label="Size of ${item.name}">
        <option value="Regular">Regular</option>
        <option value="Large" ${line.size === "Large" ? "selected" : ""}>Large (+${rs(LARGE_EXTRA)})</option>
      </select>`;
    return `
      <div class="line">
        ${thumb(item)}
        <div><b>${item.name}</b>${size}</div>
        <b>${rs(linePrice(line))}</b>
        <div class="qty">
          <button type="button" data-step="-1" data-line="${i}" aria-label="One less ${item.name}">&minus;</button>
          <span>${line.qty}</span>
          <button type="button" data-step="1" data-line="${i}" aria-label="One more ${item.name}">+</button>
        </div>
      </div>`;
  }).join("") + `<p class="total"><span>Total</span><span>${rs(total)}</span></p>`;
}

$("cartOpen").addEventListener("click", () => { showCart(); $("cart").showModal(); });
$("cartClose").addEventListener("click", () => $("cart").close());
$("cart").addEventListener("click", (event) => { if (event.target === $("cart")) $("cart").close(); });

$("cartBody").addEventListener("click", (event) => {
  const { step, line } = event.target.dataset;
  if (!step) return;
  cart[line].qty += Number(step);
  if (cart[line].qty < 1) cart.splice(line, 1);
  saveCart();
  showCart();
  const again = $("cartBody").querySelector(`[data-line="${line}"][data-step="${step}"]`);
  (again || $("cartClose")).focus();
});

$("cartBody").addEventListener("change", (event) => {
  const i = event.target.dataset.size;
  if (i === undefined) return;
  const size = event.target.value;
  const same = cart.findIndex((l, n) => n !== Number(i) && l.id === cart[i].id && l.size === size);
  if (same > -1) {
    cart[same].qty += cart[i].qty;
    cart.splice(i, 1);
  } else {
    cart[i].size = size;
  }
  saveCart();
  showCart();
});

/* ---------- Forms ---------- */
function setMessage(id, text, isError) {
  $(id).textContent = text;
  $(id).classList.toggle("error", Boolean(isError));
}

$("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("name").value.trim();
  const phone = $("phone").value.replace(/[\s-]/g, "");
  const nameOk = name.length > 1;
  const phoneOk = /^(03|\+923|00923)\d{9}$/.test(phone);
  setMessage("nameMsg", nameOk ? "" : "Please write your name.", true);
  setMessage("phoneMsg", phoneOk ? "" : "Use a mobile number like 03001234567.", true);
  if (!nameOk) return $("name").focus();
  if (!phoneOk) return $("phone").focus();

  const total = cart.reduce((sum, line) => sum + linePrice(line), 0);
  const when = $("when").value.toLowerCase();
  cart = [];
  saveCart();
  $("orderForm").reset();
  $("orderForm").hidden = true;
  $("cartBody").innerHTML = '<div class="done"><h3>Thank you</h3><p></p></div>';
  $("cartBody").querySelector("p").textContent =
    `${name}, your order of ${rs(total)} would be ready ${when}. This is a demo, so nothing was sent or charged.`;
});

$("newsForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const ok = /^\S+@\S+\.\S+$/.test($("newsEmail").value.trim());
  setMessage("newsMsg", ok ? "Looks good. This is a demo, so no email is saved." : "Please check the email address.", !ok);
  if (ok) $("newsForm").reset();
});

/* ---------- Start and scroll animation ---------- */
showSection("Popular");
saveCart();
if ("IntersectionObserver" in window) {
  const watcher = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    watcher.unobserve(entry.target);
    entry.target.classList.add("seen");
    if (entry.target.id === "build") { drawCup(); pour(); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".news > *").forEach((el) => { el.classList.add("rise"); watcher.observe(el); });
  watcher.observe($("build"));
  $("buildName").textContent = readCup().name;
  $("buildPrice").textContent = rs(readCup().price);
} else {
  drawCup();
}

/* ---------- Hero: the cup leans a little towards the pointer ---------- */
if (!calm.matches) {
  $("hero").addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const box = $("hero").getBoundingClientRect();
    $("cup").style.setProperty("--tx", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    $("cup").style.setProperty("--ty", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  });
}

/* ---------- How we make a cup: the drawing follows the step you are reading ---------- */
for (let i = 0; i < 16; i += 1) {
  shape($("powder"), "circle", { cx: 200 + ((i * 37) % 80), cy: 160, r: 2.5 + (i % 3), fill: "#7fa83a", style: `--i:${i}` });
}
for (let i = 0; i < 14; i += 1) {
  const angle = i * 2.4;
  const far = 0.25 + 0.65 * ((i * 5) % 14) / 14;
  shape($("foam"), "ellipse", { cx: 240 + Math.cos(angle) * 98 * far, cy: 284 + Math.sin(angle) * 13 * far, rx: 7 + (i % 3) * 3, ry: 3 + (i % 3), fill: "#d3e8a0", style: `--i:${i}` });
}
const steps = [...$("steps").children];
function followSteps() {
  const phone = innerWidth <= 900;
  const line = innerHeight * (phone ? 0.72 : 0.6);
  const now = steps.filter((li) => li.getBoundingClientRect().top < line).length;
  $("scene").dataset.step = now;
  steps.forEach((li, i) => li.classList.toggle("now", i === now - 1));
  const box = $("steps").getBoundingClientRect();
  $("steps").style.setProperty("--done", Math.min(1, Math.max(0, (line - box.top) / box.height)).toFixed(3));
}
let waiting = false;
const markTop = () => $("head").classList.toggle("at-top", scrollY < 40);
markTop();
addEventListener("scroll", markTop, { passive: true });
addEventListener("scroll", () => {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(() => { waiting = false; followSteps(); });
}, { passive: true });
followSteps();
