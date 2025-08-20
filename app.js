// Billig Studentmat – interaktivitet
// All text på svenska. Inga externa bibliotek.

const RECIPES = [
  {
    id: "svamp-pasta",
    name: "Krämig vitlökspasta med svamp",
    image: "pasta.jpg", // Uppdaterad för att peka rätt i roten
    imageAlt: "Krämig pasta med svamp på tallrik",
    timeMinutes: 15,
    costPerPortionSEK: 18,
    baseServings: 2,
    tags: ["vegetarisk", "snabbt"],
    glutenFreePossible: true,
    ingredients: [
      { name: "spaghetti (eller glutenfri pasta)", amount: 200, unit: "g" },
      { name: "champinjoner, skivade", amount: 200, unit: "g" },
      { name: "vitlök, finhackad", amount: 2, unit: "klyftor" },
      { name: "grädde eller havregrädde", amount: 2, unit: "dl" },
      { name: "riven ost (valfritt)", amount: 0.5, unit: "dl" },
      { name: "olja eller smör", amount: 1, unit: "msk" },
      { name: "salt & peppar", amount: null, unit: "" }
    ],
    steps: [
      "Koka pastan enligt anvisningarna.",
      "Fräs svamp i olja/smör på hög värme tills den fått färg.",
      "Sänk värmen, tillsätt vitlök kort och häll i grädde. Låt småkoka 2–3 min.",
      "Blanda med pastan. Smaka av med salt, peppar och ev. riven ost."
    ]
  },
  {
    id: "kikarts-curry",
    name: "Kikärtscurry med kokosmjölk",
    image: "kikartscurry.jpg",
    imageAlt: "Skål med kikärtscurry och ris",
    timeMinutes: 20,
    costPerPortionSEK: 16,
    baseServings: 2,
    tags: ["vegansk", "glutenfritt", "snabbt"],
    glutenFreePossible: true,
    ingredients: [
      { name: "kokta kikärtor (1 burk), sköljda", amount: 380, unit: "g" },
      { name: "lök, hackad", amount: 1, unit: "st" },
      { name: "vitlök, finhackad", amount: 2, unit: "klyftor" },
      { name: "krossade tomater", amount: 2, unit: "dl" },
      { name: "kokosmjölk", amount: 2, unit: "dl" },
      { name: "curry eller garam masala", amount: 2, unit: "tsk" },
      { name: "olja", amount: 1, unit: "msk" },
      { name: "salt & peppar", amount: null, unit: "" },
      { name: "ris till servering", amount: null, unit: "" }
    ],
    steps: [
      "Fräs lök i olja tills mjuk. Tillsätt vitlök och kryddor 30 sek.",
      "Häll i tomater och kokosmjölk. Låt sjuda 5 min.",
      "Vänd ner kikärtorna och sjud 5 min till. Smaka av.",
      "Servera med ris."
    ]
  },
  {
    id: "aggstekt-ris",
    name: "Äggstekt ris med grönsaker",
    image: "stektris.jpg",
    imageAlt: "Stor skål med äggstekt ris och grönsaker",
    timeMinutes: 20,
    costPerPortionSEK: 14,
    baseServings: 2,
    tags: ["vegetarisk", "snabbt"],
    glutenFreePossible: true,
    ingredients: [
      { name: "kokt kallt ris", amount: 3, unit: "dl" },
      { name: "ägg", amount: 2, unit: "st" },
      { name: "frysta ärtor/majs/morötter", amount: 2, unit: "dl" },
      { name: "lök eller salladslök", amount: 0.5, unit: "st" },
      { name: "soja (glutenfri vid behov)", amount: 1, unit: "msk" },
      { name: "olja", amount: 1, unit: "msk" },
      { name: "salt & peppar", amount: null, unit: "" }
    ],
    steps: [
      "Hetta upp olja i stekpanna/wok.",
      "Stek grönsaker och lök någon minut.",
      "Tillsätt ris och stek tills varmt och lite knaprigt.",
      "Skjut riset åt sidan, häll i uppvispade ägg och rör runt. Blanda allt, smaka av med soja, salt och peppar."
    ]
  },
  {
    id: "chili-sin-carne",
    name: "Chili sin carne",
    image: "chili.jpg",
    imageAlt: "Skål med chili sin carne",
    timeMinutes: 30,
    costPerPortionSEK: 17,
    baseServings: 4,
    tags: ["vegansk", "glutenfritt"],
    glutenFreePossible: true,
    ingredients: [
      { name: "lök, hackad", amount: 1, unit: "st" },
      { name: "vitlök, finhackad", amount: 2, unit: "klyftor" },
      { name: "paprika, tärnad", amount: 1, unit: "st" },
      { name: "morot, tärnad", amount: 1, unit: "st" },
      { name: "krossade tomater", amount: 400, unit: "g" },
      { name: "svarta bönor (1 burk), sköljda", amount: 230, unit: "g" },
      { name: "kidneybönor (1 burk), sköljda", amount: 230, unit: "g" },
      { name: "majs (1 liten burk)", amount: 150, unit: "g" },
      { name: "chilipulver/spiskummin/paprika", amount: 2, unit: "tsk" },
      { name: "olja", amount: 1, unit: "msk" },
      { name: "salt & peppar", amount: null, unit: "" }
    ],
    steps: [
      "Fräs lök, vitlök, morot och paprika i olja i 4–5 minuter.",
      "Tillsätt kryddor, rör runt 30 sek.",
      "Häll i tomater och bönor/majs. Låt sjuda 15–20 min.",
      "Smaka av och servera med ris, bröd eller tortillachips."
    ]
  }
];

// --- DOM helpers
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

// --- Rendering list (bilder + titel)
function renderList(recipes) {
  const container = $('#results');
  container.setAttribute('aria-busy', 'true');
  container.innerHTML = '';
  if (!recipes.length) {
    container.innerHTML = '<div class="empty">Inga recept hittades.</div>';
    return;
  }
  container.innerHTML = recipes.map(recipe => `
    <article class="card" id="${recipe.id}">
      <div class="thumb">
        <img src="${recipe.image}" alt="${recipe.imageAlt}" loading="lazy">
        <h3 class="title">${recipe.name}</h3>
      </div>
      <!-- Fyller på med resten av ditt kort, t.ex. taggar, tid, pris... -->
    </article>
  `).join('');
  container.setAttribute('aria-busy', 'false');
}

// --- Init
renderList(RECIPES);
