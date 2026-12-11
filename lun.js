/* Lunathion - skin e script (lunathionprovegdr.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Motore derivato da quello di Shadowhunters Rebirth, Spyiconic, Incantatio, Excelsior e Oltre la Foschia,
   con identita' e funzioni nuove per un GDR a Crescent City: Lunathion, anno 15026 dell'Era dei Vanir.
   Sistema: Forgiati nella Primaluce (casalingo, da Blades in the Dark). */
try {
  var tcL = localStorage;
  Object.keys(tcL).forEach(function (k) {
    if (k.indexOf("wg-sheets4") === 0 || k.indexOf("inc:wg-sheets4") === 0) {
      var x = JSON.parse(tcL.getItem(k) || "null");
      if (x && x.m && !Object.keys(x.m).length && Date.now() - x.t > 10000) tcL.removeItem(k);
    }
  });
} catch (e) {}
function olfEsc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
/* ForumFree qui lascia i codici BBCode come testo: li trasformiamo noi, solo i piu' comuni e
   in modo sicuro (indirizzi solo http/https, colori e misure controllati). Gira prima del motore. */
function incBB(root) {
  var cells = (root || document).querySelectorAll("li.post table.color td, .post table.color td, .olf-iris-in, .tag_box .text");
  function safe(u) {
    u = String(u || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
    return /^https?:\/\/[^\s"'<>]+$/i.test(u) ? u.replace(/&/g, "&amp;").replace(/"/g, "&quot;") : "";
  }
  var SZ = [0, 0.75, 0.85, 1, 1.2, 1.45, 1.8, 2.2];
  Array.prototype.forEach.call(cells, function (c) {
    if (c.getAttribute("data-bb")) return;
    c.setAttribute("data-bb", "1");
    var h = c.innerHTML;
    if (h.indexOf("[") < 0 || !/\[\/?(b|i|u|s|center|color|size|url|img|right|justify|font|quote)\b/i.test(h)) return;
    var prev, n = 0;
    do {
      prev = h;
      h = h
        .replace(/\[(b|i|u|s)\]([\s\S]*?)\[\/\1\]/gi, function (m, t, x) {
          t = t.toLowerCase();
          return "<" + t + ">" + x + "</" + t + ">";
        })
        .replace(/\[(center|right|justify)\]([\s\S]*?)\[\/\1\]/gi, function (m, a, x) {
          return '<div style="text-align:' + a.toLowerCase() + '">' + x + "</div>";
        })
        .replace(/\[color=["']?([#a-z0-9]{3,20})["']?\]([\s\S]*?)\[\/color\]/gi, '<span style="color:$1">$2</span>')
        .replace(/\[size=["']?([1-7])["']?\]([\s\S]*?)\[\/size\]/gi, function (m, z, x) {
          return '<span style="font-size:' + SZ[+z] + 'em">' + x + "</span>";
        })
        .replace(/\[url=["']?([^\]"']+)["']?\]([\s\S]*?)\[\/url\]/gi, function (m, u, x) {
          u = safe(u);
          return u ? '<a href="' + u + '" target="_blank" rel="noopener">' + x + "</a>" : x;
        })
        .replace(/\[url\]([\s\S]*?)\[\/url\]/gi, function (m, u) {
          var v = safe(u);
          return v ? '<a href="' + v + '" target="_blank" rel="noopener">' + v + "</a>" : m;
        })
        .replace(/\[img\]([\s\S]*?)\[\/img\]/gi, function (m, u) {
          u = safe(u);
          return u ? '<img src="' + u + '" alt="" loading="lazy" style="max-width:100%">' : m;
        });
    } while (h !== prev && ++n < 5);
    if (h !== c.innerHTML) c.innerHTML = h;
  });
}
window.incBB = incBB;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { incBB(); });
else incBB();
/* il grado di potere: dal campo "Grado" (1-5 oppure il nome del grado) */
var INC_ORD = ["", "Comune", "Notevole", "Potente", "Temibile", "Leggendario"];
function incLevelTier(l) {
  l = parseInt(l, 10);
  if (!l) return "";
  return INC_ORD[Math.max(1, Math.min(5, l))];
}
function incYear(c) {
  c = c || {};
  var a = String(c.anno || "").trim();
  if (!a) return "";
  var n = parseInt(a, 10);
  if (n >= 1 && n <= 5 && /^\s*[0-9]+\s*$/.test(a)) return INC_ORD[n];
  return a.charAt(0).toUpperCase() + a.slice(1);
}
window.incYear = incYear;
window.incLevelTier = incLevelTier;
/* la specie (campo "Specie" o "Razza"): umani, mezzosangue e i Vanir delle quattro Case.
   [chiave, nome, riconoscimento, la Natura (la traccia della specie), come si chiamano i poteri, la Casa] */
var LUN_RAZZE = [
  ["mezzosangue", "Mezzosangue", /mezzosangu|meticc|mezz[oa][- ]?(fae|uman|angel|mutaform|streg|mer)|half/, "Sangue misto", "Doni", ""],
  ["umano", "Umano", /uman|mortal|human/, "Tenacia", "Risorse", "terra"],
  ["fae", "Fae", /\bfae\b|fata|fate\b|fatat|elf/, "Furia", "Doni", "cielo"],
  ["angelo", "Angelo", /angel|malak/, "Tempesta", "Doni", "cielo"],
  ["mutaforma", "Mutaforma", /mutaform|shifter|lup[oa]|leon|falc|volp|serpent|ors[oa]|panter|lince|tigr|cerv|aquil|corv|gatt/, "Bestia", "Doni", "terra"],
  ["strega", "Strega", /streg|witch/, "Bilancio", "Incantesimi", "terra"],
  ["mer", "Mer", /(^|\s)mer(\s|$)|siren|triton/, "Marea", "Doni", "acque"],
  ["ninfa", "Ninfa", /ninf|driad|naiad|nereid|spirito del fiume/, "Radici", "Doni", "acque"],
  ["spiritello", "Spiritello", /spiritell|sprite|folletti|elementale/, "Scintilla", "Doni", "cielo"],
  ["vampyr", "Vampyr", /vampir|vampyr/, "Fame", "Doni", "fiamma"],
  ["daemonaki", "Daemonaki", /daemonak|demon|necromant|negromant/, "Abisso", "Doni", "fiamma"],
];
/* le quattro Case di Midgard, con il colore e il motto per il censimento.
   Non esiste una quinta Casa: gli spiritelli sono stati cacciati da Cielo e Aria (restano nel suo elenco,
   con la loro storia) e i mezzosangue stanno nella Casa del loro sangue Vanir. */
var LUN_CASE = [
  ["terra", "Terra e Sangue", "Umani, mutaforma, streghe", "#C98B4E"],
  ["cielo", "Cielo e Aria", "Fae, angeli ed elementali", "#A9BCD6"],
  ["acque", "Molte Acque", "Mer, ninfe e creature del fiume", "#4DB6AA"],
  ["fiamma", "Fiamma e Ombra", "Vampyr, daemonaki, negromanti", "#D9483B"],
];
window.LUN_RAZZE = LUN_RAZZE;
window.LUN_CASE = LUN_CASE;
function lunRace(c) {
  c = c || {};
  var s = String(c.razza || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
  for (var i = 0; i < LUN_RAZZE.length; i++)
    if (LUN_RAZZE[i][2].test(s)) {
      var R = LUN_RAZZE[i],
        house = R[5];
      /* mezzosangue: la Casa del sangue Vanir ("Mezzosangue, Fae" -> Cielo e Aria). Senza sangue Vanir scritto, Terra e Sangue */
      if (R[0] === "mezzosangue") {
        var rest = s.replace(/mezzosangu\w*|meticc\w*|half\S*/g, " ").replace(/mezz[oa][- ]?/g, " ");
        house = "terra";
        for (var j = 2; j < LUN_RAZZE.length; j++)
          if (LUN_RAZZE[j][5] && LUN_RAZZE[j][2].test(rest)) {
            house = LUN_RAZZE[j][5];
            break;
          }
      }
      return { k: R[0], n: R[1], track: R[3], gift: R[4], house: house, exiled: R[0] === "spiritello", raw: c.razza };
    }
  return s ? { k: "altro", n: c.razza.charAt(0).toUpperCase() + c.razza.slice(1), track: "Natura", gift: "Doni", house: "nessuna" } : null;
}
window.lunRace = lunRace;
function lunHouse(k) {
  for (var i = 0; i < LUN_CASE.length; i++) if (LUN_CASE[i][0] === k) return { k: k, n: LUN_CASE[i][1], c: LUN_CASE[i][3] };
  return null;
}
window.lunHouse = lunHouse;
/* sottotitolo: "“Soprannome” · Vocazione · Famiglia" */
function olfSub(c, v) {
  c = c || {};
  v = v || {};
  var out = [];
  if (c.alias) out.push("“" + c.alias + "”");
  var g = v.n ? v.name : c.villaggio || "";
  if (g) out.push(g);
  if (c.casata) out.push(c.casata);
  return out.slice(0, 3).join(" · ");
}
window.olfSub = olfSub;
/* il cartellino colorato: la specie, con il colore della sua Casa */
function excSide(c) {
  var r = lunRace(c);
  if (!r) return null;
  var nm = r.raw ? String(r.raw).charAt(0).toUpperCase() + String(r.raw).slice(1) : r.n;
  return { k: "house is-" + (r.house || "nessuna") + " is-" + r.k, n: nm };
}
window.excSide = excSide;
window.incRole = excSide;
/* cartellini sotto il nome: specie, grado, il Drop e il legame */
function olfChips(c) {
  c = c || {};
  var s = excSide(c),
    dr = String(c.drop || "").trim(),
    a = [incYear(c), /^(s[iì]|fatto|post|compiut)/i.test(dr) ? "Post-Drop" : "", c.stilem ? "legato a " + c.stilem : ""].filter(Boolean);
  if (!s && !a.length) return "";
  return (
    '<div class="olf-chips">' +
    (s ? '<span class="ex-al is-' + s.k + '">' + olfEsc(s.n) + "</span>" : "") +
    a
      .map(function (x) {
        return "<span>" + olfEsc(x) + "</span>";
      })
      .join("") +
    "</div>"
  );
}
function glyphOf(v) {
  return window.OLF_GLYPH ? window.OLF_GLYPH(v) : (v && v.kanji) || "";
}
function tcGroup(u, fb) {
  var g = (u && u.group) || {};
  if (/admin|founder/i.test(String(g["class"] || "") + " " + String(g.name || ""))) return "Amministrazione";
  if (/moderat/i.test(String(g["class"] || "") + " " + String(g.name || ""))) return "Moderazione";
  return (+g.id && g.name) || fb || "";
}
/* foto da Unsplash (licenza Unsplash): il colore lo regola la skin */
function olfPhoto(id, w) {
  return id ? "https://images.unsplash.com/photo-" + id + "?w=" + (w || 900) + "&q=62&auto=format&fit=crop" : "";
}
var tcPhoto = olfPhoto;
var WG_CONFIG = {
  fullBar: true,
  bark: false,
  partners: [],
  title: "Lunathion",
  absenceTopic: "",
  minChars: 0,
  tagline: "Crescent City · 15026 V.E.",
  banner: "",
  banners: [],
  nav: [
    { label: "Il Codice", href: "/?f=65123565", icon: "book" },
    { label: "Il Registro", href: "/?f=65123566", icon: "scroll" },
  ],
  railLogo: "",
  rail: [
    { group: "Lunathion" },
    { label: "Home", href: "/", icon: "home" },
    { label: "Bacheca", href: "/?f=65097464", icon: "bell" },
    { label: "Il Codice", href: "/?f=65123565", icon: "book" },
    { label: "Il Registro", href: "/?f=65123566", icon: "scroll" },
    { group: "Il gioco" },
    { label: "Personaggi", href: "/?act=Members", icon: "users" },
    { label: "Prestavolti", href: "/?f=65123569", icon: "mask" },
    { label: "Richieste e legami", href: "/?f=65123570", icon: "tag" },
    { group: "Archivi" },
    { label: "Giocate concluse", href: "/?f=65123590", icon: "archive" },
    { label: "Chiacchiere", href: "/?f=65123588", icon: "star" },
  ],
  icons: {
    quill: "M20 4C12 4 7 9 5 18l-1 3M20 4c0 7-4 11-11 12M14 9l-5 5",
    banner: "M6 3v18M6 4h12l-3 4 3 4H6",
    mask: "M2 9c3-2 6-2 10 0 4-2 7-2 10 0-.5 4-2.5 7-5 7-2 0-3-2-5-2s-3 2-5 2c-2.5 0-4.5-3-5-7zM7.5 11h.01M16.5 11h.01",
    star: "M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    flame: "M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    ban: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8",
    horn: "M3 10v4h3l7 5V5L6 10zM16 8.5a5 5 0 0 1 0 7M19 6a8 8 0 0 1 0 12",
    poll: "M5 20V11M12 20V4M19 20v-6",
    move: "M5 12h14M13 6l6 6-6 6",
    tag: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    mark: "M6 3h12v18l-6-5-6 5z",
    close: "M6 6l12 12M18 6L6 18",
    down: "M6 9l6 6 6-6",
    gate: "M5 21V10a7 7 0 0 1 14 0v11M3 21h18M9 21v-9a3 3 0 0 1 6 0v9",
    phone: "M8 2.5h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2zM10.5 18.5h3M10 5h4",
    crescent: "M17 3.5a8.5 8.5 0 1 0 3.5 14A7 7 0 0 1 17 3.5z",
  },
  hiddenSections: [],
  stripCategories: [],
  housesPage: "",
  gameCategories: ["Il Cuore di Lunathion", "I Margini della Mezzaluna", "Oltre le Mura", "Fuori dal Tempo"],
  realmCategories: [],
  guideCategory: "",
  avatars: true,
  kingdoms: {},
  groups: {
    Amministratore: { acc: "#EB1A2F", motto: "Il Comitium", icon: "crown" },
    Moderatore: { acc: "#EB1A2F", motto: "Il Comitium", icon: "help" },
    Staff: { acc: "#EB1A2F", motto: "Il Comitium", icon: "crown" },
    Players: { acc: "#F03C4E", motto: "Cittadini", icon: "users" },
    Readers: { acc: "#948D89", motto: "Di passaggio", icon: "eye" },
  },
  registryTopic: "",
  forumId: "1086345",
  doneSection: "65123590",
  sheetSections: ["65123567", "65123568"],
  /* quanti personaggi puo' avere un account (schede approvate e in revisione) */
  pgLimit: 6,
  turnSections: [
    "65123571", "65123572", "65123573", "65123574", "65123575", "65123576", "65123577", "65123578", "65123579",
    "65123580", "65123581", "65123582", "65123583", "65123584", "65123585", "65123586", "65123587",
  ],
  hiddenUsers: [],
  credits: [
    ["Skin e codice", "Skylark"],
    ["Ambientazione", "Lunathion: Crescent City nell&rsquo;anno 15026, un&rsquo;ambientazione originale nel mondo di Crescent City di Sarah J. Maas, con personaggi originali"],
    ["Sistema di gioco", "Forgiati nella Primaluce, regolamento casalingo basato su Blades in the Dark (One Seven Design, John Harper), usato secondo la licenza Creative Commons Attribuzione 3.0"],
    ["Fotografie", "Unsplash"],
    ["Caratteri", "Italiana, Marcellus, Newsreader e Manrope (Google Fonts)"],
    ["Piattaforma", "ForumFree"],
  ],
  /* gruppi di sezioni: sottotitolo e numero */
  catInfo: {
    "la soglia": ["Annunci, presentazioni e alleanze", "I"],
    "gli archivi imperiali": ["Il Codice, il Registro, i volti e i legami", "II"],
    "il cuore di lunathion": ["Vecchie pietre, torri di vetro e giardini fatati", "III"],
    "i margini della mezzaluna": ["Dove la città si sporca le mani, e il fiume porta via il resto", "IV"],
    "oltre le mura": ["Valbara, la guerra, le nebbie e la Fenditura", "V"],
    "fuori dal tempo": ["Eventi, indagini, ricordi e visioni", "VI"],
    "fuori dalla mezzaluna": ["Fuori gioco: niente primaluce, solo chiacchiere", "VII"],
  },
  /* sezioni: foto (Unsplash) e una battuta */
  sections: {
    f65097464: { img: olfPhoto("1601042879364-f3947d3f9c16"), quote: "Comunicazioni ufficiali. Il Comitium legge tutto, anche quello che cancelli." },
    f65097465: { img: olfPhoto("1499155286265-79a9dc9c6380"), quote: "Prima di passare una Porta, dicci chi c’è dietro lo schermo." },
    f65097466: { img: olfPhoto("1782787540130-de707cccd081"), quote: "Accordi tra città amiche: firmati con l’inchiostro, non con il sangue." },
    f65123565: { img: olfPhoto("1647793294248-4a3187b0d6a6"), quote: "Ogni legge della città, scritta e non scritta." },
    f65123566: { img: olfPhoto("1544383835-bda2bc66a55d"), quote: "La Repubblica scheda tutti. Anche te." },
    f65123567: { img: olfPhoto("1619418602850-35ad20aa1700"), quote: "Pratica approvata: la Repubblica sa che esisti." },
    f65123568: { img: olfPhoto("1652616555250-57d49a2034e2"), quote: "Pratica in lavorazione. Mancano un timbro e una firma." },
    f65123569: { img: olfPhoto("1533461502717-83546f485d24"), quote: "Un volto per ogni nome. Le telecamere li ricorderanno tutti." },
    f65123570: { img: olfPhoto("1711760102255-a5551e189fd5"), quote: "Branchi, alleati, amori sbagliati: a Lunathion nessuno è solo." },
    f65123571: { img: olfPhoto("1708741220029-1bf502fa04c6"), quote: "La Porta del Cuore ascolta tutti. Risponde a pochi." },
    f65123572: { img: olfPhoto("1613059093860-582e53c584c3"), quote: "Vetro, acciaio e ali: qui la Repubblica guarda dall’alto." },
    f65123573: { img: olfPhoto("1749913808368-dd8d0b378397"), quote: "Ogni rosa ha le spine. Qui le spine hanno un titolo nobiliare." },
    f65123574: { img: olfPhoto("1534577403868-27b805ca4b9c"), quote: "Sotto la luna piena il bosco ha un padrone, e ulula." },
    f65123575: { img: olfPhoto("1770047671143-681c246f8418"), quote: "Al Mercato tutto ha un prezzo, anche il silenzio." },
    f65123576: { img: olfPhoto("1550025005-05b9002486c5"), quote: "Nessun Capo, nessuna voce: solo umani che non dimenticano." },
    f65123577: { img: olfPhoto("1643315920750-d0c8980ef92e"), quote: "I morti dormono oltre il fiume. Quasi tutti." },
    f65123578: { img: olfPhoto("1542642839-83adadcbe645"), quote: "Il fiume disegna la mezzaluna, e ascolta ogni segreto." },
    f65123579: { img: olfPhoto("1736664030709-0c02b4447177"), quote: "Sotto l’asfalto ronzano le linee di primaluce, e qualcos’altro." },
    f65123580: { img: olfPhoto("1782137914133-275b4fd05b46"), quote: "Strade dritte, vigneti, il mare: Valbara oltre le mura." },
    f65123581: { img: olfPhoto("1760995142780-75ee0fa82353"), quote: "Il cuore della Repubblica batte al ritmo dei tamburi di guerra." },
    f65123582: { img: olfPhoto("1662399404380-26673cb476da"), quote: "Le nebbie decidono chi passa. Non chiedere due volte." },
    f65123583: { img: olfPhoto("1597407068889-782ba11fb621"), quote: "Dall’altra parte del muro, Hel bussa." },
    f65123584: { img: olfPhoto("1510673398445-94f476ef2cbc"), quote: "Quando a Lunathion succede qualcosa, comincia qui." },
    f65123585: { img: olfPhoto("1468476396571-4d6f2a427ee7"), quote: "Ogni crimine lascia una traccia. Anche nelle telecamere spente." },
    f65123586: { img: olfPhoto("1528569937393-ee892b976859"), quote: "Prima del 15026, prima del Drop, prima di tutto." },
    f65123587: { img: olfPhoto("1606247357835-d27fe83fc6a3"), quote: "L’Oracolo vede. Tu sogni. A volte è la stessa cosa." },
    f65123588: { img: olfPhoto("1726873800099-53f5496281e0"), quote: "Fuori gioco: libri, serie, teorie e un caffè in Piazza Vecchia." },
    f65123589: { img: olfPhoto("1642698622038-fd1709e34a5e"), quote: "Giochi, sondaggi e contest. Si vince anche senza Drop." },
    f65123590: { img: olfPhoto("1782530707384-16f948c25edc"), quote: "Storie concluse, archiviate negli schedari del Comitium." },
  },
};
(function (c) {
  var b = c.banners || [];
  if (!c.banner && b.length) c.banner = b[Math.floor(Math.random() * b.length)];
  if (/[?&]pag=/.test(document.URL)) document.documentElement.classList.add("wg-custom-page");
})(window.WG_CONFIG);
(function () {
  "use strict";
  var AMP = "&";
  var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
  /* le Vocazioni di Forgiati nella Primaluce (campo "Vocazione"): che cosa fai a Lunathion.
     Nessuna e' legata a una specie. kanji = iniziale, svg = simbolo originale disegnato in codice, c = colore */
  var LC = "";
  function god(k, n, rn, name, land, c, re, svg, sp) {
    return { k: k, n: n, re: re, name: name, land: land, kanji: rn, c: c, f: LC, svg: svg, sp: sp };
  }
  var VILL = [
    god("legionario", 1, "L", "Legionario", "La Legione: la 33ª, il Comitium e gli ordini che arrivano dall’alto", "#D4A84F", /legion|soldat|33|comitium|militar|centurion/, '<path d="M12 2.5l7 3v6c0 5-3.2 8.6-7 10-3.8-1.4-7-5-7-10v-6z"/><path d="M12 6.5v11M8.5 10h7"/>', ""),
    god("ausiliario", 2, "A", "Ausiliario", "L’Aux: pattuglie, branchi e coltelli nella notte della città", "#7FA6CF", /ausiliar|\baux\b|pattugli|guardi|poliz/, '<path d="M12 2.5l2.4 5 5.6.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.6-.8z"/><path d="M12 10.5v4"/>', ""),
    god("investigatore", 3, "I", "Investigatore", "La verità: casi, testimoni, telecamere e segreti", "#B9B1A8", /investig|detective|giornalist|reporter|indag|cronist/, '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l6 6M8 10.5h5"/>', ""),
    god("antiquario", 4, "A", "Antiquario", "Il commercio: reperti, gallerie e artefatti al limite della legge", "#D9895F", /antiquar|galler|mercante d.arte|collezion|reperti|artefatt|archeolog/, '<path d="M5 21h14M7 21V10M17 21V10M4 10l8-6.5L20 10z"/><path d="M10.5 21v-6h3v6"/>', ""),
    god("guaritore", 5, "G", "Guaritore", "La cura: medstreghe, ospedali e mani che chiudono ferite", "#6FC7A3", /guarit|medic|medstreg|infermier|curat|chirurg/, '<path d="M12 21s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.4-8 11-8 11z"/><path d="M12 9v6M9 12h6"/>', ""),
    god("contrabbandiere", 6, "C", "Contrabbandiere", "Il Mercato: affari sporchi, debiti e combattimenti clandestini", "#E0526A", /contrabband|traffic|ladr|criminal|bisca|mercato nero|scommess|truffat/, '<path d="M3 8h18v11H3z"/><path d="M8 8V5h8v3M3 12.5h18M10.5 12.5v2h3v-2"/>', ""),
    god("mistico", 7, "M", "Mistico", "Il Velo: oracoli, templi, sogni e chi parla con i morti", "#8FA0C9", /mistic|oracol|sacerdot|veggent|negromant|sibill|templ|sacerdotessa|profet/, '<path d="M2.5 12s3.8-6 9.5-6 9.5 6 9.5 6-3.8 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/><path d="M12 2v2M12 20v2"/>', ""),
    god("ribelle", 8, "R", "Ribelle", "L’ombra: chi lavora contro la Repubblica senza farsi vedere", "#E8743B", /ribell|ophion|sovvers|clandestin|resisten|insort/, '<path d="M12 2.5c1.4 4 5.5 5.6 5.5 10.6a5.5 5.5 0 0 1-11 0c0-2.6 1.6-4.4 2.7-5.4 0 2.2 1 3.3 2.3 3.3 0-3.2-1-5.8.5-8.5z"/><path d="M12 21.5v-4"/>', ""),
  ];
  var NUKE = { k: "altro", name: "Senza vocazione", land: "Civili, studenti, artisti e chiunque viva la sua vita in città", kanji: "✦", c: "#A39C95", sp: "altro", svg: '<path d="M17 3.5a8.5 8.5 0 1 0 3.5 14A7 7 0 0 1 17 3.5z"/>' };
  var NONE = { k: "none", name: "", land: "", kanji: "✦", c: "#E23A4F", sp: "", svg: '<path d="M17 3.5a8.5 8.5 0 1 0 3.5 14A7 7 0 0 1 17 3.5z"/><path d="M17.5 8.5l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z"/>' };
  /* le specie per il censimento in homepage: [chiave, nome, sottotitolo, colore, Casa] */
  window.LUN_POPOLI = [
    ["umano", "Umani", "Senza magia, non senza denti", "#E2A56F", "terra"],
    ["mutaforma", "Mutaforma", "Lupi, leoni, falchi e altri", "#C98A55", "terra"],
    ["strega", "Streghe", "Medstreghe, congreghe, incantesimi", "#DDB089", "terra"],
    ["fae", "Fae", "Fuoco, ombra, luce", "#A9C6FF", "cielo"],
    ["angelo", "Angeli", "Ali, tempeste, Legione", "#D9E4FF", "cielo"],
    ["mer", "Mer", "Il popolo del fiume", "#5ED6CB", "acque"],
    ["ninfa", "Ninfe", "Sorgenti, alberi, correnti", "#8BE3C5", "acque"],
    ["vampyr", "Vampyr", "Venuti da Pangera", "#D9483B", "fiamma"],
    ["daemonaki", "Daemonaki", "Sangue di Hel, o quasi", "#A8323A", "fiamma"],
    ["spiritello", "Spiritelli", "Cacciati dalla Casa dopo la Caduta", "#F0A35E", "cielo"],
    ["mezzosangue-terra", "Mezzosangue", "Sangue umano, mutaforma o strega", "#C9C1BA", "terra"],
    ["mezzosangue-cielo", "Mezzosangue", "Sangue Fae o angelico", "#C9C1BA", "cielo"],
    ["mezzosangue-acque", "Mezzosangue", "Sangue del fiume", "#C9C1BA", "acque"],
    ["mezzosangue-fiamma", "Mezzosangue", "Sangue di Fiamma e Ombra", "#C9C1BA", "fiamma"],
  ];
  /* i talenti: sei per vocazione. Nella scheda basta scrivere il nome,
     la skin aggiunge effetto, frequenza e colore. u = quando si usa */
  window.SPY_TALENTI = window.LUN_TALENTI = {
    legionario: [
      ["Formazione serrata", "scena", "Quando combatti accanto ad almeno un alleato, entrambi ottenete un livello di effetto in più."],
      ["Disciplina", "resistere", "Un dado in più quando resisti a paura, dolore e interrogatori."],
      ["Per ordine del Governatore", "incarico", "Mostri il sigillo della Legione: una porta si apre, un controllo salta, una telecamera guarda altrove."],
      ["Veterano di Pangera", "sempre", "Hai visto la guerra: nessuna penalità per combattere al buio, sotto il fuoco o nel fango."],
      ["Armatura imperiale", "sempre", "Porti l’armatura leggera della Legione: il primo colpo di ogni scena scende di un livello."],
      ["Fino all’ultimo", "incarico", "Una volta per incarico ti spingi oltre senza pagare Sforzo."],
    ],
    ausiliario: [
      ["Pattuglia notturna", "sempre", "Conosci ogni vicolo del tuo quartiere: lì nessuno ti semina."],
      ["Radio dell’Aux", "scena", "Chiami rinforzi: due ausiliari arrivano entro la scena, e faranno rapporto."],
      ["Mano pesante", "scena", "Quando immobilizzi o arresti qualcuno ottieni un livello di effetto in più."],
      ["Fiuto da strada", "sempre", "Un dado in più quando Scruti una scena del crimine o una folla."],
      ["Distintivo", "incarico", "Ti fai consegnare prove, registri o filmati senza un mandato."],
      ["Ferite di servizio", "sempre", "Hai una casella di Sforzo in più: arrivi a 10 invece che a 9."],
    ],
    investigatore: [
      ["Occhio per i dettagli", "scena", "Fai una domanda allo staff su una scena: la risposta è vera, anche se incompleta."],
      ["Archivio personale", "tra gli incarichi", "Hai un fascicolo su quasi tutti: Studi la vita di qualcuno con un dado in più."],
      ["Le telecamere non mentono", "scena", "Recuperi un filmato della sorveglianza cittadina: vedi chi è passato, e quando."],
      ["Fonte anonima", "incarico", "Un informatore ti passa una pista: lo staff ti dice dove guardare."],
      ["Intuizione", "scena", "Colleghi due indizi lontani: il tuo prossimo tiro ha un dado in più."],
      ["Faccia qualunque", "sempre", "Un dado in più quando ti mescoli alla folla o pedini qualcuno."],
    ],
    antiquario: [
      ["Occhio da perito", "sempre", "Riconosci un artefatto, la sua epoca e un falso al primo sguardo."],
      ["Clienti importanti", "incarico", "Chiami un cliente facoltoso: ti deve un favore, e lo sa."],
      ["Al limite della legge", "tra gli incarichi", "Procuri un oggetto raro o proibito, al prezzo che decide lo staff."],
      ["Lingue antiche", "sempre", "Leggi iscrizioni, glifi e documenti di epoche che nessuno studia più."],
      ["Contrattazione", "scena", "Un dado in più quando Persuadi o Inganni durante un affare."],
      ["Il retrobottega", "scena", "Hai sempre un posto sicuro dove nascondere qualcosa, o qualcuno."],
    ],
    guaritore: [
      ["Mani che chiudono", "scena", "Curi una ferita di un alleato durante la scena: scende di un livello."],
      ["Occhio clinico", "sempre", "Riconosci veleni, droghe e maledizioni dai sintomi."],
      ["Calma", "scena", "Togli 2 Sforzo a un alleato con parole, tè caldo e cure."],
      ["Turno di notte", "resistere", "Un dado in più quando resisti alla stanchezza e alla vista del sangue."],
      ["Debito di vita", "incarico", "Qualcuno che hai salvato ricambia: un aiuto, un’informazione, un riparo."],
      ["Rimedi proibiti", "tra gli incarichi", "Prepari una pozione o un unguento che fa ciò che serve; il prezzo lo paga chi lo usa."],
    ],
    contrabbandiere: [
      ["Conosco un tizio", "incarico", "Hai un contatto per ogni cosa: lo staff te ne dà uno utile."],
      ["Mani veloci", "sempre", "Un dado in più quando rubi, nascondi o scambi qualcosa sotto gli occhi di tutti."],
      ["La bisca", "scena", "Al tavolo da gioco o al ring sai sempre chi bara e chi perderà."],
      ["Vie di fuga", "scena", "Conosci un’uscita che non sta sulle mappe: il gruppo si sgancia senza essere seguito."],
      ["Debiti altrui", "tra gli incarichi", "Riscuoti un debito: denaro, un favore o un segreto."],
      ["Faccia tosta", "resistere", "Un dado in più quando resisti a minacce, interrogatori e ricatti."],
    ],
    mistico: [
      ["Visioni", "incarico", "Una volta per incarico vedi un frammento di futuro: lo staff te lo descrive."],
      ["La voce dei morti", "scena", "Parli con un’anima del Quartiere delle Ossa, se paghi il pedaggio."],
      ["Ospite dei templi", "sempre", "I templi della città ti accolgono: trovi riparo e risposte in ognuno."],
      ["Il Velo è sottile", "sempre", "Senti quando una magia, un demone o un’anima è vicina."],
      ["Rito", "tra gli incarichi", "Prepari un rito di protezione, di ricerca o di maledizione: lo staff ne fissa il prezzo."],
      ["Sguardo dell’Oracolo", "resistere", "Un dado in più quando resisti a possessione, ipnosi e menzogne."],
    ],
    ribelle: [
      ["La cellula", "incarico", "Contatti la tua cellula: un rifugio, documenti falsi o un’arma arrivano entro la notte."],
      ["Punti ciechi", "sempre", "Un dado in più quando ti muovi in città senza farti riprendere dalle telecamere."],
      ["Sabotaggio", "scena", "Un livello di effetto in più quando danneggi macchinari, reti o linee di primaluce."],
      ["Messaggi cifrati", "sempre", "Leggi e scrivi codici: solo chi deve capire, capisce."],
      ["Nessun nome", "resistere", "Un dado in più quando resisti a un interrogatorio. Non tradisci mai la cellula."],
      ["Fuoco nella notte", "scena", "Accendi la folla: una protesta, un diversivo, il caos al momento giusto."],
    ],
  };
  window.SPY_TALENTO = window.LUN_TALENTO = function (name) {
    var n = String(name || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[’']/g, "'")
      .trim();
    var T = window.LUN_TALENTI,
      out = null;
    Object.keys(T).some(function (k) {
      return T[k].some(function (t) {
        var m = t[0].toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "'");
        if (m === n) {
          out = { n: t[0], u: t[1], e: t[2], a: k };
          return true;
        }
        return false;
      });
    });
    return out;
  };
  /* i sigilli di Lunathion: disegni originali su una griglia di 40x40 (le insegne delle Porte,
     la mezzaluna, le stelle degli Asteri...). Servono a decorare sezioni, homepage e Codice. */
  var RUNE = {
    porta: ["Porta", "Il quarzo delle sette Porte", "M10 35V17a10 10 0 0 1 20 0v18M5 35h30M15 35V19a5 5 0 0 1 10 0v16M20 5v2"],
    mezzaluna: ["Mezzaluna", "Crescent City", "M27 5a15 15 0 1 0 8 25A12 12 0 0 1 27 5zM31 12l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z"],
    cuore: ["Cuore", "La Porta del Cuore, in Piazza Vecchia", "M20 3l17 17-17 17L3 20zM20 28c-5-4-8-6.5-8-9.5a4 4 0 0 1 8-1.2 4 4 0 0 1 8 1.2c0 3-3 5.5-8 9.5z"],
    ali: ["Ali", "La Porta degli Angeli, nel Quartiere Centrale", "M20 13v22M20 15C14 7 6 7 3 11c4 0 7 2 8 5-3-1-6 0-7 2 4 0 7 1 9 4M20 15c6-8 14-8 17-4-4 0-7 2-8 5 3-1 6 0 7 2-4 0-7 1-9 4"],
    rosa: ["Rosa", "La Porta della Rosa, a Cinque Rose", "M20 11c-4 0-7 3-7 7 0 5 4 9 7 9s7-4 7-9c0-4-3-7-7-7zM20 11c2 3 2 6 0 8-2-2-2-5 0-8zM13 18c3 0 5 2 7 1M27 18c-3 0-5 2-7 1M20 27v9M20 32c3-1 5-3 6-5M20 33c-3-1-5-3-6-5"],
    fiume: ["Fiume", "L’Istros e la Porta del Fiume", "M4 15c4-4 8-4 12 0s8 4 12 0 6-3 8-2M4 23c4-4 8-4 12 0s8 4 12 0 6-3 8-2M4 31c4-4 8-4 12 0s8 4 12 0 6-3 8-2"],
    luna: ["Luna", "Il Bosco della Luna", "M27 4a10 10 0 1 0 7 16 8 8 0 0 1-7-16zM6 36l5-11 5 11M18 36l6-14 6 14M11 30h0M24 30h0"],
    bilancia: ["Bilancia", "La Porta dei Mercanti, al Mercato della Carne", "M20 6v28M12 35h16M8 12h24M8 12l-5 10h10zM32 12l-5 10h10zM20 6l-2-2h4z"],
    asfodelo: ["Asfodelo", "La Porta dei Mortali, ai Prati di Asfodelo", "M20 36V16M20 16l-6-7M20 16l6-7M20 16V6M14 9l-2-4M26 9l2-4M20 26c-4-1-7-3-8-6M20 29c4-1 7-3 8-6"],
    barca: ["Barca nera", "La Porta dei Morti, oltre il fiume", "M4 26h32l-5 7H9zM20 26V5M20 8l10 14H20M8 30h0"],
    occhio: ["Occhio", "L’Oracolo vede", "M4 20s6-10 16-10 16 10 16 10-6 10-16 10S4 20 4 20zM20 15a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM20 4v3M8 7l2 3M32 7l-2 3"],
    stelle: ["Sette stelle", "Gli Asteri, che regnano su Midgard", "M20 4l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM9 12l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM31 12l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM6 24l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM34 24l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM14 33l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM26 33l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"],
    fiamma: ["Fiamma", "Fiamma e Ombra", "M20 4c2 7 10 10 10 19a10 10 0 0 1-20 0c0-5 3-8 5-10 0 4 2 6 4 6 0-6-1-10 1-15z"],
    chiave: ["Chiave", "Quello che sta sotto la città", "M7 18a7 7 0 1 0 14 0 7 7 0 1 0-14 0M21 18h15M31 18v6M36 18v4"],
    spirale: ["Spirale", "La Fenditura e Hel", "M20 20c0-2 2-3 4-2s2 5-1 7-8 1-9-4 3-11 9-11 12 5 11 12-8 13-15 12"],
    corona: ["Corona", "Il Comitium e il Governatore", "M6 31h28M8 31l-2-17 8 7 6-13 6 13 8-7-2 17M20 8V5"],
    libro: ["Libro", "Il Codice di Lunathion", "M20 10c-5-3-11-3-16-1v24c5-2 11-2 16 1 5-3 11-3 16-1V9c-5-2-11-2-16 1zM20 10v24"],
    legame: ["Legame", "Branchi, alleanze, promesse", "M5 20a7 7 0 1 0 14 0 7 7 0 1 0-14 0M21 20a7 7 0 1 0 14 0 7 7 0 1 0-14 0"],
    fulmine: ["Fulmine", "La tempesta degli angeli", "M23 3L10 22h9l-3 15 14-20h-9z"],
    artiglio: ["Artigli", "La bestia dei mutaforma", "M10 5c3 9 2 18-3 29M18 4c3 10 2 20-2 32M26 5c3 9 3 18-1 29"],
    montagna: ["Montagna", "Terra e Sangue", "M3 35l12-20 6 8 5-7 11 19zM20 4c-2.6 3.6-4.4 6-4.4 8.2a4.4 4.4 0 0 0 8.8 0c0-2.2-1.8-4.6-4.4-8.2z"],
    primaluce: ["Primaluce", "La luce che alimenta la città", "M20 3v8M20 29v8M3 20h8M29 20h8M8 8l5 5M27 27l5 5M32 8l-5 5M13 27l-5 5M20 15a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"],
  };
  window.LUN_RUNE = RUNE;
  function runeKey(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/^(sigillo|runa) (di |della |del |dell')?/, "")
      .replace(/[^a-z]/g, "");
  }
  window.LUN_RUNA = function (name, cls) {
    var k = runeKey(name),
      r = RUNE[k];
    if (!r)
      Object.keys(RUNE).some(function (x) {
        if (k && (x.indexOf(k) === 0 || k.indexOf(x) === 0)) {
          r = RUNE[x];
          return true;
        }
        return false;
      });
    var p = r ? r[2] : "M10 30 20 8l10 22M14 22h12M20 30v6";
    return '<svg class="lun-rune' + (cls ? " " + cls : "") + '" viewBox="0 0 40 40" aria-hidden="true"><path pathLength="1" d="' + p + '"/></svg>';
  };
  window.LUN_RUNA_INFO = function (name) {
    var k = runeKey(name);
    return RUNE[k] || null;
  };
  function glyph(v) {
    v = v || NONE;
    return v.svg
      ? '<svg class="olf-sym" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + v.svg + "</svg>"
      : v.kanji;
  }
  window.OLF_GODS = VILL;
  window.OLF_GLYPH = glyph;
  /* il sistema di gioco arriverà piu' avanti: per ora niente statistiche */
  var STATS = [];
  var CONDS = [];
  function fold(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(MARKS, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function num(v) {
    var m = String(v || "")
      .replace(",", ".")
      .match(/[0-9]+([.][0-9]+)?/);
    return m ? parseFloat(m[0]) : NaN;
  }
  function prof(mid) {
    return "/?act=Profile" + AMP + "MID=" + mid;
  }
  function villageOf(c) {
    c = c || {};
    var t = fold(c.villaggio),
      r = fold(c.regno);
    for (var i = 0; i < VILL.length; i++) if (VILL[i].re.test(t)) return VILL[i];
    if (t) return NUKE;
    return null;
  }
  function crest(v, cls) {
    return '<span class="al-crest' + (cls ? " " + cls : "") + '" style="--vc:' + v.c + '"><i>' + glyph(v) + "</i></span>";
  }
  function ago(t) {
    if (!t) return "";
    var s = (Date.now() - t) / 1000;
    if (s < 3600) return s < 60 ? "adesso" : Math.floor(s / 60) + " min fa";
    if (s < 86400) return Math.floor(s / 3600) + " h fa";
    if (s < 172800) return "ieri";
    if (s < 2592000) return Math.floor(s / 86400) + " giorni fa";
    var x = new Date(t);
    return x.getDate() + "/" + (x.getMonth() + 1) + "/" + x.getFullYear();
  }
  function dateIt(iso) {
    var t = Date.parse(iso);
    if (isNaN(t)) return "";
    var x = new Date(t);
    return x.getDate() + "/" + (x.getMonth() + 1) + "/" + x.getFullYear();
  }
  function maxOf(v) {
    var s = String(v || ""),
      m = s.match(/([0-9]+)[^0-9]+([0-9]+)/);
    if (m) return +m[2];
    var n = num(s);
    return isNaN(n) ? 0 : n;
  }
  var BMOVES = {};
  function snum(v) {
    var m = String(v == null ? "" : v)
      .replace(/−/g, "-")
      .match(/[-+]?\s*[0-9]+/);
    return m ? parseInt(m[0].replace(/\s+/g, ""), 10) : NaN;
  }
  function sgn(n) {
    return isNaN(n) ? "-" : n > 0 ? "+" + n : String(n);
  }
  function statRaw(c) {
    c = c || {};
    return STATS.map(function (s) {
      return snum(c[s[0]]);
    });
  }
  function statVals(c) {
    return statRaw(c).map(function (n) {
      return isNaN(n) ? 0 : Math.max(0, Math.min(5, n + 2));
    });
  }
  function radar() {
    return "";
  }
  /* FORGIATI NELLA PRIMALUCE (regolamento casalingo basato su Blades in the Dark): quattro attributi
     che portano il nome delle quattro Case, tre azioni ciascuno, da 0 a 4 ("Combattere: 2" nella scheda),
     Sforzo da 0 a 9, la Natura della propria specie da 0 a 4 e fino a quattro cicatrici. */
  var ATTR = [
    ["terra", "Terra e Sangue", "corpo · forza e presenza", [
      ["combattere", "COM", "Combattere", "pugni, lame, artigli, difendere chi ti sta accanto"],
      ["sfondare", "SFO", "Sfondare", "porte, muri, ossa: la forza bruta"],
      ["comandare", "CMD", "Comandare", "ordinare, intimidire, guidare un branco"],
    ]],
    ["cielo", "Cielo e Aria", "riflessi · occhi e movimento", [
      ["muoversi", "MUO", "Muoversi", "tetti, inseguimenti, voli, passi che nessuno sente"],
      ["mirare", "MIR", "Mirare", "pistole, archi, coltelli da lancio, colpi da lontano"],
      ["scrutare", "SCR", "Scrutare", "osservare, seguire tracce, accorgersi del pericolo"],
    ]],
    ["acque", "Molte Acque", "legami · parole e correnti", [
      ["persuadere", "PRS", "Persuadere", "convincere, sedurre, consolare, trattare"],
      ["legare", "LEG", "Legare", "contatti, favori, il Mercato, la gente giusta"],
      ["ingannare", "ING", "Ingannare", "mentire, travestirsi, rubare, recitare una parte"],
    ]],
    ["fiamma", "Fiamma e Ombra", "sapere · magia e ingegno", [
      ["studiare", "STU", "Studiare", "libri, archivi, indizi, lingue morte"],
      ["congegnare", "CON", "Congegnare", "tecnologia, serrature, telecamere, alchimia"],
      ["incanalare", "INC", "Incanalare", "magia, primaluce, il Velo e ciò che sta oltre"],
    ]],
  ];
  window.SPY_ATTR = window.LUN_ATTR = ATTR;
  function spDots(n, max) {
    var s = "";
    for (var i = 1; i <= max; i++) s += '<i class="' + (i <= n ? "on" : "") + '"></i>';
    return s;
  }
  function spN(v, max) {
    var n = snum(v);
    return isNaN(n) ? NaN : Math.max(0, Math.min(max, n));
  }
  function statTiles(c, small) {
    c = c || {};
    var any = 0,
      cols = "";
    ATTR.forEach(function (A) {
      var rows = "",
        rating = 0;
      A[3].forEach(function (k) {
        var n = spN(c[k[0]], 4);
        if (isNaN(n)) n = 0;
        else any++;
        if (n > 0) rating++;
        rows += small
          ? '<span title="' + k[2] + " " + n + '"><em>' + k[1] + "</em><u>" + spDots(n, 4) + "</u></span>"
          : '<div class="fc-act' + (n ? "" : " is-zero") + '"><span><b>' + k[2] + "</b><small>" + k[3] + "</small></span><u>" + spDots(n, 4) + "</u><strong>" + n + "</strong></div>";
      });
      cols += small
        ? '<div class="fc-at" data-a="' + A[0] + '"><b>' + A[1] + "<i>" + rating + "</i></b>" + rows + "</div>"
        : '<section class="fc-attr" data-a="' + A[0] + '"><header><b>' + A[1] + "</b><small>" + A[2] + '</small><span class="fc-rating" title="Valore dell&rsquo;attributo: le azioni con almeno un punto. Si usa per resistere.">' + rating + "</span></header>" + rows + "</section>";
    });
    var race = window.lunRace ? window.lunRace(c) : null,
      tl = String(c.talenti || "").toLowerCase(),
      smax = /ferite di servizio/.test(tl) ? 10 : 9,
      pr = spN(c.pressione, smax),
      ex = spN(c.esposizione, 4),
      sc = String(c.cicatrici || "")
        .split(/\s*[,;·]\s*/)
        .filter(function (x) {
          return x && !/^(nessuna|-|—)$/i.test(x);
        });
    if (!any && isNaN(pr) && isNaN(ex) && !sc.length) return "";
    var TRACK = {
      Tenacia: "Ostinazione umana: a 4 il corpo cede e chiede il conto",
      "Sangue misto": "Il potere si sveglia a strappi: a 4 sfugge al controllo",
      Furia: "Il dono dei Fae brucia: a 4 trabocca, e colpisce chi ti sta vicino",
      Tempesta: "Ali e fulmini: a 4 la tempesta decide da sola dove cadere",
      Bestia: "L’animale preme: a 4 prende il sopravvento",
      Bilancio: "La magia vuole equilibrio: a 4 il prezzo arriva tutto insieme",
      Marea: "Lontano dall’acqua ti secchi: a 4 devi tornare al fiume",
      Radici: "Il tuo luogo ti chiama: a 4 devi tornarci",
      Scintilla: "Sei fatto di elemento: a 4 divampi, o ti spegni",
      Fame: "La sete di sangue: a 4 risponde lei al posto tuo",
      Abisso: "Hel ti chiama per nome: a 4 rispondi",
      Natura: "Il prezzo di ciò che sei",
    };
    var tname = (race && race.track) || "Natura";
    function meter(lbl, n, max, cls, note) {
      if (isNaN(n)) n = 0;
      return (
        '<div class="fc-meter ' + cls + (n >= max ? " is-full" : "") + '" title="' + lbl + ": " + n + "/" + max + '"><span>' + lbl + "</span><u>" + spDots(n, max) + "</u><b>" + n + "<small>/" + max + "</small></b>" +
        (note && !small ? "<em>" + note + "</em>" : "") +
        "</div>"
      );
    }
    var meters =
      meter("Sforzo", pr, smax, "is-pr", pr >= smax ? "Al limite: arriva una cicatrice" : "Si spende per spingersi oltre e per resistere") +
      meter(tname, ex, 4, "is-ex is-" + ((race && race.k) || "altro"), ex >= 4 ? "Al limite. " + (TRACK[tname] || "") : TRACK[tname] || "");
    if (small) return '<div class="ex-stats is-mini fc-st">' + (any ? '<div class="fc-mini">' + cols + "</div>" : "") + '<div class="fc-meters">' + meters + "</div></div>";
    var scars = "";
    for (var i = 0; i < 4; i++) scars += '<span class="' + (sc[i] ? "on" : "") + '">' + (sc[i] ? olfEsc(sc[i]) : "&mdash;") + "</span>";
    return (
      '<div class="ex-stats is-big fc-big">' +
      (any ? '<div class="fc-attrs">' + cols + "</div>" : "") +
      '<div class="fc-meters is-big">' + meters +
      '<div class="fc-scars" title="Alla quarta cicatrice il personaggio lascia Lunathion"><span class="fc-scars-k">Cicatrici</span>' + scars + "</div></div></div>"
    );
  }
  window.INC_CORR = function () {
    return "";
  };
  window.INC_PROF = function () {
    return NaN;
  };
  function fatigue() {
    return "";
  }
  function conds() {
    return "";
  }
  function principles() {
    return null;
  }
  function balVal() {
    return NaN;
  }
  function balance() {
    return "";
  }
  function growth() {
    return "";
  }
  /* righe speciali in fondo ai post di gioco: per ora solo "Luogo:" */
  function postState(tbl) {
    if (!tbl) return null;
    var cell = tbl.querySelectorAll("td");
    cell = cell[cell.length - 1];
    if (!cell) return null;
    var st = {},
      lines = [],
      cur = [];
    Array.prototype.slice.call(cell.childNodes).forEach(function (n) {
      cur.push(n);
      if (n.nodeName === "BR") {
        lines.push(cur);
        cur = [];
      }
    });
    if (cur.length) lines.push(cur);
    lines.forEach(function (ns) {
      var t = ns
          .map(function (n) {
            return n.textContent || "";
          })
          .join("")
          .replace(/\s+/g, " ")
          .trim(),
        m = t.match(/^(luogo)\s*:\s*(.*)$/i);
      if (!m) return;
      st[fold(m[1])] = m[2].trim();
      ns.forEach(function (n) {
        if (n.parentNode) n.parentNode.removeChild(n);
      });
    });
    if (!Object.keys(st).length) return null;
    var last = cell.lastChild;
    while (last && (last.nodeName === "BR" || (last.nodeType === 3 && !last.textContent.trim()))) {
      var p = last.previousSibling;
      cell.removeChild(last);
      last = p;
    }
    return st;
  }
  function stateHtml() {
    return "";
  }
  function villageByText(s) {
    s = fold(s);
    for (var i = 0; i < VILL.length; i++) if (VILL[i].re.test(s)) return VILL[i];
    return null;
  }
  window.NR = {
    VILL: VILL,
    NUKE: NUKE,
    NONE: NONE,
    STATS: STATS,
    fold: fold,
    num: num,
    prof: prof,
    villageOf: villageOf,
    villageByText: villageByText,
    crest: crest,
    glyph: glyph,
    ago: ago,
    dateIt: dateIt,
    maxOf: maxOf,
    statVals: statVals,
    radar: radar,
    snum: snum,
    sgn: sgn,
    statRaw: statRaw,
    fatigue: fatigue,
    conds: conds,
    balance: balance,
    principles: principles,
    balVal: balVal,
    statTiles: statTiles,
    growth: growth,
    postState: postState,
    stateHtml: stateHtml,
    BMOVES: BMOVES,
  };
})();
/* ===== OLTRE LA FOSCHIA - REGISTRO DEI PERSONAGGI: un solo caricamento per tutti i personaggi ===== */
(function () {
  function run(W) {
    if (W.alRegDone) return;
    W.alRegDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AL = window.NR || {},
      AMP = W.AMP || "&";
    var TID = String(C.registryTopic || "");
    if (!TID || !window.fetch || !window.DOMParser) return;
    var KEY = "al-reg1",
      AKEY = "al-acct1",
      TTL = 18e5,
      MARK = "NRREG1:",
      SECS = (C.sheetSections || []).map(String);
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(t, c, h) {
      var e = d.createElement(t);
      if (c) e.className = c;
      if (h != null) e.innerHTML = h;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    function param(h, k) {
      var m = String(h || "").match(new RegExp("[?&;]" + k + "=([0-9]+)"));
      return m ? m[1] : "";
    }
    function parseDoc(doc) {
      var p = one(".topic li.post table.color", doc) || one("li.post .color", doc);
      if (!p) return null;
      var s = p.textContent || "",
        i = s.indexOf(MARK);
      if (i < 0) return null;
      var a = s.indexOf("{", i),
        b = s.lastIndexOf("}");
      if (a < 0 || b < a) return null;
      try {
        var o = JSON.parse(s.slice(a, b + 1));
        return o && o.list ? o : null;
      } catch (e) {
        return null;
      }
    }
    var BID = d.body.id,
      here = BID === "topic" && param(location.search, "t") === TID;
    /* ----- lettura del registro (una pagina, tenuta per 30 minuti) ----- */
    var pending = null;
    function load(force) {
      if (here) {
        var r0 = parseDoc(d);
        W.store(KEY, { t: Date.now(), r: r0 });
        return P(r0);
      }
      var hit = W.store(KEY);
      if (!force && hit && hit.t > Date.now() - TTL) return P(hit.r || null);
      if (pending) return pending;
      pending = fetch("/?t=" + TID, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          var r = parseDoc(new DOMParser().parseFromString(html, "text/html"));
          W.store(KEY, { t: Date.now(), r: r });
          return r;
        })
        .catch(function () {
          return null;
        })
        .then(function (r) {
          pending = null;
          return r;
        });
      return pending;
    }
    function usable(r) {
      return r && r.t && r.list;
    }
    /* Aprendo Schedario o Approvate il registro si rilegge subito (al massimo ogni 2 minuti). */
    (function () {
      var f = param(location.search, "f");
      if (!f)
        all(".nav a").forEach(function (a) {
          var x = param(a.getAttribute("href"), "f");
          if (x) f = x;
        });
      if (!here && f && SECS.indexOf(f) > -1) {
        var hit = W.store(KEY);
        if (hit && hit.t < Date.now() - 12e4) W.store(KEY, { t: 0, r: null });
      }
    })();
    /* ----- dati dell'account (nome, avatar, gruppo) dall'API, a gruppi ----- */
    var AQ = {},
      timer = null;
    function acct(mid) {
      mid = String(mid);
      var c = W.store(AKEY) || {},
        u = c[mid];
      if (u && u.t > Date.now() - TTL) return P(u);
      if (AQ[mid]) return AQ[mid].p;
      var res,
        p = new Promise(function (r) {
          res = r;
        });
      AQ[mid] = { p: p, r: res };
      if (!timer) timer = setTimeout(flush, 0);
      return p;
    }
    function flush() {
      timer = null;
      var q = AQ,
        ids = Object.keys(q);
      AQ = {};
      P(W.apiUsers(ids))
        .then(function (us) {
          var c = W.store(AKEY) || {},
            by = {};
          (us || []).forEach(function (u) {
            by[String(u.id)] = u;
          });
          ids.forEach(function (id) {
            var u = by[id] || {},
              o = { t: Date.now(), n: u.nickname || "", a: u.avatar || "", g: tcGroup(u, ""), m: u.messages || "" };
            c[id] = o;
            q[id].r(o);
          });
          var ks = Object.keys(c);
          if (ks.length > 300)
            ks.sort(function (a, b) {
              return c[a].t - c[b].t;
            })
              .slice(0, ks.length - 300)
              .forEach(function (k) {
                delete c[k];
              });
          W.store(AKEY, c);
        })
        .catch(function () {
          ids.forEach(function (id) {
            q[id].r({ n: "", a: "", g: "" });
          });
        });
    }
    /* ----- da qui in poi tutto il sito legge i personaggi dal registro ----- */
    var oldChar = W.getChar,
      oldIdx = W.sheetIndex;
    W.registry = load;
    W.sheetIndex = function () {
      return load().then(function (r) {
        if (!usable(r)) return oldIdx();
        var m = {};
        r.list.forEach(function (x) {
          if (x.s) m[String(x.m)] = x.s;
        });
        return m;
      });
    };
    W.getChar = function (mid) {
      mid = String(mid);
      return load().then(function (r) {
        if (!usable(r)) return oldChar(mid);
        var e = null;
        r.list.forEach(function (x) {
          if (String(x.m) === mid) e = x;
        });
        return acct(mid).then(function (u) {
          var c = {};
          if (e && e.s && e.s.ok && e.c)
            Object.keys(e.c).forEach(function (k) {
              c[k] = e.c[k];
            });
          c.mid = mid;
          c.nick = u.n || c.player || "";
          c.ava = u.a || "";
          c.gruppo = u.g || "";
          c.msg = u.m || "";
          if (e && e.s) c.sheet = e.s;
          return c;
        });
      });
    };
    /* ----- pagina del registro ----- */
    function isStaff() {
      var b = d.body.className;
      return /(^| )admin( |$)/.test(b) || /(^| )g1( |$)/.test(b);
    }
    function villageOf(c) {
      return AL.villageOf ? AL.villageOf(c) : null;
    }
    function page() {
      if (!here) return;
      var tp = one(".topic"),
        first = one("li.post", tp);
      if (!tp || !first) return;
      var r = parseDoc(d) || { v: 1, t: 0, list: [] };
      first.classList.add("al-reg-raw");
      var box = el("section", "al-reg");
      var list = one("ol.List", tp);
      (list && list.parentNode ? list.parentNode : tp).insertBefore(box, list || tp.firstChild);
      render(box, r);
      if (isStaff()) staffBox(box, r);
    }
    function render(box, r) {
      var ok = (r.list || []).filter(function (x) {
          return x.s && x.s.ok && x.c && x.c.nome;
        }),
        vills = {},
        none = 0;
      ok.forEach(function (x) {
        var v = villageOf(x.c);
        if (v) vills[v.k] = (vills[v.k] || 0) + 1;
        else none++;
      });
      var chips = (AL.VILL || [])
        .filter(function (v) {
          return vills[v.k];
        })
        .map(function (v) {
          return (
            '<button type="button" class="al-reg-chip" data-v="' + esc(v.k) + '" style="--vc:' + v.c + '"><b>' + vills[v.k] + "</b>" + esc(v.name) + "</button>"
          );
        })
        .join("");
      if (none) chips += '<button type="button" class="al-reg-chip" data-v="-"><b>' + none + "</b>Senza vocazione</button>";
      box.innerHTML =
        '<header class="al-reg-head"><span class="al-kick">Lo Schedario</span><h2>Registro dei personaggi</h2><p>' +
        (ok.length
          ? "<b>" + ok.length + "</b> " + (ok.length === 1 ? "personaggio approvato" : "personaggi approvati")
          : "Ancora nessun personaggio nel registro.") +
        (r.t ? " · aggiornato " + esc(AL.ago ? AL.ago(r.t) : "") : "") +
        "</p></header>" +
        (ok.length
          ? '<div class="al-reg-tools"><input type="search" class="al-reg-q" placeholder="Cerca per nome, vocazione o giocatore" aria-label="Cerca nel registro"><div class="al-reg-chips"><button type="button" class="al-reg-chip is-on" data-v="">Tutti</button>' +
            chips +
            "</div></div>"
          : "") +
        '<div class="al-reg-grid"></div><div class="al-reg-staff"></div>';
      var grid = one(".al-reg-grid", box);
      ok.sort(function (a, b) {
        return (b.s.fame ? 1 : 0) - (a.s.fame ? 1 : 0) || String(a.c.nome).localeCompare(String(b.c.nome));
      });
      ok.forEach(function (x) {
        var c = x.c,
          v = villageOf(c),
          card = el("a", "al-reg-card" + (x.s.fame ? " is-fame" : ""));
        card.href = x.s.href;
        card.setAttribute("data-v", v ? v.k : "-");
        card.setAttribute("data-q", String([c.nome, c.casata, c.ruolo, c.villaggio, c.player].join(" ")).toLowerCase());
        if (v) card.style.setProperty("--vc", v.c);
        card.innerHTML =
          '<span class="al-reg-pic">' +
          (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(String(c.nome).charAt(0)) + "</i>") +
          (x.s.fame ? '<em title="Importante">★</em>' : "") +
          '</span><span class="al-reg-id"><b>' +
          esc(c.nome) +
          "</b><small>" +
          esc([c.ruolo, v ? v.name : c.villaggio].filter(Boolean).join(" · ")) +
          "</small>" +
          (c.casata ? "<span>Casata " + esc(c.casata) + "</span>" : "") +
          '<span class="al-reg-pl" data-mid="' +
          esc(x.m) +
          '">Interpretato da …</span></span>';
        grid.appendChild(card);
        acct(x.m).then(function (u) {
          var s = one(".al-reg-pl", card);
          if (s) s.textContent = "Interpretato da " + (u.n || c.player || "?");
        });
      });
      var q = one(".al-reg-q", box),
        cur = "";
      function filt() {
        var t = q ? q.value.trim().toLowerCase() : "";
        all(".al-reg-card", grid).forEach(function (cd) {
          var okV = !cur || cd.getAttribute("data-v") === cur,
            okQ = !t || cd.getAttribute("data-q").indexOf(t) > -1;
          cd.hidden = !(okV && okQ);
        });
      }
      if (q) q.addEventListener("input", filt);
      all(".al-reg-chip", box).forEach(function (b) {
        b.addEventListener("click", function () {
          cur = b.getAttribute("data-v");
          all(".al-reg-chip", box).forEach(function (x) {
            x.classList.toggle("is-on", x === b);
          });
          filt();
        });
      });
    }
    /* ----- strumenti dello staff: controllo e aggiornamento ----- */
    function grab(fid, ok) {
      var out = [];
      function pg(st) {
        return fetch("/?f=" + fid + (st ? AMP + "st=" + st : ""), { credentials: "same-origin" })
          .then(W.decodePage)
          .then(function (html) {
            var doc = new DOMParser().parseFromString(html, "text/html"),
              next = 0;
            all(".forum .big_list > li", doc).forEach(function (li) {
              var m = (li.className.match(/\bm(\d+)\b/) || [])[1],
                t = (li.className.match(/\bt(\d+)\b/) || [])[1],
                a = one(".web a", li);
              if (!m || !a || t === TID || li.classList.contains("annuncio")) return;
              if (/modello|regolamento|leggere|istruzioni|registro/i.test(tx(a))) return;
              out.push({ mid: m, href: a.getAttribute("href"), title: tx(a), ok: ok, fame: li.classList.contains("importante"), n: out.length });
            });
            all('a[href*="st="]', doc).forEach(function (a) {
              var h = a.getAttribute("href") || "";
              if (param(h, "f") !== fid) return;
              var s = +param(h, "st");
              if (s > st && (!next || s < next)) next = s;
            });
            return next ? pg(next) : out;
          });
      }
      return pg(0);
    }
    function lists() {
      return Promise.all(
        SECS.map(function (f, i) {
          return grab(f, i === 0);
        }),
      ).then(function (ls) {
        var map = {},
          order = [];
        ls.forEach(function (l) {
          l.forEach(function (x) {
            if (!map[x.mid]) {
              map[x.mid] = x;
              order.push(x.mid);
            }
          });
        });
        return order.map(function (m) {
          return map[m];
        });
      });
    }
    function staffBox(box, r) {
      var sb = one(".al-reg-staff", box);
      sb.innerHTML =
        '<div class="al-reg-adm"><div><b>Strumenti dello staff</b><p class="al-reg-msg">Controllo le schede…</p></div><button type="button" class="al-reg-go">Aggiorna registro</button></div>';
      var msg = one(".al-reg-msg", sb),
        go = one(".al-reg-go", sb);
      lists()
        .then(function (L) {
          var have = {},
            now = {};
          (r.list || []).forEach(function (x) {
            have[x.m] = x.s && x.s.ok ? "ok" : "wait";
          });
          L.forEach(function (x) {
            now[x.mid] = x.ok ? "ok" : "wait";
          });
          var add = 0,
            gone = 0,
            moved = 0;
          Object.keys(now).forEach(function (m) {
            if (!have[m]) add++;
            else if (have[m] !== now[m]) moved++;
          });
          Object.keys(have).forEach(function (m) {
            if (!now[m]) gone++;
          });
          var diff = add + gone + moved;
          msg.textContent = !r.t
            ? "Il registro è vuoto: premi il tasto per crearlo."
            : diff
              ? "Da aggiornare: " +
                [add ? add + " nuove" : "", moved ? moved + " approvate o spostate" : "", gone ? gone + " tolte" : ""].filter(Boolean).join(", ") +
                ". Le modifiche dentro le schede non si vedono da qui: aggiorna anche dopo averle cambiate."
              : "Nessuna scheda nuova o tolta. Se hai modificato una scheda, aggiorna comunque.";
          if (diff || !r.t) go.classList.add("is-hot");
        })
        .catch(function () {
          msg.textContent = "Non riesco a controllare le schede adesso.";
        });
      go.addEventListener("click", function () {
        if (go.disabled) return;
        go.disabled = true;
        msg.textContent = "Raccolgo le schede…";
        update(function (i, n) {
          msg.textContent = "Leggo le schede: " + i + " di " + n + "…";
        })
          .then(function (n) {
            msg.textContent = "Registro aggiornato: " + n + " personaggi. Ricarico…";
            W.store(KEY, { t: 0, r: null });
            setTimeout(function () {
              location.reload();
            }, 900);
          })
          .catch(function (e) {
            go.disabled = false;
            msg.textContent = "Aggiornamento non riuscito: " + (e && e.message ? e.message : "errore") + ".";
          });
      });
    }
    function update(progress) {
      return lists()
        .then(function (L) {
          var i = 0,
            out = [];
          function step() {
            if (i >= L.length) return P(out);
            var x = L[i++];
            progress(i, L.length);
            var e = { m: x.mid, s: { mid: x.mid, href: x.href, title: x.title, ok: x.ok, fame: x.fame, n: x.n } };
            if (!x.ok) {
              out.push(e);
              return step();
            }
            return fetch(x.href, { credentials: "same-origin" })
              .then(W.decodePage)
              .then(function (html) {
                var c = W.readSheetDoc ? W.readSheetDoc(new DOMParser().parseFromString(html, "text/html")) : null;
                if (c) {
                  delete c.galleria;
                  e.c = c;
                }
                out.push(e);
              })
              .catch(function () {
                out.push(e);
              })
              .then(function () {
                return new Promise(function (res) {
                  setTimeout(res, 250);
                });
              })
              .then(step);
          }
          return step();
        })
        .then(function (list) {
          return write({ v: 1, t: Date.now(), list: list }).then(function () {
            return list.filter(function (x) {
              return x.s.ok;
            }).length;
          });
        });
    }
    function ascii(s) {
      return s.replace(/[\u007f-￿\[\]<>&\/]/g, function (ch) {
        return "\\u" + ("000" + ch.charCodeAt(0).toString(16)).slice(-4);
      });
    }
    function write(data) {
      var ed = null;
      all("li.post", one(".topic"))
        .slice(0, 1)
        .forEach(function (li) {
          all("a", li).forEach(function (a) {
            if (/CODE=08/.test(a.getAttribute("href") || "")) ed = a.getAttribute("href");
          });
        });
      if (!ed) return Promise.reject(new Error("manca il tasto Modifica"));
      var json = JSON.stringify(data).replace(/"(?:[^"\\]|\\.)*"/g, function (x) {
        return ascii(x);
      });
      var body =
        "Elenco dei personaggi approvati, aggiornato dallo staff con il tasto Aggiorna registro. Non modificare questo messaggio a mano.\n[code]" +
        MARK +
        json +
        "[/code]";
      return fetch(ed, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html"),
            ta = one("textarea[name=Post]", doc),
            f = ta && ta.form;
          if (!f) throw new Error("modulo di modifica non trovato");
          var ps = new FormData();
          [].forEach.call(f.elements, function (e) {
            if (!e.name || e.disabled) return;
            var t = (e.type || "").toLowerCase();
            if (t === "file" || t === "button" || t === "reset" || t === "image") return;
            if (t === "submit") {
              if (/submit/i.test(e.name)) ps.append(e.name, e.value);
              return;
            }
            if ((t === "checkbox" || t === "radio") && !e.checked) return;
            ps.append(e.name, e.name === "Post" ? body : e.value);
          });
          var act = new URL(f.getAttribute("action") || location.pathname, location.href);
          if (act.origin !== location.origin) throw new Error("indirizzo del modulo inatteso");
          return fetch(act.href, { method: "POST", credentials: "same-origin", body: ps });
        })
        .then(function (res) {
          if (!res.ok) throw new Error("il forum ha risposto " + res.status);
          return fetch("/?t=" + TID, { credentials: "same-origin" });
        })
        .then(W.decodePage)
        .then(function (html) {
          var r = parseDoc(new DOMParser().parseFromString(html, "text/html"));
          if (!r || r.t !== data.t) throw new Error("il messaggio non risulta aggiornato");
          return r;
        });
    }
    function boot() {
      setTimeout(function () {
        W.safe(page);
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function brand() {
    var bar = document.querySelector(".wg-topbar");
    if (!bar || bar.querySelector(".al-brand")) return;
    var a = document.createElement("a");
    a.className = "al-brand";
    a.href = "/";
    a.innerHTML =
      '<span class="al-brand-plate al-mark" aria-hidden="true"></span><span class="lun-emblem" aria-hidden="true"><svg viewBox="0 0 40 40"><path class="e-g" d="M8 37V17a12 12 0 0 1 24 0v20"/><path class="e-g2" d="M12.5 37V18a7.5 7.5 0 0 1 15 0v19"/><path class="e-m" pathLength="1" d="M23.5 11.5a7.5 7.5 0 1 0 3.2 12.6 6 6 0 0 1-3.2-12.6z"/><circle class="e-s" cx="25.5" cy="15.5" r="1.1"/><path class="e-b" d="M4 37h32"/></svg></span><span class="al-brand-name"><span class="lun-word">Lunathion<em>Crescent City</em></span><small>15026 V.E. \u00b7 Valbara</small></span>';
    bar.insertBefore(a, bar.firstChild);
    var t = document.querySelector(".wg-theme-btn"),
      right = bar.querySelector("ul.right");
    if (t && right && !right.querySelector(".al-theme")) {
      var li = document.createElement("li");
      li.className = "al-theme";
      var b = document.createElement("button");
      b.type = "button";
      b.title = "Tema chiaro / scuro";
      b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
      b.addEventListener("click", function () {
        t.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      });
      li.appendChild(b);
      right.appendChild(li);
    }
  }
  function go() {
    brand();
    setTimeout(brand, 400);
    setTimeout(brand, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})();
(function () {
  function run(W) {
    if (W.al3Done) return;
    W.al3Done = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AMP = W.AMP || "&";
    var BID = d.body.id;
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(tag, cls, html) {
      var e = d.createElement(tag);
      if (cls) e.className = cls;
      if (html != null) e.innerHTML = html;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var AL = window.NR,
      VILL = AL.VILL,
      NUKE = AL.NUKE,
      NONE = AL.NONE,
      STATS = AL.STATS,
      fold = AL.fold,
      num = AL.num,
      prof = AL.prof,
      villageOf = AL.villageOf,
      crest = AL.crest,
      ago = AL.ago,
      dateIt = AL.dateIt,
      maxOf = AL.maxOf,
      statVals = AL.statVals,
      radar = AL.radar,
      snum = AL.snum,
      sgn = AL.sgn;
    function sec(fid) {
      return "/?f=" + fid;
    }
    var IC = {
      clan: '<path d="M12 21v-6"/><path d="M5 9a7 7 0 0 1 14 0c0 3-3 6-7 6s-7-3-7-6z"/><path d="M12 15V5"/>',
      rank: '<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M8 12h8"/><path d="M3 12H1M23 12h-2"/>',
      pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      gate: '<path d="M3 6h18M5 10h14M7 6v15M17 6v15"/>',
      pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
      chakra: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',
      stamina: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
      scroll: '<path d="M7 4h10a3 3 0 0 1 0 6H7"/><path d="M7 4a3 3 0 0 0 0 6v8a2 2 0 0 0 2 2h9"/><path d="M11 14h5"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      heart: '<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
      grid: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
      spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3"/>',
      dna: '<path d="M7 3c0 7 10 7 10 14M17 3c0 7-10 7-10 14M8 7h8M8 13h8M7 21h0M17 21h0"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
      edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
      posts: '<path d="M4 5h16v11H9l-5 4z"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
      prev: '<path d="M15 18l-6-6 6-6"/>',
      next: '<path d="M9 6l6 6-6 6"/>',
      similar: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
      print: '<path d="M6 9V3h12v6"/><path d="M6 18H4v-7h16v7h-2"/><path d="M8 14h8v7H8z"/>',
      bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
      quote: '<path d="M6 7h4v4c0 3-2 5-4 6M14 7h4v4c0 3-2 5-4 6"/>',
      text: '<path d="M4 7V5h16v2M12 5v14M9 19h6"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
      dot: '<circle cx="12" cy="12" r="2"/>',
      shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
      fire: '<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5"/>',
      wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
      water: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
      bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
      earth: '<path d="M2 20l7-12 4 6 3-4 6 10z"/>',
      yin: '<circle cx="12" cy="12" r="9"/><path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9"/>',
      book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>',
    };
    function ico(n, cls) {
      return '<svg class="al3-i' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || IC.dot) + "</svg>";
    }
    var ELEM = [
      [/fuoco|katon/, "fire", "#E8743B"],
      [/vento|futon|fuuton/, "wind", "#8FCB9B"],
      [/acqua|suiton/, "water", "#6FA8D9"],
      [/fulmine|raiton/, "bolt", "#E5D9D2"],
      [/terra|doton/, "earth", "#C72434"],
      [/yin|yang|in-yo|onmyo/, "yin", "#E52B3E"],
    ];
    function parts(v) {
      return String(v || "")
        .split(/[,;\/]+/)
        .map(function (x) {
          return x.trim();
        })
        .filter(Boolean);
    }
    function none(v) {
      return !v || /^(nessun[oa]?|-+|no|n\/a)(?![\s\S])/i.test(String(v).trim());
    }
    function chips(v, kind) {
      if (none(v)) return '<span class="al3-tag al3-tag-none">Nessuno</span>';
      return parts(v)
        .map(function (x) {
          var f = fold(x);
          for (var i = 0; i < ELEM.length; i++)
            if (ELEM[i][0].test(f)) return '<span class="al3-el" style="--ec:' + ELEM[i][2] + '">' + ico(ELEM[i][1]) + esc(x) + "</span>";
          return '<span class="al3-tag">' + ico(kind) + esc(x) + "</span>";
        })
        .join("");
    }
    function tabs(box) {
      var btns = all(".al3-tab", box),
        panes = all(".al3-pane", box);
      btns.forEach(function (b, i) {
        b.addEventListener("click", function () {
          btns.forEach(function (x, j) {
            x.setAttribute("aria-selected", String(i === j));
          });
          panes.forEach(function (p, j) {
            p.hidden = i !== j;
          });
        });
      });
    }
    function paras(lines) {
      var out = [],
        cur = [];
      (lines || []).forEach(function (l) {
        if (l) cur.push(esc(l));
        else if (cur.length) {
          out.push(cur.join(" "));
          cur = [];
        }
      });
      if (cur.length) out.push(cur.join(" "));
      return out
        .map(function (p) {
          return "<p>" + p + "</p>";
        })
        .join("");
    }
    var LAST = {};
    function pools(c, st) {
      var h = AL.stateHtml(c, st, true);
      return h ? '<div class="al3-pools av-pools">' + h + "</div>" : "";
    }
    function cardHtml(c, mid, game, st) {
      c = c || {};
      var sh = c.sheet,
        staff = /amministrat|moderat|staff/i.test(c.gruppo || "");
      var who =
        '<a class="al-pc-acc" href="' +
        esc(prof(mid)) +
        '">' +
        (c.ava ? '<img src="' + esc(c.ava) + '" alt="">' : "") +
        "<span>Interpretato da <b>" +
        esc(c.nick || "") +
        "</b></span>" +
        (staff ? "<em>" + esc(c.gruppo) + "</em>" : "") +
        "</a>";
      if (!c.nome || !sh)
        return (
          '<div class="al-pc-pic al-pc-nopic">' +
          crest(NONE, "al-crest-big") +
          '</div><div class="al-pc-name"><span>Senza scheda</span><small>Personaggio non ancora creato</small></div>' +
          who
        );
      var v = villageOf(c) || NONE;
      return (
        '<div class="al-pc-pic">' +
        (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : '<span class="al-me-ph">' + esc(c.nome.charAt(0)) + "</span>") +
        (v.name ? crest(v) : "") +
        "</div>" +
        '<div class="al-pc-name"><a href="' +
        esc(sh.href) +
        '">' +
        esc(c.nome) +
        "</a><small>" +
        esc(olfSub(c, v)) +
        "</small></div>" +
        olfChips(c) +
        AL.statTiles(c, true) +
        (game ? '<div class="al-pc-bars">' + AL.stateHtml(c, st, true) + "</div>" : "") +
        who
      );
    }
    function card(li, mid, game) {
      var td = one("tr.center > td.left", li);
      if (!td || one(".al-pc", td)) return;
      td.classList.add("al-has-pc");
      var shell = el("div", "al-pc is-loading");
      td.insertBefore(shell, td.firstChild);
      var st = li._avst || null;
      P(window.OLF_PG ? window.OLF_PG.charFor(li, mid, game) : W.getChar(mid))
        .then(function (c) {
          var v = villageOf(c) || NONE;
          shell.innerHTML = cardHtml(c, mid, game, st);
          if (game && c && c.nome) ribMood(li, c);
          shell.classList.remove("is-loading");
          shell.style.setProperty("--vc", v.c);
          li.style.setProperty("--vc", v.c);
        })
        .catch(function () {
          shell.classList.remove("is-loading");
        });
    }
    function narr(tbl) {
      var cells = tbl.querySelectorAll("td"),
        cell = cells[cells.length - 1];
      if (!cell || cell.classList.contains("av-narr")) return;
      cell.classList.add("av-narr");
      var tw = d.createTreeWalker(cell, 4, null),
        nodes = [],
        n;
      while ((n = tw.nextNode())) nodes.push(n);
      nodes.forEach(function (t) {
        var p = t.parentNode;
        if (!p || (p.closest && p.closest("a,code,pre,.quote_top,.quote,.code,blockquote,.av-say"))) return;
        var s = t.nodeValue,
          re = /(«[^»]{1,800}»|“[^”]{1,800}”|"[^"\n]{1,800}")/g;
        if (!re.test(s)) return;
        re.lastIndex = 0;
        var fr = d.createDocumentFragment(),
          last = 0,
          m;
        while ((m = re.exec(s))) {
          if (m.index > last) fr.appendChild(d.createTextNode(s.slice(last, m.index)));
          var sp = d.createElement("span");
          sp.className = "av-say";
          sp.textContent = m[0];
          fr.appendChild(sp);
          last = re.lastIndex;
        }
        if (last < s.length) fr.appendChild(d.createTextNode(s.slice(last)));
        p.replaceChild(fr, t);
      });
      var f = cell.firstChild;
      while (f && f.nodeType === 3 && !f.nodeValue.trim()) {
        var nx = f.nextSibling;
        cell.removeChild(f);
        f = nx;
      }
    }
    function editMark(li) {
      var bar = one(".al3-pbar-r", li);
      if (!bar || one(".al3-edited", bar)) return;
      var sp = one("tr.center > td.right span.edit", li),
        info = "";
      if (sp) {
        info = tx(sp).replace(/^modificato da\s*/i, "");
        var p = sp.previousSibling;
        while (p && (p.nodeName === "BR" || (p.nodeType === 3 && !p.nodeValue.trim()))) {
          var pr = p.previousSibling;
          p.parentNode.removeChild(p);
          p = pr;
        }
        sp.parentNode.removeChild(sp);
      }
      var m = info.match(/^(.*?)\s+-\s+(.+)$/),
        who = m ? m[1] : info,
        when = m ? m[2] : "";
      var b = el("span", "al3-edited" + (sp ? " is-on" : ""));
      b.setAttribute("tabindex", "0");
      b.setAttribute("data-av-tip", sp ? "Modificato|" + [who ? "da " + who : "", when].filter(Boolean).join(" · ") : "Mai modificato");
      b.setAttribute("aria-label", sp ? "Modificato da " + info : "Mai modificato");
      b.innerHTML = ico("edited");
      var pc = one(".al3-pcount", bar);
      bar.insertBefore(b, pc ? pc.nextSibling : bar.firstChild);
    }
    function ribBottom(li, n, place) {
      var td = one("tr.center > td.right", li),
        tbl = td && one("table.color", td);
      if (!tbl || one(".av-rib-b", td)) return;
      var r = el("div", "av-rib av-rib-b");
      r.innerHTML =
        '<span class="av-rib-n"><small>N°</small>' + n + "</span><i></i>" + (place ? '<span class="av-rib-p">' + ico("pin") + esc(place) + "</span>" : "");
      tbl.parentNode.insertBefore(r, tbl.nextSibling);
    }
    function ribMood(li, c) {
      var td = one("tr.center > td.right", li),
        tbl = td && one("table.color", td);
      if (!tbl || one(".av-rib-m", td)) return;
      var us = String((c && c.galleria) || "").match(/https?:\/\/[^\s,;]+/g) || [];
      if (!us.length) return;
      var r = el("div", "av-rib av-rib-m");
      r.innerHTML = us
        .slice(0, 5)
        .map(function (u) {
          return '<span><img src="' + esc(u) + '" alt="" loading="lazy"></span>';
        })
        .join("");
      tbl.parentNode.insertBefore(r, tbl);
    }
    var ACQ = [];
    function acct(li, mid) {
      var td = one("tr.center > td.left", li);
      if (!td || one(".al3-ac", td)) return;
      var nk = one(".nick a", li),
        nick = nk ? tx(nk) : "",
        g = tx(one(".u_group dd", td)),
        ps = tx(one(".u_posts dd", td));
      if (!g || /^(utente|member)/i.test(g)) g = "Nuovo arrivato";
      td.classList.add("al-has-pc", "al3-has-ac");
      var b = el("div", "al3-ac");
      b.innerHTML =
        '<a class="al3-ac-pic" href="' +
        esc(prof(mid)) +
        '"><span>' +
        esc(nick.charAt(0)) +
        '</span></a><div class="al3-ac-id"><a class="al3-ac-nick" href="' +
        esc(prof(mid)) +
        '">' +
        esc(nick) +
        '</a><span class="al3-ac-grp' +
        (/staff|amministr|moderat/i.test(g) ? " is-staff" : "") +
        '">' +
        esc(g) +
        '</span></div><div class="al3-ac-facts"><div><b>' +
        esc(ps || "0") +
        "</b><span>Messaggi</span></div></div>";
      td.insertBefore(b, td.firstChild);
      ACQ.push([mid, b]);
    }
    function acctMeta() {
      var ids = [];
      ACQ.forEach(function (x) {
        if (ids.indexOf(x[0]) < 0) ids.push(x[0]);
      });
      if (!ids.length) return;
      P(W.apiUsers(ids))
        .then(function (us) {
          var by = {};
          (us || []).forEach(function (u) {
            by[String(u.id)] = u;
          });
          ACQ.forEach(function (x) {
            var u = by[String(x[0])],
              p = one(".al3-ac-pic", x[1]);
            if (u && u.avatar && p) p.innerHTML = '<img src="' + esc(u.avatar) + '" alt="" loading="lazy">';
          });
        })
        .catch(function () {});
    }
    function metaBar(li) {
      var pm = one(".wg-pmeta", li);
      if (!pm || one(".al3-pbar", li)) return;
      var bar = el("div", "al3-pbar"),
        right = el("div", "al3-pbar-r");
      var lt = one(".lt", pm),
        rt = one(".mini_buttons.rt", pm),
        pts = one(".mini_buttons.points", pm);
      if (lt) {
        lt.classList.add("al3-pbar-l");
        bar.appendChild(lt);
      }
      if (pts) right.appendChild(pts);
      if (rt)
        all("a", rt).forEach(function (a) {
          var label = tx(a),
            t = fold(label),
            k = /caratter/.test(t)
              ? "text"
              : /modific|edit/.test(t)
                ? "edit"
                : /cita|quot/.test(t)
                  ? "quote"
                  : /elimin|cancell|delet/.test(t)
                    ? "trash"
                    : "dot";
          if (k === "text") {
            a.classList.add("al3-pcount");
            right.appendChild(a);
            return;
          }
          a.classList.add("al3-pbtn");
          a.setAttribute("title", label);
          a.setAttribute("aria-label", label);
          a.insertAdjacentHTML("afterbegin", ico(k));
          right.appendChild(a);
        });
      bar.appendChild(right);
      var tb = one(":scope > table", li);
      li.insertBefore(bar, tb || li.firstChild);
      pm.parentNode.removeChild(pm);
    }
    function tools(tp) {
      all(".navsub a.wg-btn").forEach(function (a) {
        var s = one("span", a);
        if (s) {
          a.setAttribute("title", tx(s));
          a.setAttribute("aria-label", tx(s));
        }
        a.classList.add("al3-icob");
      });
      var bar = one(".title.top", tp),
        ns = one(".navsub.top", tp);
      if (!bar || !ns || one(".al3-tools", ns)) return;
      var L = all(".left a.wg-tlink", bar),
        R = all(".right a.wg-tlink", bar),
        lb = el("div", "al3-tools al3-tools-l"),
        cb = el("div", "al3-tools al3-tools-c");
      function btn(a, k, t) {
        a.className = "al3-tbtn";
        a.setAttribute("title", t);
        a.setAttribute("aria-label", t);
        a.innerHTML = ico(k);
        return a;
      }
      if (L[0]) lb.appendChild(btn(L[0], "prev", "Discussione precedente"));
      if (L[1]) lb.appendChild(btn(L[1], "next", "Discussione successiva"));
      R.forEach(function (a) {
        if (!a.classList.contains("track")) return;
        var t = tx(a) || "Segui la discussione";
        btn(a, "bell", t).classList.add("al3-follow");
        a.insertAdjacentHTML("beforeend", "<span>" + esc(t) + "</span>");
        cb.appendChild(a);
      });
      ns.insertBefore(cb, ns.firstChild);
      ns.insertBefore(lb, ns.firstChild);
      var mb = one(".skin_tbl > table.mback", tp);
      if (mb && ns.parentNode) {
        mb.classList.add("av-thead");
        ns.parentNode.insertBefore(mb, ns);
      }
      bar.classList.add("al3-hide");
      ns.classList.add("al3-ns");
    }
    function quick(game) {
      var f = d.getElementById("newReply");
      if (!f || f.classList.contains("al3-qr")) return;
      f.classList.add("al3-qr");
      var me = W.myId && W.myId(),
        t = one(".mtitle", f);
      if (!me || !t) return;
      if (!game) {
        var ua = one("a.user" + me),
          ui = ua && one(".avatar img", ua),
          un = ua ? tx(one(".nick", ua)) : "";
        if (un)
          t.insertAdjacentHTML(
            "beforeend",
            '<span class="al3-qr-as">' +
              (ui ? '<img src="' + esc(ui.getAttribute("src")) + '" alt="">' : "") +
              "<span>Scrivi come <b>" +
              esc(un) +
              "</b></span></span>",
          );
        return;
      }
      P(W.getChar(me))
        .then(function (c) {
          if (!c || !c.nome) return;
          t.insertAdjacentHTML(
            "beforeend",
            '<span class="al3-qr-as">' +
              (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
              "<span>Scrivi come <b>" +
              esc(c.nome) +
              "</b></span></span>",
          );
        })
        .catch(function () {});
    }
    function summary(tp, posts) {
      var mids = [],
        count = {},
        SAMPLE = {};
      posts.forEach(function (li) {
        var m = li.className.match(/box_m([0-9]+)/);
        if (!m) return;
        if (window.OLF_PG) window.OLF_PG.scrub(li);
        var k = m[1] + ":" + (li.getAttribute("data-pg") || "");
        if (!count[k]) {
          count[k] = 0;
          mids.push(k);
          SAMPLE[k] = li;
        }
        count[k]++;
      });
      if (!mids.length) return;
      var place = all(".nav a").pop(),
        first = one(".al3-pbar-l", posts[0]),
        views = one(".title.bottom .views", tp);
      var box = el("section", "al3-sum");
      box.innerHTML =
        '<header class="al3-sum-h"><span class="al-kick">Riepilogo</span><h3>La giocata</h3></header>' +
        '<div class="al3-sum-facts">' +
        (place ? "<div>" + ico("pin") + "<span>Luogo</span><b>" + esc(tx(place)) + "</b></div>" : "") +
        (first ? "<div>" + ico("cal") + "<span>Iniziata</span><b>" + esc(tx(first).replace(/^inviato il\s*/i, "")) + "</b></div>" : "") +
        "<div>" +
        ico("posts") +
        "<span>Messaggi</span><b>" +
        posts.length +
        "</b></div>" +
        (views ? "<div>" + ico("eye") + "<span>Visite</span><b>" + esc(tx(views).replace(/[^0-9]/g, "")) + "</b></div>" : "") +
        '</div><div class="al3-sum-who"></div>';
      var who = one(".al3-sum-who", box);
      mids.forEach(function (key) {
        var mid = key.split(":")[0];
        var row = el("div", "al3-sum-p");
        who.appendChild(row);
        P(window.OLF_PG ? window.OLF_PG.charFor(SAMPLE[key], mid) : W.getChar(mid))
          .then(function (c) {
            if (!c) return;
            var v = villageOf(c) || NONE,
              has = !!c.nome,
              href = has && c.sheet ? c.sheet.href : prof(mid);
            row.style.setProperty("--vc", v.c);
            row.innerHTML =
              '<a class="al3-sum-pic" href="' +
              esc(href) +
              '">' +
              ((has ? c.ritratto : c.ava) ? '<img src="' + esc(has ? c.ritratto : c.ava) + '" alt="">' : "") +
              "</a>" +
              '<div class="al3-sum-id"><a href="' +
              esc(href) +
              '">' +
              esc(has ? c.nome : c.nick) +
              "</a><small>" +
              esc([c.ruolo, v.name].filter(Boolean).join(" · ")) +
              "</small>" +
              '<span class="al3-sum-n">' +
              count[key] +
              (count[key] === 1 ? " messaggio" : " messaggi") +
              "</span></div>" +
              (has ? pools(c, LAST[mid]) : "");
          })
          .catch(function () {});
      });
      var after = one(".title.bottom", tp) || tp.lastChild;
      (after && after.parentNode ? after.parentNode : tp).insertBefore(box, after ? after.nextSibling : null);
    }
    function sheetParse(cell) {
      cell = cell.cloneNode(true);
      all("a", cell).forEach(function (a) {
        var u = a.getAttribute("href") || "";
        if (/^https?:/i.test(u) && /^https?:/i.test(tx(a))) a.parentNode.replaceChild(d.createTextNode(u), a);
      });
      var h = cell.innerHTML
        .replace(/<b>\s*([^<]{2,40}?)\s*<\/b>/gi, "\n[b]$1[/b]\n")
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/(p|div|li)>/gi, "\n");
      var tmp = d.createElement("div");
      tmp.innerHTML = h;
      var F = {},
        S = [],
        cur = null;
      String(tmp.textContent || "")
        .split("\n")
        .forEach(function (raw) {
          var l = raw.replace(/\s+/g, " ").trim();
          if (!l) {
            if (cur) cur.body.push("");
            return;
          }
          if (/^modificato da /i.test(l)) return;
          var m = l.match(/^\[b\](.+?)\[\/b\]\s*(.*)/i);
          if (m) {
            cur = { title: m[1].trim(), body: [] };
            S.push(cur);
            if (m[2]) cur.body.push(m[2]);
            return;
          }
          if (cur) {
            cur.body.push(l);
            return;
          }
          var kv = l.match(/^([^:]{2,32}):\s*(.*)/);
          if (kv && !/^https?(?![\s\S])/i.test(kv[1])) F[fold(kv[1])] = kv[2].trim();
          else if (!F._quote) F._quote = l;
        });
      return { f: F, s: S };
    }
    function pick(F) {
      for (var i = 1; i < arguments.length; i++) if (F[arguments[i]]) return F[arguments[i]];
      return "";
    }
    function secOf(S, re) {
      for (var i = 0; i < S.length; i++) if (re.test(fold(S[i].title))) return S[i];
      return null;
    }
    function urls(s) {
      return String(s || "").match(/https?:\/\/[^\s,;]+/g) || [];
    }
    IC.edited = '<path d="M4 20h4l9-9-4-4-9 9z"/><circle cx="17.5" cy="17.5" r="4"/><path d="M17.5 15.8v1.9l1.2 1.1"/>';
    IC.home = '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>';
    IC.grow = '<path d="M12 21V10"/><path d="M12 14c-4 0-7-3-7-7 4 0 7 3 7 7z"/><path d="M12 11c0-4 3-7 7-7 0 4-3 7-7 7z"/>';
    IC.link = '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>';
    IC.fist =
      '<path d="M7 11V7a2 2 0 0 1 4 0v3"/><path d="M11 10V6a2 2 0 0 1 4 0v4"/><path d="M15 10V8a2 2 0 0 1 4 0v5a7 7 0 0 1-7 7h-1a6 6 0 0 1-6-6v-2a2 2 0 0 1 4 0"/>';
    function techCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      if (p.length < 2) return '<article class="av-tech av-tech-plain"><p>' + esc(l) + "</p></article>";
      var lv = fold(p[2] || ""),
        k = /padron|master/.test(lv) ? 3 : /pratic|practic/.test(lv) ? 2 : 1,
        nm = ["", "Appresa", "Praticata", "Padroneggiata"][k],
        ap = fold(p[1] || ""),
        st = /attac|avanz|advance/.test(ap) ? "PAS" : /difend|manovr|defend/.test(ap) ? "CON" : /elud|osserv|evade/.test(ap) ? "CRE" : "",
        bx = "";
      for (var i = 1; i <= 3; i++) bx += "<i" + (i <= k ? ' class="on"' : "") + "></i>";
      return (
        '<article class="av-tech av-tech-' +
        k +
        '"><header><h4>' +
        esc(p[0]) +
        '</h4><span class="av-lpm" title="' +
        nm +
        '"><em>' +
        bx +
        "</em>" +
        nm +
        "</span></header>" +
        (p[1] ? '<span class="av-tech-ap">' + esc(p[1]) + (st ? "<b>" + st + "</b>" : "") + "</span>" : "") +
        (p.length > 3 ? "<p>" + esc(p.slice(3).join(" | ")) + "</p>" : "") +
        "</article>"
      );
    }
    function moveCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      return (
        '<article class="al3-ab">' +
        ico("spark") +
        "<div><h4>" +
        esc(p[0]) +
        "</h4>" +
        (p[1] ? "<p>" + esc(p.slice(1).join(" | ")) + "</p>" : "") +
        "</div></article>"
      );
    }
    function connCard(l) {
      var p = l.split("|").map(function (x) {
        return x.trim();
      });
      if (p.length < 2) return '<div class="av-conn"><p>' + esc(l) + "</p></div>";
      return '<div class="av-conn">' + ico("link") + "<div><b>" + esc(p[0]) + "</b><p>" + esc(p.slice(1).join(" | ")) + "</p></div></div>";
    }
    function sheetLines(sx) {
      return sx
        ? sx.body
            .map(function (l) {
              return l.replace(/^[-*•]\s*/, "");
            })
            .filter(Boolean)
        : [];
    }
    function story(body) {
      var h = "",
        qa = null,
        par = [];
      function fp() {
        if (par.length) {
          h += "<p>" + par.join(" ") + "</p>";
          par = [];
        }
      }
      function fq() {
        if (qa) {
          h += '<div class="av-qa"><h5>' + qa[0] + "</h5>" + (qa[1].length ? "<p>" + qa[1].join(" ") + "</p>" : "") + "</div>";
          qa = null;
        }
      }
      (body || []).forEach(function (l) {
        l = String(l)
          .replace(/^[-*•]\s*/, "")
          .trim();
        if (!l) {
          fq();
          fp();
          return;
        }
        var m = l.match(/^([^?]{4,220}\?)\s*(.*)$/);
        if (m) {
          fp();
          fq();
          qa = [esc(m[1]), m[2] ? [esc(m[2])] : []];
          return;
        }
        if (qa) {
          qa[1].push(esc(l));
          return;
        }
        par.push(esc(l));
      });
      fq();
      fp();
      return h;
    }
    function richBody(body, head) {
      var h = "",
        ul = [],
        first = true;
      function fl() {
        if (ul.length) {
          h += '<ul class="av-ul">' + ul.join("") + "</ul>";
          ul = [];
        }
      }
      (body || []).forEach(function (l) {
        l = String(l).trim();
        if (!l) {
          fl();
          return;
        }
        var b = l.match(/^[-*•]\s*(.+)/);
        if (b) {
          ul.push("<li>" + esc(b[1]) + "</li>");
          first = false;
          return;
        }
        fl();
        var m = head && first && l.match(/^([^:]{2,48}):\s*(.*)$/);
        if (m) h += '<h4 class="av-ft-n">' + esc(m[1]) + "</h4>" + (m[2] ? "<p>" + esc(m[2]) + "</p>" : "");
        else h += "<p>" + esc(l) + "</p>";
        first = false;
      });
      fl();
      return h;
    }
    function sheetHtml(x, mid) {
      var F = x.f,
        S = x.s;
      /* la scheda di Lunathion: il documento d'identita' della Repubblica.
         Il ritratto dentro l'arco di quarzo di una Porta, i dati in colonna, la banda leggibile
         dalle macchine, i doni, Forgiati nella Primaluce, i talenti, i fotogrammi (moodboard) e il racconto */
      var c = {
        villaggio: pick(F, "vocazione", "playbook", "classe"),
        razza: pick(F, "razza", "specie", "popolo"),
        regno: pick(F, "professione", "ruolo", "occupazione", "lavoro"),
        natale: pick(F, "quartiere", "dimora", "residenza", "base", "casa"),
        casata: pick(F, "famiglia", "casata", "clan", "branco", "corte"),
        anno: pick(F, "grado", "rango"),
        alias: pick(F, "soprannome", "alias"),
        stilem: pick(F, "legame", "legato a", "parabatai", "compagno"),
        drop: pick(F, "drop", "il drop"),
        scuolam: pick(F, "sfogo", "vizio"),
        eta: pick(F, "eta"),
        pressione: pick(F, "sforzo", "stress"),
        esposizione: pick(F, "natura", "tenacia", "sangue misto", "furia", "tempesta", "bestia", "bilancio", "marea", "radici", "scintilla", "fame", "abisso"),
        cicatrici: pick(F, "cicatrici", "trauma"),
        gadget: pick(F, "armi", "arma", "equipaggiamento"),
        talenti: pick(F, "talenti", "talento"),
        specialita: pick(F, "doni", "incantesimi", "poteri", "risorse"),
        handler: pick(F, "mentore"),
      };
      (window.LUN_ATTR || []).forEach(function (A) {
        A[3].forEach(function (k) {
          c[k[0]] = pick(F, k[0]);
        });
      });
      var v = villageOf(c) || NONE,
        race = window.lunRace ? window.lunRace(c) : null,
        name = pick(F, "nome") || "Senza nome",
        pic = urls(pick(F, "ritratto"))[0] || "",
        quote = pick(F, "citazione") || F._quote || "",
        volto = pick(F, "volto", "prestavolto"),
        side = window.excSide ? window.excSide(c) : null,
        tid = (location.search.match(/[?&]t=([0-9]+)/) || [])[1] || "",
        num = tid ? String(+tid % 10000).padStart(4, "0") : "0000",
        grade = window.incYear ? window.incYear(c) : "";
      var mood = urls(pick(F, "moodboard", "immagini", "galleria", "fotogrammi"));
      var ms = secOf(S, /^moodboard|^immagini|^galleria|^fotogrammi/);
      if (ms) mood = mood.concat(urls(ms.body.join(" ")));
      var age = c.eta ? (/^[0-9]+$/.test(c.eta.trim()) ? c.eta.trim() + " anni" : c.eta) : "";
      var R = window.LUN_RUNA || function () {
        return "";
      };
      var house = race && window.lunHouse ? window.lunHouse(race.house) : null,
        SIG = { fae: "fiamma", angelo: "fulmine", mutaforma: "artiglio", strega: "stelle", mer: "fiume", ninfa: "fiume", spiritello: "primaluce", vampyr: "fiamma", daemonaki: "spirale", umano: "chiave", mezzosangue: "mezzaluna" },
        sig = SIG[race && race.k] || "mezzaluna",
        dropTxt = String(c.drop || "").trim(),
        dropped = /^(s[iì]|fatto|post|compiut)/i.test(dropTxt);
      var h = '<div class="al3-sheet av-sheet ex-ds lun-ds" style="--vc:' + v.c + (house ? ";--hc:" + house.c : "") + '">';
      /* la copertina: il documento della Repubblica, con il ritratto nell'arco di una Porta */
      h +=
        '<header class="ex-ds-cover lun-cover"><span class="lun-id-holo" aria-hidden="true">' + R("stelle") + "</span>" +
        '<figure class="ex-ds-pic lun-port' + (pic ? "" : " is-none") + '">' +
        '<span class="lun-port-arch">' + (pic ? '<img src="' + esc(pic) + '" alt="Ritratto di ' + esc(name) + '">' : "<i>" + esc(name.charAt(0)) + "</i>") + '<span class="lun-port-glow" aria-hidden="true"></span></span>' +
        '<span class="lun-port-rune" aria-hidden="true">' + R(sig) + "</span>" +
        '<figcaption class="lun-port-n"><b>' + esc(c.alias || name.split(" ")[0]) + "</b><small>" + esc(house ? "Casa di " + house.n : (race && race.n) || "Lunathion") + "</small></figcaption>" +
        crest(v) +
        "</figure>";
      h +=
        '<div class="ex-ds-id"><p class="ex-ds-k"><b>Repubblica &middot; Registro di Lunathion</b><span>Pratica n&deg; ' + num + "</span><span>15026 V.E.</span>" + (side ? '<span class="ex-al is-' + side.k + '">' + esc(side.n) + "</span>" : "") + (dropTxt ? '<span class="lun-drop' + (dropped ? " is-on" : "") + '">' + (dropped ? "Post-Drop" : "Prima del Drop") + "</span>" : "") + "</p>" +
        "<h2>" + esc(name) + "</h2>" +
        '<p class="ex-ds-alias">' + esc([c.alias ? "“" + c.alias + "”" : "", v.name || c.villaggio, c.casata].filter(Boolean).join(" · ")) + "</p>" +
        (quote ? "<blockquote>" + esc(quote) + "</blockquote>" : "");
      h += '<dl class="ex-ds-data">';
      [
        ["Specie", c.razza || (race && race.n)],
        ["Casa", race && race.exiled ? "Nessuna · cacciati da Cielo e Aria" : house ? house.n : ""],
        ["Vocazione", v.name ? v.name + " · " + v.land.split(":")[0] : c.villaggio],
        ["Famiglia", c.casata],
        ["Professione", c.regno],
        ["Grado", grade],
        ["Il Drop", dropTxt ? (dropped ? "Compiuto" + (/[0-9]/.test(dropTxt) ? " · " + dropTxt.replace(/^\S+\s*[,·-]?\s*/, "") : "") : dropTxt) : ""],
        ["Età", age],
        ["Quartiere", c.natale],
        ["Legame", c.stilem],
        ["Mentore", c.handler],
        ["Sfogo", c.scuolam],
        ["Volto", volto],
      ].forEach(function (t) {
        if (!t[1]) return;
        h += "<div><dt>" + t[0] + "</dt><dd>" + esc(t[1]) + "</dd></div>";
      });
      /* la banda leggibile dalle macchine, come sui documenti veri */
      var mrz = function (s) {
        return String(s || "")
          .toUpperCase()
          .normalize("NFD")
          .replace(/[̀-ͯ]/g, "")
          .replace(/[^A-Z0-9]+/g, "<");
      };
      var l1 = ("ID<LUN<" + mrz(name.split(" ").slice(-1)[0]) + "<<" + mrz(name.split(" ").slice(0, -1).join(" ") || name) + "<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<").slice(0, 44),
        l2 = (num + "<" + mrz((race && race.n) || "VANIR").slice(0, 10) + "<<15026<<" + mrz(house ? house.n : "SENZA CASA") + "<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<").slice(0, 44);
      h += '</dl><p class="lun-mrz" aria-hidden="true"><span>' + esc(l1) + "</span><span>" + esc(l2) + "</span></p></div></header>";

      /* i doni (o gli incantesimi, o le risorse degli umani) */
      var gifts = String(c.specialita || "")
        .split(/\s*[,;]\s*/)
        .filter(Boolean);
      if (gifts.length) {
        var gl = (race && race.gift) || "Doni",
          GSUB = { umano: "Quello che un umano si guadagna da solo", mezzosangue: "Quello che il sangue ha lasciato", fae: "Quello che la magia dei Fae concede", angelo: "Quello che le ali e il cielo concedono", mutaforma: "Quello che la bestia concede", strega: "Quello che la congrega insegna", mer: "Quello che il fiume concede", ninfa: "Quello che il luogo concede", spiritello: "Quello che l’elemento concede", vampyr: "Quello che il sangue concede", daemonaki: "Quello che Hel ha lasciato" };
        h +=
          '<section class="al3-sh-sec ex-ds-sec lun-gifts"><h3 class="al-box-h"><span>' + esc(gl) + "</span>" + (GSUB[race && race.k] || "Quello che sa fare") + "</h3>" +
          '<div class="lun-glyphs is-gift">' +
          gifts
            .map(function (g, i) {
              return '<figure class="lun-glyph" style="--i:' + i + '">' + R(sig) + "<figcaption><b>" + esc(g) + "</b></figcaption></figure>";
            })
            .join("") +
          "</div></section>";
      }
      /* Forgiati nella Primaluce */
      var prot = AL.statTiles(c, false);
      if (prot)
        h +=
          '<section class="al3-sh-sec olf-sh-doti ex-ds-sec fc-sec"><h3 class="al-box-h"><span>Forgiati nella Primaluce</span>Azioni e stato</h3>' +
          (v.name ? '<p class="fc-voc" style="--vc:' + v.c + '">' + crest(v) + "<span><b>" + esc(v.name) + "</b><small>" + esc(v.land) + "</small></span></p>" : "") +
          prot +
          "</section>";
      /* i talenti: il nome basta, effetto e frequenza arrivano dal manuale */
      var TU = { sempre: "Sempre attivo", incarico: "Una volta per incarico", scena: "Una volta per scena", resistere: "Per resistere", "tra gli incarichi": "Tra un incarico e l’altro" };
      var GODS = window.OLF_GODS || [],
        GLY = window.OLF_GLYPH || function () {
          return "";
        };
      var tl = String(c.talenti || "")
        .split(/\s*[,;]\s*/)
        .filter(Boolean);
      if (tl.length) {
        h +=
          '<section class="al3-sh-sec ex-ds-sec fc-tal-sec"><h3 class="al-box-h"><span>Talenti</span>Quello che sa fare meglio di chiunque</h3><div class="fc-tals">' +
          tl
            .map(function (n, i) {
              var T = window.LUN_TALENTO ? window.LUN_TALENTO(n) : null,
                g =
                  (T &&
                    GODS.filter(function (x) {
                      return x.k === T.a;
                    })[0]) ||
                  v;
              return (
                '<article class="fc-tal" style="--tc:' + esc(g.c || v.c) + ";--i:" + i + '"><span class="fc-tal-g">' + GLY(g) + "</span><div>" +
                '<p class="fc-tal-k">' + esc(T ? (g.name || "") + " · " + (TU[T.u] || T.u) : "Talento personale") + "</p>" +
                "<h4>" + esc(T ? T.n : n) + "</h4>" +
                "<p>" + esc(T ? T.e : "Concordato con lo staff: l’effetto è scritto nella storia del personaggio.") + "</p></div></article>"
              );
            })
            .join("") +
          "</div></section>";
      }
      /* fotogrammi (moodboard) ed equipaggiamento */
      function tags(s) {
        return String(s || "")
          .split(/\s*[,;·]\s*/)
          .filter(Boolean)
          .map(function (t) {
            return "<i>" + esc(t) + "</i>";
          })
          .join("");
      }
      var hasTr = c.gadget;
      if (mood.length || hasTr)
        h +=
          '<section class="ex-ds-band' + (mood.length ? "" : " no-mood") + (hasTr ? "" : " no-side") + '">' +
          (mood.length
            ? '<div class="ex-ds-mood"><h3 class="al-box-h"><span>Fotogrammi</span>Quello che le telecamere della citt&agrave; hanno ripreso</h3><div class="al3-mood ex-mood lun-mood n' + Math.min(9, mood.length) + '">' +
              mood
                .slice(0, 9)
                .map(function (u) {
                  return '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img src="' + esc(u) + '" alt="" loading="lazy"></a>';
                })
                .join("") +
              "</div></div>"
            : "") +
          (hasTr ? '<div class="ex-ds-side"><h3 class="al-box-h"><span>Tasche</span>Sempre con s&eacute;</h3><div class="ex-ds-traits"><div><span>Equipaggiamento</span><p class="in-tags lun-tags">' + tags(c.gadget) + "</p></div></div></div>" : "") +
          "</section>";
      /* racconto */
      var T = [
        ["aspetto", "Aspetto", "eye"],
        ["carattere", "Carattere", "heart"],
        ["storia", "Storia", "scroll"],
        ["segreti", "Segreti", "user"],
      ]
        .map(function (t) {
          return [secOf(S, new RegExp("^" + t[0])), t[1], t[2]];
        })
        .filter(function (t) {
          return t[0];
        });
      if (T.length) {
        h += '<div class="al3-sh-tabs ex-ds-tabs"><div class="al3-tabbar" role="tablist">';
        T.forEach(function (t, i) {
          h += '<button type="button" class="al3-tab" role="tab" aria-selected="' + (i === 0) + '">' + t[1] + "</button>";
        });
        h += "</div>";
        T.forEach(function (t, i) {
          h += '<div class="al3-pane' + (t[1] === "Storia" ? " av-story" : "") + '"' + (i ? " hidden" : "") + ">" + (t[1] === "Storia" ? story(t[0].body) : paras(t[0].body)) + "</div>";
        });
        h += "</div>";
      }
      var cn = secOf(S, /^legami|^connession|^relazioni|^contatti/);
      h +=
        '<section class="al3-sh-sec ex-ds-sec"><h3 class="al-box-h"><span>Legami</span>Branchi, famiglie, alleanze e debiti</h3>' +
        (cn && sheetLines(cn).length ? '<div class="av-conns">' + sheetLines(cn).map(connCard).join("") + "</div>" : '<p class="al3-note">Legami non ancora indicati.</p>') +
        "</section>";
      h +=
        '<footer class="al3-sh-foot">' +
        ico("user") +
        '<span>Interpretato da <a href="' +
        esc(prof(mid)) +
        '"><b>' +
        esc(pick(F, "interpretato da") || "") +
        "</b></a></span>" +
        (volto ? "<span>Volto: <b>" + esc(volto) + "</b></span>" : "") +
        "<span>Timbro: <b>Comitium di Lunathion</b></span>" +
        "</footer>";
      return h + "</div>";
    }
    function sheet(li, mid) {
      var tbl = one("tr.center > td.right table.color", li);
      if (!tbl || one(".al3-sheet", li)) return;
      li.classList.add("al-is-sheet", "al3-is-sheet");
      var box = el("div", "al3-sheet-wrap", sheetHtml(sheetParse(tbl), mid));
      tbl.parentNode.insertBefore(box, tbl);
      tbl.classList.add("al3-hide");
      tabs(box);
    }
    function topic() {
      if (BID !== "topic") return;
      var tp = one(".topic");
      if (!tp) return;
      var ids = all(".nav a").map(function (a) {
        var m = (a.getAttribute("href") || "").match(/[?&;]f=([0-9]+)/);
        return m ? +m[1] : 0;
      });
      var game = ids.some(function (x) {
        return (C.turnSections || []).indexOf(String(x)) > -1;
      });
      var sheetSec = ids.some(function (x) {
        return (C.sheetSections || []).indexOf(String(x)) > -1;
      });
      tp.classList.add("al3-topic");
      if (game) tp.classList.add("al3-game");
      tools(tp);
      var posts = all("li.post", tp),
        PNO = +((location.search.match(/[?&;]st=([0-9]+)/) || [])[1] || 0),
        PLACE = (function () {
          var a = all(".nav a");
          return a.length > 1 ? tx(a[a.length - 1]) : "";
        })();
      posts.forEach(function (li) {
        var m = li.className.match(/box_m([0-9]+)/),
          mid = m ? m[1] : "";
        li.classList.add("al-post", "al3-post");
        metaBar(li);
        var tbl = one("tr.center > td.right table.color", li);
        editMark(li);
        if (game && tbl && mid) {
          var st0 = AL.postState(tbl);
          if (st0) {
            li._avst = st0;
            LAST[mid] = st0;
          }
          narr(tbl);
          PNO++;
          ribBottom(li, PNO, (st0 && st0.luogo) || PLACE);
        }
        if (sheetSec && tbl && /Nome\s*:/i.test(tbl.textContent) && /Ritratto\s*:/i.test(tbl.textContent)) return sheet(li, mid);
        if (mid) {
          if (game) card(li, mid, game);
          else acct(li, mid);
        }
      });
      acctMeta();
      quick(game);
      if (game && posts.length) summary(tp, posts);
    }
    function members() {
      if (BID !== "members") return;
      var box = one(".members"),
        rows = all(".members ol.big_list > li");
      if (!box || one(".al3-mem")) return;
      var ids = rows
        .map(function (li) {
          var m = li.className.match(/box_m([0-9]+)/);
          return m ? m[1] : "";
        })
        .filter(Boolean);
      var tbl = one(".skin_tbl", box),
        form = one(".title.bottom form", box);
      var wrap = el("section", "al3-mem");
      wrap.innerHTML =
        '<header class="al3-mem-h"><span class="al-kick">Il registro</span><h2>Lista utenti</h2><p>' +
        ids.length +
        (ids.length === 1 ? " utente" : " utenti") +
        ' in questa pagina</p></header><div class="al3-mem-grid"></div>';
      var grid = one(".al3-mem-grid", wrap);
      box.insertBefore(wrap, tbl);
      if (form) {
        var fb = el("div", "al3-mem-foot");
        fb.appendChild(form);
        wrap.appendChild(fb);
      }
      if (tbl) tbl.classList.add("al3-hide");
      Promise.all([
        P(W.apiUsers(ids)),
        P(W.sheetIndex()).catch(function () {
          return {};
        }),
      ])
        .then(function (r) {
          var users = r[0] || [],
            idx = r[1] || {},
            byId = {};
          (Array.isArray(users)
            ? users
            : Object.keys(users).map(function (k) {
                return users[k];
              })
          ).forEach(function (u) {
            byId[String(u.id)] = u;
          });
          ids.forEach(function (id) {
            var u = byId[id] || {},
              s = idx[id],
              g = tcGroup(u, "Nuovo arrivato");
            var seen = Date.parse(u.lastActivity || u.lastVisit || "");
            var cardE = el("article", "al3-uc");
            cardE.innerHTML =
              '<a class="al3-uc-ava" href="' +
              prof(id) +
              '">' +
              (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : ico("user")) +
              "</a>" +
              '<div class="al3-uc-id"><a class="al3-uc-nick" href="' +
              prof(id) +
              '">' +
              esc(u.nickname || id) +
              "</a>" +
              (g ? '<span class="al3-grp">' + esc(g) + "</span>" : "") +
              "</div>" +
              '<dl class="al3-uc-st"><div><dt>' +
              ico("posts") +
              "Messaggi</dt><dd>" +
              esc(String(u.messages != null ? u.messages : "-")) +
              "</dd></div>" +
              "<div><dt>" +
              ico("cal") +
              "Iscritto</dt><dd>" +
              esc(dateIt(u.registration) || "-") +
              "</dd></div>" +
              "<div><dt>" +
              ico("clock") +
              "Visto</dt><dd>" +
              esc(isNaN(seen) ? "nascosto" : ago(seen)) +
              "</dd></div></dl>" +
              '<div class="al3-uc-ch">' +
              (s && s.ok
                ? '<span class="al3-wait">' + esc(s.title) + "</span>"
                : '<span class="al3-uc-none">' + (s ? "Scheda in revisione" : "Nessun personaggio") + "</span>") +
              "</div>";
            grid.appendChild(cardE);
            if (s && s.ok)
              P(W.getChar(id))
                .then(function (c) {
                  var v = villageOf(c) || NONE,
                    slot = one(".al3-uc-ch", cardE);
                  slot.style.setProperty("--vc", v.c);
                  slot.innerHTML =
                    '<a class="al3-uc-chr" href="' +
                    esc(s.href) +
                    '">' +
                    (c && c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
                    "<span><small>Personaggio</small><b>" +
                    esc((c && c.nome) || s.title) +
                    "</b><em>" +
                    esc([c && c.ruolo, v.name].filter(Boolean).join(" · ")) +
                    "</em></span>" +
                    (v.name ? crest(v) : "") +
                    "</a>";
                })
                .catch(function () {});
          });
        })
        .catch(function () {
          grid.innerHTML = '<p class="al3-note">Impossibile caricare la lista.</p>';
        });
    }
    function profile() {
      if (BID !== "profile") return;
      var pr = one(".profile");
      if (!pr || one(".al3-pf")) return;
      var mid = (location.search.match(/MID=([0-9]+)/) || [])[1] || "";
      var nick = tx(one(".nick", pr)),
        st = tx(one(".u_status dd", pr)).replace(/[*]/g, "").trim();
      var on = /online/i.test(st) && !/offline/i.test(st),
        grp = tx(one(".profile-group dd", pr));
      if (/^(utente|member)/i.test(grp)) grp = "Nuovo arrivato";
      var av = one(".left .avatar img", pr),
        mpA = one(".profile-mp dd a", pr),
        postsA = one("a.member_posts", pr);
      var editA = W.myId && String(W.myId()) === mid ? one('a[href*="CODE=01"]') : null;
      var SKIP = /profile-(title|www|location|interests|credits)/;
      var FI = {
        group: "shield",
        gender: "user",
        lang: "text",
        posts: "posts",
        joined: "cal",
        lastaction: "clock",
        favs: "heart",
        lastforum: "eye",
        search: "scroll",
        mp: "mail",
        email: "mail",
        contacts: "posts",
      };
      function btn(a, ic, t) {
        return a ? '<a class="al3-pf-btn" href="' + esc(a.getAttribute("href")) + '" title="' + t + '">' + ico(ic) + "<span>" + t + "</span></a>" : "";
      }
      function facts(list) {
        var box = el("div", "al3-pf-facts");
        list.forEach(function (dl) {
          if (!dl || !dl.className || SKIP.test(dl.className)) return;
          var dt = one("dt", dl),
            dd = one("dd", dl),
            k = (dl.className.match(/profile-([a-z]+)/) || [])[1];
          if (!dd) return;
          var f = el("div", "al3-pf-fact", ico(FI[k] || "dot") + "<span>" + esc(tx(dt) || "Discussioni") + "</span><b></b>"),
            b = one("b", f);
          while (dd.firstChild) b.appendChild(dd.firstChild);
          if (k === "group" && /^(utente|member)$/i.test(tx(b))) b.textContent = "Nuovo arrivato";
          if (k === "posts") b.textContent = tx(b).replace(/\s*[(][\s\S]*/, "");
          if (!tx(b) && !one("img", b)) b.textContent = "-";
          box.appendChild(f);
        });
        return box;
      }
      function dls(id) {
        var li = one("#" + id, pr);
        return li ? all(":scope > dl", li) : [];
      }
      var t1 = dls("tab1"),
        t2 = dls("tab2"),
        t3 = dls("tab3");
      var main = t1.concat(
        t2.filter(function (d) {
          return /profile-(posts|joined|lastaction)/.test(d.className);
        }),
      );
      var rest = t2.filter(function (d) {
        return main.indexOf(d) < 0;
      });
      var joined = tx(one(".profile-joined dd", pr)).split(",")[0];
      var root = el(
        "section",
        "al3-pf",
        '<header class="al3-pf-hero"><span class="al3-pf-wm" aria-hidden="true">' +
          NONE.kanji +
          '</span><div class="al3-pf-who"><span class="al3-pf-chip">Profilo</span><h1 class="al3-pf-name">' +
          esc(nick) +
          '</h1><p class="al3-pf-sub"><span' +
          (on ? ' class="is-on"' : "") +
          "><i></i>" +
          esc(on ? "Online" : st || "Offline") +
          "</span>" +
          (grp ? "<span><b>" + esc(grp) + "</b></span>" : "") +
          (joined ? "<span>Iscritto dal " + esc(joined) + "</span>" : "") +
          '</p></div><nav class="al3-pf-acts">' +
          btn(mpA, "mail", "Messaggio") +
          btn(postsA, "posts", "Messaggi") +
          btn(editA, "edit", "Modifica") +
          '</nav></header><div class="al3-pf-body"><aside class="al3-pf-side"><figure class="al3-pf-pic">' +
          (av ? '<img src="' + esc(av.getAttribute("src")) + '" alt="">' : "") +
          '</figure><div class="al3-pf-plate"><i>' +
          NONE.kanji +
          "</i><b>" +
          esc(grp || "Viandante") +
          '</b><small>Gruppo</small></div></aside><div class="al3-pf-main"><div class="al3-pf-char is-none"><span><small>Personaggio</small><b>Nessuna scheda approvata</b></span></div><nav class="al3-pf-tabs">' +
          ["Generale", "Statistiche", "Contatti", "Firma", "Tracker"]
            .map(function (t, i) {
              return '<button type="button"' + (i ? "" : ' class="is-on"') + ">" + t + "</button>";
            })
            .join("") +
          "</nav></div></div>",
      );
      var mainEl = one(".al3-pf-main", root),
        panes = [];
      function pane(kid) {
        var p = el("div", "al3-pf-pane" + (panes.length ? "" : " is-on"));
        if (kid) p.appendChild(kid);
        mainEl.appendChild(p);
        panes.push(p);
        return p;
      }
      pane(facts(main));
      pane(facts(rest));
      pane(facts(t3));
      var sig = one("#tab4", pr),
        q = el("div", "al3-pf-sig");
      if (sig) while (sig.firstChild) q.appendChild(sig.firstChild);
      pane(tx(q) || one("img", q) ? q : el("p", "al3-pf-empty", "Nessuna firma."));
      var tw = pane(null),
        tb = one(".al3-pf-tabs button:last-child", root);
      function mvTr() {
        var tr = one("#tab102", pr);
        if (!tr) return false;
        tr.className = "";
        tr.style.display = "block";
        tw.appendChild(tr);
        tb.style.display = "";
        return true;
      }
      if (!mvTr()) {
        tb.style.display = "none";
        try {
          var mo = new MutationObserver(function () {
            if (mvTr()) mo.disconnect();
          });
          mo.observe(pr, { childList: true, subtree: true });
        } catch (e) {}
      }
      all(".al3-pf-tabs button", root).forEach(function (b, i) {
        b.addEventListener("click", function () {
          all(".al3-pf-tabs button", root).forEach(function (x, j) {
            x.classList.toggle("is-on", i === j);
          });
          panes.forEach(function (p, j) {
            p.classList.toggle("is-on", i === j);
          });
        });
      });
      pr.parentNode.insertBefore(root, pr);
      pr.style.display = "none";
      P(W.getChar(mid))
        .then(function (c) {
          var card = one(".al3-pf-char", root);
          if (!c || !c.nome || !c.sheet) {
            if (editA) card.insertAdjacentHTML("beforeend", '<a class="al3-pf-btn" href="/?f=65123566">' + ico("scroll") + "<span>Schedario</span></a>");
            return;
          }
          var v = villageOf(c) || NONE;
          root.style.setProperty("--vc", v.c);
          one(".al3-pf-wm", root).textContent = v.kanji;
          one(".al3-pf-plate", root).innerHTML =
            "<i>" + glyphOf(v) + "</i><b>" + esc(v.name || "Non riconosciuto") + "</b><small>" + esc(v.land || grp) + "</small>";
          var a = el(
            "a",
            "al3-pf-char",
            (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
              "<span><small>Personaggio</small><b>" +
              esc(c.nome) +
              "</b><em>" +
              esc([c.ruolo, v.name].filter(Boolean).join(" \u00b7 ")) +
              "</em></span>" +
              ico("next"),
          );
          a.href = c.sheet.href;
          card.parentNode.replaceChild(a, card);
        })
        .catch(function () {});
    }
    function drawerMax() {
      var side = one(".al-side");
      if (!side) return;
      function fix() {
        var b = all(".al-bar", side);
        if (!b.length) return;
        var host = b[0].parentNode,
          h = "";
        b.forEach(function (bar) {
          var k = bar.classList.contains("al-bar-stamina") ? "stamina" : "chakra",
            v = maxOf(tx(one("b", bar)));
          if (v)
            h += '<div class="al3-maxv al3-maxv-' + k + '">' + ico(k) + "<b>" + v + "</b><span>" + (k === "chakra" ? "Chakra" : "Stamina") + "</span></div>";
          bar.parentNode.removeChild(bar);
        });
        if (h) host.insertAdjacentHTML("afterbegin", '<div class="al3-maxbox"><div class="al3-maxrow">' + h + "</div></div>");
      }
      fix();
      try {
        new MutationObserver(fix).observe(side, { childList: true, subtree: true });
      } catch (e) {}
    }
    function secView() {
      if (BID === "forum") {
        all(".navsub .buttons a.wg-btn").forEach(function (a) {
          a.classList.add("al3-icob");
          if (!a.title) a.title = tx(a);
        });
        var k = one("#keywords"),
          l = k && k.closest(".left");
        if (l) l.style.display = "none";
        all(".navsub.bottom .right select").forEach(function (s) {
          var r = s.closest(".right");
          if (r) r.style.display = "none";
        });
      }
      if (BID === "user" || BID === "msg")
        all("ul.list input").forEach(function (i) {
          if (/^(text|password|email|url|number)(?![\s\S])/.test(i.type)) i.classList.add("al3-in");
        });
      var sq = one("form.wg-fn-trigger input[name=q]");
      if (sq) {
        sq.removeAttribute("onblur");
        sq.removeAttribute("onfocus");
        if (sq.value === "Search") sq.value = "";
        sq.placeholder = "Ricerca";
      }
    }
    function boot() {
      setTimeout(function () {
        [topic, members, profile, drawerMax, secView].forEach(function (fn) {
          W.safe(fn);
        });
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    var C = W.C,
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      svg = W.svg,
      store = W.store,
      isUrl = W.isUrl,
      AMP = W.AMP;
    var decodePage = W.decodePage,
      memberIds = W.memberIds,
      apiUsers = W.apiUsers,
      isHiddenUser = W.isHiddenUser,
      parseWhen = W.parseWhen;
    var PLUGIN_CSS =
      ".wg-fn{position: fixed;z-index: 9;top: 0;right: 0;bottom: 0;left: 0;display: none}.wg-fn.on{display: block}html.wg-fn-open{overflow: hidden}.wg-fn-back{position: absolute;top: 0;right: 0;bottom: 0;left: 0;background: rgba(7, 7, 7,.7);backdrop-filter: blur(4px);animation: wgFade .2s ease-out}@keyframes wgFade{from{opacity: 0}}@keyframes wgPop{from{opacity: 0;transform: translateY(-10px) scale(.98)}}@keyframes wgPulse{50%{opacity: .25}}.wg-fn-box{position: relative;display: flex;text-align: left;flex-direction: column;width: min(760px,calc(100vw - 32px));max-height: calc(86vh - 40px);margin: 11vh auto 0;overflow: hidden;background: var(--panel);border: 1px solid var(--line2);border-radius: 18px;box-shadow: 0 0 0 1px rgba(0,0,0,.5),0 40px 90px rgba(0,0,0,.75);animation: wgPop .22s cubic-bezier(.22,.8,.24,1)}.wg-fn-box::before{content: '';position: absolute;top: 0;left: 0;right: 0;height: 2px;background: linear-gradient(90deg,rgba(var(--acc-rgb),0),var(--gold),rgba(var(--acc-rgb),0))}.wg-fn-head{display: flex;align-items: center;gap: 14px;padding: 18px 22px;color: var(--gold-text);border-bottom: 1px solid var(--line2)}.wg-fn.is-loading .wg-fn-head svg{animation: wgPulse 1s ease-in-out infinite}.wg-fn-head .wg-fn-input{flex: 1 1 auto;min-width: 0;width: auto;height: auto;margin: 0;padding: 0;border: 0;border-radius: 0;outline: none;background: transparent;box-shadow: none;font: 400 19px/1.3 var(--f-text);color: var(--text-strong)}.wg-fn-head .wg-fn-input::placeholder{color: var(--faint)}.wg-fn kbd,.wg-fn-kbd{display: inline-flex;align-items: center;padding: 3px 7px;border-radius: 6px;background: var(--tile);border: 1px solid var(--line3);border-bottom-width: 2px;font: 700 10px/1.2 var(--f-heavy);letter-spacing: .06em;color: var(--muted)}.wg-fn-scopes{display: flex;flex-wrap: wrap;gap: 6px;padding: 12px 22px;border-bottom: 1px solid var(--line)}.wg-fn-scopes button{padding: 7px 12px;border: 1px solid var(--line2);border-radius: 20px;background: transparent;font: 900 9.5px/1 var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--muted);cursor: pointer;transition: background .15s,color .15s,border-color .15s}.wg-fn-scopes button:hover{color: var(--text-strong);border-color: var(--line3)}.wg-fn-scopes button.on{color: var(--on-acc);background: var(--gold);border-color: var(--gold)}.wg-fn-list{display: block;width: auto;flex: 1 1 auto;min-height: 120px;padding: 6px 12px 14px;overflow-y: auto;scrollbar-width: thin}.wg-fn-group h6{margin: 14px 10px 6px;font: 900 9.5px/1 var(--f-heavy);letter-spacing: .2em;text-transform: uppercase;color: var(--gold-text)}.wg-fn-row{width: auto;display: flex;align-items: center;gap: 10px;padding: 8px 10px;border-radius: 12px;cursor: pointer;transition: background .12s}.wg-fn-main{flex: 1 1 auto;display: flex;align-items: center;gap: 14px;min-width: 0;color: inherit;text-decoration: none}.wg-fn-row.sel{background: var(--tile);box-shadow: inset 3px 0 0 var(--acc,var(--gold))}.wg-fn-ico,.wg-fn-ava{flex: 0 0 38px;display: flex;align-items: center;justify-content: center;width: 38px;height: 38px;overflow: hidden;border-radius: 10px;background: var(--panel2);border: 1px solid var(--line2);font: 700 16px var(--f-title);color: var(--acc,var(--muted));transition: background .12s,color .12s,border-color .12s}.wg-fn-row.sel .wg-fn-ico{color: var(--on-acc);background: var(--acc,var(--gold));border-color: var(--acc,var(--gold))}.wg-fn-ava img{display: block;width: 100%;height: 100%;object-fit: cover}.wg-fn-txt{flex: 1 1 auto;display: flex;flex-direction: column;gap: 3px;min-width: 0}.wg-fn-txt b{overflow: hidden;white-space: nowrap;text-overflow: ellipsis;font: 700 14px/1.25 var(--f-text);color: var(--text-strong)}.wg-fn-txt small{overflow: hidden;white-space: nowrap;text-overflow: ellipsis;font: 600 11px/1.3 var(--f-text);color: var(--dim)}.wg-fn-here .wg-fn-txt small{display: -webkit-box;white-space: normal;-webkit-line-clamp: 2;-webkit-box-orient: vertical;font: 14px/1.4 var(--f-quote);color: var(--muted)}.wg-fn mark{padding: 0 1px;border-radius: 3px;background: rgba(var(--acc-rgb),.3);color: inherit}.wg-fn-new{flex: 0 0 auto;display: inline-flex;align-items: center;gap: 5px;padding: 6px 10px;border-radius: 8px;border: 1px solid var(--line2);font: 900 9px/1 var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--muted);opacity: 0;transition: opacity .15s,background .15s,color .15s}.wg-fn-row.sel .wg-fn-new,.wg-fn-row:hover .wg-fn-new{opacity: 1}.wg-fn-new:hover{color: var(--on-acc);background: var(--gold);border-color: var(--gold)}.wg-fn-empty{margin: 34px 0;text-align: center;font: italic 16px var(--f-quote);color: var(--muted)}.wg-fn-foot{display: flex;flex-wrap: wrap;align-items: center;justify-content: space-between;gap: 8px 16px;padding: 11px 22px;background: var(--head);border-top: 1px solid var(--line2);font: 700 10.5px var(--f-text);color: var(--dim)}.wg-fn-foot>span{display: inline-flex;align-items: center;gap: 4px}.wg-fn-foot kbd{margin: 0 2px}.wg-fn-state{margin-right: 8px;font-style: normal}.wg-fn-refresh{padding: 5px 10px;border: 1px solid var(--line2);border-radius: 7px;background: var(--tile);font: 900 9px var(--f-heavy);letter-spacing: .14em;text-transform: uppercase;color: var(--soft);cursor: pointer}.wg-fn-refresh:hover{color: var(--on-acc);background: var(--gold)}.menuwrap .wg-fn-trigger{position: relative}.menuwrap .wg-fn-trigger input{width: 170px;padding-right: 58px;cursor: pointer}.menuwrap .wg-fn-kbd{position: absolute;top: 50%;right: 20px;transform: translateY(-50%);pointer-events: none}.wg-flash{animation: wgFlash 2.4s ease-out}@keyframes wgFlash{0%,35%{box-shadow: 0 0 0 3px var(--gold),0 0 40px rgba(var(--acc-rgb),.35)}100%{box-shadow: 0 0 0 0 rgba(var(--acc-rgb),0)}}@media screen and (max-width: 768px){.wg-fn-box{max-height: calc(100vh - 90px);margin-top: 12px}.wg-fn-foot>span:first-child{display: none}}.wg-bar-compact .menuwrap .right .wg-nav-label{display: none}.wg-bar-boxed .menuwrap .wg-fn-trigger input{box-sizing: border-box;width: 120px;padding-right: 12px}.wg-bar-boxed .menuwrap .wg-nav a{gap: 5px}.wg-bar-boxed .menuwrap .wg-nav-label{letter-spacing: .02em}.wg-bar-boxed .menuwrap .wg-nav a{padding: 0 5px}.wg-bar-boxed .menuwrap .icon>a{padding: 0 6px}.menuwrap .wg-nav .wg-nav-label{display: none}";
    if (!d.getElementById("wg-plugin-css")) {
      var stl = d.createElement("style");
      stl.id = "wg-plugin-css";
      stl.textContent = PLUGIN_CSS;
      d.head.appendChild(stl);
    }
    var FN = { el: null, idx: null, loading: null, sel: 0, items: [], scope: "all" };
    var FN_SCOPES = [
      ["all", "Tutto"],
      ["section", "Sezioni"],
      ["topic", "Discussioni"],
      ["user", "Personaggi"],
      ["page", "Pagine"],
      ["here", "In questa pagina"],
    ];
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "");
    }
    function slug(str) {
      return fold(str)
        .split(/[^a-z0-9]+/)
        .filter(Boolean)
        .join("-");
    }
    function fetchDoc(url) {
      return fetch(url, { credentials: "same-origin" })
        .then(decodePage)
        .then(function (html) {
          return new DOMParser().parseFromString(html, "text/html");
        });
    }
    function pool(list, n, fn) {
      var i = 0,
        workers = [];
      function next() {
        if (i >= list.length) return Promise.resolve();
        var item = list[i++];
        return Promise.resolve()
          .then(function () {
            return fn(item);
          })
          .catch(function () {})
          .then(next);
      }
      for (var k = 0; k < n; k++) workers.push(next());
      return Promise.all(workers);
    }
    function topicRows(doc, sec) {
      return qa(".big_list > li", doc)
        .map(function (li) {
          var a = qa(".bb a", li).filter(function (x) {
            var h = x.getAttribute("href") || "";
            return /[?&]t=\d+/.test(h) && !/[?&](st|view)=/.test(h);
          })[0];
          if (!a) return null;
          var who = q(".xx a", li);
          return {
            type: "topic",
            title: txt(a),
            href: a.getAttribute("href"),
            sub: sec.title + (who ? " \u00b7 " + txt(who) : ""),
            when: txt(q(".zz .when", li)),
          };
        })
        .filter(Boolean);
    }
    function secRow(li, cat) {
      var a = q(".web a", li);
      if (!a || (C.hiddenSections || []).indexOf(li.id) > -1) return null;
      return {
        type: "section",
        id: li.id,
        title: txt(a),
        href: a.getAttribute("href"),
        sub: cat,
        desc: txt(q(".desc", li)),
        topics: parseInt(txt(q(".yy em", li)).replace(/\D/g, ""), 10) || 0,
        subs: qa(".subs a", li).length,
      };
    }
    function buildIndex() {
      var hit = store("wg-fn3");
      if (hit && hit.sections && hit.t > Date.now() - 36e5) return Promise.resolve(hit);
      var idx = { t: Date.now(), sections: [], topics: [], pages: [] };
      (C.rail || []).forEach(function (r) {
        if (!r.group && r.href && r.href !== "#" && r.href !== "/?act=Search")
          idx.pages.push({ type: "page", title: r.label, href: r.href, sub: "Pagina", icon: r.icon });
      });
      var book = Promise.all(
        [
          ["regolamento", "Regolamento", "book"],
          ["ambientazione", "Ambientazione", "scroll"],
        ].map(function (pg) {
          return fetchDoc("/?pag=" + pg[0])
            .then(function (doc) {
              qa(".wg-ch", doc).forEach(function (ch) {
                idx.pages.push({
                  type: "page",
                  title: txt(q("h2", ch)),
                  href: "/?pag=" + pg[0] + "#" + ch.id,
                  sub: pg[1] + " \u00b7 " + txt(q(".wg-ch-title span", ch)),
                  icon: pg[2],
                  kw: qa("h3, h4, .wg-rules b, .wg-kcard b", ch).map(txt).join(" "),
                });
              });
            })
            .catch(function () {});
        }),
      );
      var secs = fetchDoc("/").then(function (doc) {
        qa(".board .big_list > li[id]", doc).forEach(function (li) {
          var cat = li.closest(".skin_tbl"),
            row = secRow(li, cat ? txt(q(".mtitle", cat)) : "");
          if (row) idx.sections.push(row);
        });
        var main = idx.sections.filter(function (x) {
          return x.topics > 0 || x.subs;
        });
        return pool(main, 4, function (sec) {
          return fetchDoc(sec.href).then(function (doc) {
            var subs = qa(".big_list > li[id]", doc)
              .filter(function (li) {
                return /^f\d+/.test(li.id);
              })
              .map(function (li) {
                return secRow(li, sec.title);
              })
              .filter(Boolean);
            idx.sections = idx.sections.concat(subs);
            idx.topics = idx.topics.concat(topicRows(doc, sec));
            return pool(
              subs.filter(function (x) {
                return x.topics > 0;
              }),
              3,
              function (sub) {
                return fetchDoc(sub.href).then(function (d2) {
                  idx.topics = idx.topics.concat(topicRows(d2, sub));
                });
              },
            );
          });
        });
      });
      return Promise.all([book, secs]).then(function () {
        var seen = {};
        idx.topics = idx.topics.filter(function (x) {
          var k = (x.href.match(/[?&]t=(\d+)/) || [])[1];
          if (!k || seen[k]) return false;
          seen[k] = 1;
          return true;
        });
        store("wg-fn3", idx);
        return idx;
      });
    }
    function roster() {
      var hit = store("wg-roster");
      if (hit && hit.list && hit.t > Date.now() - 18e5) return Promise.resolve(hit.list);
      return memberIds()
        .then(apiUsers)
        .then(function (users) {
          var list = users
            .filter(function (u) {
              return !+u.banned && !isHiddenUser(u.nickname);
            })
            .map(function (u) {
              return {
                type: "user",
                title: u.nickname,
                href: "/?act=Profile" + AMP + "MID=" + u.id,
                sub: tcGroup(u, "Nuovo arrivato"),
                ava: u.avatar || "",
                cls: (u.group && u.group["class"]) || "",
              };
            });
          store("wg-roster", { t: Date.now(), list: list });
          return list;
        });
    }
    function inPage(qq) {
      if (d.body.id !== "topic" || qq.length < 3) return [];
      var out = [];
      qa(".topic li.post").forEach(function (post) {
        var c = q(".color", post);
        if (!c) return;
        var text = (c.innerText || c.textContent).replace(/\s+/g, " ").trim(),
          i = fold(text).indexOf(qq);
        if (i < 0) return;
        out.push({
          type: "here",
          title: txt(q(".al-pc-pic:not(.al-pc-nopic)~.al-pc-name span", post)) || txt(q(".nick", post)) || "Messaggio",
          href: "#",
          snip: (i > 60 ? "\u2026" : "") + text.slice(Math.max(0, i - 60), i + qq.length + 80) + "\u2026",
          post: post,
        });
      });
      return out;
    }
    function score(it, toks) {
      var t = fold(it.title),
        hay = fold((it.sub || "") + " " + (it.desc || "") + " " + (it.kw || "")),
        sc = 0;
      for (var i = 0; i < toks.length; i++) {
        var k = toks[i],
          p = t.indexOf(k);
        if (p === 0) sc += 6;
        else if (p > 0) sc += t.charAt(p - 1) === " " ? 4 : 2;
        else if (hay.indexOf(k) > -1) sc += 1;
        else return 0;
      }
      return sc;
    }
    function mark(text, toks) {
      var f = fold(text),
        out = "",
        i = 0,
        hits = [];
      toks.forEach(function (k) {
        var p = f.indexOf(k);
        if (p > -1) hits.push([p, p + k.length]);
      });
      hits
        .sort(function (a, b) {
          return a[0] - b[0];
        })
        .forEach(function (h) {
          if (h[0] < i) return;
          out += esc(text.slice(i, h[0])) + "<mark>" + esc(text.slice(h[0], h[1])) + "</mark>";
          i = h[1];
        });
      return out + esc(text.slice(i));
    }
    function fnRow(it, i, toks) {
      var sub = it.sub || "",
        extra = "",
        ico,
        acc = "";
      if (it.type === "user")
        ico = '<span class="wg-fn-ava">' + (isUrl(it.ava) ? '<img src="' + esc(it.ava) + '" alt="">' : esc(it.title.charAt(0))) + "</span>";
      else
        ico =
          '<span class="wg-fn-ico">' +
          svg(it.type === "section" ? "shield" : it.type === "topic" ? "scroll" : it.type === "here" ? "chat" : it.icon || "book", 16) +
          "</span>";
      if (it.type === "section") {
        var fid = (it.href.match(/[?&]f=(\d+)/) || [])[1],
          cfg = C.sections && C.sections["f" + fid];
        if (cfg && cfg.acc) acc = ' style="--acc: ' + esc(cfg.acc) + '"';
        if (it.topics) sub += (sub ? " \u00b7 " : "") + it.topics + (it.topics === 1 ? " discussione" : " discussioni");
        if (fid)
          extra =
            '<a class="wg-fn-new" href="/?act=Post' +
            AMP +
            "CODE=00" +
            AMP +
            "f=" +
            fid +
            '" title="Apri una nuova discussione qui">' +
            svg("plus", 12) +
            "<span>Nuova</span></a>";
      }
      if (it.type === "topic" && it.when) sub += " \u00b7 " + it.when;
      return (
        '<div class="wg-fn-row wg-fn-' +
        it.type +
        '" data-i="' +
        i +
        '" role="option"' +
        acc +
        '><a class="wg-fn-main" href="' +
        esc(it.href || "#") +
        '">' +
        ico +
        '<span class="wg-fn-txt"><b class="' +
        esc(it.cls || "") +
        '">' +
        (it.type === "here" ? esc(it.title) : mark(it.title, toks)) +
        "</b>" +
        "<small>" +
        (it.type === "here" ? mark(it.snip, toks) : esc(sub)) +
        "</small></span></a>" +
        extra +
        "</div>"
      );
    }
    function fnRender() {
      if (!FN.el) return;
      var raw = q(".wg-fn-input", FN.el).value.trim(),
        qq = fold(raw),
        toks = qq.split(/\s+/).filter(Boolean);
      var idx = FN.idx || { sections: [], topics: [], pages: [], users: [] },
        groups = [],
        all = FN.scope === "all";
      function add(type, label, items, limit) {
        if (!all && FN.scope !== type) return;
        if (items.length) groups.push([label, items.slice(0, all ? limit : 60)]);
      }
      function find(arr) {
        return arr
          .map(function (it) {
            return [score(it, toks), it];
          })
          .filter(function (x) {
            return x[0];
          })
          .sort(function (a, b) {
            return b[0] - a[0];
          })
          .map(function (x) {
            return x[1];
          });
      }
      if (!toks.length) {
        add(
          "page",
          "Vai a",
          idx.pages
            .filter(function (p) {
              return p.sub === "Pagina";
            })
            .concat(
              all
                ? []
                : idx.pages.filter(function (p) {
                    return p.sub !== "Pagina";
                  }),
            ),
          12,
        );
        if (all || FN.scope === "section") {
          var cats = {},
            order = [];
          idx.sections.forEach(function (x) {
            var c = x.sub || "Sezioni";
            if (!cats[c]) {
              cats[c] = [];
              order.push(c);
            }
            cats[c].push(x);
          });
          order.forEach(function (c) {
            groups.push([c, cats[c]]);
          });
        }
        add(
          "topic",
          "Discussioni recenti",
          idx.topics.slice().sort(function (a, b) {
            return parseWhen(b.when) - parseWhen(a.when);
          }),
          6,
        );
        add("user", "Personaggi", idx.users || [], 0);
      } else {
        add("section", "Sezioni", find(idx.sections), 6);
        add("topic", "Discussioni", find(idx.topics), 8);
        add("user", "Personaggi", find(idx.users || []), 6);
        add("page", "Pagine e regolamento", find(idx.pages), 5);
        if (d.body.id === "topic") add("here", "In questa pagina", inPage(qq), 6);
      }
      FN.items = [];
      var html = groups
        .filter(function (g) {
          return g[1].length;
        })
        .map(function (g) {
          return (
            '<div class="wg-fn-group"><h6>' +
            esc(g[0]) +
            "</h6>" +
            g[1]
              .map(function (it) {
                return fnRow(it, FN.items.push(it) - 1, toks);
              })
              .join("") +
            "</div>"
          );
        })
        .join("");
      if (!html)
        html =
          '<p class="wg-fn-empty">' +
          (FN.loading
            ? "Sto interrogando le stelle\u2026"
            : FN.scope === "here" && qq.length < 3
              ? "Scrivi almeno 3 lettere per cercare nei messaggi di questa pagina."
              : toks.length
                ? "Nessun risultato per \u201c" + esc(raw) + "\u201d."
                : "Niente da mostrare, per ora.") +
          "</p>";
      q(".wg-fn-list", FN.el).innerHTML = html;
      if (FN.sel >= FN.items.length) FN.sel = 0;
      fnHi(false);
    }
    function fnHi(scroll) {
      qa(".wg-fn-row", FN.el).forEach(function (r) {
        var on = +r.getAttribute("data-i") === FN.sel;
        r.classList.toggle("sel", on);
        if (on && scroll) r.scrollIntoView({ block: "nearest" });
      });
    }
    function fnHere(it) {
      fnClose();
      it.post.scrollIntoView({ behavior: "smooth", block: "center" });
      it.post.classList.add("wg-flash");
      setTimeout(function () {
        it.post.classList.remove("wg-flash");
      }, 2400);
    }
    function fnEnter(newTab) {
      var it = FN.items[FN.sel];
      if (!it) return;
      if (it.type === "here") {
        fnHere(it);
        return;
      }
      var a = q('.wg-fn-row[data-i="' + FN.sel + '"] .wg-fn-main', FN.el);
      if (a) a.dispatchEvent(new MouseEvent("click", { bubbles: false, cancelable: true, ctrlKey: !!newTab, metaKey: !!newTab }));
    }
    function fnLoad(force) {
      if (force) {
        store("wg-fn3", {});
        store("wg-roster", {});
        FN.idx = null;
      }
      if (FN.idx || FN.loading) return;
      var st = q(".wg-fn-state", FN.el);
      st.textContent = "Sto interrogando le stelle\u2026";
      FN.el.classList.add("is-loading");
      FN.loading = Promise.all([
        buildIndex(),
        roster().catch(function () {
          return [];
        }),
      ])
        .then(function (r) {
          FN.idx = r[0];
          FN.idx.users = r[1];
          st.textContent = "Indice delle " + new Date(FN.idx.t).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
        })
        .catch(function () {
          st.textContent = "Indice non disponibile";
        })
        .then(function () {
          FN.loading = null;
          FN.el.classList.remove("is-loading");
          fnRender();
        });
    }
    function fnBuild() {
      var el = d.createElement("div"),
        scopes = FN_SCOPES.filter(function (x) {
          return x[0] !== "here" || d.body.id === "topic";
        });
      el.className = "wg-fn";
      el.style.zIndex = "99000";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-label", "Cerca su Lunathion");
      el.innerHTML =
        '<div class="wg-fn-back"></div><div class="wg-fn-box">' +
        '<div class="wg-fn-head">' +
        svg("search", 18) +
        '<input class="wg-fn-input" type="text" placeholder="Cerca sezioni, discussioni, personaggi\u2026" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>' +
        '<div class="wg-fn-scopes">' +
        scopes
          .map(function (x, i) {
            return '<button type="button" data-scope="' + x[0] + '"' + (i ? "" : ' class="on"') + ">" + x[1] + "</button>";
          })
          .join("") +
        "</div>" +
        '<div class="wg-fn-list" role="listbox"></div>' +
        '<div class="wg-fn-foot"><span><kbd>\u2191</kbd><kbd>\u2193</kbd> scegli <kbd>Invio</kbd> apri <kbd>Tab</kbd> filtro</span>' +
        '<span><i class="wg-fn-state"></i><button type="button" class="wg-fn-refresh">Aggiorna</button></span></div></div>';
      d.body.appendChild(el);
      FN.el = el;
      var inp = q(".wg-fn-input", el),
        list = q(".wg-fn-list", el);
      function setScope(b) {
        FN.scope = b.getAttribute("data-scope");
        qa("[data-scope]", el).forEach(function (x) {
          x.classList.toggle("on", x === b);
        });
        FN.sel = 0;
        fnRender();
      }
      inp.addEventListener("input", function () {
        FN.sel = 0;
        fnRender();
      });
      inp.addEventListener("keydown", function (e) {
        var n = FN.items.length;
        if ((e.key === "ArrowDown" || e.key === "ArrowUp") && n) {
          e.preventDefault();
          FN.sel = (FN.sel + (e.key === "ArrowDown" ? 1 : -1) + n) % n;
          fnHi(true);
        } else if (e.key === "Enter") {
          e.preventDefault();
          fnEnter(e.ctrlKey || e.metaKey);
        } else if (e.key === "Tab") {
          e.preventDefault();
          var bs = qa("[data-scope]", el),
            cur = bs
              .map(function (b) {
                return b.getAttribute("data-scope");
              })
              .indexOf(FN.scope);
          setScope(bs[(cur + (e.shiftKey ? -1 : 1) + bs.length) % bs.length]);
        }
      });
      q(".wg-fn-back", el).addEventListener("click", fnClose);
      q(".wg-fn-refresh", el).addEventListener("click", function () {
        fnLoad(true);
        inp.focus();
      });
      q(".wg-fn-scopes", el).addEventListener("click", function (e) {
        var b = e.target.closest("[data-scope]");
        if (b) {
          setScope(b);
          inp.focus();
        }
      });
      list.addEventListener("click", function (e) {
        var row = e.target.closest("[data-i]"),
          it = row && FN.items[+row.getAttribute("data-i")];
        if (!it) return;
        if (it.type === "here") {
          e.preventDefault();
          fnHere(it);
        } else if (!e.target.closest("a")) {
          FN.sel = +row.getAttribute("data-i");
          fnEnter(e.ctrlKey || e.metaKey);
        }
      });
      list.addEventListener("mousemove", function (e) {
        var row = e.target.closest("[data-i]");
        if (row && +row.getAttribute("data-i") !== FN.sel) {
          FN.sel = +row.getAttribute("data-i");
          fnHi(false);
        }
      });
    }
    function goTo(url) {
      var a = d.createElement("a");
      a.setAttribute("href", url);
      d.body.appendChild(a);
      a.dispatchEvent(new MouseEvent("click", { bubbles: false, cancelable: true }));
    }
    function fnOpen(text) {
      if (W.BASE) {
        goTo(W.BASE + "/#cerca");
        return;
      }
      if (!FN.el) fnBuild();
      var inp = q(".wg-fn-input", FN.el);
      FN.el.classList.add("on");
      d.documentElement.classList.add("wg-fn-open");
      inp.value = text || "";
      FN.sel = 0;
      fnLoad(false);
      fnRender();
      setTimeout(function () {
        inp.focus();
        inp.select();
      }, 40);
    }
    function fnClose() {
      if (!FN.el) return;
      FN.el.classList.remove("on");
      d.documentElement.classList.remove("wg-fn-open");
    }
    function buildFastNav() {
      d.addEventListener("keydown", function (e) {
        var tag = (e.target && e.target.tagName) || "",
          typing = /input|textarea|select/i.test(tag) || (e.target && e.target.isContentEditable);
        var open = FN.el && FN.el.classList.contains("on");
        if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === "k" || e.key === "K")) {
          e.preventDefault();
          if (open) fnClose();
          else fnOpen();
        } else if (e.key === "/" && !typing && !open) {
          e.preventDefault();
          fnOpen();
        } else if (e.key === "Escape" && open) fnClose();
      });
      qa(".menuwrap form").forEach(function (f) {
        if (f.id === "loginForm" || q("input[type=password]", f)) return;
        var inp = q("input[type=search], input[name=keyword], input[name=q], input[type=text], input:not([type])", f);
        if (!inp || f.getAttribute("data-wg")) return;
        f.setAttribute("data-wg", "1");
        f.classList.add("wg-fn-trigger");
        inp.setAttribute("readonly", "readonly");
        inp.setAttribute("placeholder", "Cerca\u2026");
        inp.insertAdjacentHTML("afterend", '<kbd class="wg-fn-kbd">Ctrl K</kbd>');
        f.addEventListener("submit", function (e) {
          e.preventDefault();
          fnOpen();
        });
        inp.addEventListener("mousedown", function (e) {
          e.preventDefault();
          fnOpen();
        });
        inp.addEventListener("focus", function () {
          inp.blur();
          fnOpen();
        });
      });
      qa('a[href*="act=Search"]')
        .filter(function (a) {
          return (a.getAttribute("href") || "").indexOf("CODE") < 0;
        })
        .forEach(function (a) {
          a.addEventListener("click", function (e) {
            e.preventDefault();
            fnOpen();
          });
        });
      if (location.hash === "#cerca") {
        if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
        fnOpen();
      }
    }
    function buildGuestBar() {
      var f = d.getElementById("loginForm");
      if (!f || f.getAttribute("data-wg")) return;
      f.setAttribute("data-wg", "1");
      f.classList.add("wg-login");
      f.setAttribute("autocomplete", "on");
      var el = f.elements,
        u = el.UserName,
        p = el.PassWord,
        us = el.UserSafe;
      if (u) {
        if (/nick|mail/i.test(u.value)) u.value = "";
        ["onfocus", "onblur"].forEach(function (k) {
          u.removeAttribute(k);
        });
        u.setAttribute("placeholder", "Nome o email");
        u.setAttribute("autocomplete", "username");
        u.setAttribute("aria-label", "Nome o email");
        u.classList.add("wg-li-in");
      }
      if (p) {
        p.removeAttribute("onblur");
        p.style.display = "";
        p.setAttribute("placeholder", "Password");
        p.setAttribute("autocomplete", "current-password");
        p.setAttribute("aria-label", "Password");
        p.classList.add("wg-li-in");
      }
      if (el.PassSafe) el.PassSafe.remove();
      d.addEventListener(
        "submit",
        function (e) {
          if (e.target === f && us && u) us.value = u.value ? 1 : 0;
        },
        true,
      );
      var sub = q("input[type=submit]", f);
      if (sub) {
        sub.value = "Entra";
        sub.classList.add("wg-li-go");
      }
      var reg = q("a em", f);
      if (reg) {
        reg.parentNode.classList.add("wg-login-reg");
        reg.textContent = "Registrati";
      }
      qa(".login_with .btn-social:not(.login-dropdown) > span", f.parentNode).forEach(function (sp) {
        var img = q("img", sp),
          b = sp.parentNode;
        b.setAttribute("title", "Accedi con " + (b.getAttribute("data-service") || ""));
        if (img) sp.innerHTML = img.outerHTML;
      });
      var tg = q(".login_with .login-dropdown", f.parentNode);
      if (tg) {
        tg.setAttribute("title", "Altri modi per accedere");
        tg.innerHTML = svg("down", 12);
      }
      f.insertAdjacentHTML("beforebegin", '<span class="wg-guest-hi"><small>Benvenuto,</small><b>viandante</b></span>');
    }
    if (d.body.classList.contains("guest")) W.safe(buildGuestBar);
    W.safe(buildFastNav);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    if (W.alDone) return;
    W.alDone = true;
    var C = W.C || {},
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      AMP = W.AMP || "&";
    var BID = d.body.id;
    var AL = window.NR,
      VILL = AL.VILL,
      NUKE = AL.NUKE,
      NONE = AL.NONE,
      STATS = AL.STATS,
      fold = AL.fold,
      num = AL.num,
      prof = AL.prof,
      villageOf = AL.villageOf,
      villageByText = AL.villageByText,
      crest = AL.crest,
      ago = AL.ago,
      statVals = AL.statVals,
      radar = AL.radar,
      snum = AL.snum,
      sgn = AL.sgn;
    function store(k, v) {
      try {
        if (arguments.length > 1) localStorage.setItem(k, v);
        else return localStorage.getItem(k);
      } catch (e) {}
      return null;
    }
    function getDoc(url, ttl) {
      var key = "al-doc:" + url,
        now = Date.now(),
        hit = null;
      try {
        hit = JSON.parse(sessionStorage.getItem(key) || "null");
      } catch (e) {}
      if (hit && hit.t > now - (ttl || 9e4)) return Promise.resolve(new DOMParser().parseFromString(hit.h, "text/html"));
      return fetch(url, { credentials: "same-origin" })
        .then(W.decodePage)
        .then(function (html) {
          try {
            sessionStorage.setItem(key, JSON.stringify({ t: now, h: html }));
          } catch (e) {}
          return new DOMParser().parseFromString(html, "text/html");
        });
    }
    function rowInfo(li, place) {
      var web = q(".web a", li),
        zz = q(".zz", li);
      if (!web || !zz) return null;
      var whenEl = q(".when", zz),
        when = whenEl ? txt(whenEl) : "";
      if (!when) return null;
      var whoA = q(".who a", zz),
        whereA = q(".where a", zz),
        whenA = q(".when a", zz);
      var isTopic = /(^| )t[0-9]+/.test(li.className);
      var r = {
        title: isTopic ? txt(web) : whereA ? txt(whereA) : "",
        href: isTopic ? (whenA ? whenA.getAttribute("href") : web.getAttribute("href")) : whereA ? whereA.getAttribute("href") : "",
        place: isTopic ? place || "" : txt(web),
        who: whoA ? txt(whoA) : "",
        whoHref: whoA ? whoA.getAttribute("href") : "",
        when: when,
        t: W.parseWhen(when) || 0,
      };
      return r.href ? r : null;
    }
    function feedItem(r) {
      return (
        '<a class="al-fi" href="' +
        esc(r.href) +
        '">' +
        W.avatarBox({ who: r.who || "?", whoHref: r.whoHref || "" }) +
        '<span class="al-fi-txt"><b>' +
        esc(r.title || "Discussione") +
        "</b><small>" +
        (r.place ? esc(r.place) : "") +
        (r.place && r.who ? " · " : "") +
        (r.who ? "di " + esc(r.who) : "") +
        "</small></span><time>" +
        esc(ago(r.t)) +
        "</time></a>"
      );
    }
    function pool(v) {
      var s = String(v || ""),
        m = s.match(/([0-9]+)[^0-9]+([0-9]+)/);
      if (m) return { cur: +m[1], max: +m[2] };
      var n = num(s);
      return isNaN(n) ? null : { cur: n, max: 100 };
    }
    function fact(f) {
      return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>";
    }
    function natura(c) {
      return c.natura
        ? '<p class="al-nat">' +
            c.natura
              .split(/[,;\/]+/)
              .map(function (x) {
                x = x.trim();
                return x ? "<i>" + esc(x) + "</i>" : "";
              })
              .join("") +
            "</p>"
        : "";
    }
    function charName(c) {
      return c.nome || "";
    }
    function drawer() {
      if (d.body.classList.contains("guest") || q("#al-side")) return;
      var me = W.myId();
      if (!me) return;
      var side = d.createElement("aside");
      side.id = "al-side";
      side.className = "al-side";
      side.setAttribute("aria-label", "Portfolio");
      side.innerHTML =
        '<div class="al-side-head"><span>Portfolio</span><button type="button" class="al-side-x" aria-label="Chiudi">&times;</button></div><div class="al-side-body"><p class="al-muted">Caricamento…</p></div>';
      var tab = d.createElement("button");
      tab.type = "button";
      tab.id = "al-side-tab";
      tab.className = "al-side-tab";
      tab.setAttribute("aria-controls", "al-side");
      tab.innerHTML = '<span class="al-tab-k">\u2726</span><span class="al-tab-l">Portfolio</span>';
      d.body.appendChild(side);
      d.body.appendChild(tab);
      function set(open) {
        d.body.classList.toggle("al-side-open", open);
        tab.setAttribute("aria-expanded", String(open));
        store("al-side", open ? "1" : "0");
      }
      set(store("al-side") === "1");
      tab.addEventListener("click", function () {
        set(!d.body.classList.contains("al-side-open"));
      });
      q(".al-side-x", side).addEventListener("click", function () {
        set(false);
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && d.body.classList.contains("al-side-open")) set(false);
      });
      var done = function (c) {
        W.safe(function () {
          fillSide(side, tab, c || {});
        });
      };
      if (window.OLF_PG)
        W.safe(function () {
          window.OLF_PG.portfolio(side, tab);
        });
      else if (W.getChar)
        W.getChar(me).then(done, function () {
          done(null);
        });
      else done(null);
    }
    function fillSide(side, tab, c) {
      var body = q(".al-side-body", side),
        sheet = c.sheet;
      if (!sheet) {
        body.innerHTML =
          '<div class="al-me-pic al-me-empty-pic">' +
          crest(NONE, "al-crest-big") +
          "</div>" +
          '<div class="al-me-empty"><b>Nessun personaggio, ancora</b><p>Il tuo personaggio prende vita con la scheda: ritratto, specie, vocazione e Primaluce compariranno qui.</p>' +
          '<a class="al-btn al-btn-main" href="/?f=65123568">Crea la scheda</a></div>';
        return;
      }
      var v = villageOf(c) || NONE;
      side.style.setProperty("--vc", v.c);
      tab.style.setProperty("--vc", v.c);
      q(".al-tab-k", tab).textContent = v.kanji;
      var name = charName(c) || sheet.title || "Senza nome";
      var h =
        '<div class="al-me-pic">' +
        (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : '<span class="al-me-ph">' + esc(name.charAt(0)) + "</span>") +
        (v.name ? crest(v) : "") +
        "</div>";
      h += '<div class="al-me-name"><b>' + esc(name) + "</b><small>" + esc([c.alias, c.ruolo].filter(Boolean).join(" · ")) + "</small></div>";
      if (!sheet.ok) h += '<p class="al-me-wait">Scheda in attesa di approvazione</p>';
      var age = c.eta ? (/^[0-9]+$/.test(String(c.eta).trim()) ? String(c.eta).trim() + " anni" : c.eta) : "";
      var facts = [
        ["Specie", c.razza || (window.lunRace && window.lunRace(c) ? window.lunRace(c).n : "")],
        ["Vocazione", v.name || c.villaggio],
        ["Famiglia", c.casata],
        ["Grado", window.incYear ? window.incYear(c) : ""],
        ["Legame", c.stilem],
        ["Quartiere", c.natale],
        ["Età", age],
      ].filter(function (f) {
        return f[1];
      });
      if (facts.length) h += '<dl class="al-facts">' + facts.map(fact).join("") + "</dl>";
      var st = AL.statTiles(c, true);
      if (st) h += '<div class="al-me-sh">Primaluce</div>' + st;
      if (c.gadget) h += '<div class="al-me-sh">Equipaggiamento</div><p class="al-me-txt">' + esc(c.gadget) + "</p>";
      if (c.scuolam) h += '<div class="al-me-sh">Sfogo</div><p class="al-me-txt">' + esc(c.scuolam) + "</p>";
      if (c.citazione) h += '<blockquote class="al-me-q">' + esc(c.citazione) + "</blockquote>";
      h += '<div class="al-me-btns"><a class="al-btn" href="' + esc(sheet.href) + '">Apri la scheda</a></div>';
      body.innerHTML = h;
    }
    function home() {
      if (BID !== "board") return;
      var board = q("ul.board");
      if (!board) return;
      var summit = q("#al-summit");
      if (summit) {
        var cat = qa(".board > li.skin_tbl").filter(function (c) {
          return /quattro nazioni/.test(fold(txt(q(".mtitle", c))));
        })[0];
        if (cat) {
          cat.classList.add("al-realm");
          var hold = q(".mainbg", cat) || cat;
          hold.appendChild(summit);
        }
      }
      summitFeed();
      fitStage();
      registry();
    }
    var NAT = {};
    function nationRows(fid) {
      if (NAT[fid]) return NAT[fid];
      var v = null;
      VILL.forEach(function (x) {
        if (x.f === fid) v = x;
      });
      return (NAT[fid] = getDoc("/?f=" + fid, 18e4).then(function (doc) {
        var rows = [],
          seen = {};
        qa(".big_list > li", doc).forEach(function (li) {
          var r = rowInfo(li, v ? v.land : "");
          if (r) rows.push(r);
        });
        rows.sort(function (a, b) {
          return b.t - a.t;
        });
        return rows
          .filter(function (r) {
            if (seen[r.title + r.href]) return false;
            seen[r.title + r.href] = 1;
            return true;
          })
          .slice(0, 3);
      }));
    }
    function summitFeed() {
      qa("#al-summit .al-plate").forEach(function (p) {
        ["mouseenter", "focus"].forEach(function (ev) {
          p.addEventListener(ev, function () {
            setTimeout(function () {
              nationFeed(p.getAttribute("data-f"));
            }, 0);
          });
        });
      });
    }
    function nationFeed(fid) {
      var core = q("#al-summit .al-core");
      if (!core || !fid) return;
      var box = q(".al-core-feed", core);
      if (!box) {
        box = d.createElement("div");
        box.className = "al-core-feed";
        core.insertBefore(box, q(".al-core-foot", core));
      }
      box.setAttribute("data-f", fid);
      box.innerHTML = '<div class="al-cf-h">Ultime giocate</div><p class="al-muted">Caricamento…</p>';
      nationRows(fid)
        .then(function (rows) {
          if (box.getAttribute("data-f") !== fid || !box.isConnected) return;
          box.innerHTML =
            '<div class="al-cf-h">Ultime giocate</div>' +
            (rows.length ? rows.map(feedItem).join("") : '<p class="al-muted">Nessuna giocata ancora: la prima pagina di questa storia è tua.</p>');
          W.loadAvatars(box);
        })
        .catch(function () {});
    }
    function fitStage() {
      var st = q("#al-summit .al-stage");
      if (!st) return;
      function fit() {
        if (window.innerWidth <= 860) {
          st.style.zoom = "";
          return;
        }
        var w = st.parentNode.clientWidth;
        st.style.zoom = w && w < 1000 ? (w / 1000).toFixed(3) : "";
      }
      fit();
      window.addEventListener("resize", fit);
    }
    function avaLink(id, nick) {
      var href = prof(id);
      return '<a class="al-on" href="' + href + '" title="' + esc(nick) + '">' + W.avatarBox({ who: nick || "?", whoHref: href }) + "</a>";
    }
    function registry() {
      var st = q("ul.stats");
      if (!st || q("#al-registry")) return;
      var lis = qa(":scope > li", st),
        info = lis[1] || lis[0];
      var sec = d.createElement("section");
      sec.className = "al-registry";
      sec.id = "al-registry";
      sec.innerHTML =
        '<header class="al-sec-head"><span class="al-kick">Registro di Lunathion</span><h2 class="al-h2">Lo stato della citt&agrave;</h2></header>' +
        '<div class="al-reg-grid">' +
        '<div class="al-reg-col"></div>' +
        '<div class="al-reg-col"><h3 class="al-box-h">Personaggi per vocazione</h3><div class="al-pop"><p class="al-muted">Censimento in corso…</p></div></div>' +
        '<div class="al-reg-col"><h3 class="al-box-h">Gruppi</h3><div class="al-groups"><p class="al-muted">Caricamento…</p></div></div></div>';
      var old = q("section.wg-stats");
      if (old && old.parentNode) old.parentNode.insertBefore(sec, old);
      else st.parentNode.insertBefore(sec, st);
      W.loadAvatars(sec);
      var go = function () {
        W.safe(function () {
          census(q(".al-pop", sec));
          groups(q(".al-groups", sec));
        });
      };
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(
          function (es) {
            if (es[0].isIntersecting) {
              io.disconnect();
              go();
            }
          },
          { rootMargin: "300px" },
        );
        io.observe(sec);
      } else go();
    }
    function census(box) {
      if (!W.sheetIndex || !W.getChar) {
        box.innerHTML = "";
        return;
      }
      W.sheetIndex()
        .then(function (m) {
          var mids = Object.keys(m || {})
            .filter(function (k) {
              return m[k] && m[k].ok;
            })
            .slice(0, 80);
          return Promise.all(
            mids.map(function (mid) {
              return W.getChar(mid).catch(function () {
                return null;
              });
            }),
          );
        })
        .then(function (chars) {
          var counts = {},
            total = 0;
          chars.forEach(function (c) {
            var v = c && villageOf(c);
            if (!v) return;
            counts[v.k] = (counts[v.k] || 0) + 1;
            total++;
          });
          var list = VILL.slice(0, 5).concat(
            VILL.slice(5)
              .concat([NUKE])
              .filter(function (v) {
                return counts[v.k];
              }),
          );
          var max = Math.max.apply(
            null,
            list
              .map(function (v) {
                return counts[v.k] || 0;
              })
              .concat([1]),
          );
          box.innerHTML =
            list
              .map(function (v) {
                var n = counts[v.k] || 0;
                return (
                  '<div class="al-pop-row" style="--vc:' +
                  v.c +
                  '"><span class="al-pop-k">' +
                  glyphOf(v) +
                  '</span><span class="al-pop-name">' +
                  esc(v.name) +
                  '</span><span class="al-pop-bar"><i style="width:' +
                  ((n / max) * 100).toFixed(0) +
                  '%"></i></span><b>' +
                  n +
                  "</b></div>"
                );
              })
              .join("") +
            '<small class="al-muted al3-stat">' +
            (total ? "<b>" + total + "</b> personaggi con scheda approvata" : "Nessuna scheda approvata, per ora.") +
            "</small>";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Censimento non disponibile.</p>';
        });
    }
    function groups(box) {
      if (!W.memberIds || !W.apiUsers) {
        box.innerHTML = "";
        return;
      }
      W.memberIds()
        .then(function (ids) {
          return W.apiUsers(ids);
        })
        .then(function (users) {
          var map = {},
            order = [];
          (users || []).forEach(function (u) {
            if (+u.banned || (W.isHiddenUser && W.isHiddenUser(u.nickname))) return;
            var g = tcGroup(u, "Nuovi arrivati");
            if (!map[g]) {
              map[g] = { name: g, cls: (u.group && u.group["class"]) || "", users: [] };
              order.push(g);
            }
            map[g].users.push(u);
          });
          if (!order.length) {
            box.innerHTML = '<p class="al-muted">Nessun gruppo da mostrare.</p>';
            return;
          }
          box.innerHTML = order
            .map(function (g) {
              var x = map[g];
              return (
                '<div class="al-group"><div class="al-group-h"><b class="' +
                esc(x.cls) +
                '">' +
                esc(x.name) +
                "</b><span>" +
                x.users.length +
                "</span></div>" +
                '<div class="al-on-list">' +
                x.users
                  .slice(0, 12)
                  .map(function (u) {
                    return avaLink(u.id, u.nickname);
                  })
                  .join("") +
                "</div></div>"
              );
            })
            .join("");
          W.loadAvatars(box);
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Gruppi non disponibili.</p>';
        });
    }
    function partners() {
      if (q("#al-partners") || d.body.classList.contains("guest")) return;
      var list = (C.partners || []).filter(function (p) {
        return p && p.link;
      });
      var cells = list
        .map(function (p) {
          return (
            '<a class="al-pt" href="' +
            esc(p.link) +
            '" target="_blank" rel="noopener" title="' +
            esc(p.nome || "") +
            '">' +
            (p.banner
              ? '<img src="' + esc(p.banner) + '" alt="' + esc(p.nome || "Forum partner") + '" loading="lazy">'
              : "<span>" + esc(p.nome || p.link) + "</span>") +
            "</a>"
          );
        })
        .join("");
      for (var i = list.length; i < 6; i++) cells += '<a class="al-pt al-pt-empty" href="/?f=65097466"><span>Il tuo banner qui</span></a>';
      var sec = d.createElement("section");
      sec.id = "al-partners";
      sec.className = "al-partners";
      sec.innerHTML =
        '<div class="al-pt-head"><span class="al-kick">Alleanze</span><h3>Forum partner</h3><a href="/?f=65097466">Richiedi l’affiliazione</a></div><div class="al-pt-grid">' +
        cells +
        "</div>";
      var cont = q(".container");
      if (cont) cont.appendChild(sec);
      else d.body.appendChild(sec);
    }
    function tint() {
      if (BID !== "topic" && BID !== "forum") return;
      var v = villageByText(txt(q("ul.nav")) + " | " + d.title);
      if (v) {
        d.body.classList.add("al-tinted");
        d.documentElement.style.setProperty("--al-acc", v.c);
      }
      if (BID === "topic") {
        var mt = q(".topic table.mback .mtitle"),
          secs = qa("ul.nav a"),
          sec = secs.length > 1 ? txt(secs[secs.length - 1]) : "";
        if (mt) mt.setAttribute("data-k", v ? v.kanji : "\u2726");
        if (mt && !q(".al-topic-kick", mt))
          mt.insertAdjacentHTML(
            "afterbegin",
            '<div class="al-topic-kick">' + (v ? crest(v, "al-crest-topic") : "") + (sec ? "<span>" + esc(sec) + "</span>" : "") + "</div>",
          );
      } else if (v) {
        var head = q(".wg-sec-head");
        if (head && !q(".al-crest", head)) head.insertAdjacentHTML("afterbegin", crest(v, "al-crest-head"));
      }
    }
    var JUMPS = [
      ["f65097464", "La Soglia", "I"],
      ["f65123566", "Gli Archivi", "II"],
      ["f65123571", "Il Cuore", "III"],
      ["f65123574", "I Margini", "IV"],
      ["f65123580", "Oltre le Mura", "V"],
      ["f65123584", "Fuori dal Tempo", "VI"],
      ["f65123588", "Fuori gioco", "VII"],
      ["al-registry", "Registro di Lunathion", "\u2726"],
    ];
    function rail() {
      if (d.body.classList.contains("guest") || q("#al-rail")) return;
      var nav = d.createElement("nav");
      nav.id = "al-rail";
      nav.className = "al-rail";
      nav.setAttribute("aria-label", "Navigazione rapida");
      var h =
          '<a class="al-rail-btn al-rail-home" href="/" data-tip="Home" aria-label="Home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10 12 4l8 6v10H4zM9 20v-6h6v6"/></svg></a>',
        targets = [];
      if (BID === "board") {
        JUMPS.forEach(function (j) {
          var el = d.getElementById(j[0]);
          if (el && j[0].charAt(0) === "f") el = el.closest("li.skin_tbl");
          if (!el) return;
          targets.push(el);
          h +=
            '<button type="button" class="al-rail-btn al-rail-jump" data-i="' +
            (targets.length - 1) +
            '" data-tip="' +
            esc(j[1]) +
            '"><span>' +
            j[2] +
            "</span></button>";
        });
      }
      h +=
        '<button type="button" class="al-rail-btn al-rail-up" data-tip="Torna su"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button>';
      nav.innerHTML = h;
      d.body.appendChild(nav);
      nav.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest(".al-rail-btn") : null;
        if (!b) return;
        if (b.classList.contains("al-rail-up")) {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        if (b.classList.contains("al-rail-home")) return;
        var t = targets[+b.getAttribute("data-i")];
        /* le zone di gioco ora stanno nel carosello della Mezzaluna */
        if (t && t.classList.contains("lun-moved")) {
          var lw = q("[data-lun-world]");
          if (lw) {
            lw.dispatchEvent(new CustomEvent("lun-cat", { detail: t.id }));
            t = lw;
          }
        }
        if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
      });
      if (targets.length && "IntersectionObserver" in window) {
        var btns = qa(".al-rail-jump", nav);
        var io = new IntersectionObserver(
          function (es) {
            es.forEach(function (en) {
              var i = targets.indexOf(en.target);
              if (i > -1 && en.isIntersecting) {
                btns.forEach(function (x) {
                  x.classList.remove("is-on");
                });
                btns[i].classList.add("is-on");
              }
            });
          },
          { rootMargin: "-45% 0px -50% 0px" },
        );
        targets.forEach(function (t) {
          io.observe(t);
        });
      }
    }
    var CAST = 0;
    function cast() {
      if (q("#al-cast")) return;
      var a = d.createElement("aside");
      a.id = "al-cast";
      a.className = "al-cast";
      a.setAttribute("aria-label", "I personaggi di Lunathion");
      a.innerHTML =
        '<div class="al-side-head"><span>I personaggi di Lunathion</span><button type="button" class="al-side-x" aria-label="Chiudi">&times;</button></div><div class="al-cast-body"><p class="al-muted">Caricamento…</p></div>';
      d.body.appendChild(a);
      q(".al-side-x", a).addEventListener("click", function () {
        castToggle(false);
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && d.body.classList.contains("al-cast-open")) castToggle(false);
      });
      if (store("al-cast") === "1") castToggle(true);
    }
    function castToggle(open) {
      if (typeof open !== "boolean") open = !d.body.classList.contains("al-cast-open");
      d.body.classList.toggle("al-cast-open", open);
      store("al-cast", open ? "1" : "0");
      var b = q("#al-rail .al-rail-cast");
      if (b) b.classList.toggle("is-on", open);
      if (open && !CAST) {
        CAST = 1;
        fillCast(q("#al-cast .al-cast-body"));
      }
    }
    function fillCast(box) {
      if (!W.sheetIndex || !W.getChar) {
        box.innerHTML = "";
        return;
      }
      W.sheetIndex()
        .then(function (m) {
          var list = Object.keys(m || {})
            .map(function (k) {
              return m[k];
            })
            .filter(function (x) {
              return x && x.ok;
            });
          return Promise.all(
            list.map(function (x) {
              return W.getChar(x.mid).then(
                function (c) {
                  return { x: x, c: c || {} };
                },
                function () {
                  return { x: x, c: {} };
                },
              );
            }),
          );
        })
        .then(function (rows) {
          if (!rows.length) {
            box.innerHTML = '<p class="al-muted al-cast-empty">Nessuna scheda approvata, per ora.</p>';
            return;
          }
          var nm = function (r) {
            return charName(r.c) || r.x.title || "";
          };
          rows.sort(function (a, b) {
            return nm(a).localeCompare(nm(b));
          });
          var fame = rows.filter(function (r) {
              return r.x.fame;
            }),
            rest = rows.filter(function (r) {
              return !r.x.fame;
            });
          var item = function (r, big) {
            var c = r.c,
              v = villageOf(c) || NONE,
              name = nm(r);
            return (
              '<a class="al-ci' +
              (big ? " al-ci-fame" : "") +
              '" href="' +
              esc(r.x.href) +
              '" style="--vc:' +
              v.c +
              '"><span class="al-ci-pic">' +
              (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(name.charAt(0)) + "</i>") +
              "</span>" +
              '<span class="al-ci-txt"><b>' +
              esc(name) +
              "</b><small>" +
              [v.name, c.ruolo].filter(Boolean).map(esc).join(" · ") +
              "</small>" +
              (c.nick ? "<em>Interpretato da " + esc(c.nick) + "</em>" : "") +
              "</span>" +
              (v.name ? crest(v, "al-crest-sm") : "") +
              "</a>"
            );
          };
          box.innerHTML =
            (fame.length
              ? '<h3 class="al-box-h">Muro della fama</h3><div class="al-cast-fame">' +
                fame
                  .map(function (r) {
                    return item(r, true);
                  })
                  .join("") +
                "</div>"
              : "") +
            '<h3 class="al-box-h">Personaggi attivi <span class="al-cast-n">' +
            rest.length +
            '</span></h3><div class="al-cast-list">' +
            (rest.length
              ? rest
                  .map(function (r) {
                    return item(r);
                  })
                  .join("")
              : '<p class="al-muted">Tutti i personaggi attivi sono nel Muro della fama.</p>') +
            "</div>";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Elenco non disponibile.</p>';
        });
    }
    function userIco() {
      var a = q(".wg-topbar ul.left > li:first-child > a");
      if (!a || q(".al-user-ico", a)) return;
      a.insertAdjacentHTML(
        "afterbegin",
        '<span class="wg-ico al-user-ico"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>',
      );
      a.setAttribute("title", "Il mio account");
    }
    function boot() {
      [userIco, drawer, home, tint, partners, rail].forEach(function (fn) {
        W.safe(fn);
      });
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    var C = W.C,
      d = document,
      q = W.q,
      qa = W.qa,
      txt = W.txt,
      esc = W.esc,
      svg = W.svg,
      store = W.store,
      isUrl = W.isUrl,
      AMP = W.AMP;
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "");
    }
    function catName(id) {
      var h = id ? q("#" + id + " .mtitle") : null;
      return h ? h.getAttribute("data-ghost") || txt(h) : "";
    }
    function isGame(r) {
      var n = fold(catName(r.cat));
      return (
        !!n &&
        (C.gameCategories || []).some(function (g) {
          return fold(g) === n;
        })
      );
    }
    function tagRows(ol) {
      var me = W.myId ? W.myId() : "",
        fresh = false;
      qa(":scope > li", ol).forEach(function (li) {
        if (li.getAttribute("data-wg")) return;
        li.setAttribute("data-wg", "1");
        fresh = true;
        Array.from(li.childNodes).forEach(function (n) {
          if (n.nodeType === 3 && !n.nodeValue.trim()) n.remove();
        });
        var nick = q(".nickname", li),
          mid = nick ? (nick.className.match(/user(\d+)/) || [])[1] || "" : "";
        li.classList.add("wg-tm");
        if (mid && mid === me) li.classList.add("wg-tm-me");
        li.insertAdjacentHTML(
          "afterbegin",
          '<span class="wg-ava"' +
            (nick ? ' data-user="' + esc(nick.getAttribute("href") || "") + '"' : "") +
            ">" +
            esc((txt(nick) || "?").charAt(0)) +
            "</span>",
        );
      });
      if (fresh && C.avatars && W.loadAvatars) W.loadAvatars(ol);
    }
    function buildHub() {
      var hub = q(".wg-hub");
      if (!hub || hub.getAttribute("data-wg")) return;
      hub.setAttribute("data-wg", "1");
      /* la tagboard vive solo nel telefono (?olf=falo): in homepage "Ultime attivita'" mostra forum e giocate */
      var inPhone = /[?&]olf=falo(&|$)/.test(location.search),
        tabs = (inPhone ? [["tag", "tag", "Tagboard"]] : []).concat([
          ["forum", "chat", "Forum"],
          ["gdr", "sword", "GDR"],
        ]),
        cur = store("wg-hub");
      if (
        !tabs.some(function (t) {
          return t[0] === cur;
        })
      )
        cur = inPhone ? "tag" : "forum";
      hub.innerHTML =
        '<div class="wg-hub-tabs" role="tablist">' +
        tabs
          .map(function (t) {
            return '<button type="button" role="tab" data-hub="' + t[0] + '">' + svg(t[1], 13) + "<span>" + t[2] + "</span></button>";
          })
          .join("") +
        "</div>" +
        tabs
          .map(function (t) {
            return (
              '<div class="wg-hub-pane" data-pane="' +
              t[0] +
              '">' +
              (t[0] === "tag" ? '<p class="wg-recent-empty">La tagboard non &egrave; attiva.</p>' : '<div class="wg-recent-list"></div>') +
              "</div>"
            );
          })
          .join("");
      function show(k) {
        cur = k;
        store("wg-hub", k);
        qa("[data-hub]", hub).forEach(function (b) {
          var on = b.getAttribute("data-hub") === k;
          b.classList.toggle("on", on);
          b.setAttribute("aria-selected", String(on));
        });
        qa(".wg-hub-pane", hub).forEach(function (p) {
          p.classList.toggle("on", p.getAttribute("data-pane") === k);
        });
      }
      hub.addEventListener("click", function (e) {
        var b = e.target.closest("[data-hub]");
        if (b) show(b.getAttribute("data-hub"));
      });
      var tb = q(".container > div.tag") || q("div.tag");
      if (tb && !inPhone) {
        tb.style.display = "none";
        tb = null;
      }
      show(!tb && cur === "tag" ? "forum" : cur);
      if (tb) {
        var pane = q('[data-pane="tag"]', hub);
        pane.innerHTML = "";
        pane.classList.add("is-tag");
        pane.appendChild(tb);
        var ta = q("textarea", tb);
        if (ta) ta.setAttribute("placeholder", "Scrivi un messaggio\u2026");
        var ol = q("#tagObject", tb);
        if (ol) {
          tagRows(ol);
          new MutationObserver(function () {
            tagRows(ol);
          }).observe(ol, { childList: true });
        }
      }
      (W.after = W.after || []).push(function () {
        W.renderRecent(
          q('[data-pane="forum"] .wg-recent-list', hub),
          function (r) {
            return !isGame(r);
          },
          6,
        );
        W.renderRecent(q('[data-pane="gdr"] .wg-recent-list', hub), isGame, 6);
      });
    }
    function markGameCats() {
      qa(".board > li.skin_tbl").forEach(function (c) {
        var n = fold(txt(q(".mtitle", c)));
        if (
          n &&
          (C.gameCategories || []).some(function (g) {
            return fold(g) === n;
          })
        )
          c.classList.add("wg-cat-game");
      });
    }
    if (d.body.id === "board") {
      W.safe(markGameCats);
      W.safe(buildHub);
    }
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function () {
  function run(W) {
    if (W.al3HomeDone || document.body.id !== "board") return;
    W.al3HomeDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      AMP = W.AMP || "&";
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var AL = window.NR,
      VILL = AL.VILL,
      fold = AL.fold,
      villageOf = AL.villageOf,
      ago = AL.ago,
      prof = AL.prof;
    function chars() {
      return P(W.sheetIndex()).then(function (idx) {
        var ents = Object.keys(idx || {})
          .map(function (k) {
            return idx[k];
          })
          .filter(function (e) {
            return e && e.ok;
          });
        return Promise.all(
          ents.map(function (e) {
            return P(W.getChar(e.mid))
              .then(function (c) {
                return { e: e, c: c };
              })
              .catch(function () {
                return { e: e, c: null };
              });
          }),
        );
      });
    }
    function summit() {
      var sm = one(".al-summit");
      if (!sm || sm.classList.contains("al3-sm")) return;
      sm.classList.add("al3-sm");
      var core = one(".al-core", sm),
        stage = one(".al-stage", sm),
        S = C.sections || {},
        st = {};
      all(".al-plate", sm).forEach(function (a) {
        var m = (a.getAttribute("href") || "").match(/f=([0-9]+)/),
          fid = m ? m[1] : "",
          img = (S["f" + fid] || {}).img || "";
        var row = d.getElementById("f" + fid),
          when = row ? tx(one(".zz .when", row)) : "";
        st[fid] = { n: 0, g: row ? parseInt(tx(one(".topics em", row)), 10) || 0 : 0, t: when ? W.parseWhen(when) || 0 : 0, a: a };
        if (img) a.insertAdjacentHTML("afterbegin", '<span class="al3-pl-img" style="--pimg:url(' + esc(img) + ')"></span>');
        a.insertAdjacentHTML("beforeend", '<span class="al3-pl-st"><i data-k="n">0</i> personaggi · <i>' + st[fid].g + "</i> discussioni</span>");
        a.addEventListener("mouseenter", function () {
          if (core && img) {
            core.style.setProperty("--cimg", "url(" + img + ")");
            core.classList.add("al3-core-img");
          }
        });
      });
      if (stage && core)
        stage.addEventListener("mouseleave", function () {
          core.classList.remove("al3-core-img");
        });
      var tot = d.createElement("div");
      tot.className = "al3-sm-tot";
      sm.appendChild(tot);
      chars()
        .then(function (list) {
          list.forEach(function (x) {
            var v = villageOf(x.c);
            if (v && st[v.f]) st[v.f].n++;
          });
          var n = 0,
            g = 0,
            last = 0;
          Object.keys(st).forEach(function (k) {
            var s = st[k],
              i = one("[data-k=n]", s.a);
            if (i) i.textContent = s.n;
            n += s.n;
            g += s.g;
            last = Math.max(last, s.t);
          });
          tot.innerHTML =
            "<div><b>" +
            n +
            "</b><span>Personaggi delle Quattro Nazioni</span></div><div><b>" +
            g +
            "</b><span>Discussioni aperte</span></div><div><b>" +
            (last ? ago(last) : "-") +
            "</b><span>Ultima attività</span></div>";
        })
        .catch(function () {});
    }
    function alRecent() {
      return new Promise(function (res) {
        var n = 0;
        (function k() {
          if (Array.isArray(W.recent)) return res(W.recent);
          if (++n > 25) return res([]);
          setTimeout(k, 200);
        })();
      });
    }
    function registry() {
      var col = one(".al-registry .al-reg-col");
      if (!col || col.classList.contains("al3-rc")) return;
      col.classList.add("al3-rc");
      col.innerHTML =
        '<div class="al-day al3-hide"></div><h3 class="al-box-h">Visti di recente</h3><div class="al3-seen"><p class="al-muted">Caricamento…</p></div><p class="al3-seen-c"></p><div class="al3-newest"></div>';
      var box = one(".al3-seen", col),
        cnt = one(".al3-seen-c", col),
        nw = one(".al3-newest", col);
      Promise.all([
        P(W.memberIds()).then(function (ids) {
          return P(W.apiUsers(ids));
        }),
        P(W.active24()).catch(function () {
          return {};
        }),
        alRecent(),
      ])
        .then(function (r) {
          var users = Array.isArray(r[0]) ? r[0] : [],
            act = r[1] || {},
            on = {},
            seen = {},
            now = Date.now(),
            list = [],
            me = String(W.myId() || "");
          (act.list || []).forEach(function (u) {
            on[String(u.id)] = 1;
          });
          (r[2] || []).forEach(function (x) {
            var m = String(x.whoHref || "").match(/MID=([0-9]+)/);
            if (m && x.t > (seen[m[1]] || 0)) seen[m[1]] = x.t;
          });
          users.forEach(function (u) {
            var id = String(u.id),
              t = Date.parse(u.lastActivity || u.lastVisit || "");
            if (isNaN(t)) t = on[id] ? now : 0;
            if (id === me) t = now;
            if (seen[id] > t) t = seen[id];
            if (t && now - t <= 2592e6 && !(W.isHiddenUser && W.isHiddenUser(u.nickname))) list.push({ u: u, t: t });
          });
          list.sort(function (a, b) {
            return b.t - a.t;
          });
          box.innerHTML = list.length
            ? list
                .map(function (x) {
                  var u = x.u;
                  return (
                    '<a class="al3-seen-u" href="' +
                    prof(u.id) +
                    '" title="' +
                    esc(u.nickname) +
                    '"><span class="al3-seen-av">' +
                    (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : "") +
                    "</span><b>" +
                    esc(u.nickname) +
                    "</b><small>" +
                    (now - x.t < 864e5 ? "oggi" : ago(x.t)) +
                    "</small></a>"
                  );
                })
                .join("")
            : '<p class="al-muted">Nessuno negli ultimi 30 giorni.</p>';
          cnt.innerHTML = "<b>" + list.length + "</b>" + (list.length === 1 ? " persona" : " persone") + " negli ultimi 30 giorni";
        })
        .catch(function () {
          box.innerHTML = '<p class="al-muted">Non disponibile.</p>';
        });
      chars()
        .then(function (list) {
          var best = null;
          list.forEach(function (x) {
            var n = x.e && x.e.n != null ? x.e.n : 1e9;
            if (!best || n < best.n) best = { n: n, x: x };
          });
          return best ? best.x : null;
        })
        .then(function (x) {
          if (!x || !x.c) return;
          var c = x.c,
            v = villageOf(c) || { c: "var(--gold)", name: "", kanji: "\u2726" };
          nw.style.setProperty("--vc", v.c);
          nw.innerHTML =
            '<span class="al3-nw-k"><svg class="al3-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.1 1.2 6-5.4-3.1-5.4 3.1 1.2-6L3.3 9.3l6.1-.7z"/></svg>Ultimo personaggio</span>' +
            '<a class="al3-nw" href="' +
            esc(x.e.href) +
            '"><span class="al3-nw-pic">' +
            (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") +
            '<span class="al-crest" style="--vc:' +
            v.c +
            '"><i>' +
            glyphOf(v) +
            "</i></span></span>" +
            '<span class="al3-nw-id"><b>' +
            esc(c.nome || x.e.title) +
            "</b><em>" +
            esc([c.ruolo, v.name].filter(Boolean).join(" · ")) +
            "</em><small>Interpretato da " +
            esc(c.nick || "") +
            "</small></span></a>";
        })
        .catch(function () {});
    }
    function boot() {
      setTimeout(function () {
        [summit, registry].forEach(function (fn) {
          W.safe(fn);
        });
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
/* ===== OLTRE LA FOSCHIA - TOCCA A TE: turni nelle giocate ===== */
(function () {
  function run(W) {
    if (W.alTurnsDone) return;
    W.alTurnsDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc,
      BID = d.body.id,
      AL = window.NR || {};
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function el(t, c, h) {
      var e = d.createElement(t);
      if (c) e.className = c;
      if (h != null) e.innerHTML = h;
      return e;
    }
    function P(v) {
      return Promise.resolve(v);
    }
    function ago(t) {
      return t && AL.ago ? AL.ago(t) : "";
    }
    var ME = String((W.myId && W.myId()) || "");
    if (!ME) return;
    var TURNS = (C.turnSections || []).map(String),
      WIN = 12,
      KEEP = 30,
      MAXT = 60,
      TTL = 6e5,
      KEY = "al-turns1:" + ME,
      SKIP = (C.turnSkip || []).map(String);
    var ICO =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12M6 21h12M7 3c0 5 10 6 10 9s-10 4-10 9M17 3c0 5-10 6-10 9s10 4 10 9"/></svg>';
    function isGame(f) {
      return TURNS.indexOf(String(f)) > -1;
    }
    function param(h, k) {
      var m = String(h || "").match(new RegExp("[?&;]" + k + "=([0-9]+)"));
      return m ? m[1] : "";
    }
    function when(s) {
      return W.parseWhen(String(s || "").replace(/^\s*inviato il\s*/i, "")) || 0;
    }
    function load() {
      var o = null;
      try {
        o = JSON.parse(localStorage.getItem(KEY) || "null");
      } catch (e) {}
      return o && o.x ? o : { t: 0, x: {} };
    }
    function save(o) {
      try {
        Object.keys(o.x)
          .sort(function (a, b) {
            return (o.x[b].lt || 0) - (o.x[a].lt || 0);
          })
          .slice(MAXT)
          .forEach(function (k) {
            delete o.x[k];
          });
        localStorage.setItem(KEY, JSON.stringify(o));
      } catch (e) {}
    }
    function merge(a, b) {
      var by = {};
      (a || []).concat(b || []).forEach(function (x) {
        if (x && x[2]) by[x[2]] = x;
      });
      return Object.keys(by)
        .map(function (k) {
          return by[k];
        })
        .sort(function (x, y) {
          return +x[2] - +y[2];
        });
    }
    /* Il turno: tra chi ha scritto negli ultimi messaggi, tocca a chi aspetta da più tempo. */
    function turnOf(seq) {
      var w = seq
          .filter(function (x) {
            return SKIP.indexOf(String(x[0])) < 0;
          })
          .slice(-WIN),
        last = {};
      w.forEach(function (x, i) {
        last[x[0]] = i;
      });
      var order = Object.keys(last).sort(function (a, b) {
        return last[a] - last[b];
      });
      return { order: order, next: order.length > 1 ? order[0] : "", lw: w.length ? w[w.length - 1][0] : "", solo: order.length < 2 };
    }
    function state(x) {
      var seq = (x.p || []).slice(),
        lp = seq[seq.length - 1],
        t;
      if (!seq.length) {
        t = { order: x.lw ? [x.lw] : [], next: x.lw && x.lw !== ME ? ME : "", lw: x.lw, solo: false, exact: false };
      } else {
        var extra = x.n != null && x.pc != null ? x.n - x.pc : (x.lt || 0) > lp[1] ? 2 : 0;
        if (extra > 0 && x.lw) seq.push([x.lw, x.lt, ""]);
        t = turnOf(seq);
        t.exact = extra < 2;
      }
      t.lt = Math.max(x.lt || 0, lp ? lp[1] : 0);
      t.mine = !!t.next && t.next === ME;
      return t;
    }
    function shown(x) {
      return x.me && isGame(x.f) && (!x.hide || (x.lt || 0) > x.hide);
    }
    function nameOf(mid) {
      var h = W.store("olf-char1:" + mid),
        c = h && h.c;
      return c ? c.nome || c.nick || "" : "";
    }
    /* ----- dentro la discussione ----- */
    function topicPage() {
      var tp = one(".topic"),
        tid = param(location.search, "t");
      if (!tp || !tid) return;
      var navs = all(".nav a"),
        fid = "";
      navs.forEach(function (a) {
        var f = param(a.getAttribute("href"), "f");
        if (f) fid = f;
      });
      if (!isGame(fid)) return;
      var posts = all("li.post", tp)
        .map(function (li) {
          var m = li.className.match(/box_m([0-9]+)/),
            pid = (li.id || "").replace(/\D/g, ""),
            w = one(".when", li) || one(".al3-pbar-l", li);
          return m && pid ? [m[1], when(tx(w)), pid] : null;
        })
        .filter(Boolean);
      if (!posts.length) return;
      var cur = +(param(location.search, "st") || 0),
        max = cur;
      all('a[href*="st="]').forEach(function (a) {
        var h = a.getAttribute("href") || "";
        if (param(h, "t") !== tid) return;
        var s = +param(h, "st");
        if (s > max) max = s;
      });
      var isLast = max <= cur;
      var o = load(),
        x = o.x[tid] || {},
        seq = merge(x.p, posts);
      if (
        x.me ||
        seq.some(function (q) {
          return q[0] === ME;
        })
      ) {
        var sn = tx(navs[navs.length - 1]),
          ti = d.title;
        if (sn && ti.slice(-(sn.length + 3)) === " - " + sn) ti = ti.slice(0, -(sn.length + 3));
        x.me = 1;
        x.ti = ti;
        x.f = fid;
        x.sn = sn;
        x.p = seq.slice(-KEEP);
        if (isLast) {
          var lp = seq[seq.length - 1];
          x.lw = lp[0];
          x.lt = lp[1];
          x.n = cur + posts.length - 1;
          x.pc = x.n;
        }
        o.x[tid] = x;
        save(o);
      }
      if (!isLast) return;
      var t = turnOf(seq);
      if (t.solo) return;
      bar(tp, t);
      qr(t);
    }
    function who(mid) {
      return P(W.getChar(mid))
        .then(function (c) {
          c = c || {};
          return { name: c.nome || c.nick || "", pic: c.nome ? c.ritratto : c.ava };
        })
        .catch(function () {
          return { name: "", pic: "" };
        });
    }
    function bar(tp, t) {
      if (one(".al-tt-bar", tp)) return;
      var mine = t.next === ME,
        box = el("section", "al-tt-bar" + (mine ? " is-me" : ""));
      box.innerHTML =
        '<span class="al-tt-k">' +
        ICO +
        'Turno</span><p class="al-tt-now">' +
        (mine ? '<b>Tocca a te!</b><a class="al-tt-go" href="#newReply">Rispondi</a>' : 'Tocca a <b data-mid="' + esc(t.next) + '">…</b>') +
        '</p><ol class="al-tt-ord" aria-label="Ordine dei turni"></ol>';
      var ol = one(".al-tt-ord", box);
      t.order.forEach(function (mid, i) {
        var li = el("li", i === 0 ? "is-next" : "", "<i>" + (i + 1) + "</i><span>…</span>");
        ol.appendChild(li);
        who(mid).then(function (w) {
          one("span", li).textContent = w.name || "?";
          if (w.pic) one("i", li).innerHTML = '<img src="' + esc(w.pic) + '" alt="">';
        });
      });
      if (!mine)
        who(t.next).then(function (w) {
          var b = one("b[data-mid]", box);
          if (b) b.textContent = w.name || "?";
        });
      var list = one("ol.List", tp);
      if (list && list.parentNode) list.parentNode.insertBefore(box, list);
      else tp.insertBefore(box, tp.firstChild);
      var go = one(".al-tt-go", box);
      if (go)
        go.addEventListener("click", function (e) {
          var f = d.getElementById("newReply");
          if (!f) return;
          e.preventDefault();
          f.scrollIntoView({ behavior: "smooth", block: "start" });
          var ta = one("textarea", f);
          if (ta)
            setTimeout(function () {
              ta.focus();
            }, 400);
        });
    }
    function qr(t) {
      var f = d.getElementById("newReply"),
        h = f && one(".mtitle", f);
      if (!h || one(".al-tt-qr", h)) return;
      var mine = t.next === ME,
        s = el("span", "al-tt-qr" + (mine ? " is-me" : ""), mine ? "È il tuo turno" : "Tocca a <b>…</b>");
      h.appendChild(s);
      if (!mine)
        who(t.next).then(function (w) {
          one("b", s).textContent = w.name || "?";
        });
    }
    /* ----- elenchi delle sezioni (anche quelli scaricati) ----- */
    function rows(doc, o, fid, sn) {
      var ch = false;
      all(".big_list > li", doc).forEach(function (li) {
        var t = (li.className.match(/\bt(\d+)\b/) || [])[1];
        if (!t) return;
        var st = (li.className.match(/\bm(\d+)\b/) || [])[1],
          x = o.x[t],
          wa = one(".zz .who a", li) || one('.zz a[class*="user"]', li),
          lw = wa ? (wa.className.match(/user(\d+)/) || [])[1] || param(wa.getAttribute("href"), "MID") : "",
          lt = when(tx(one(".zz .when", li))),
          n = +(tx(one(".replies", li)).replace(/\D/g, "") || 0);
        if (!x) {
          if (st !== ME && lw !== ME) return;
          x = o.x[t] = { me: 1, p: [] };
          ch = true;
        }
        x.ti = tx(one(".web a", li)) || x.ti;
        x.f = fid;
        if (sn) x.sn = sn;
        if (x.n == null || n > x.n || lt > (x.lt || 0)) {
          if (n !== x.n || lw !== x.lw) ch = true;
          x.n = n;
          if (lw) x.lw = lw;
          if (lt) x.lt = lt;
        }
      });
      return ch;
    }
    function forumPage() {
      var fid = param(location.search, "f");
      if (!isGame(fid)) return;
      var o = load();
      if (rows(d, o, fid, d.title.split(" - ")[0])) save(o);
    }
    function homePage() {
      var o = load(),
        ch = false;
      (W.recent || []).forEach(function (r) {
        var t = param(r.href, "t"),
          f = param(r.secHref, "f"),
          lw = param(r.whoHref, "MID"),
          lt = when(r.when),
          x = o.x[t];
        if (!t || !isGame(f)) return;
        if (!x) {
          if (lw !== ME) return;
          x = o.x[t] = { me: 1, p: [], ti: r.topic, f: f, sn: r.sec };
          ch = true;
        }
        if (lt > (x.lt || 0)) {
          x.lt = lt;
          x.lw = lw;
          ch = true;
        }
      });
      if (ch) save(o);
    }
    var busy = false;
    function refresh(force) {
      var o = load();
      if (busy || (!force && o.t > Date.now() - TTL) || (force && o.t > Date.now() - 6e4)) return P(false);
      busy = true;
      var fids = [];
      Object.keys(o.x).forEach(function (k) {
        var x = o.x[k];
        if (shown(x) && (!x.lt || x.lt > Date.now() - 2592e6) && fids.indexOf(x.f) < 0) fids.push(x.f);
      });
      return Promise.all(
        fids.slice(0, 4).map(function (f) {
          return fetch("/?f=" + f, { credentials: "same-origin" })
            .then(W.decodePage)
            .then(function (html) {
              var doc = new DOMParser().parseFromString(html, "text/html");
              rows(doc, o, f, doc.title.split(" - ")[0]);
            })
            .catch(function () {});
        }),
      ).then(function () {
        o.t = Date.now();
        save(o);
        busy = false;
        return true;
      });
    }
    /* ----- pulsante e pannello nella barra in alto ----- */
    var btn = null,
      pop = null;
    function counts() {
      var o = load(),
        n = 0;
      Object.keys(o.x).forEach(function (k) {
        var x = o.x[k];
        if (shown(x) && state(x).mine) n++;
      });
      return n;
    }
    function badge() {
      if (!btn) return;
      var n = counts(),
        em = one("em", btn);
      if (!n) {
        if (em) em.parentNode.removeChild(em);
        btn.classList.remove("is-on");
        return;
      }
      if (!em) {
        em = d.createElement("em");
        btn.appendChild(em);
      }
      em.textContent = n;
      btn.classList.add("is-on");
    }
    function topbar() {
      var labels = all(".wg-topbar a.wg-navlink"),
        ref = null;
      labels.forEach(function (a) {
        if (/notifich/i.test(tx(one(".wg-nav-label", a))) && !ref) ref = a.closest("li") || a;
      });
      if (!ref || one(".al-tt-btn")) return;
      var li = d.createElement(ref.tagName === "LI" ? "li" : "span");
      li.className = (ref.tagName === "LI" ? "menu " : "") + "al-tt-li";
      li.innerHTML =
        '<a class="wg-navlink al-tt-btn" href="#" title="Tocca a te" aria-label="Tocca a te" aria-haspopup="true" aria-expanded="false"><span class="wg-ico">' +
        ICO +
        '</span><span class="wg-nav-label">Tocca a te</span></a>';
      ref.parentNode.insertBefore(li, ref);
      btn = one("a", li);
      badge();
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      });
      d.addEventListener("click", function (e) {
        if (pop && !pop.hidden && !pop.contains(e.target) && !btn.contains(e.target)) close();
      });
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && pop && !pop.hidden) close();
      });
    }
    function place() {
      var r = btn.getBoundingClientRect();
      pop.style.top = Math.round(r.bottom + 8) + "px";
      pop.style.right = Math.max(8, Math.round(window.innerWidth - r.right - 60)) + "px";
    }
    function close() {
      if (!pop) return;
      pop.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }
    function toggle() {
      if (pop && !pop.hidden) return close();
      if (!pop) {
        pop = el("div", "al-tt-pop");
        pop.setAttribute("role", "dialog");
        pop.setAttribute("aria-label", "Tocca a te");
        d.body.appendChild(pop);
        pop.addEventListener("click", onPop);
      }
      pop.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      place();
      render(false);
      refresh(false).then(function (ch) {
        if (ch && !pop.hidden) render(false);
        badge();
      });
    }
    function onPop(e) {
      var x = e.target.closest("[data-hide]"),
        r = e.target.closest(".al-tt-rf");
      if (x) {
        e.preventDefault();
        var o = load(),
          k = x.getAttribute("data-hide");
        if (o.x[k]) {
          o.x[k].hide = o.x[k].lt || Date.now();
          save(o);
        }
        render(false);
        badge();
      }
      if (r) {
        e.preventDefault();
        render(true);
        refresh(true).then(function () {
          render(false);
          badge();
        });
      }
    }
    function render(loading) {
      var o = load(),
        items = Object.keys(o.x)
          .filter(function (k) {
            return shown(o.x[k]);
          })
          .map(function (k) {
            return { k: k, x: o.x[k], s: state(o.x[k]) };
          })
          .sort(function (a, b) {
            return b.s.mine - a.s.mine || (b.s.lt || 0) - (a.s.lt || 0);
          }),
        need = [];
      function item(it) {
        var x = it.x,
          s = it.s,
          label;
        if (s.mine) label = s.exact ? "Tocca a te" : "Forse tocca a te";
        else if (s.next) {
          label = 'Tocca a <span data-mid="' + esc(s.next) + '">' + esc(nameOf(s.next) || "…") + "</span>";
          if (!nameOf(s.next)) need.push(s.next);
        } else label = "In attesa";
        return (
          '<div class="al-tt-row"><a class="al-tt-it' +
          (s.mine ? " is-me" : "") +
          '" href="/?t=' +
          esc(it.k) +
          '#newpost"><span class="al-tt-txt"><b>' +
          esc(x.ti || "Giocata") +
          "</b><small>" +
          esc([x.sn, s.lt ? ago(s.lt) : ""].filter(Boolean).join(" · ")) +
          '</small></span><em class="al-tt-st">' +
          label +
          '</em></a><button type="button" class="al-tt-x" data-hide="' +
          esc(it.k) +
          '" title="Togli dalla lista finché qualcuno non risponde" aria-label="Togli dalla lista">×</button></div>'
        );
      }
      var mine = items.filter(function (i) {
          return i.s.mine;
        }),
        wait = items.filter(function (i) {
          return !i.s.mine;
        });
      var h =
        '<header class="al-tt-head"><h3>Tocca a te</h3><small>' +
        (loading ? "Aggiorno…" : o.t ? "Aggiornato " + ago(o.t) : "") +
        '</small><button type="button" class="al-tt-rf">Aggiorna</button></header>';
      if (!items.length) h += '<p class="al-tt-empty">Nessuna giocata per ora. Le discussioni di gioco in cui scrivi compaiono qui da sole.</p>';
      else {
        if (mine.length) h += '<p class="al-tt-grp">Tocca a te</p>' + mine.map(item).join("");
        if (wait.length) h += '<p class="al-tt-grp">In attesa</p>' + wait.map(item).join("");
      }
      h += '<p class="al-tt-note">Il turno segue l\'ordine di chi scrive: tocca a chi aspetta da più tempo.</p>';
      pop.innerHTML = h;
      if (need.length)
        P(
          W.apiUsers(
            need.filter(function (v, i, a) {
              return a.indexOf(v) === i;
            }),
          ),
        )
          .then(function (us) {
            (us || []).forEach(function (u) {
              all('[data-mid="' + u.id + '"]', pop).forEach(function (s) {
                s.textContent = u.nickname;
              });
            });
          })
          .catch(function () {});
    }
    function boot() {
      setTimeout(function () {
        if (BID === "topic") W.safe(topicPage);
        if (BID === "forum") W.safe(forumPage);
        if (BID === "board") W.safe(homePage);
        W.safe(topbar);
      }, 0);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
(function (C) {
  "use strict";
  if (!C) return;
  var d = document;
  var ICONS = {
    home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
    book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5",
    map: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",
    users: "M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 20v-2a4 4 0 0 0-3-3.9M16 2.1a4 4 0 0 1 0 7.8",
    scroll: "M8 3h11v14a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1h11v1a3 3 0 0 0 3 3M8 3a3 3 0 0 0-3 3v10M11 8h5M11 12h5",
    chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z",
    clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
    crown: "M3 18h18M4 16 3 7l5 4 4-6 4 6 5-4-1 9z",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    star: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z",
    rss: "M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16M5 19h.01",
    help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
    lock: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",
    pin: "M9 4h6l-1 6 3 3H7l3-3zM12 13v8",
    flame: "M12 21c-4 0-7-3-7-7 0-4 4-6 4-10 2 2 3 4 3 6 1-1 2-2 2-4 3 3 5 5 5 8 0 4-3 7-7 7z",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0",
    plus: "M12 5v14M5 12h14",
    reply: "M9 14 4 9l5-5M4 9h10a6 6 0 0 1 6 6v5",
    print: "M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z",
    layers: "M12 3 2 8l10 5 10-5zM2 13l10 5 10-5",
    left: "M15 18l-6-6 6-6",
    right: "M9 18l6-6-6-6",
    mail: "M3 5h18v14H3zM3 6l9 7 9-7",
    pen: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
    sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
    moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
    up: "M18 15l-6-6-6 6",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
    user: "M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
    image: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01",
    upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1",
    logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
    send: "M22 2 11 13M22 2l-7 20-4-9-9-4z",
    folder: "M3 6h6l2 2h10v11H3z",
    archive: "M3 4h18v4H3zM5 8v12h14V8M10 12h4",
    note: "M5 3h10l4 4v14H5zM14 3v5h5M8 13h8M8 17h6",
  };
  function svg(name, size) {
    var s = size || 14;
    return (
      '<svg width="' +
      s +
      '" height="' +
      s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      (ICONS[name] || (C.icons || {})[name] || ICONS.home) +
      '"/></svg>'
    );
  }
  var AMP = String.fromCharCode(38),
    LT = String.fromCharCode(60);
  function esc(s) {
    return String(s == null ? "" : s)
      .split(AMP)
      .join(AMP + "amp;")
      .split(LT)
      .join(AMP + "lt;")
      .split(">")
      .join(AMP + "gt;")
      .split('"')
      .join(AMP + "quot;")
      .split("'")
      .join(AMP + "#39;");
  }
  function q(sel, root) {
    return (root || d).querySelector(sel);
  }
  function qa(sel, root) {
    return Array.from((root || d).querySelectorAll(sel));
  }
  function txt(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }
  function attr(el, name) {
    return el ? el.getAttribute(name) || "" : "";
  }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      return null;
    }
  }
  var HERO_ART =
    "";
  function forumName() {
    if (C.title) return C.title;
    var rss = attr(q('link[type="application/rss+xml"]'), "title");
    if (d.body.id === "board" && rss) {
      store("wg-name", rss);
      return rss;
    }
    return store("wg-name") || txt(q(".nav a")) || rss || d.title;
  }
  function buildHero() {
    var h = q(".header"),
      box = q(".container");
    if (!h && box) {
      box.insertAdjacentHTML("afterbegin", '<h1 class="header wg-hero"><a href="/"><span>' + esc(forumName()) + "</span></a></h1>");
      h = q(".header");
    }
    if (!h) return;
    if (C.banner) {
      h.style.setProperty("--banner", 'url("' + C.banner.split('"').join("") + '")');
      h.classList.add("has-img");
    } else if (!q(".wg-hero-art", h)) h.insertAdjacentHTML("afterbegin", HERO_ART);
    var a = q("a", h);
    if (a && C.tagline && !q(".wg-tagline", h)) a.insertAdjacentHTML("beforeend", '<span class="wg-tagline">' + esc(C.tagline) + "</span>");
  }
  function buildNav() {
    var right = q(".menuwrap .right");
    if (!right || q(".wg-nav", right) || !C.nav) return;
    right.insertAdjacentHTML(
      "afterbegin",
      C.nav
        .map(function (n) {
          return (
            '<li class="wg-nav"><a href="' +
            esc(abs(n.href)) +
            '" title="' +
            esc(n.label) +
            '"><span class="wg-ico">' +
            svg(n.icon) +
            '</span><span class="wg-nav-label">' +
            esc(n.label) +
            "</span></a></li>"
          );
        })
        .join(""),
    );
    qa("li.icon", right).forEach(function (li, i) {
      var sp = q(":scope > a > span", li);
      if (!sp || sp.classList.contains("wg-ico")) return;
      var name = li.classList.contains("rss") ? "rss" : li.classList.contains("help") ? "help" : i === 0 ? "star" : "users";
      sp.removeAttribute("style");
      sp.className = "wg-ico";
      sp.innerHTML = svg(name);
    });
  }
  function section(li) {
    var link = q(".web a", li),
      where = q(".zz .where a", li),
      who = q(".zz .who a", li);
    var nums = qa(".yy em", li).map(txt);
    var desc = q(".desc", li);
    return {
      id: li.id,
      name: txt(link),
      href: attr(link, "href") || "#",
      desc: desc ? desc.innerHTML.trim() : "",
      subs: qa(".subs a", li).map(function (a) {
        return { href: attr(a, "href"), label: txt(a) };
      }),
      topics: nums[0] || "0",
      replies: nums[1] || "0",
      when: where ? txt(q(".zz .when", li)) : "",
      topic: txt(where),
      topicHref: attr(where, "href"),
      who: txt(who),
      whoHref: attr(who, "href"),
      on: li.classList.contains("on"),
      cat: (li.closest(".skin_tbl") || {}).id || "",
      cfg: (C.sections && (C.sections[li.id] || C.sections[txt(link)])) || {},
    };
  }
  function avatarBox(s) {
    return '<span class="wg-ava" data-user="' + esc(s.whoHref) + '">' + esc(s.who.charAt(0)) + "</span>";
  }
  var RECENT = [],
    RAWCATS = [];
  function lastPost(s) {
    if (!s.topic) return '<div class="wg-last wg-last-empty">Nessun messaggio, per ora.</div>';
    RECENT.push({ topic: s.topic, href: s.topicHref, when: s.when, who: s.who, whoHref: s.whoHref, sec: s.name, secHref: s.href, cat: s.cat });
    return (
      avatarBox(s) +
      '<div class="wg-last"><a class="wg-last-title" href="' +
      esc(s.topicHref) +
      '">' +
      esc(s.topic) +
      "</a>" +
      '<div class="wg-last-when">' +
      esc(s.when) +
      "</div>" +
      '<div class="wg-last-who">Scritto da <a href="' +
      esc(s.whoHref) +
      '">' +
      esc(s.who) +
      "</a></div></div>"
    );
  }
  function count(s) {
    return '<span class="wg-count">' + esc(s.topics) + " discussioni &middot; " + esc(s.replies) + " risposte</span>";
  }
  function paint(el, cfg) {
    if (cfg.acc) el.style.setProperty("--acc", cfg.acc);
    if (cfg.img) {
      el.style.setProperty("--img", 'url("' + cfg.img.replace(/"/g, "") + '")');
      el.classList.add("has-img");
    } else {
      el.style.removeProperty("--img");
      el.classList.remove("has-img");
    }
  }
  function buildCard(li) {
    if (li.classList.contains("wg-card")) return;
    var s = section(li);
    if (!s.name) return;
    var chips = s.subs.length
      ? '<div class="wg-card-rule"></div><div class="wg-chips">' +
        s.subs
          .map(function (x) {
            return '<a href="' + esc(x.href) + '">' + esc(x.label) + "</a>";
          })
          .join("") +
        "</div>"
      : "";
    li.classList.add("wg-card");
    paint(li, s.cfg);
    li.innerHTML =
      '<div class="wg-card-top"><h3 class="wg-card-title"><a href="' +
      esc(s.href) +
      '">' +
      esc(s.name) +
      "</a></h3>" +
      (s.desc ? '<div class="wg-card-desc">' + s.desc + "</div>" : "") +
      chips +
      "</div>" +
      '<div class="wg-card-bar">' +
      lastPost(s) +
      count(s) +
      "</div>";
  }
  function loadAvatars(root) {
    if (!window.fetch) return;
    var need = {},
      me = myId(),
      mine = q(".menuwrap .left .avatar img");
    if (me && mine && mine.getAttribute("src")) store("wg-ava2:" + me, { t: Date.now(), src: mine.getAttribute("src") });
    qa(".wg-ava[data-user]", root).forEach(function (box) {
      if (box.getAttribute("data-done")) return;
      box.setAttribute("data-done", "1");
      var id = (box.getAttribute("data-user").match(/MID=(\d+)/i) || [])[1];
      if (!id) return;
      box.setAttribute("data-mid", id);
      var hit = store("wg-ava2:" + id);
      if (hit && hit.src) setAva(box, hit.src);
      if (!hit || hit.t < Date.now() - 6e5) need[id] = 1;
    });
    var ids = Object.keys(need);
    if (!ids.length) return;
    apiUsers(ids)
      .then(function (users) {
        users.forEach(function (u) {
          var src = u.avatar || "";
          store("wg-ava2:" + u.id, { t: Date.now(), src: src });
          if (src)
            qa('.wg-ava[data-mid="' + u.id + '"]').forEach(function (b) {
              setAva(b, src);
            });
        });
      })
      .catch(function () {});
  }
  function setAva(box, src) {
    box.innerHTML = '<img src="' + esc(src) + '" alt="">';
  }
  function ghosts() {
    qa(".board .mtitle").forEach(function (h) {
      h.setAttribute("data-ghost", txt(h));
    });
  }
  function findCat(key) {
    if (!key) return null;
    var k = String(key).trim().toLowerCase();
    return (
      qa(".board > li.skin_tbl").filter(function (c) {
        return c.id.toLowerCase() === k || txt(q(".mtitle", c)).toLowerCase() === k;
      })[0] || null
    );
  }
  function buildStats() {
    var st = q("ul.stats");
    if (st) st.style.display = "none";
  }
  function parseWhen(str) {
    var low = String(str || "").toLowerCase(),
      now = new Date(),
      day = null;
    var tm = low.match(/(\d{1,2}):(\d{2})/),
      dm = low.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (/oggi|today/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    else if (/ieri|yesterday/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    else if (dm) day = new Date(+dm[3] < 100 ? 2000 + +dm[3] : +dm[3], +dm[2] - 1, +dm[1]);
    if (!day) return 0;
    if (tm) day.setHours(+tm[1], +tm[2]);
    return day.getTime();
  }
  function renderRecent(el, only, n) {
    var seen = {};
    var list = RECENT.filter(function (r) {
      if (!r.href || seen[r.href] || (only && !only(r))) return false;
      seen[r.href] = 1;
      r.t = parseWhen(r.when);
      return true;
    })
      .sort(function (a, b) {
        return b.t - a.t;
      })
      .slice(0, n || 6);
    if (!list.length) {
      el.innerHTML = '<p class="wg-recent-empty">Nessuna attivit&agrave; da mostrare.</p>';
      return;
    }
    el.innerHTML = list
      .map(function (r) {
        return (
          '<div class="wg-recent-item">' +
          avatarBox({ who: r.who || "?", whoHref: r.whoHref }) +
          '<div class="wg-recent-txt"><a class="wg-recent-title" href="' +
          esc(r.href) +
          '">' +
          esc(r.topic) +
          "</a>" +
          "<small>" +
          (r.sec ? 'in <a href="' + esc(r.secHref) + '">' + esc(r.sec) + "</a> &middot; " : "") +
          "di " +
          esc(r.who) +
          "</small></div>" +
          "<time>" +
          esc(r.when) +
          "</time></div>"
        );
      })
      .join("");
  }
  /* campi della scheda di Lunathion (nome interno, etichetta) */
  var FIELDS = [
    ["villaggio", "Vocazione"],
    ["razza", "Specie"],
    ["regno", "Professione"],
    ["natale", "Quartiere"],
    ["casata", "Famiglia"],
    ["anno", "Grado"],
    ["alias", "Soprannome"],
    ["stilem", "Legame"],
    ["drop", "Drop"],
    ["scuolam", "Sfogo"],
    ["eta", "Età"],
    ["pressione", "Sforzo"],
    ["esposizione", "Natura"],
    ["cicatrici", "Cicatrici"],
    ["talenti", "Talenti"],
    ["specialita", "Doni"],
    ["gadget", "Equipaggiamento"],
    ["handler", "Mentore"],
    ["combattere", "Combattere"],
    ["sfondare", "Sfondare"],
    ["comandare", "Comandare"],
    ["muoversi", "Muoversi"],
    ["mirare", "Mirare"],
    ["scrutare", "Scrutare"],
    ["persuadere", "Persuadere"],
    ["legare", "Legare"],
    ["ingannare", "Ingannare"],
    ["studiare", "Studiare"],
    ["congegnare", "Congegnare"],
    ["incanalare", "Incanalare"],
    ["stato", "Stato"],
    ["pv", "Volto"],
    ["player", "Interpretato da"],
    ["citazione", "Citazione"],
    ["galleria", "Galleria"],
    ["scheda", "Scheda"],
    ["nome", "Nome"],
    ["ritratto", "Ritratto"],
  ];
  var ALIASES = {
    playbook: "villaggio",
    classe: "villaggio",
    razza: "razza",
    popolo: "razza",
    occupazione: "regno",
    ruolo: "regno",
    lavoro: "regno",
    residenza: "natale",
    dimora: "natale",
    casata: "casata",
    clan: "casata",
    branco: "casata",
    corte: "casata",
    rango: "anno",
    "il drop": "drop",
    parabatai: "stilem",
    "legato a": "stilem",
    vizio: "scuolam",
    stress: "pressione",
    tenacia: "esposizione",
    "sangue misto": "esposizione",
    furia: "esposizione",
    tempesta: "esposizione",
    bestia: "esposizione",
    bilancio: "esposizione",
    marea: "esposizione",
    radici: "esposizione",
    scintilla: "esposizione",
    fame: "esposizione",
    abisso: "esposizione",
    trauma: "cicatrici",
    incantesimi: "specialita",
    poteri: "specialita",
    risorse: "specialita",
    armi: "gadget",
    arma: "gadget",
    prestavolto: "pv",
    faceclaim: "pv",
    giocatore: "player",
    "nome completo": "nome",
    moodboard: "galleria",
    immagini: "galleria",
    fotogrammi: "galleria",
  };
  var KEYMAP = {};
  FIELDS.forEach(function (f) {
    KEYMAP[norm(f[1])] = f[0];
    KEYMAP[f[0]] = f[0];
  });
  Object.keys(ALIASES).forEach(function (k) {
    KEYMAP[norm(k)] = ALIASES[k];
  });
  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function isUrl(s) {
    s = String(s || "").trim();
    return /^https?:\/\/\S+/i.test(s) && !/\s/.test(s);
  }
  function linesOf(el) {
    var out = [],
      cur = "";
    function walk(n) {
      Array.from(n.childNodes).forEach(function (c) {
        var tag = c.nodeName;
        if (c.nodeType === 3) cur += c.nodeValue;
        else if (tag === "BR") {
          out.push(cur);
          cur = "";
        } else if (tag === "A") cur += attr(c, "href") || c.textContent;
        else if (tag === "IMG") cur += attr(c, "src");
        else if (tag === "P" || tag === "DIV" || tag === "LI") {
          walk(c);
          out.push(cur);
          cur = "";
        } else if (c.nodeType === 1) walk(c);
      });
    }
    if (el) walk(el);
    out.push(cur);
    return out;
  }
  function parseChar(lines) {
    var o = {};
    lines.forEach(function (l) {
      var m = String(l).match(/^\s*([^:]{2,24}?)\s*:\s*(\S.*)/);
      if (!m) return;
      var k = KEYMAP[norm(m[1])];
      if (k && !o[k]) o[k] = m[2].trim();
    });
    return o;
  }
  function profileDl(root, re) {
    return (
      qa(".profile dl", root).filter(function (x) {
        return re.test(txt(q("dt", x)));
      })[0] || null
    );
  }
  function readProfile(root, mid) {
    var p = q(".profile", root);
    if (!p) return null;
    var interests = profileDl(root, /interessi/i);
    var c = parseChar(linesOf(interests ? q("dd", interests) : null));
    var img = q(".avatar img", p);
    var val = function (re) {
      var x = profileDl(root, re);
      return x ? txt(q("dd", x)) : "";
    };
    c.mid = mid;
    c.nick = txt(q(".nick", p));
    c.ava = img ? attr(img, "src") : "";
    c.sesso = c.sesso || val(/^sesso/i);
    c.gruppo = val(/^gruppo/i);
    c.msg = (val(/^messaggi/i).match(/[\d.]+/) || [""])[0];
    c.iscritto = val(/iscrizione/i);
    c.accesso = val(/ultimo accesso/i);
    c.online = /online/i.test(txt(q(".u_status dd", p)));
    var mail = q(".profile-email dd a", root),
      mp = q(".profile-mp dd a", root) || q(".profile-mp a", root);
    c.mailHref = mail ? attr(mail, "href") : "";
    c.mpHref = mp ? attr(mp, "href") : "";
    c.contatti = val(/altri contatti/i);
    return c;
  }
  function decodePage(r) {
    return r.arrayBuffer().then(function (buf) {
      var enc = d.characterSet || "windows-1252";
      try {
        return new TextDecoder(enc).decode(buf);
      } catch (e) {
        return new TextDecoder("utf-8").decode(buf);
      }
    });
  }
  function readSheetDoc(doc) {
    var sh = q(".wg-sheet", doc);
    if (!sh) {
      var fp = q("li.post .color", doc);
      if (!fp) return null;
      var pl = parseChar(linesOf(fp));
      return Object.keys(pl).length >= 4 ? pl : null;
    }
    var o = {};
    qa(".wg-sh-facts dt", sh).forEach(function (dt) {
      var k = KEYMAP[norm(txt(dt))],
        dd = dt.nextElementSibling;
      if (k && dd && txt(dd)) o[k] = txt(dd);
    });
    var src = function (sel) {
      var i = q(sel, sh);
      return i ? attr(i, "src") : "";
    };
    o.banner = src(".wg-sh-banner");
    o.stemma = src(".wg-sh-sigil");
    o.ritratto = src(".wg-sh-pic img");
    o.galleria = qa(".wg-sh-gal img", sh)
      .map(function (i) {
        return attr(i, "src");
      })
      .filter(function (u) {
        return isUrl(u) && !/placehold/.test(u);
      })
      .join(", ");
    var quote = q(".wg-sh-quote", sh);
    if (quote) o.citazione = txt(quote);
    var shn = q(".wg-sh-name", sh);
    if (shn) o.nome = txt(shn);
    var sub = q(".wg-sh-sub", sh);
    if (sub) o.titolo = txt(sub).split("\u00b7")[0].trim();
    qa(".wg-sh-foot span", sh).forEach(function (sp) {
      var t = txt(sp),
        bb = txt(q("b", sp));
      if (/interpretat|player|giocat/i.test(t)) o.player = bb;
      else if (/volto/i.test(t)) o.pv = bb;
    });
    Object.keys(o).forEach(function (k) {
      if (!o[k] || /placehold/.test(o[k])) delete o[k];
    });
    return o;
  }
  function withSheet(c) {
    FIELDS.forEach(function (f) {
      if (f[0] !== "scheda") delete c[f[0]];
    });
    return sheetFor(c)
      .then(function (x) {
        if (!x) return c;
        c.sheet = x;
        var tid = x.t || (String(x.href || "").match(/^(?:https?:\/\/[^\/]*\/)?\/?\?t=(\d+)/) || [])[1];
        if (tid && (!/^https?:/i.test(String(x.href || "")) || String(x.href).indexOf(location.host) > -1)) {
          if (x.u && !x.ok) return c;
          return apiJson("/api.php?t=" + tid).then(function (j) {
            var m = (j.messages || [])[0];
            if (!m) return c;
            var sh = readSheetDoc(
              new DOMParser().parseFromString(
                '<ol><li class="post"><table class="color"><tbody><tr><td>' + String(m.content || "") + "</td></tr></tbody></table></li></ol>",
                "text/html",
              ),
            );
            if (sh)
              Object.keys(sh).forEach(function (k) {
                c[k] = sh[k];
              });
            return c;
          });
        }
        return fetch(x.href, { credentials: "same-origin" })
          .then(decodePage)
          .then(function (html) {
            var sh = readSheetDoc(new DOMParser().parseFromString(html, "text/html"));
            if (sh)
              Object.keys(sh).forEach(function (k) {
                c[k] = sh[k];
              });
            return c;
          });
      })
      .catch(function () {
        return c;
      });
  }
  var charPending = {};
  function getChar(mid) {
    var key = "olf-char1:" + mid,
      hit = store(key);
    if (hit && hit.c && hit.t > Date.now() - 18e5) return Promise.resolve(hit.c);
    if (!charPending[mid]) {
      charPending[mid] = fetch("/?act=Profile" + AMP + "MID=" + mid, { credentials: "same-origin" })
        .then(decodePage)
        .then(function (html) {
          return withSheet(readProfile(new DOMParser().parseFromString(html, "text/html"), mid) || { mid: mid });
        })
        .then(function (c) {
          store(key, { t: Date.now(), c: c });
          return c;
        });
    }
    return charPending[mid];
  }
  function normName(s) {
    return norm(
      String(s || "")
        .split("\u2019")
        .join("'"),
    );
  }
  function apiJson(u) {
    return fetch(u + "&cookie=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("api " + r.status);
      return r.json();
    });
  }
  function unHtml(h) {
    var e = document.createElement("textarea");
    e.innerHTML = String(h || "");
    return e.value;
  }
  var sheetPending = null;
  function sheetIndex() {
    var hit = store("wg-sheets6" + myId());
    if (hit && hit.m && hit.t > Date.now() - 18e5) return Promise.resolve(hit.m);
    if (sheetPending) return sheetPending;
    if (!window.fetch || !window.DOMParser) return Promise.resolve({});
    sheetPending = Promise.all(
      (C.sheetSections || []).map(function (id, i) {
        return apiJson("/api.php?f=" + id)
          .then(function (j) {
            return (j.threads || [])
              .map(function (x, k) {
                var inf = x.info || {},
                  m = String((inf.start || {}).id || ""),
                  ti = unHtml(x.title || "");
                if (!m || !ti) return null;
                if (/modello|regolamento|leggere|istruzioni|registro/i.test(ti)) return null;
                return { mid: m, href: "/?t=" + x.id, t: String(x.id), title: ti, ok: i === 0, fame: +inf.pinned === 1, u: +(inf.unread || 0) ? 1 : 0, n: k };
              })
              .filter(Boolean);
          })
          .catch(function () {
            return [];
          });
      }),
    ).then(function (lists) {
      var map = {};
      lists.forEach(function (list) {
        list.forEach(function (x) {
          var o = map[x.mid];
          if (!o || (x.ok && !o.ok) || (x.ok === o.ok && +x.t < +o.t)) map[x.mid] = x;
        });
      });
      store("wg-sheets6" + myId(), { t: Date.now(), m: map });
      return map;
    });
    return sheetPending;
  }
  function sheetFor(c) {
    if (isUrl(c.scheda)) return Promise.resolve({ href: c.scheda, ok: true });
    return sheetIndex().then(function (m) {
      return m[c.mid] || null;
    });
  }
  function sectionCfg() {
    var ids = [],
      hit = null;
    qa(".nav a, .navsub a.current_forum").forEach(function (a) {
      var m = (attr(a, "href").match(/[?&]f=(\d+)/) || [])[1];
      if (m) ids.push(m);
    });
    var cur = (location.search.match(/[?&]f=(\d+)/) || [])[1];
    if (cur) ids.push(cur);
    ids.forEach(function (id) {
      if (C.sections && C.sections["f" + id]) hit = C.sections["f" + id];
    });
    return hit;
  }
  function buildTopic() {
    var cfg = sectionCfg(),
      box = q(".topic");
    if (cfg && box) paint(box, cfg);
    var t = q(".topic .mtitle");
    if (t) t.setAttribute("data-ghost", txt(t));
    decorateTopicBars();
    decorateBackLink();
    quickReply();
    qa(".topic li.post").forEach(movePostMeta);
    qa(".topic li.post").forEach(function (post) {
      post.classList.add("wg-char");
    });
  }
  function movePostMeta(post) {
    var top = q("tr.top", post) || q(".title2.top", post),
      color = q(".color", post);
    if (!top || !color || q(".wg-pmeta", post)) return;
    var cell = q("td.right", top) || top,
      meta = d.createElement("div");
    meta.className = "wg-pmeta";
    Array.from(cell.children).forEach(function (el) {
      if (!el.classList.contains("Break")) meta.appendChild(el);
    });
    color.parentNode.insertBefore(meta, color);
    post.classList.add("wg-meta-in");
  }
  function decorateTopicBars() {
    qa(".topic .title .left a").forEach(function (a) {
      var t = txt(a);
      if (/precedente/i.test(t)) {
        a.classList.add("wg-tlink");
        a.innerHTML = svg("left", 12) + "<span>Precedente</span>";
      } else if (/successiva/i.test(t)) {
        a.classList.add("wg-tlink");
        a.innerHTML = "<span>Successiva</span>" + svg("right", 12);
      }
    });
    var map = { similar: ["layers", "Discussioni simili"], print: ["print", "Stampa"], track: ["bell", ""] };
    qa(".topic .title .right a").forEach(function (a) {
      Object.keys(map).forEach(function (k) {
        if (!a.classList.contains(k) || a.getAttribute("data-wg")) return;
        a.setAttribute("data-wg", "1");
        a.setAttribute("title", map[k][1] || txt(a));
        a.classList.add("wg-tlink", "wg-tbtn");
        a.innerHTML = svg(map[k][0], 14);
      });
    });
  }
  function decorateBackLink() {
    qa(".navsub a.current_forum").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a);
      a.classList.add("wg-back");
      a.innerHTML = '<span class="wg-back-ico">' + svg("left", 14) + '</span><span class="wg-back-txt"><small>Torna alla sezione</small>' + esc(t) + "</span>";
    });
  }
  function quickReply() {
    var ta = q("#newReply textarea"),
      cfg = sectionCfg();
    if (!ta || q(".wg-qr-count")) return;
    var min = cfg ? (C.minChars === undefined ? 1500 : C.minChars) : 0,
      box = d.createElement("div");
    ta.setAttribute("placeholder", "Scrivi la tua risposta\u2026");
    box.className = "wg-qr-count";
    ta.parentNode.insertBefore(box, ta.nextSibling);
    function upd() {
      var n = ta.value.length;
      box.innerHTML = "<b>" + n.toLocaleString("it-IT") + "</b> caratteri" + (min ? "<span>minimo " + min.toLocaleString("it-IT") + "</span>" : "");
      box.classList.toggle("ok", !min || n >= min);
    }
    ta.addEventListener("input", upd);
    upd();
  }
  var MENU_ICONS = [
    [/email|opzioni/i, "mail"],
    [/notifiche/i, "bell"],
    [/profilo/i, "user"],
    [/avatar/i, "image"],
    [/firma/i, "pen"],
    [/album/i, "layers"],
    [/upload/i, "upload"],
    [/impostazioni|lingua/i, "gear"],
    [/password/i, "lock"],
    [/^esci|logout/i, "logout"],
    [/invia|nuovo messaggio|scrivi/i, "send"],
    [/cartell/i, "folder"],
    [/archivi/i, "archive"],
    [/rubrica/i, "users"],
    [/note|appunti/i, "note"],
    [/messaggi/i, "chat"],
    [/discussion/i, "scroll"],
    [/amministra|pannello/i, "crown"],
    [/moderaz/i, "shield"],
    [/statistic/i, "clock"],
    [/preferit/i, "star"],
    [/cerca|ricerca/i, "search"],
  ];
  function decorateMenus() {
    qa(".menuwrap .menu > ul > li > a").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a),
        hit = MENU_ICONS.filter(function (m) {
          return m[0].test(t);
        })[0];
      a.classList.add("wg-mi");
      if (/^esci/i.test(t)) a.parentNode.classList.add("wg-mi-out");
      a.insertAdjacentHTML("afterbegin", '<span class="wg-mi-ico">' + (hit ? svg(hit[1], 14) : "<i></i>") + "</span>");
    });
  }
  function decorateButtons() {
    qa(".navsub .buttons a").forEach(function (a) {
      if (a.getAttribute("data-wg")) return;
      a.setAttribute("data-wg", "1");
      var t = txt(a),
        ic = /rispondi/i.test(t) ? "reply" : /nuov/i.test(t) ? "plus" : /sondaggio/i.test(t) ? "chat" : "pen";
      qa("img", a).forEach(function (i) {
        i.remove();
      });
      a.classList.add("wg-btn");
      a.insertAdjacentHTML("afterbegin", '<i class="wg-bico">' + svg(ic, 16) + "</i>");
    });
  }
  function decorateCreate() {
    qa(".menuwrap > ul > li > a").forEach(function (a) {
      if (a.getAttribute("data-wg") || !(/newforum/.test(attr(a, "href")) || /crea.*forum/i.test(txt(a)))) return;
      a.setAttribute("data-wg", "1");
      a.classList.add("wg-navlink", "al-ff-create");
      a.setAttribute("title", txt(a) || "Crea il tuo forum");
      Array.from(a.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          var sp = d.createElement("span");
          sp.className = "wg-nav-label";
          sp.textContent = n.nodeValue.trim();
          a.replaceChild(sp, n);
        }
      });
      a.insertAdjacentHTML("afterbegin", '<span class="wg-ico">' + svg("plus") + "</span>");
    });
  }
  function decorateLeftMenu() {
    var map = [
      [/messenger/i, "chat"],
      [/discussioni/i, "scroll"],
      [/notifiche/i, "bell"],
      [/amministrazione/i, "crown"],
      [/moderazione/i, "shield"],
    ];
    qa(".menuwrap .left > li > a").forEach(function (a) {
      if (q(".avatar", a) || a.getAttribute("data-wg")) return;
      var t = txt(a),
        hit = map.filter(function (m) {
          return m[0].test(t);
        })[0];
      if (!hit) return;
      a.setAttribute("data-wg", "1");
      a.classList.add("wg-navlink");
      Array.from(a.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          var sp = d.createElement("span");
          sp.className = "wg-nav-label";
          sp.textContent = n.nodeValue.trim();
          a.replaceChild(sp, n);
        }
      });
      a.insertAdjacentHTML("afterbegin", '<span class="wg-ico">' + svg(hit[1]) + "</span>");
    });
  }
  function isHiddenUser(nick) {
    return (C.hiddenUsers || []).some(function (n) {
      return normName(n) === normName(nick);
    });
  }
  function myId() {
    var a = qa(".menuwrap .left a").filter(function (x) {
      return /\buser\d+/.test(x.className);
    })[0];
    return a ? (a.className.match(/user(\d+)/) || [])[1] : "";
  }
  var memPending = null;
  function memberIds() {
    var hit = store("wg-mem1");
    if (hit && hit.ids && hit.t > Date.now() - 18e5) return Promise.resolve(hit.ids.slice());
    if (memPending) return memPending;
    var out = [],
      seen = {};
    function page(st) {
      return fetch("/?act=Members" + AMP + "max_results=100" + AMP + "sort_key=posts" + AMP + "sort_order=desc" + AMP + "st=" + st, {
        credentials: "same-origin",
      })
        .then(decodePage)
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html");
          var ids = qa(".members .big_list > li", doc)
            .map(function (li) {
              return (li.className.match(/box_m(\d+)/) || [])[1];
            })
            .filter(Boolean);
          ids.forEach(function (id) {
            if (!seen[id]) {
              seen[id] = 1;
              out.push(id);
            }
          });
          if (ids.length >= 100 && st < 900) return page(st + 100);
        });
    }
    memPending = page(0)
      .catch(function () {})
      .then(function () {
        memPending = null;
        if (out.length) store("wg-mem1", { t: Date.now(), ids: out });
        return out.slice();
      });
    return memPending;
  }
  function apiUsers(ids) {
    var chunks = [];
    for (var i = 0; i < ids.length; i += 40) chunks.push(ids.slice(i, i + 40));
    return Promise.all(
      chunks.map(function (ch) {
        return fetch("/api.php?mid=" + ch.join(","), { credentials: "same-origin" })
          .then(function (r) {
            return r.json();
          })
          .catch(function () {
            return {};
          });
      }),
    ).then(function (res) {
      var users = [];
      res.forEach(function (o) {
        Object.keys(o).forEach(function (k) {
          if (/^m\d+/.test(k) && o[k] && o[k].id) users.push(o[k]);
        });
      });
      return users;
    });
  }
  function active24() {
    var hit = store("wg-active7" + myId());
    if (hit && hit.list && hit.staff && hit.t > Date.now() - 6e5) return Promise.resolve(hit);
    var me = myId(),
      limit = Date.now() - 864e5;
    return memberIds()
      .then(function (ids) {
        if (me && ids.indexOf(me) < 0) ids.push(me);
        return apiUsers(ids);
      })
      .then(function (users) {
        var list = users
          .filter(function (u) {
            if (+u.banned || isHiddenUser(u.nickname)) return false;
            if (String(u.id) === String(me)) return true;
            if (/online/i.test(u.status)) return true;
            var t = Date.parse(u.lastActivity || u.lastVisit);
            return !isNaN(t) && t >= limit;
          })
          .map(function (u) {
            return { id: u.id, nick: u.nickname, cls: (u.group && u.group["class"]) || "" };
          });
        var staff = users
          .filter(function (u) {
            return !+u.banned && !isHiddenUser(u.nickname) && u.group && /amministr|moderat|staff|admin/i.test(u.group.name || "");
          })
          .map(function (u) {
            return { id: u.id, nick: u.nickname, cls: u.group["class"] || "", role: u.group.name || "", ava: u.avatar || "" };
          })
          .sort(function (a, b) {
            return /amm|admin/i.test(b.role) - /amm|admin/i.test(a.role);
          });
        var counts = {};
        users.forEach(function (u) {
          var k = normName(u.group && u.group.name);
          if (k && !isHiddenUser(u.nickname)) counts[k] = (counts[k] || 0) + 1;
        });
        var newest = users
          .filter(function (u) {
            return !+u.banned && !isHiddenUser(u.nickname);
          })
          .sort(function (a, b) {
            return b.id - a.id;
          })[0];
        var res = { t: Date.now(), list: list, staff: staff, counts: counts, newest: newest ? { id: newest.id, nick: newest.nickname } : null };
        store("wg-active7" + myId(), res);
        return res;
      });
  }
  function buildUserCP() {
    ["textarea[name=Interests]", "input[name=member_title]", "input[name=Location]", "input[name=WebSite]"].forEach(function (s) {
      var e = q(s);
      if (e) {
        var r = e.closest("tr,dl,li") || e.parentNode;
        r.style.display = "none";
      }
    });
  }
  function buildForum() {
    var box = q(".forum");
    if (!box || q(".wg-sec-head")) return;
    var cfg = sectionCfg() || {};
    var fid = (location.search.match(/[?&]f=(\d+)/) || [])[1] || "";
    var known = (store("wg-sec") || {})["f" + fid] || {};
    var name = known.name || txt(q(".mtitle", box)) || d.title;
    var crumbs = qa(".nav a").map(txt).slice(1);
    var head = d.createElement("div");
    head.className = "wg-sec-head";
    paint(head, cfg);
    head.innerHTML =
      '<div class="wg-sec-text">' +
      (crumbs.length ? "<small>" + esc(crumbs.join(" \u00b7 ")) + "</small>" : "") +
      '<h2 data-ghost="' +
      esc(name) +
      '">' +
      esc(name) +
      "</h2>" +
      (known.desc ? "<p>" + esc(known.desc) + "</p>" : "") +
      (cfg.seat || cfg.quote
        ? '<div class="wg-sec-meta">' +
          (cfg.seat ? "<span>Seggio \u00b7 " + esc(cfg.seat) + "</span>" : "") +
          (cfg.quote ? "<em>" + esc(cfg.quote) + "</em>" : "") +
          "</div>"
        : "") +
      '</div><div class="wg-sec-acts"></div>';
    var navEl = q(".container > .nav");
    if (navEl) navEl.parentNode.insertBefore(head, navEl.nextSibling);
    else box.parentNode.insertBefore(head, box);
    var acts = q(".wg-sec-acts", head);
    qa(".title.top a", box).forEach(function (a) {
      a.classList.add("wg-sec-link");
      acts.appendChild(a);
    });
    if (cfg.acc) d.body.style.setProperty("--acc", cfg.acc);
    qa(".container > .board > li.skin_tbl").forEach(function (cat) {
      var mt = q(".mtitle", cat);
      if (mt) {
        mt.textContent = "Da esplorare";
        mt.setAttribute("data-ghost", "Da esplorare");
      }
      qa(".big_list > li", cat).forEach(function (li) {
        buildCard(li);
        if (cfg.acc && !li.style.getPropertyValue("--acc")) li.style.setProperty("--acc", cfg.acc);
      });
    });
    topicRows(box);
  }
  function topicRows(box) {
    qa(".big_list > li", box).forEach(function (li) {
      if (li.getAttribute("data-wg")) return;
      li.setAttribute("data-wg", "1");
      li.classList.add("wg-trow");
      var pinned = li.classList.contains("annuncio") || li.classList.contains("importante");
      var aa = q(".aa", li),
        st = attr(q(".aa img", li), "alt");
      var ico =
        { B_PIN: "mark", B_ANNUNCIO: "horn", B_HOT: "flame", B_HOT_NN: "flame", B_POLL: "poll", B_POLL_NN: "poll", B_MOVED: "move", B_LOCKED: "lock" }[st] ||
        (li.classList.contains("chiusa") ? "lock" : pinned ? "mark" : "scroll");
      if (["B_NEW", "B_HOT", "B_POLL"].indexOf(st) > -1) li.classList.add("wg-unread");
      li.classList.remove("thumb");
      qa(".tmb", li).forEach(function (im) {
        im.remove();
      });
      if (aa) aa.innerHTML = '<span class="wg-ticon">' + svg(ico, 18) + "</span>";
      var bb = q(".bb", li);
      if (bb && pinned)
        bb.insertAdjacentHTML("afterbegin", '<span class="wg-ttag">' + (li.classList.contains("annuncio") ? "Annuncio" : "In evidenza") + "</span>");
      var who = q(".zz .who a", li),
        zz = q(".zz", li);
      if (who && zz && C.avatars)
        zz.insertAdjacentHTML("afterbegin", '<span class="wg-ava" data-user="' + esc(attr(who, "href")) + '">' + esc(txt(who).charAt(0)) + "</span>");
      var xx = q(".xx", li);
      if (xx && xx.firstChild) xx.insertAdjacentHTML("afterbegin", "<small>Aperta da</small>");
      var wf = (attr(q(".bb .where a", li), "href").match(/[?&]f=(\d+)/) || [])[1],
        sc = wf && C.sections && C.sections["f" + wf];
      if (sc && sc.acc) li.style.setProperty("--acc", sc.acc);
    });
    if (C.avatars) loadAvatars(d);
  }
  function rename() {
    var rss = attr(q('link[type="application/rss+xml"]'), "title");
    if (d.body.id === "board" && rss) store("wg-real", rss);
    var real = store("wg-real") || rss || txt(q(".nav a"));
    if (!C.title || !real || real === C.title) return;
    function swap(t) {
      return t.split(real).join(C.title);
    }
    if (d.title.indexOf(real) > -1) d.title = swap(d.title);
    qa(".container > .header, .container > .nav, .menuwrap, .wg-stats, .wg-rail, .wg-sec-head").forEach(function (root) {
      var w = d.createTreeWalker(root, 4),
        n;
      while ((n = w.nextNode())) if (n.nodeValue.indexOf(real) > -1) n.nodeValue = swap(n.nodeValue);
    });
  }
  function safe(fn) {
    try {
      fn();
    } catch (e) {
      if (window.console) console.warn("Skin WG:", e);
    }
  }
  var BASE = "";
  function siteBase() {
    if (location.hostname.indexOf("msg.") !== 0) return "";
    var a = q(".nav li a") || q(".header a");
    try {
      return a ? new URL(a.href).origin : "";
    } catch (e) {
      return "";
    }
  }
  function abs(href) {
    return BASE && /^\//.test(href) ? BASE + href : href;
  }
  function alignBar() {
    var bar = q(".wg-topbar"),
      box = q(".container"),
      body = d.body;
    if (!bar || !box) return;
    var rail = q(".wg-rail"),
      rw = rail && rail.getClientRects().length ? 68 : 0,
      r = box.getBoundingClientRect(),
      room = r.left - rw,
      boxed = !C.fullBar && window.innerWidth > 768 && room > 110;
    if (!r.width) return;
    body.classList.toggle("wg-bar-boxed", boxed);
    ["left", "width", "right"].forEach(function (k) {
      bar.style.removeProperty(k);
    });
    body.classList.remove("wg-bar-compact");
    var av = q(".menuwrap .left > li:first-child > a .avatar");
    if (av) av.style.removeProperty("left");
    if (!boxed) return;
    bar.style.setProperty("left", r.left + "px", "important");
    bar.style.setProperty("width", r.width + "px", "important");
    bar.style.setProperty("right", "auto", "important");
    if (av && av.offsetWidth) {
      var w = av.offsetWidth,
        edge = !rw ? 0 : r.left - 236 > w + 20 ? 236 : 68;
      av.style.setProperty(
        "left",
        parseFloat(getComputedStyle(av).left) + edge + (r.left - edge - w) / 2 - av.getBoundingClientRect().left + "px",
        "important",
      );
    }
    var L = q(".menuwrap .left"),
      R = q(".menuwrap .right");
    if (L && R && R.getBoundingClientRect().left - L.getBoundingClientRect().right < 12) body.classList.add("wg-bar-compact");
  }
  function watchBar() {
    var raf = 0;
    function later() {
      if (!raf)
        raf = requestAnimationFrame(function () {
          raf = 0;
          alignBar();
        });
    }
    alignBar();
    window.addEventListener("resize", later);
    window.addEventListener("load", later);
    [200, 800, 2000].forEach(function (ms) {
      setTimeout(later, ms);
    });
  }
  function isLight() {
    return d.documentElement.classList.contains("wg-light");
  }
  function setTheme(light) {
    d.documentElement.classList.toggle("wg-light", light);
    try {
      localStorage.setItem("wg-theme", light ? "light" : "dark");
    } catch (e) {}
    qa(".wg-theme-btn").forEach(function (b) {
      b.classList.toggle("is-light", light);
      b.setAttribute("aria-pressed", String(light));
      var l = q(".wg-rail-label", b);
      if (l) l.textContent = light ? "Tema chiaro" : "Tema scuro";
    });
  }
  function buildRail() {
    if (q(".wg-rail") || !C.rail) return;
    var bar = q(".menuwrap");
    if (bar && bar.parentNode && bar.parentNode !== d.body) bar.parentNode.classList.add("wg-topbar");
    var here = location.pathname + location.search,
      name = forumName() || "W";
    function item(r) {
      if (r.group) return '<span class="wg-rail-group">' + esc(r.group) + "</span>";
      var on = r.href !== "#" && (r.href === "/" ? here === "/" : here.indexOf(r.href.replace(/^\//, "")) > -1);
      return (
        '<a class="wg-rail-item' +
        (on ? " on" : "") +
        (r.href === "#" ? " is-soon" : "") +
        '" href="' +
        esc(abs(r.href)) +
        '" title="' +
        esc(r.label) +
        '">' +
        '<span class="wg-rail-ico">' +
        svg(r.icon, 18) +
        '</span><span class="wg-rail-label">' +
        esc(r.label) +
        "</span></a>"
      );
    }
    var nav = d.createElement("nav");
    nav.className = "wg-rail";
    nav.style.zIndex = "999";
    nav.setAttribute("aria-label", "Menu laterale");
    nav.innerHTML =
      '<a class="wg-rail-crest" href="' +
      esc(abs("/")) +
      '" title="' +
      esc(name) +
      '"><span class="wg-rail-shield">' +
      (isUrl(C.railLogo) ? '<img src="' + esc(C.railLogo) + '" alt="">' : "<b>" + esc(name.charAt(0)) + "</b>") +
      '</span><span class="wg-rail-label wg-rail-name">' +
      esc(name) +
      "</span></a>" +
      '<div class="wg-rail-list">' +
      C.rail.map(item).join("") +
      "</div>" +
      '<div class="wg-rail-foot">' +
      '<button type="button" class="wg-rail-item wg-theme-btn" title="Cambia tema"><span class="wg-rail-ico wg-theme-ico">' +
      svg("moon", 16) +
      svg("sun", 16) +
      '</span><span class="wg-rail-label">Tema scuro</span><i class="wg-switch" aria-hidden="true"></i></button>' +
      '<button type="button" class="wg-rail-item wg-up-btn" title="Torna su"><span class="wg-rail-ico">' +
      svg("up", 18) +
      '</span><span class="wg-rail-label">Torna su</span></button></div>';
    d.body.appendChild(nav);
    d.body.classList.add("wg-has-rail");
    setTheme(isLight());
    q(".wg-theme-btn", nav).addEventListener("click", function () {
      setTheme(!isLight());
    });
    q(".wg-up-btn", nav).addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  function freshSheets() {
    var ids = (C.sheetSections || []).map(String),
      f = (location.search.match(/[?&]f=(\d+)/) || [])[1];
    if (!f)
      qa(".nav a").forEach(function (a) {
        var m = (attr(a, "href").match(/[?&]f=(\d+)/) || [])[1];
        if (m) f = m;
      });
    if (!f || ids.indexOf(String(f)) < 0) return;
    var hit = store("wg-sheets4" + myId());
    if (hit && hit.t > Date.now() - 6e4) return;
    try {
      localStorage.removeItem("wg-sheets4" + myId());
      qa('li[class*="box_m"], .big_list > li').forEach(function (li) {
        var m = (li.className.match(/(?:box_m|\bm)(\d+)/) || [])[1];
        if (m) localStorage.removeItem("olf-char1:" + m);
      });
    } catch (e) {}
  }
  function init() {
    BASE = siteBase();
    safe(freshSheets);
    qa(".wg-update").forEach(function (el) {
      if ((el.getAttribute("style") || "").indexOf("--img") > -1) el.classList.add("has-img");
    });
    safe(buildRail);
    var API = {
      ready: true,
      BASE: BASE,
      abs: abs,
      C: C,
      q: q,
      qa: qa,
      txt: txt,
      esc: esc,
      svg: svg,
      store: store,
      isUrl: isUrl,
      AMP: AMP,
      decodePage: decodePage,
      memberIds: memberIds,
      apiUsers: apiUsers,
      isHiddenUser: isHiddenUser,
      parseWhen: parseWhen,
      safe: safe,
      loadAvatars: loadAvatars,
      myId: myId,
      recent: RECENT,
      renderRecent: renderRecent,
      getChar: getChar,
      sheetIndex: sheetIndex,
      readSheetDoc: readSheetDoc,
      sheetFor: sheetFor,
      avatarBox: avatarBox,
      rawCats: RAWCATS,
      active24: active24,
    };
    window.WG = API;
    (window.WG_PLUGINS || []).forEach(function (fn) {
      safe(function () {
        fn(API);
      });
    });
    safe(decorateMenus);
    safe(buildHero);
    safe(buildNav);
    safe(watchBar);
    safe(decorateLeftMenu);
    safe(decorateCreate);
    safe(decorateButtons);
    if (d.body.id === "user") safe(buildUserCP);
    if (d.body.id === "topic") safe(buildTopic);
    if (d.body.id === "forum") safe(buildForum);
    if (d.body.id === "search")
      safe(function () {
        var f = q(".forum");
        if (f) topicRows(f);
      });
    if (d.body.id === "board") safe(boardParts);
    (API.after || []).forEach(safe);
    if (C.avatars && d.body.id === "board")
      safe(function () {
        loadAvatars(d);
      });
    safe(rename);
    [1500, 4000].forEach(function (ms) {
      setTimeout(function () {
        safe(rename);
      }, ms);
    });
  }
  function boardParts() {
    safe(function () {
      var map = {};
      qa(".board .big_list > li[id]").forEach(function (li) {
        map[li.id] = { name: txt(q(".web a", li)), desc: txt(q(".desc", li)) };
      });
      store("wg-sec", map);
    });
    safe(ghosts);
    var realms = (C.realmCategories || []).map(findCat);
    qa(".board > li.skin_tbl").forEach(function (cat) {
      RAWCATS.push(cat.cloneNode(true));
      safe(function () {
        if (realms.indexOf(cat) < 0) qa(".big_list > li", cat).forEach(buildCard);
      });
    });
    safe(buildStats);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init);
  else init();
})(window.WG_CONFIG);

/* ===== OLTRE LA FOSCHIA - aspetto: intestazioni delle categorie e sezioni ===== */
(function () {
  function run(W) {
    if (W.avLookDone) return;
    W.avLookDone = true;
    var C = W.C || {},
      d = document;
    var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
    function fold(x) {
      return String(x || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(MARKS, "")
        .replace(/\s+/g, " ")
        .trim();
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    /* categorie: sottotitolo e ideogramma nel cerchio */
    function cats() {
      var info = C.catInfo || {};
      all(".board > li.skin_tbl").forEach(function (cat) {
        if (cat.getAttribute("data-av")) return;
        var t = one(".mtitle", cat);
        if (!t) return;
        var name = t.getAttribute("data-ghost") || tx(t),
          k = fold(name),
          x = info[k];
        cat.setAttribute("data-av", "1");
        cat.classList.add("av-cat");
        cat.classList.add("av-cat-" + k.replace(/[^a-z]+/g, "-"));
        if (x) {
          t.setAttribute("data-kick", x[0]);
          var c = one(".mback_center", cat) || t.parentNode;
          if (c) c.setAttribute("data-k", x[1]);
        }
      });
    }
    /* sezioni: motivo della fascia in alto */
    function cards() {
      var S = C.sections || {};
      all("li.wg-card").forEach(function (li) {
        if (li.getAttribute("data-av")) return;
        li.setAttribute("data-av", "1");
        var cfg = S[li.id] || {};
        li.classList.add("av-pat-" + (cfg.pat || "lattice"));
      });
    }
    /* pagina di una sezione: colore della sezione nella testata */
    function page() {
      if (d.body.id !== "forum" && d.body.id !== "topic") return;
      var S = C.sections || {},
        f = "";
      all("ul.nav a").forEach(function (a) {
        var m = (a.getAttribute("href") || "").match(/[?&]f=([0-9]+)/);
        if (m) f = m[1];
      });
      var m = location.search.match(/[?&]f=([0-9]+)/);
      if (m) f = m[1];
      var cfg = S["f" + f];
      if (cfg && cfg.acc) {
        d.documentElement.style.setProperty("--sec-acc", cfg.acc);
        d.body.classList.add("av-sec-" + (cfg.pat || "lattice"));
      }
    }
    /* pulsante giorno / notte nella barra in alto: sole di giorno, luna di notte */
    function themeBtn() {
      var b = one(".wg-topbar .al-theme button");
      if (!b || b.getAttribute("data-av")) return;
      b.setAttribute("data-av", "1");
      b.title = "Giorno / notte";
      b.setAttribute("aria-label", "Giorno / notte");
      b.innerHTML =
        '<svg class="av-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="av-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
    }
    /* barra in alto: i menu si aprono con un clic, in un pannello a tutta pagina */
    var PK = {
      account: ["A", "Il mio account"],
      msg: ["M", "Messenger"],
      disc: ["D", "Discussioni"],
      admin: ["A", "Amministrazione"],
      mod: ["M", "Moderazione"],
      users: ["U", "Utenti"],
      ff: ["F", "Utenti e ForumFree"],
    };
    var PI = {
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
      edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
      img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
      up: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
      key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
      out: '<path d="M15 4h4v16h-4"/><path d="M10 17l5-5-5-5M15 12H3"/>',
      bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
      talk: '<path d="M4 5h16v11H9l-5 4z"/>',
      fire: '<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5"/>',
      folder: '<path d="M3 6h7l2 2h9v11H3z"/>',
      box: '<path d="M3 7h18v13H3zM3 7l2-3h14l2 3M10 12h4"/>',
      book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a2 2 0 0 0-2 2"/><path d="M20 4v14h-6"/>',
      lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
      pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      move: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
      users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/><path d="M16 4a3.5 3.5 0 0 1 0 7M19 14a5 5 0 0 1 3 5v1"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
      star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
      check: '<path d="M5 12l5 5 9-10"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      grid: '<rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/><rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/>',
      dot: '<path d="M12 7l5 5-5 5-5-5z"/>',
    };
    var PW = [
      [/esci|logout/, "out"],
      [/password/, "key"],
      [/avatar|album|logo|immagin|emotic/, "img"],
      [/upload/, "up"],
      [/firma|modifica (profilo|titolo|nome)|modifica$/, "edit"],
      [/profilo|utente|convalida/, "user"],
      [/impostaz|opzion|colori|skin|codice|script|grafica|tabs|men[uù]/, "gear"],
      [/email|newsletter|messagg|invia|rubrica/, "mail"],
      [/notific/, "bell"],
      [/attive|popolari/, "fire"],
      [/cartell|archivi/, "folder"],
      [/chiudi|apri discus|blocca/, "lock"],
      [/rilievo|annuncio|importante/, "pin"],
      [/spost|trasferisc|unisci|dividi/, "move"],
      [/elimin|cancell|ban\b/, "trash"],
      [/gruppi|staff|utenti|membri|livelli/, "users"],
      [/cerca|search/, "search"],
      [/online/, "eye"],
      [/preferit|top /, "star"],
      [/forumfree|crea il tuo|mobile|app|blog|forum/, "globe"],
      [/lette|approva/, "check"],
      [/discussion|post|iscrizion|sezion/, "talk"],
      [/pagine|wiki|guida|aiuto|categorie|regolam/, "book"],
    ];
    function pico(label) {
      var f = fold(label),
        k = "dot";
      for (var i = 0; i < PW.length; i++)
        if (PW[i][0].test(f)) {
          k = PW[i][1];
          break;
        }
      return '<svg viewBox="0 0 24 24" aria-hidden="true">' + PI[k] + "</svg>";
    }
    function esc(x) {
      return String(x == null ? "" : x).replace(/[&<>"']/g, function (ch) {
        return "&#" + ch.charCodeAt(0) + ";";
      });
    }
    function kindOf(li) {
      var a = one(":scope > a", li);
      if (!a) return "";
      var t = fold(a.getAttribute("title") || "") + " " + fold(tx(a));
      if (li.parentNode && li.parentNode.classList.contains("left") && li === li.parentNode.firstElementChild) return "account";
      if (/messenger/.test(t)) return "msg";
      if (/amministraz/.test(t)) return "admin";
      if (/moderaz/.test(t)) return "mod";
      if (/^ ?discussioni\b/.test(t) && li.parentNode.classList.contains("left")) return "disc";
      if (li.classList.contains("icon") && !li.classList.contains("help")) return one('a[href*="act=Members"]', li) ? "users" : "ff";
      return "";
    }
    var POP = null,
      PLAST = null;
    function closePop() {
      if (!POP) return;
      POP.classList.remove("is-open");
      d.body.classList.remove("av-pop-on");
      var p = POP;
      setTimeout(function () {
        if (p.parentNode && !p.classList.contains("is-open")) p.parentNode.removeChild(p);
      }, 220);
      POP = null;
      if (PLAST && PLAST.focus) PLAST.focus();
    }
    function openPop(li, kind, trigger) {
      closePop();
      var ul = one(":scope > ul", li),
        top = one(":scope > a", li);
      if (!ul) return;
      var info = PK[kind] || ["\u2726", tx(top)];
      var groups = [{ h: "", items: [] }],
        links = [];
      function add(a, label) {
        links.push(a);
        groups[groups.length - 1].items.push(
          '<a class="av-pop-i" href="' +
            esc(/^javascript:/i.test(a.getAttribute("href") || "") ? "#" : a.getAttribute("href") || "#") +
            '"' +
            (a.target ? ' target="' + esc(a.target) + '" rel="noopener"' : "") +
            ' data-i="' +
            (links.length - 1) +
            '"><i>' +
            pico(label) +
            "</i><span>" +
            esc(label) +
            "</span></a>",
        );
      }
      var th = top && (top.getAttribute("href") || "");
      if (th && !/^(#|javascript:)/i.test(th) && (kind === "account" || kind === "msg")) add(top, kind === "account" ? "Il mio profilo" : "Apri il Messenger");
      function walk(u) {
        all(":scope > li", u).forEach(function (x) {
          var sub = one(":scope > ul", x),
            a = one(":scope > a", x),
            label = a ? tx(a) : tx(x);
          if (sub) {
            groups.push({ h: label || "", items: [] });
            all("a", sub).forEach(function (s) {
              if (tx(s)) add(s, tx(s));
            });
            groups.push({ h: "", items: [] });
            return;
          }
          if (a && label) {
            add(a, label);
            return;
          }
          if (label) groups.push({ h: label, items: [] });
          else if (groups[groups.length - 1].items.length) groups.push({ h: "", items: [] });
        });
      }
      var uli = kind === "ff" ? one(".wg-topbar li.av-m-users") : null,
        uul = uli && one(":scope > ul", uli);
      if (kind === "users" || uul) {
        if (uul) groups[0].h = "Utenti";
        var on = d.createElement("a");
        on.setAttribute("href", "/?act=Online");
        add(on, "Chi \u00e8 online");
      }
      if (uul) {
        walk(uul);
        groups.push({ h: "ForumFree", items: [] });
      }
      walk(ul);
      var who = kind === "account" ? tx(one(".nick", top)) : "",
        ava = kind === "account" ? one(".avatar img", top) : null;
      var h =
        '<div class="av-pop-bg" data-x="1"></div><div class="av-pop-card" role="dialog" aria-modal="true" aria-labelledby="av-pop-t"><span class="av-pop-ghost" aria-hidden="true">' +
        info[0] +
        '</span><i class="av-pop-rod"></i><header class="av-pop-h">' +
        (ava ? '<span class="av-pop-ava"><img src="' + esc(ava.getAttribute("src")) + '" alt=""></span>' : "") +
        '<span class="av-pop-seal" aria-hidden="true">' +
        info[0] +
        '</span><div class="av-pop-tt"><small>Lunathion · ' +
        esc(info[1]) +
        '</small><h2 id="av-pop-t">' +
        esc(who || info[1]) +
        '</h2></div><button type="button" class="av-pop-x" data-x="1" aria-label="Chiudi">×</button></header><div class="av-pop-body">';
      groups.forEach(function (g) {
        if (!g.items.length) return;
        h += '<section class="av-pop-g">' + (g.h ? "<h3>" + esc(g.h) + "</h3>" : "") + '<div class="av-pop-grid">' + g.items.join("") + "</div></section>";
      });
      h += '</div><i class="av-pop-rod av-pop-rod-b"></i></div>';
      var p = d.createElement("div");
      p.className = "av-pop av-pop-" + kind;
      p.innerHTML = h;
      d.body.appendChild(p);
      POP = p;
      PLAST = trigger;
      d.body.classList.add("av-pop-on");
      p.addEventListener("click", function (e) {
        var x = e.target.closest("[data-x]");
        if (x) {
          e.preventDefault();
          closePop();
          return;
        }
        var it = e.target.closest(".av-pop-i");
        if (!it) return;
        var orig = links[+it.getAttribute("data-i")];
        if (!orig) return;
        var hr = orig.getAttribute("href") || "",
          special = !hr || /^(#|javascript:)/i.test(hr) || orig.getAttribute("onclick");
        if (special || !(e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1)) {
          if (special) {
            e.preventDefault();
            closePop();
            setTimeout(function () {
              orig.click();
            }, 30);
          }
        }
      });
      requestAnimationFrame(function () {
        p.classList.add("is-open");
        var f = one(".av-pop-i", p);
        if (f) f.focus();
      });
    }
    function menus() {
      all(".wg-topbar .menuwrap li.menu, .menuwrap li.menu").forEach(function (li) {
        if (li.getAttribute("data-avm")) return;
        var kind = kindOf(li),
          top = one(":scope > a", li);
        if (!kind || !top || !one(":scope > ul", li)) return;
        li.setAttribute("data-avm", kind);
        li.classList.add("av-m", "av-m-" + kind);
        top.setAttribute("aria-haspopup", "dialog");
        if (kind === "ff") {
          top.removeAttribute("title");
          top.setAttribute("data-av-tip", PK.ff[1]);
          top.setAttribute("aria-label", PK.ff[1]);
        } else if (!top.getAttribute("title")) top.setAttribute("title", (PK[kind] || [])[1] || tx(top));
        top.addEventListener(
          "click",
          function (e) {
            e.preventDefault();
            e.stopPropagation();
            openPop(li, kind, top);
          },
          true,
        );
      });
      all(".wg-topbar ul.right>li.wg-nav>a").forEach(function (a) {
        var l = tx(one(".wg-nav-label", a)) || tx(a);
        a.removeAttribute("title");
        a.removeAttribute("data-av-tip");
        if (l) a.setAttribute("aria-label", l);
      });
      all(".wg-topbar ul.left>li.menu>a").forEach(function (a) {
        if (a.getAttribute("title") || a.getAttribute("data-av-tip") || a.classList.contains("al-tt-btn") || a.classList.contains("al-cal-btn")) return;
        var l = (tx(one(".wg-nav-label", a)) || tx(a)).replace(/[0-9]+/g, "").trim();
        if (l) {
          a.setAttribute("title", l);
          if (!a.getAttribute("aria-label")) a.setAttribute("aria-label", l);
        }
      });
      var ffl = one(".wg-topbar ul.right>li.av-m-ff:not(.rss)");
      if (ffl)
        all(".wg-topbar ul.right>li").forEach(function (x) {
          var c = x.classList;
          if (
            c.contains("wg-nav") ||
            c.contains("av-m") ||
            c.contains("al-theme") ||
            c.contains("av-m-x") ||
            c.contains("login") ||
            one("form", x) ||
            getComputedStyle(x).display === "none"
          )
            return;
          c.add("av-m-x");
          ffl.parentNode.insertBefore(x, ffl.nextSibling);
        });
      if (!d.body.getAttribute("data-avm")) {
        d.body.setAttribute("data-avm", "1");
        d.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && POP) closePop();
        });
      }
    }
    /* suggerimenti al passaggio del mouse, nello stile del pannello a destra (al posto di quelli grigi del browser) */
    var TIP = null,
      TNO = ".wg-topbar li.wg-nav a, .wg-topbar li.al-tt-li a, .wg-topbar .al-tt-btn, .wg-topbar li.al-cal-li a",
      TSEL =
        ".wg-topbar [title], .wg-topbar ul.left>li.menu>a, .wg-topbar [data-av-tip], .al3-ns [title], .al3-ns [data-av-tip], .al3-pbar [title], .al3-pbar [data-av-tip], .al3-tools [title]";
    function tipShow(t) {
      if (t.matches(TNO)) {
        t.removeAttribute("title");
        t.removeAttribute("data-av-tip");
        return;
      }
      var s = t.getAttribute("title");
      if (s) {
        t.setAttribute("data-av-tip", s);
        t.removeAttribute("title");
        if (!t.getAttribute("aria-label")) t.setAttribute("aria-label", s);
      }
      s = t.getAttribute("data-av-tip") || (t.closest(".wg-topbar") ? t.getAttribute("aria-label") : "");
      if (!s) return;
      if (!TIP) {
        TIP = d.createElement("div");
        TIP.className = "av-tip";
        TIP.setAttribute("role", "tooltip");
        d.body.appendChild(TIP);
      }
      var p = s.split("|");
      TIP.innerHTML = esc(p[0]) + (p[1] ? "<small>" + esc(p.slice(1).join(" ")) + "</small>" : "");
      TIP.classList.add("is-on");
      var r = t.getBoundingClientRect(),
        w = TIP.offsetWidth,
        h = TIP.offsetHeight,
        x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8),
        y = t.closest(".wg-topbar") ? r.top + r.height / 2 + 23 : r.bottom + 10;
      if (y + h > innerHeight - 8) y = r.top - h - 10;
      TIP.style.left = Math.round(x) + "px";
      TIP.style.top = Math.round(y) + "px";
    }
    function tips() {
      if (d.documentElement.getAttribute("data-avtip")) return;
      d.documentElement.setAttribute("data-avtip", "1");
      d.addEventListener(
        "mouseover",
        function (e) {
          var t = e.target.closest && e.target.closest(TSEL);
          if (t) tipShow(t);
        },
        true,
      );
      d.addEventListener(
        "focusin",
        function (e) {
          var t = e.target.closest && e.target.closest(TSEL);
          if (t && t.matches && t.matches(":focus-visible")) tipShow(t);
        },
        true,
      );
      function hide(e) {
        var t = e.target.closest && e.target.closest("[data-av-tip]");
        if (!t || !TIP) return;
        if (e.relatedTarget && t.contains(e.relatedTarget)) return;
        TIP.classList.remove("is-on");
      }
      d.addEventListener("mouseout", hide, true);
      d.addEventListener("focusout", hide, true);
      window.addEventListener(
        "scroll",
        function () {
          if (TIP) TIP.classList.remove("is-on");
        },
        { passive: true },
      );
    }
    /* Messenger: lettura di un messaggio come una lettera (mittente in testa, testo a tutta larghezza) */
    function msgView() {
      var b = d.body;
      if (!b || b.id !== "msg" || !b.classList.contains("code-03")) return;
      all("li.post").forEach(function (li) {
        if (li.getAttribute("data-avmv")) return;
        var tb = one(":scope > table", li);
        if (!tb) return;
        li.setAttribute("data-avmv", "1");
        li.classList.add("av-mv");
        var nick = one(".nick a", li),
          img = one("td.left .avatar img", li),
          g = tx(one(".u_group dd", li)),
          ps = tx(one(".u_posts dd", li)),
          jn = tx(one(".u_joined dd", li)),
          when = tx(one(".when", li)).replace(/^inviato il\s*/i, ""),
          btn = one("tr.top .mini_buttons.rt", li);
        if (/^(utente|member)$/i.test(g)) g = "Nuovo arrivato";
        var h = d.createElement("div");
        h.className = "av-mv-head";
        h.innerHTML =
          '<a class="av-mv-ava"' +
          (nick ? ' href="' + esc(nick.getAttribute("href") || "#") + '"' : "") +
          ">" +
          (img ? '<img src="' + esc(img.getAttribute("src")) + '" alt="">' : "<span>" + esc((tx(nick) || "?").charAt(0)) + "</span>") +
          '</a><div class="av-mv-who"><small class="av-mv-k">Da</small>' +
          (nick ? '<a href="' + esc(nick.getAttribute("href") || "#") + '">' + esc(tx(nick)) + "</a>" : "<b>" + esc("Utente") + "</b>") +
          "<small>" +
          esc([g, ps ? ps + " messaggi" : "", jn ? "iscritto il " + jn : ""].filter(Boolean).join(" · ")) +
          '</small></div><div class="av-mv-side"><span class="av-mv-when">' +
          esc(when) +
          "</span></div>";
        if (btn) one(".av-mv-side", h).appendChild(btn);
        li.insertBefore(h, tb);
      });
    }
    /* utenti collegati: una scheda per persona (ritratto, personaggio, dove si trova, da quanto) */
    function onlineView() {
      var b = d.body;
      if (!b || b.id !== "online") return;
      var list = one(".online ol.big_list") || one("ol.big_list");
      if (!list || list.getAttribute("data-avon")) return;
      list.setAttribute("data-avon", "1");
      list.classList.add("av-on-list");
      var GRP = { gruppo1: "Staff", gruppo2: "Giocatore", gruppo3: "Lettore" },
        MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
        PIN =
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/></svg>';
      function ago(t) {
        if (!t) return "";
        var m = Math.round((Date.now() - t) / 6e4),
          x = new Date(t);
        if (m < 1) return "adesso";
        if (m < 60) return m + " min fa";
        return "alle " + x.getHours() + ":" + ("0" + x.getMinutes()).slice(-2);
      }
      var nu = 0,
        ng = 0;
      all(":scope > li", list).forEach(function (li) {
        var mid = (li.className.match(/\bbox_m(\d+)/) || [])[1] || "",
          nick = one(".bb .nick a", li),
          img = one(".aa img", li),
          dev = one(".bb .nick div", li),
          what = one(".yy .what", li),
          wl = what ? one("a", what) : null,
          whenEl = one(".yy .when", li),
          mp = one(".zz .mini_buttons a", li);
        if (mid) nu++;
        else ng++;
        var g = "";
        if (nick)
          Object.keys(GRP).forEach(function (k) {
            if (nick.classList.contains(k)) g = k;
          });
        var doing = what
            ? tx(what)
                .replace(wl ? tx(wl) : "\u0000", "")
                .replace(/[:\s]+$/, "")
            : "",
          t = whenEl ? (W.parseWhen ? W.parseWhen(tx(whenEl)) : 0) : 0,
          name = nick ? tx(nick) : tx(one(".bb .nick", li)) || "Visitatore";
        var c = d.createElement("div");
        c.className = "av-on-card" + (mid ? "" : " is-guest") + (li.classList.contains("box_mine") ? " is-me" : "") + (g ? " av-on-" + g : "");
        c.innerHTML =
          (mid
            ? '<a class="av-on-pic" href="' +
              esc(nick.getAttribute("href") || "#") +
              '" tabindex="-1" aria-hidden="true">' +
              (img ? '<img src="' + esc(img.getAttribute("src")) + '" alt="" loading="lazy">' : "<span>" + esc(name.charAt(0)) + "</span>") +
              "</a>"
            : '<span class="av-on-pic av-on-guest" aria-hidden="true">\u2726</span>') +
          '<div class="av-on-id">' +
          (mid
            ? '<a class="av-on-name" href="' + esc(nick.getAttribute("href") || "#") + '">' + esc(name) + "</a>"
            : '<b class="av-on-name">' + esc(/^\s*$/.test(name) ? "Visitatore" : name) + "</b>") +
          '<small class="av-on-sub">' +
          (g ? '<em class="av-on-g">' + GRP[g] + "</em>" : "") +
          '<span class="av-on-pl"></span></small></div>' +
          (mp && mid
            ? '<a class="av-on-mp" href="' +
              esc(mp.getAttribute("href") || "#") +
              '" aria-label="Scrivi un messaggio a ' +
              esc(name) +
              '" data-av-tip="Messaggio">' +
              MAIL +
              "</a>"
            : "") +
          '<div class="av-on-act">' +
          PIN +
          '<span class="av-on-doing">' +
          esc(doing || "In giro per il forum") +
          (wl ? ' <a href="' + esc(wl.getAttribute("href") || "#") + '">' + esc(tx(wl)) + "</a>" : "") +
          "</span>" +
          (t ? '<time title="' + esc(tx(whenEl)) + '">' + ago(t) + "</time>" : "") +
          "</div>" +
          (dev && tx(dev) ? '<small class="av-on-dev" title="Visibile solo allo staff">' + esc(tx(dev)) + "</small>" : "");
        li.classList.add("av-on-li");
        li.insertBefore(c, li.firstChild);
        if (mid && W.getChar)
          Promise.resolve(W.getChar(mid))
            .then(function (ch) {
              ch = ch || {};
              if (ch.nome && ch.nome !== name) {
                var n = one(".av-on-name", c);
                n.textContent = ch.nome;
                one(".av-on-pl", c).textContent = "Interpretato da " + name;
              }
              if (ch.ritratto) {
                var p = one(".av-on-pic", c);
                p.innerHTML = '<img src="' + esc(ch.ritratto) + '" alt="" loading="lazy">';
              }
            })
            .catch(function () {});
      });
      var bar = one(".online .title.bottom") || one(".title.bottom");
      var head = d.createElement("div");
      head.className = "av-on-head";
      head.innerHTML =
        '<p class="av-on-count"><b>' +
        nu +
        "</b> " +
        (nu === 1 ? "utente" : "utenti") +
        (ng ? " · <b>" + ng + "</b> " + (ng === 1 ? "visitatore" : "visitatori") : "") +
        "</p>";
      if (bar) head.appendChild(bar);
      list.parentNode.insertBefore(head, list);
    }
    /* gruppi di sezioni in homepage: quando si chiudono e riaprono, ForumFree riscrive la classe del gruppo
   (solo "skin_tbl box_minus/box_plus") e la grafica si perde; qui le nostre classi vengono rimesse subito */
    function keepCats() {
      if (!window.MutationObserver) return;
      var skip = { skin_tbl: 1, box_minus: 1, box_plus: 1, nascosta: 1 };
      var mo = new MutationObserver(function (ms) {
        ms.forEach(function (m) {
          var el = m.target,
            miss = String(m.oldValue || "")
              .split(/\s+/)
              .filter(function (c) {
                return c && !skip[c] && !el.classList.contains(c);
              });
          if (miss.length) el.classList.add.apply(el.classList, miss);
        });
      });
      all("ul.board>li.skin_tbl[id]").forEach(function (li) {
        if (li.getAttribute("data-avkeep")) return;
        li.setAttribute("data-avkeep", "1");
        mo.observe(li, { attributes: true, attributeFilter: ["class"], attributeOldValue: true });
      });
    }
    function boot() {
      [keepCats, cats, cards, page, themeBtn, menus, tips, msgView, onlineView].forEach(function (fn) {
        W.safe(fn);
      });
      setTimeout(function () {
        W.safe(cats);
        W.safe(cards);
        W.safe(themeBtn);
      }, 800);
      setTimeout(function () {
        W.safe(themeBtn);
        W.safe(menus);
      }, 2000);
    }
    (W.after = W.after || []).push(boot);
  }
  if (window.WG && window.WG.ready) {
    run(window.WG);
    (window.WG.after || []).forEach(function (fn) {
      if (fn.name === "boot") window.WG.safe(fn);
    });
  } else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();

/* ===== OLTRE LA FOSCHIA - CALENDARIO: giocate in corso, turni, eventi e assenze =====
   Si apre dall'icona accanto a "Tocca a te" (o con #calendario nell'indirizzo).
   Legge i dati solo quando si preme Aggiorna, e solo dall'API di ForumFree (api.php): nessuna pagina
   viene aperta, quindi le visite delle discussioni non cambiano. Le sezioni si rileggono solo se hanno
   messaggi nuovi, le discussioni solo se e' cambiato il numero di risposte e se le hai gia' lette
   (cosi' il segno "nuovo" resta finche' non le apri tu). In memoria, solo nel browser di chi lo usa:
   id delle discussioni, titoli, id di chi ha scritto e date dei messaggi, date delle assenze.
   - Ogni turno dura C.turnDays giorni (7) dall'ultimo messaggio; tocca a chi aspetta da piu' tempo.
   - Eventi: discussioni di gioco con il titolo che comincia per [Evento] (date facoltative nel titolo).
   - Assenze: messaggi nel topic C.absenceTopic, es. "Assente dal 10/12 al 15/12"; i giorni di assenza
     di chi deve rispondere spostano la scadenza in avanti. */
(function () {
  function run(W) {
    if (W.alCalDone) return;
    W.alCalDone = true;
    var C = W.C || {},
      d = document,
      esc = W.esc;
    function one(s, r) {
      return (r || d).querySelector(s);
    }
    function all(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function tx(e) {
      return e
        ? String(e.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
    }
    function P(v) {
      return Promise.resolve(v);
    }
    var ME = String((W.myId && W.myId()) || "");
    if (!ME) return;
    var GAME = (C.turnSections || []).map(String),
      SKIP = (C.turnSkip || []).map(String),
      DAY = 864e5,
      TURN = +(C.turnDays || 7),
      WIN = 12,
      ACTIVE = 45,
      MAXS = 8,
      MAXT = 12,
      KEY = "al-cal1",
      CID = String(C.forumId || "1090762");
    var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
      GG = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"],
      GW = ["domenica", "luned\u00ec", "marted\u00ec", "mercoled\u00ec", "gioved\u00ec", "venerd\u00ec", "sabato"];
    var ICO =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></svg>';
    function dec(h) {
      var t = d.createElement("textarea");
      t.innerHTML = String(h || "");
      return t.value;
    }
    function day0(t) {
      var x = new Date(t);
      x.setHours(0, 0, 0, 0);
      return x.getTime();
    }
    function dm(t) {
      var x = new Date(t);
      return x.getDate() + "/" + (x.getMonth() + 1);
    }
    function when(s) {
      return W.parseWhen(String(s || "").replace(/^\s*inviato il\s*/i, "")) || 0;
    }
    function aj(u) {
      return fetch(u + "&cookie=1", { credentials: "same-origin" }).then(function (r) {
        if (!r.ok) throw new Error("api " + r.status);
        return r.json();
      });
    }
    function plain(h) {
      var x = new DOMParser().parseFromString(String(h || ""), "text/html");
      return String(x.body ? x.body.textContent : "")
        .replace(/\s+/g, " ")
        .trim();
    }
    function msgs(j) {
      return ((j && j.messages) || [])
        .map(function (m) {
          var u = (m && m.user) || {},
            i = (m && m.info) || {};
          return m && m.id && u.id ? { id: String(m.id), m: String(u.id), t: Date.parse(i.date || "") || 0, c: m.content } : null;
        })
        .filter(Boolean);
    }
    function load() {
      var o = null;
      try {
        o = JSON.parse(localStorage.getItem(KEY) || "null");
      } catch (e) {}
      return o && o.v === 1 ? o : { v: 1, api: null, sec: {}, top: {}, abs: null };
    }
    function save(o) {
      try {
        var keep = {};
        Object.keys(o.sec).forEach(function (f) {
          (o.sec[f].rows || []).forEach(function (r) {
            keep[r.t] = 1;
          });
        });
        Object.keys(o.top).forEach(function (t) {
          if (!keep[t]) delete o.top[t];
        });
        localStorage.setItem(KEY, JSON.stringify(o));
      } catch (e) {}
    }
    /* ----- date scritte a mano: 10/12, 10/12/2026, 10 dicembre, "dal 10 al 15/12" ----- */
    function mon(w) {
      w = String(w || "")
        .toLowerCase()
        .slice(0, 3);
      for (var i = 0; i < 12; i++) if (MESI[i].slice(0, 3) === w) return i;
      return -1;
    }
    function dates(t, ref) {
      var out = [],
        R = new Date(ref || Date.now()),
        m;
      t = String(t || "").replace(
        /\bdal\s+(\d{1,2})\s+al\s+(\d{1,2})((?:\s*[\/.\-]\s*\d{1,2}(?:[\/.\-]\d{2,4})?)|(?:\s+[a-z\u00e0-\u00f9]{3,}))/gi,
        "dal $1$3 al $2$3",
      );
      var re = /\b(\d{1,2})(?:\s*[\/.\-]\s*(\d{1,2})(?:[\/.\-](\d{2,4}))?|\s+([a-z]{3,9})\.?(?:\s+(\d{4}))?)/gi;
      while ((m = re.exec(t))) {
        var dd = +m[1],
          mm = m[2] ? +m[2] - 1 : mon(m[4]),
          yy = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : m[5] ? +m[5] : 0;
        if (mm < 0 || mm > 11 || dd < 1 || dd > 31) continue;
        var y = yy || R.getFullYear(),
          x = new Date(y, mm, dd).getTime();
        if (!yy && x < (ref || Date.now()) - 60 * DAY) x = new Date(y + 1, mm, dd).getTime();
        out.push(x);
      }
      return out;
    }
    function isEvent(ti) {
      return /^\s*[\[(]\s*evento\b|^\s*evento\s*[:\-\u2013\u2014]/i.test(String(ti || ""));
    }
    function evTitle(ti) {
      return (
        String(ti || "")
          .replace(/^\s*[\[(]\s*evento\s*[\])]?\s*[:\-\u2013\u2014]?\s*/i, "")
          .replace(/^\s*evento\s*[:\-\u2013\u2014]\s*/i, "")
          .replace(/\s*[(\[]\s*\d{1,2}[^)\]]*[)\]]\s*$/, "") || ti
      );
    }
    /* ----- turni (stessa regola di "Tocca a te") ----- */
    function merge(a, b) {
      var by = {};
      (a || []).concat(b || []).forEach(function (x) {
        if (x && x[2]) by[x[2]] = x;
      });
      return Object.keys(by)
        .map(function (k) {
          return by[k];
        })
        .sort(function (x, y) {
          return +x[2] - +y[2];
        });
    }
    function turnOf(seq) {
      var w = seq
          .filter(function (x) {
            return SKIP.indexOf(String(x[0])) < 0;
          })
          .slice(-WIN),
        last = {};
      w.forEach(function (x, i) {
        last[x[0]] = i;
      });
      var order = Object.keys(last).sort(function (a, b) {
        return last[a] - last[b];
      });
      return { order: order, next: order.length > 1 ? order[0] : "", solo: order.length < 2 };
    }
    function awayAt(abs, mid, t) {
      for (var i = 0; i < abs.length; i++) {
        var x = abs[i];
        if (x.m === mid && t >= x.a && t <= x.b) return x;
      }
      return null;
    }
    function due(lt, mid, abs) {
      var end = lt + TURN * DAY,
        used = {},
        frozen = 0,
        again = true,
        n = 0;
      while (again && n++ < 12) {
        again = false;
        abs.forEach(function (x, i) {
          if (used[i] || x.m !== mid) return;
          var s = Math.max(x.a, lt),
            e = Math.min(x.b, end);
          if (e > s) {
            used[i] = 1;
            end += e - s;
            frozen += e - s;
            again = true;
          }
        });
      }
      return { end: end, frozen: frozen };
    }
    /* ----- caricamento ----- */
    function api(o) {
      return aj("/api.php?cid=" + CID)
        .then(function (j) {
          var s = {},
            k = {};
          (function walk(list) {
            (list || []).forEach(function (x) {
              var id = String(x.id || "");
              if (id) {
                var lt = x.lastTopic || {},
                  v = {
                    n: dec(x.name || ""),
                    d: lt.date ? Date.parse(lt.date) : 0,
                    c: +(x.topics || 0),
                    k: +(x.topics || 0) + "/" + +(x.replies || 0) + "@" + (lt.date || ""),
                  };
                k[id] = v.k;
                if (GAME.indexOf(id) > -1) s[id] = v;
              }
              walk(x.subsections || x.sections);
            });
          })(j.sections);
          o.api = { t: Date.now(), s: s, k: k };
          return s;
        })
        .catch(function () {
          return (o.api && o.api.s) || {};
        });
    }
    function sections(o, s) {
      var now = Date.now(),
        ids = Object.keys(s)
          .filter(function (f) {
            return s[f].d ? s[f].d > now - ACTIVE * DAY : s[f].c > 0;
          })
          .sort(function (a, b) {
            return s[b].d - s[a].d || s[b].c - s[a].c;
          }),
        todo = ids
          .filter(function (f) {
            var c = o.sec[f];
            return !c || c.k !== s[f].k;
          })
          .slice(0, MAXS);
      Object.keys(o.sec).forEach(function (f) {
        if (ids.indexOf(f) < 0) delete o.sec[f];
      });
      return Promise.all(
        todo.map(function (f) {
          return aj("/api.php?f=" + f)
            .then(function (j) {
              o.sec[f] = { k: s[f].k, n: s[f].n, rows: rowsOf(j) };
            })
            .catch(function () {});
        }),
      ).then(function () {
        return ids;
      });
    }
    function topics(o, ids) {
      var now = Date.now(),
        list = [];
      ids.forEach(function (f) {
        var c = o.sec[f];
        if (!c) return;
        (c.rows || []).forEach(function (r) {
          if (r.x) return;
          var ev = isEvent(r.ti),
            span = ev ? dates(r.ti, r.lt) : [];
          if ((r.lt || 0) < now - ACTIVE * DAY && !(span.length && span[span.length - 1] > now)) return;
          list.push({ f: f, sn: c.n, r: r });
        });
      });
      list.sort(function (a, b) {
        return (b.r.lt || 0) - (a.r.lt || 0);
      });
      var todo = list
        .filter(function (x) {
          var c = o.top[x.r.t];
          return (!c || c.n !== x.r.n) && !x.r.u;
        })
        .slice(0, MAXT);
      return Promise.all(
        todo.map(function (x) {
          var tot = x.r.n + 1,
            got = [];
          function pg(st, k) {
            return aj("/api.php?t=" + x.r.t + (st ? "&st=" + st : "")).then(function (j) {
              var ms = msgs(j);
              got = got.concat(ms);
              if (ms.length && st + ms.length < tot && k < 2) return pg(st + ms.length, k + 1);
            });
          }
          return pg(Math.max(0, tot - 15), 0)
            .then(function () {
              var old = (o.top[x.r.t] || {}).p || [];
              o.top[x.r.t] = {
                n: x.r.n,
                p: merge(
                  old,
                  got.map(function (q) {
                    return [q.m, q.t, q.id];
                  }),
                ).slice(-30),
              };
            })
            .catch(function () {});
        }),
      ).then(function () {
        return list;
      });
    }
    function absences(o) {
      var id = String(C.absenceTopic || "");
      if (!id) return P([]);
      var A = o.abs,
        K = (o.api && o.api.k) || {};
      if (A && A.id === id && A.f && A.k && K[A.f] === A.k) return P(A.l);
      var all = [],
        info = {};
      function pg(st, k) {
        return aj("/api.php?t=" + id + (st ? "&st=" + st : "")).then(function (j) {
          if (j.info) info = j.info;
          var ms = msgs(j);
          all = all.concat(ms);
          var tot = +(info.replies || 0) + 1,
            nx = st + ms.length;
          if (!st && nx < tot - 45) nx = tot - 45;
          if (ms.length && nx < tot && k < 4) return pg(nx, k + 1);
        });
      }
      return pg(0, 0)
        .then(function () {
          var map = {},
            seen = {},
            sp = String(info.start_pid || "");
          all
            .sort(function (a, b) {
              return a.t - b.t;
            })
            .forEach(function (q) {
              if (seen[q.id] || q.id === sp) return;
              seen[q.id] = 1;
              var m = q.m,
                t0 = q.t || Date.now(),
                t = plain(q.c);
              if (!t || /GG\/MM/i.test(t)) return;
              if (/rientrat|tornat|sono di nuovo|fine (dell')?assenza|annull/i.test(t)) {
                (map[m] || []).forEach(function (p) {
                  if (p[1] > t0) p[1] = t0;
                });
                return;
              }
              var ds = dates(t, t0),
                a,
                z;
              if (!ds.length && !/\bassent|\bvia\b|vacanz|ferie|impegn|\bpausa|non (ci )?sar[o\u00f2]|non potr[o\u00f2]|\bfuori\b|lontan|\bgiorn/i.test(t))
                return;
              if (ds.length > 1) {
                a = ds[0];
                z = ds[ds.length - 1];
              } else if (ds.length === 1) {
                if (/\b(dal|da|a partire)\b/i.test(t) && !/\bfino\b/i.test(t)) {
                  a = ds[0];
                  z = ds[0] + 6 * DAY;
                } else {
                  a = day0(t0);
                  z = ds[0];
                }
              } else {
                a = day0(t0);
                var nd = t.match(/\b(\d{1,2})\s+giorn/i);
                z = a + ((nd ? Math.max(1, +nd[1]) : 7) - 1) * DAY;
              }
              if (z < a) {
                var k = a;
                a = z;
                z = k;
              }
              (map[m] = map[m] || []).push([day0(a), day0(z) + DAY - 1]);
            });
          var l = [];
          Object.keys(map).forEach(function (m) {
            map[m].forEach(function (p) {
              if (p[1] > p[0]) l.push({ m: m, a: p[0], b: p[1] });
            });
          });
          var f = String(info.section_id || "");
          o.abs = { id: id, f: f, k: K[f] || "", l: l };
          return l;
        })
        .catch(function () {
          return (o.abs && o.abs.l) || [];
        });
    }
    function rowsOf(j) {
      return (j.threads || []).map(function (x) {
        var i = x.info || {},
          n = i.stats || {},
          a = i.start || {},
          z = i.last || {};
        return {
          t: String(x.id),
          ti: dec(x.title || ""),
          st: String(a.id || ""),
          lw: String(z.id || ""),
          lt: Date.parse(z.date || "") || 0,
          n: +(n.replies || 0),
          x: /clos|chius/i.test(String(i.status || "")) ? 1 : 0,
          u: +(i.unread || 0) ? 1 : 0,
        };
      });
    }
    function done(o) {
      var id = String(C.doneSection || ""),
        K = (o.api && o.api.k) || {};
      if (!id) return P();
      var c = o.done;
      if (c && c.k && c.k === K[id]) return P();
      return aj("/api.php?f=" + id)
        .then(function (j) {
          o.done = { k: K[id] || "", n: dec((j.info && j.info.name) || "Giocate concluse"), rows: rowsOf(j).slice(0, 30) };
        })
        .catch(function () {});
    }
    function doneList(o) {
      var list = [],
        seen = {};
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          if (r.x && !seen[r.t]) {
            seen[r.t] = 1;
            list.push({ f: f, sn: o.sec[f].n, r: r });
          }
        });
      });
      if (o.done)
        (o.done.rows || []).forEach(function (r) {
          if (!seen[r.t]) {
            seen[r.t] = 1;
            list.push({ f: String(C.doneSection || ""), sn: o.done.n, r: r });
          }
        });
      return list
        .sort(function (a, b) {
          return (b.r.lt || 0) - (a.r.lt || 0);
        })
        .slice(0, 30)
        .map(function (x) {
          var r = x.r,
            tp = o.top[r.t],
            parts = [];
          (tp ? tp.p : []).concat([[r.st], [r.lw]]).forEach(function (q) {
            var m = q && q[0];
            if (m && parts.indexOf(m) < 0 && SKIP.indexOf(String(m)) < 0) parts.push(m);
          });
          return {
            t: r.t,
            ti: r.ti,
            sn: x.sn,
            ev: isEvent(r.ti),
            lt: r.lt || 0,
            lw: r.lw,
            parts: parts,
            order: parts,
            done: true,
            st: "done",
            mine: false,
            me: parts.indexOf(ME) > -1,
          };
        });
    }
    /* ----- modello: una voce per giocata ----- */
    function uniq(list) {
      var by = {};
      list.forEach(function (x) {
        var k = x.r.t,
          c = by[k];
        if (!c || (x.r.lt || 0) > (c.r.lt || 0)) by[k] = x;
      });
      return Object.keys(by).map(function (k) {
        return by[k];
      });
    }
    function model(o, list, abs) {
      var now = Date.now();
      return uniq(list).map(function (x) {
        var r = x.r,
          tp = o.top[r.t],
          seq = tp ? tp.p.slice() : [],
          lp = seq[seq.length - 1],
          g = { t: r.t, ti: r.ti, sn: x.sn, ev: isEvent(r.ti), lt: Math.max(r.lt || 0, lp ? lp[1] : 0), parts: [], next: "", solo: false, exact: !!tp };
        if (tp && r.lw && lp && lp[0] !== r.lw && (r.lt || 0) > lp[1]) seq.push([r.lw, r.lt, ""]);
        if (seq.length) {
          var seen = {};
          seq.forEach(function (q) {
            if (!seen[q[0]] && SKIP.indexOf(String(q[0])) < 0) {
              seen[q[0]] = 1;
              g.parts.push(q[0]);
            }
          });
          var t = turnOf(seq);
          g.next = t.next;
          g.solo = t.solo;
          g.order = t.order;
        } else {
          [r.st, r.lw].forEach(function (m) {
            if (m && g.parts.indexOf(m) < 0) g.parts.push(m);
          });
          g.solo = g.parts.length < 2;
          g.next = g.solo
            ? ""
            : g.parts.filter(function (m) {
                return m !== r.lw;
              })[0] || "";
          g.order = g.next
            ? [g.next].concat(
                g.parts.filter(function (m) {
                  return m !== g.next;
                }),
              )
            : g.parts.slice();
        }
        if (g.ev) {
          g.span = dates(r.ti, r.lt);
          if (g.span.length === 1) g.span.push(g.span[0]);
        }
        if (!g.solo && g.lt) {
          var dd = due(g.lt, g.next, abs);
          g.due = dd.end;
          g.frozen = dd.frozen;
          var aw = awayAt(abs, g.next, now);
          g.away = aw;
          g.st = aw ? "pause" : g.due < now ? "late" : g.due - now < 2 * DAY ? "soon" : "ok";
        } else g.st = "wait";
        g.mine = g.next === ME;
        return g;
      });
    }
    /* ----- nomi e ritratti ----- */
    var WHO = {};
    function who(mid) {
      if (!WHO[mid])
        WHO[mid] = P(W.getChar(mid))
          .then(function (c) {
            c = c || {};
            return { name: c.nome || c.nick || "", nick: c.nick || "", pic: (c.nome && c.ritratto) || c.ava || "" };
          })
          .catch(function () {
            return { name: "", nick: "", pic: "" };
          });
      return WHO[mid];
    }
    function fillNames(root) {
      all("[data-mid]", root).forEach(function (n) {
        var mid = n.getAttribute("data-mid");
        who(mid).then(function (w) {
          if (n.classList.contains("av-cal-av")) {
            n.title = w.name + (w.nick && w.nick !== w.name ? " (" + w.nick + ")" : "");
            if (w.pic) n.innerHTML = '<img src="' + esc(w.pic) + '" alt="">';
            else n.textContent = (w.name || "?").charAt(0);
          } else n.textContent = mid === ME && !n.classList.contains("av-cal-nm") ? "te" : w.name || "?";
        });
      });
    }

    /* ----- eventi: "[Evento]" diventa un'etichetta dorata, con le date leggibili ----- */
    function fmtSpan(sp) {
      if (!sp.length) return "";
      var a = new Date(sp[0]),
        b = new Date(sp[sp.length - 1]);
      if (sp.length < 2 || day0(sp[0]) === day0(sp[sp.length - 1])) return a.getDate() + " " + MESI[a.getMonth()];
      return a.getMonth() === b.getMonth()
        ? "dal " + a.getDate() + " al " + b.getDate() + " " + MESI[b.getMonth()]
        : "dal " + a.getDate() + " " + MESI[a.getMonth()] + " al " + b.getDate() + " " + MESI[b.getMonth()];
    }
    function decorate() {
      var w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT, {
          acceptNode: function (n) {
            return /^\s*[\[(]\s*evento\s*[\])]/i.test(n.nodeValue) &&
              !(n.parentElement && n.parentElement.closest("script,style,textarea,input,select,[contenteditable],.av-pop,.av-ev-done"))
              ? 1
              : 3;
          },
        }),
        list = [],
        n;
      while ((n = w.nextNode())) list.push(n);
      list.forEach(function (n) {
        var el = n.parentElement;
        if (!el) return;
        var raw = n.nodeValue,
          span = dates(raw, Date.now()),
          ti = evTitle(raw).trim(),
          head = el.closest(".av-thead"),
          frag = d.createDocumentFragment(),
          chip = d.createElement("em");
        chip.className = "av-ev-chip";
        chip.textContent = "Evento";
        if (head) {
          var kick = one(".al-topic-kick", head);
          if (kick && !one(".av-ev-chip", kick)) kick.appendChild(chip);
          head.classList.add("av-thead-ev");
        } else frag.appendChild(chip);
        frag.appendChild(d.createTextNode(ti));
        if (span.length) {
          var wh = d.createElement("small");
          wh.className = "av-ev-when";
          wh.textContent = fmtSpan(span);
          frag.appendChild(wh);
        }
        el.replaceChild(frag, n);
        el.classList.add("av-ev-done");
        var row = el.closest("li.wg-trow");
        if (row) row.classList.add("av-ev-row");
      });
    }
    /* ----- finestra ----- */
    var box = null,
      trig = null,
      S = { y: 0, m: 0, sel: 0, data: null, done: [], abs: [], busy: false, f: "all", t: 0 };
    function chip(g) {
      var now = Date.now();
      if (g.done) return '<span class="av-cal-due">Conclusa' + (g.lt ? " \u00b7 " + dm(g.lt) : "") + "</span>";
      if (g.st === "wait") return '<span class="av-cal-due">In attesa di altri</span>';
      if (g.st === "pause")
        return '<span class="av-cal-due" title="Il conteggio riparte al rientro">In pausa \u00b7 assente fino al ' + dm(g.away.b) + "</span>";
      var left = g.due - now,
        lab;
      if (left < 0) {
        var n = Math.ceil(-left / DAY);
        lab = "Scaduto da " + n + (n === 1 ? " giorno" : " giorni");
      } else if (day0(g.due) === day0(now)) lab = "Scade oggi";
      else if (day0(g.due) === day0(now + DAY)) lab = "Scade domani";
      else lab = "Fra " + Math.ceil(left / DAY) + " giorni";
      return (
        '<span class="av-cal-due" title="Scadenza: ' +
        esc(GW[new Date(g.due).getDay()] + " " + dm(g.due)) +
        (g.frozen ? " (spostata per assenza)" : "") +
        '">' +
        lab +
        (g.frozen ? " \u00b7 +" + Math.round(g.frozen / DAY) + " g" : "") +
        "</span>"
      );
    }
    function card(g) {
      var ord = (g.order && g.order.length ? g.order : g.parts).slice(),
        pp =
          ord
            .slice(0, 6)
            .map(function (m, i) {
              return '<i class="av-cal-av' + (i === 0 && g.st !== "wait" && !g.done ? " is-cur" : "") + '" data-mid="' + esc(m) + '"></i>';
            })
            .join("") + (ord.length > 6 ? '<i class="av-cal-av av-cal-more">+' + (ord.length - 6) + "</i>" : "");
      var w = g.done
        ? g.lw
          ? 'Ultimo messaggio di <b data-mid="' + esc(g.lw) + '">\u2026</b>'
          : "Conclusa"
        : g.st === "wait"
          ? "Solo " + (g.parts[0] ? '<b data-mid="' + esc(g.parts[0]) + '">\u2026</b>' : "un giocatore")
          : g.mine
            ? "<b>Tocca a te</b>"
            : 'Tocca a <b data-mid="' + esc(g.next) + '">\u2026</b>';
      return (
        '<a class="av-cal-g is-' +
        g.st +
        (g.mine ? " is-me" : "") +
        (g.ev ? " is-ev" : "") +
        '" href="/?t=' +
        esc(g.t) +
        '&amp;view=getnewpost"><span class="av-cal-g-top"><small>' +
        esc(g.sn || "") +
        "</small>" +
        (g.ev
          ? '<em class="av-cal-tag">Evento' +
            (g.span && g.span.length ? " \u00b7 " + dm(g.span[0]) + (g.span[1] !== g.span[0] ? "\u2013" + dm(g.span[1]) : "") : "") +
            "</em>"
          : "") +
        '</span><b class="av-cal-g-ti">' +
        esc(g.ev ? evTitle(g.ti) : g.ti) +
        '</b><span class="av-cal-g-pp"' +
        (g.done ? "" : ' title="In ordine di turno"') +
        ">" +
        pp +
        '</span><span class="av-cal-g-bot"><span class="av-cal-who">' +
        w +
        "</span>" +
        chip(g) +
        "</span></a>"
      );
    }
    function awayRow(x) {
      var now = Date.now(),
        on = now >= x.a && now <= x.b;
      return (
        '<div class="av-cal-a' +
        (on ? " is-on" : "") +
        '"><i class="av-cal-av" data-mid="' +
        esc(x.m) +
        '"></i><span><b data-mid="' +
        esc(x.m) +
        '">\u2026</b><small>' +
        (on ? "Assente fino al " + dm(x.b) : "Dal " + dm(x.a) + " al " + dm(x.b)) +
        "</small></span></div>"
      );
    }
    function dayInfo(t) {
      var e = t + DAY - 1,
        g = S.data || [];
      return {
        turn: g.filter(function (x) {
          return x.due && x.st !== "wait" && x.due >= t && x.due <= e;
        }),
        ev: g.filter(function (x) {
          return x.ev && x.span && x.span.length && x.span[0] <= e && x.span[1] + DAY - 1 >= t;
        }),
        away: S.abs.filter(function (x) {
          return x.a <= e && x.b >= t;
        }),
      };
    }
    function grid() {
      var first = new Date(S.y, S.m, 1),
        start = first.getTime() - ((first.getDay() + 6) % 7) * DAY,
        today = day0(Date.now()),
        h = "";
      GG.forEach(function (n) {
        h += '<span class="av-cal-wd">' + n + "</span>";
      });
      for (var i = 0; i < 42; i++) {
        var t = day0(start + i * DAY + 3600e3 * 3),
          dt = new Date(t),
          inm = dt.getMonth() === S.m,
          inf = dayInfo(t),
          cls =
            "av-cal-d" +
            (inm ? "" : " is-out") +
            (t === today ? " is-today" : "") +
            (t < today ? " is-past" : "") +
            (S.sel === t ? " is-sel" : "") +
            (inf.ev.length ? " has-ev" : "") +
            (inf.away.length ? " has-away" : "");
        var dots = "";
        if (inf.turn.length) {
          var me = inf.turn.some(function (x) {
            return x.mine;
          });
          dots += '<i class="k-turn' + (me ? " k-me" : "") + '"></i>';
          if (inf.turn.length > 1) dots += '<i class="k-turn"></i>';
        }
        if (inf.away.length) dots += '<i class="k-away"></i>';
        var lab =
          GW[dt.getDay()] +
          " " +
          dt.getDate() +
          " " +
          MESI[dt.getMonth()] +
          (inf.turn.length ? ", " + inf.turn.length + (inf.turn.length === 1 ? " scadenza" : " scadenze") : "") +
          (inf.ev.length ? ", evento" : "") +
          (inf.away.length ? ", " + inf.away.length + (inf.away.length === 1 ? " assenza" : " assenze") : "");
        h +=
          '<button type="button" class="' +
          cls +
          '" data-d="' +
          t +
          '" aria-label="' +
          esc(lab) +
          '"' +
          (S.sel === t ? ' aria-pressed="true"' : "") +
          "><b>" +
          dt.getDate() +
          '</b><span class="av-cal-dots">' +
          dots +
          "</span></button>";
        if (i === 34 && new Date(start + 35 * DAY + 3600e3 * 3).getMonth() !== S.m) break;
      }
      return h;
    }
    function side() {
      var g = (S.data || []).slice(),
        h = "",
        now = Date.now();
      if (S.sel) {
        var inf = dayInfo(S.sel),
          dt = new Date(S.sel);
        h +=
          '<div class="av-cal-sh"><h3>' +
          GW[dt.getDay()] +
          " " +
          dt.getDate() +
          " " +
          MESI[dt.getMonth()] +
          '</h3><button type="button" class="av-cal-all" data-all="1">Tutte le giocate</button></div>';
        var gt = inf.turn.filter(function (x) {
          return !x.ev;
        });
        if (inf.ev.length) h += "<h4>Eventi</h4>" + inf.ev.map(card).join("");
        if (gt.length) h += "<h4>Giocate</h4>" + gt.map(card).join("");
        if (inf.away.length) h += "<h4>Assenti</h4>" + inf.away.map(awayRow).join("");
        if (!inf.ev.length && !gt.length && !inf.away.length) h += '<p class="av-cal-none">Nessuna scadenza, evento o assenza in questo giorno.</p>';
        return h;
      }
      var rank = { late: 0, pause: 1, soon: 2, ok: 3, wait: 4 };
      g.sort(function (a, b) {
        return b.ev - a.ev || b.mine - a.mine || rank[a.st] - rank[b.st] || (a.due || 9e15) - (b.due || 9e15);
      });
      var meIn = function (x) {
          return x.parts.indexOf(ME) > -1;
        },
        nMine = g.filter(meIn).length,
        nTurn = g.filter(function (x) {
          return x.mine;
        }).length,
        tot = g.length,
        F = S.f,
        TT = { all: "In corso", mine: "Le mie giocate", turn: "Tocca a me", done: "Concluse" };
      if (F === "mine") g = g.filter(meIn);
      else if (F === "turn")
        g = g.filter(function (x) {
          return x.mine;
        });
      else if (F === "done") g = (S.done || []).slice();
      var cnt =
        F === "done"
          ? g.length + (g.length === 1 ? " giocata conclusa" : " giocate concluse")
          : tot + (tot === 1 ? " giocata" : " giocate") + (nTurn ? " \u00b7 <b>" + nTurn + " tocca a te</b>" : "");
      h +=
        '<div class="av-cal-sh"><h3>' +
        TT[F] +
        '</h3><span class="av-cal-n">' +
        cnt +
        '</span></div><div class="av-cal-fl" role="group" aria-label="Mostra">' +
        [
          ["all", "Tutte"],
          ["mine", "Le mie" + (nMine ? " \u00b7 " + nMine : "")],
          ["turn", "Tocca a me" + (nTurn ? " \u00b7 " + nTurn : "")],
          ["done", "Concluse"],
        ]
          .map(function (b) {
            return '<button type="button" data-fl="' + b[0] + '" aria-pressed="' + (F === b[0]) + '">' + b[1] + "</button>";
          })
          .join("") +
        "</div>";
      var ge = g.filter(function (x) {
          return x.ev;
        }),
        gg = g.filter(function (x) {
          return !x.ev;
        });
      ge.sort(function (a, b) {
        return F === "done" ? b.lt - a.lt : ((a.span && a.span[0]) || 9e15) - ((b.span && b.span[0]) || 9e15);
      });
      var none = {
        all: "Nessuna giocata attiva negli ultimi " + ACTIVE + " giorni.",
        mine: "Non partecipi a nessuna giocata in corso.",
        turn: "Al momento non tocca a te in nessuna giocata.",
        done: "Nessuna giocata conclusa, per ora.",
      };
      h += g.length
        ? (ge.length ? "<h4>Eventi</h4>" + ge.map(card).join("") : "") + (gg.length ? (ge.length ? "<h4>Giocate</h4>" : "") + gg.map(card).join("") : "")
        : S.busy
          ? '<p class="av-cal-none">Caricamento\u2026</p>'
          : !S.t
            ? '<p class="av-cal-none">Premi <b>Aggiorna</b> per caricare le giocate.<br><button type="button" class="av-cal-go" data-rf="1">Aggiorna</button></p>'
            : '<p class="av-cal-none">' + none[F] + "</p>";
      if (F === "done") return h;
      var aw = S.abs
        .filter(function (x) {
          return x.b >= now;
        })
        .sort(function (a, b) {
          return a.a - b.a;
        });
      if (aw.length) h += "<h4>Assenze</h4>" + aw.map(awayRow).join("");
      return h;
    }
    function paint() {
      if (!box) return;
      one(".av-cal-mt", box).textContent = MESI[S.m] + " " + S.y;
      one(".av-cal-grid", box).innerHTML = grid();
      var sd = one(".av-cal-side", box);
      sd.innerHTML = side();
      fillNames(sd);
      var t = S.t ? new Date(S.t) : null;
      one(".av-cal-st", box).textContent = S.busy
        ? "Aggiornamento\u2026"
        : t
          ? "Aggiornato " + (day0(S.t) === day0(Date.now()) ? "alle " : "il " + dm(S.t) + " alle ") + t.getHours() + ":" + ("0" + t.getMinutes()).slice(-2)
          : "";
    }
    function compute(o, list, abs) {
      S.abs = abs || [];
      S.data = model(o, list || [], S.abs);
      S.done = doneList(o);
      dot();
    }
    function fromCache() {
      var o = load(),
        list = [];
      S.t = o.t || 0;
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          var now = Date.now(),
            ev = isEvent(r.ti),
            span = ev ? dates(r.ti, r.lt) : [];
          if (r.x) return;
          if ((r.lt || 0) < now - ACTIVE * DAY && !(span.length && span[span.length - 1] > now)) return;
          list.push({ f: f, sn: o.sec[f].n, r: r });
        });
      });
      compute(o, list, o.abs ? o.abs.l : []);
    }
    function refresh() {
      if (S.busy) return;
      S.busy = true;
      paint();
      var o = load();
      api(o)
        .then(function (s) {
          return Promise.all([
            sections(o, s).then(function (ids) {
              return topics(o, ids);
            }),
            absences(o),
            done(o),
          ]);
        })
        .then(function (r) {
          o.t = Date.now();
          save(o);
          compute(o, r[0], r[1]);
        })
        .catch(function () {})
        .then(function () {
          S.busy = false;
          S.t = load().t || S.t;
          paint();
        });
    }
    function open() {
      if (box) return;
      var now = new Date();
      S.y = now.getFullYear();
      S.m = now.getMonth();
      S.sel = 0;
      fromCache();
      box = d.createElement("div");
      box.className = "av-pop av-pop-cal";
      box.innerHTML =
        '<div class="av-pop-bg" data-x="1"></div><div class="av-pop-card" role="dialog" aria-modal="true" aria-labelledby="av-cal-t"><span class="av-pop-ghost" aria-hidden="true">C</span><i class="av-pop-rod"></i><header class="av-pop-h"><span class="av-pop-seal" aria-hidden="true">C</span><div class="av-pop-tt"><small>Lunathion \u00b7 Turni, eventi e assenze</small><h2 id="av-cal-t">Calendario delle giocate</h2></div><span class="av-cal-st" aria-live="polite"></span><button type="button" class="av-cal-rf" data-rf="1" aria-label="Aggiorna"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg></button><button type="button" class="av-pop-x" data-x="1" aria-label="Chiudi">\u00d7</button></header>' +
        '<div class="av-cal-body"><section class="av-cal-mon"><div class="av-cal-nav"><button type="button" data-nav="-1" aria-label="Mese precedente">\u2039</button><b class="av-cal-mt"></b><button type="button" data-nav="1" aria-label="Mese successivo">\u203a</button></div><div class="av-cal-grid"></div>' +
        '<ul class="av-cal-leg"><li><i class="k-turn"></i>Scadenza di un turno</li><li><i class="k-turn k-me"></i>Tocca a te</li><li><i class="k-ev"></i>Evento</li><li><i class="k-away"></i>Assenze</li></ul>' +
        '<p class="av-cal-rule">Ogni turno dura <b>' +
        TURN +
        " giorni</b> dall\u2019ultimo messaggio. Se chi deve rispondere ha segnalato un\u2019assenza, il conteggio si ferma per quei giorni." +
        (C.absenceTopic ? ' <a href="/?t=' + esc(C.absenceTopic) + '&amp;view=getlastpost">Segnala un\u2019assenza</a>' : "") +
        '</p></section><section class="av-cal-side" aria-live="polite"></section></div><i class="av-pop-rod av-pop-rod-b"></i></div>';
      d.body.appendChild(box);
      d.body.classList.add("av-pop-on");
      box.addEventListener("click", onClick);
      paint();
      requestAnimationFrame(function () {
        box.classList.add("is-open");
        var f = one(".av-cal-d.is-today", box) || one(".av-pop-x", box);
        if (f) f.focus();
      });
    }
    function close() {
      if (!box) return;
      var b = box;
      box = null;
      b.classList.remove("is-open");
      d.body.classList.remove("av-pop-on");
      setTimeout(function () {
        if (b.parentNode) b.parentNode.removeChild(b);
      }, 220);
      if (trig) trig.focus();
      if (location.hash === "#calendario") history.replaceState(null, "", location.pathname + location.search);
    }
    function onClick(e) {
      if (e.target.closest("[data-x]")) {
        e.preventDefault();
        close();
        return;
      }
      var fo = e.target.closest("[data-fl]");
      if (fo) {
        S.f = fo.getAttribute("data-fl");
        paint();
        return;
      }
      var n = e.target.closest("[data-nav]");
      if (n) {
        S.m += +n.getAttribute("data-nav");
        if (S.m < 0) {
          S.m = 11;
          S.y--;
        }
        if (S.m > 11) {
          S.m = 0;
          S.y++;
        }
        paint();
        return;
      }
      var dd = e.target.closest(".av-cal-d");
      if (dd) {
        var t = +dd.getAttribute("data-d");
        S.sel = S.sel === t ? 0 : t;
        var dt = new Date(t);
        if (dt.getMonth() !== S.m) {
          S.m = dt.getMonth();
          S.y = dt.getFullYear();
        }
        paint();
        var k = one('.av-cal-d[data-d="' + t + '"]', box);
        if (k) k.focus();
        return;
      }
      if (e.target.closest("[data-all]")) {
        S.sel = 0;
        paint();
        return;
      }
      if (e.target.closest("[data-rf]")) {
        refresh();
      }
    }
    function dot() {}
    function topbar() {
      var b = one(".wg-topbar .al-tt-btn");
      if (!b) return false;
      if (b.getAttribute("data-cal")) return true;
      b.setAttribute("data-cal", "1");
      b.setAttribute("aria-haspopup", "dialog");
      trig = b;
      b.addEventListener(
        "click",
        function (e) {
          e.preventDefault();
          e.stopImmediatePropagation();
          open();
        },
        true,
      );
      return true;
    }
    function learn() {
      if (d.body.id !== "topic") return;
      var t = (location.search.match(/[?&]t=(\d+)/) || [])[1];
      if (!t) return;
      var o = load(),
        row = null;
      Object.keys(o.sec).forEach(function (f) {
        (o.sec[f].rows || []).forEach(function (r) {
          if (r.t === t) row = r;
        });
      });
      if (!row) return;
      row.u = 0;
      var ps = all("li.post")
        .map(function (li) {
          var m = li.className.match(/box_m(\d+)/),
            pid = (li.id || "").replace(/\D/g, "");
          return m && pid ? [m[1], when(tx(one(".when", li))), pid] : null;
        })
        .filter(Boolean);
      if (ps.length) {
        var c = o.top[t] || {},
          p = merge(c.p || [], ps).slice(-30),
          lp = p[p.length - 1];
        o.top[t] = { n: lp && lp[1] >= (row.lt || 0) - 6e4 ? row.n : c.n, p: p };
      }
      save(o);
    }
    function boot() {
      setTimeout(function () {
        try {
          learn();
        } catch (e) {}
      }, 600);
      [0, 1500, 4000].forEach(function (ms) {
        setTimeout(function () {
          try {
            decorate();
          } catch (e) {}
        }, ms);
      });
      var n = 0;
      (function k() {
        if (topbar() || ++n > 20) return;
        setTimeout(k, 300);
      })();
      if (location.hash === "#calendario") setTimeout(open, 400);
      d.addEventListener("keydown", function (e) {
        if (!box) return;
        if (e.key === "Escape") {
          e.preventDefault();
          close();
          return;
        }
        var a = d.activeElement;
        if (!a || !a.classList.contains("av-cal-d")) return;
        var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        if (!step) return;
        e.preventDefault();
        var t = day0(+a.getAttribute("data-d") + step * DAY + 3600e3 * 3),
          x = one('.av-cal-d[data-d="' + t + '"]', box);
        if (!x) {
          var dt = new Date(t);
          S.m = dt.getMonth();
          S.y = dt.getFullYear();
          paint();
          x = one('.av-cal-d[data-d="' + t + '"]', box);
        }
        if (x) x.focus();
      });
      window.addEventListener("hashchange", function () {
        if (location.hash === "#calendario") open();
      });
    }
    boot();
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();
/* ===== OLTRE LA FOSCHIA - arrivo in homepage: gli archi scorrono fino al mondo ===== */
(function () {
  function go(e) {
    var a = e.target.closest ? e.target.closest("a.tc-arch, a.tc-land-cue, a.olf-jump") : null;
    if (!a) return;
    var id = (a.getAttribute("href") || "").replace(/^#/, "");
    var el = id ? document.getElementById(id) : null;
    if (!el) return;
    var box = el.closest ? el.closest("li.skin_tbl") || el : el;
    e.preventDefault();
    window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
  }
  document.addEventListener("click", go);
})();
/* ===== OLTRE LA FOSCHIA - homepage: lo staff nel cruscotto, con i ritratti ===== */
(function () {
  function run(W) {
    if (W.tcStaffDone || document.body.id !== "board") return;
    W.tcStaffDone = true;
    var box = document.querySelector(".tc-staff-list[data-auto]");
    if (!box || !W.memberIds || !W.apiUsers) return;
    var esc = W.esc;
    Promise.resolve(W.memberIds())
      .then(function (ids) {
        return W.apiUsers(ids);
      })
      .then(function (users) {
        var staff = (users || []).filter(function (u) {
          return /^(Amministrazione|Moderazione)$/.test(tcGroup(u)) && !(W.isHiddenUser && W.isHiddenUser(u.nickname));
        });
        if (!staff.length) return;
        staff.sort(function (a, b) {
          return (tcGroup(a) === "Amministrazione" ? 0 : 1) - (tcGroup(b) === "Amministrazione" ? 0 : 1);
        });
        box.innerHTML = staff
          .map(function (u) {
            var n = String(u.nickname || "");
            return (
              '<a class="tc-mem" href="/?act=Profile&amp;MID=' +
              u.id +
              '"><span class="tc-pic">' +
              (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="" loading="lazy">' : esc(n.charAt(0))) +
              '</span><span class="tc-mem-t"><b>' +
              esc(n) +
              "</b><small>" +
              esc(tcGroup(u).toLowerCase()) +
              "</small></span></a>"
            );
          })
          .join("");
      })
      .catch(function () {});
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
})();

/* =====================================================================
   OLTRE LA FOSCHIA - i personaggi
   Piu' personaggi per account: ogni scheda approvata e' un personaggio, di chi
   ha aperto la discussione. Nei post di gioco si sceglie "Chi scrive?" e il post
   comincia con un codice [pg:NUMERO] (il numero della scheda): la skin lo nasconde
   e mostra quel personaggio. Identita' (pannello a sinistra) raccoglie i tuoi
   personaggi, tutti quelli del Campo e le Costellazioni (le schede importanti).
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    C = window.WG_CONFIG || {},
    LIMIT = C.pgLimit || 3,
    RE = /\[pg[:=](\d{3,12})\]/i,
    REG = /\s*\[pg[:=]\d{3,12}\]\s*/gi;
  var W = null;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function ls(k, v) {
    try {
      if (arguments.length < 2) return JSON.parse(localStorage.getItem(k) || "null");
      if (v == null) localStorage.removeItem(k);
      else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
    return null;
  }
  function me() {
    return W && W.myId ? String(W.myId() || "") : "";
  }
  function api(u) {
    return fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "cookie=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("api " + r.status);
      return r.json();
    });
  }
  function unHtml(h) {
    var e = d.createElement("textarea");
    e.innerHTML = String(h || "");
    return e.value;
  }
  function NR() {
    return window.NR || {};
  }
  function vOf(c) {
    var n = NR();
    return (n.villageOf && n.villageOf(c)) || n.NONE || {};
  }
  function sub(c) {
    return window.olfSub ? window.olfSub(c, vOf(c)) : c.villaggio || "";
  }
  function crest(v, cls) {
    var n = NR();
    return v && v.name && n.crest ? n.crest(v, cls) : "";
  }

  /* ---------- l'indice: tutte le schede, approvate e in revisione ---------- */
  var idxP = null;
  function index(fresh) {
    if (idxP && !fresh) return idxP;
    var hit = ls("olf-pgx1");
    if (!fresh && hit && hit.t > Date.now() - 6e5 && hit.list) {
      idxP = Promise.resolve(shape(hit.list));
      return idxP;
    }
    var secs = C.sheetSections || [];
    idxP = Promise.all(
      secs.map(function (id, i) {
        return pages(id).then(function (threads) {
          return threads
            .map(function (x) {
              var inf = x.info || {},
                st = inf.start || {},
                ti = unHtml(x.title || "");
              if (!st.id || !ti) return null;
              if (/modello|regolamento|leggere|istruzioni|registro|come si/i.test(ti)) return null;
              return { t: String(x.id), mid: String(st.id), nick: st.name || "", title: ti, ok: i === 0 ? 1 : 0, fame: +inf.pinned === 1 ? 1 : 0 };
            })
            .filter(Boolean);
        });
      }),
    )
      .then(function (lists) {
        var seen = {},
          list = [];
        lists.forEach(function (l) {
          l.forEach(function (x) {
            if (seen[x.t]) return;
            seen[x.t] = 1;
            list.push(x);
          });
        });
        ls("olf-pgx1", { t: Date.now(), list: list });
        return shape(list);
      })
      .catch(function () {
        return shape([]);
      });
    return idxP;
  }
  function pages(fid) {
    return api("/api.php?f=" + fid)
      .then(function (j) {
        var n = Math.min(+((j.info || {}).pages || 1), 10),
          more = [];
        for (var p = 2; p <= n; p++) more.push(api("/api.php?f=" + fid + "&st=" + (p - 1) * 30).catch(function () {
          return {};
        }));
        return Promise.all(more).then(function (rest) {
          var all = (j.threads || []).slice();
          rest.forEach(function (r) {
            all = all.concat(r.threads || []);
          });
          return all;
        });
      })
      .catch(function () {
        return [];
      });
  }
  function shape(list) {
    var byT = {},
      byMid = {};
    list.sort(function (a, b) {
      return +a.t - +b.t;
    });
    list.forEach(function (x) {
      byT[x.t] = x;
      (byMid[x.mid] = byMid[x.mid] || []).push(x);
    });
    return { list: list, byT: byT, byMid: byMid };
  }

  /* ---------- una scheda: i campi letti dal primo messaggio ---------- */
  var shP = {};
  function sheet(x) {
    var t = String(x.t || x);
    if (shP[t]) return shP[t];
    var hit = ls("olf-pgs2:" + t);
    if (hit && hit.c && hit.at > Date.now() - 18e5) {
      shP[t] = Promise.resolve(dress(hit.c, x));
      return shP[t];
    }
    shP[t] = api("/api.php?t=" + t)
      .then(function (j) {
        var m = (j.messages || [])[0],
          c = {};
        if (m && W && W.readSheetDoc) {
          var doc = new DOMParser().parseFromString(
            '<ol><li class="post"><table class="color"><tbody><tr><td>' + String(m.content || "") + "</td></tr></tbody></table></li></ol>",
            "text/html",
          );
          c = W.readSheetDoc(doc) || {};
        }
        ls("olf-pgs2:" + t, { at: Date.now(), c: c });
        return dress(c, x);
      })
      .catch(function () {
        return dress({}, x);
      });
    return shP[t];
  }
  function dress(c, x) {
    var o = {};
    Object.keys(c || {}).forEach(function (k) {
      o[k] = c[k];
    });
    if (x && x.t) {
      o.t = x.t;
      o.mid = x.mid;
      o.nick = o.nick || x.nick;
      o.nome = o.nome || x.title;
      o.sheet = { href: "/?t=" + x.t, t: x.t, ok: x.ok, fame: x.fame, title: x.title };
    }
    return o;
  }
  function all() {
    return index().then(function (ix) {
      return Promise.all(
        ix.list
          .filter(function (x) {
            return x.ok;
          })
          .slice(0, 200)
          .map(sheet),
      );
    });
  }
  function mine() {
    var m = me();
    return index().then(function (ix) {
      return Promise.all((ix.byMid[m] || []).map(sheet));
    });
  }
  function current(list) {
    var t = ls("olf-pg-cur" + me()),
      ok = (list || []).filter(function (c) {
        return c.sheet && c.sheet.ok;
      });
    for (var i = 0; i < ok.length; i++) if (ok[i].t === t) return ok[i];
    return ok[0] || null;
  }
  function setCurrent(t) {
    ls("olf-pg-cur" + me(), String(t));
    d.dispatchEvent(new CustomEvent("olf-pg", { detail: { t: String(t) } }));
  }

  /* ---------- il codice nei post: si legge, si toglie dal testo ---------- */
  function bodyCell(li) {
    var cells = qa("tr.center > td.right table.color td", li);
    return cells[cells.length - 1] || q("tr.center > td.right", li);
  }
  function stripPost(li) {
    if (li.hasAttribute("data-pgok")) return;
    li.setAttribute("data-pgok", "1");
    var cell = bodyCell(li);
    if (!cell) return;
    var tw = d.createTreeWalker(cell, 4, null),
      n,
      first = true,
      hits = [];
    while ((n = tw.nextNode())) if (n.nodeValue.indexOf("[pg") > -1 || n.nodeValue.indexOf("[PG") > -1) hits.push(n);
    hits.forEach(function (t) {
      var m = t.nodeValue.match(RE);
      if (m && first && !(t.parentNode.closest && t.parentNode.closest(".quote,blockquote,.code"))) {
        li.setAttribute("data-pg", m[1]);
        first = false;
      }
      t.nodeValue = t.nodeValue.replace(REG, " ").replace(/^\s+/, "");
      if (!t.nodeValue) {
        var nx = t.nextSibling;
        if (nx && nx.nodeName === "BR") nx.parentNode.removeChild(nx);
      }
    });
  }
  function scrub(root) {
    qa("li.post", root).forEach(stripPost);
    var tw = d.createTreeWalker(root || d.body, 4, {
        acceptNode: function (n) {
          if (n.nodeValue.indexOf("[pg") < 0 && n.nodeValue.indexOf("[PG") < 0) return 3;
          var p = n.parentNode;
          if (!p || /^(TEXTAREA|SCRIPT|STYLE|INPUT)$/.test(p.nodeName)) return 2;
          return 1;
        },
      }),
      n,
      hit = [];
    while ((n = tw.nextNode())) hit.push(n);
    hit.forEach(function (t) {
      t.nodeValue = t.nodeValue.replace(REG, " ").replace(/^\s+(?=\S)/, "");
    });
  }

  /* il personaggio di un post: il codice vale solo se la scheda e' di chi scrive */
  function charFor(li, mid, game) {
    stripPost(li);
    var t = li.getAttribute("data-pg");
    if (!t || !W) return W.getChar(mid);
    return index().then(function (ix) {
      var x = ix.byT[t];
      if (!x || String(x.mid) !== String(mid) || !x.ok) return W.getChar(mid);
      return Promise.all([W.getChar(mid).catch(function () {
        return {};
      }), sheet(x)]).then(function (r) {
        var acc = r[0] || {},
          c = {};
        Object.keys(r[1]).forEach(function (k) {
          c[k] = r[1][k];
        });
        c.mid = String(mid);
        c.nick = acc.nick || c.nick;
        c.ava = acc.ava || "";
        c.gruppo = acc.gruppo || "";
        c.msg = acc.msg || "";
        return c;
      });
    });
  }

  /* ---------- "Chi scrive?" nei moduli di risposta delle sezioni di gioco ---------- */
  function forms() {
    qa("form").forEach(function (f) {
      var ta = q('textarea[name="Post"]', f),
        act = q('input[name="act"]', f),
        fi = q('input[name="f"]', f);
      if (!ta || !act || act.value !== "Post" || f.getAttribute("data-pgf")) return;
      var fid = fi ? String(fi.value) : (location.search.match(/[?&]f=(\d+)/) || [])[1] || "";
      if ((C.turnSections || []).indexOf(fid) < 0) return;
      f.setAttribute("data-pgf", "1");
      picker(f, ta);
    });
  }
  function picker(f, ta) {
    var ti = q('input[name="t"]', f),
      tid = ti ? String(ti.value || "") : "",
      pre = null,
      m = ta.value.match(/^\s*\[pg[:=](\d{3,12})\]\s*\n?/i);
    if (m) {
      pre = m[1];
      ta.value = ta.value.slice(m[0].length);
    }
    var box = d.createElement("div");
    box.className = "olf-chi is-loading";
    box.innerHTML = '<span class="olf-chi-k">Chi scrive?</span><div class="olf-chi-list"><i class="olf-chi-wait">Caricamento…</i></div>';
    var host = ta.closest(".wg-qr-box, .editor, td") || ta.parentNode;
    if (host === f || !f.contains(host)) host = ta;
    host.parentNode.insertBefore(box, host);
    var sel = null;
    mine().then(function (list) {
      var ok = list.filter(function (c) {
        return c.sheet && c.sheet.ok;
      });
      box.classList.remove("is-loading");
      var L = q(".olf-chi-list", box);
      if (!ok.length) {
        L.innerHTML = '<p class="olf-chi-none">Non hai ancora un personaggio approvato: scriverai come giocatore. <a href="/?f=' + esc((C.sheetSections || [])[1] || "") + '">Crea il tuo personaggio</a></p>';
        return;
      }
      var want = pre || ls("olf-pg-t:" + tid) || (current(list) || {}).t;
      if (!ok.some(function (c) {
          return c.t === want;
        }))
        want = ok[0].t;
      L.innerHTML = ok
        .map(function (c) {
          var v = vOf(c);
          return (
            '<button type="button" class="olf-chi-c" data-t="' +
            esc(c.t) +
            '" style="--vc:' +
            esc(v.c || "#cc1c2d") +
            '" aria-pressed="false"><span class="olf-chi-pic">' +
            (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc((c.nome || "?").charAt(0)) + "</i>") +
            '</span><span class="olf-chi-t"><b>' +
            esc(c.nome) +
            "</b><small>" +
            esc(sub(c)) +
            "</small></span></button>"
          );
        })
        .join("");
      function pick(t) {
        sel = t;
        qa(".olf-chi-c", box).forEach(function (b) {
          var on = b.getAttribute("data-t") === t;
          b.classList.toggle("is-on", on);
          b.setAttribute("aria-pressed", String(on));
        });
        var c = null;
        ok.forEach(function (x) {
          if (x.t === t) c = x;
        });
        if (c)
          qa(".al3-qr-as").forEach(function (el) {
            var b = q("b", el),
              im = q("img", el);
            if (b) b.textContent = c.nome;
            if (im && W.isUrl(c.ritratto)) im.src = c.ritratto;
          });
      }
      pick(want);
      L.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest(".olf-chi-c") : null;
        if (b) pick(b.getAttribute("data-t"));
      });
    });
    function stamp() {
      if (!sel) return;
      if (!/^\s*\[pg[:=]\d+\]/i.test(ta.value)) ta.value = "[pg:" + sel + "]\n" + ta.value.replace(/^\s*\[pg[:=]\d+\]\s*\n?/i, "");
      if (tid) ls("olf-pg-t:" + tid, sel);
    }
    function unstamp() {
      var mm = ta.value.match(/^\s*\[pg[:=](\d{3,12})\]\s*\n?/i);
      if (mm) ta.value = ta.value.slice(mm[0].length);
    }
    f.addEventListener("submit", stamp, true);
    qa('input[type="submit"], button[type="submit"], button:not([type])', f).forEach(function (b) {
      b.addEventListener("pointerdown", stamp, true);
      b.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") stamp();
      }, true);
    });
    ta.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") stamp();
    }, true);
    ta.addEventListener("focus", unstamp);
  }

  /* ---------- "Gioca come" nella barra in alto ---------- */
  function who() {
    if (!me() || q(".olf-who")) return;
    var acc = q(".wg-topbar li.av-m-account");
    if (!acc) return;
    var li = d.createElement("li");
    li.className = "menu olf-who";
    li.innerHTML = '<button type="button" class="olf-who-btn" aria-haspopup="true" aria-expanded="false"><span class="olf-who-pic"><i>✦</i></span><span class="olf-who-t"><small>Gioca come</small><b>…</b></span><i class="olf-who-car" aria-hidden="true"></i></button>';
    acc.parentNode.insertBefore(li, acc.nextSibling);
    var btn = q(".olf-who-btn", li),
      pop = null,
      LIST = [];
    function paint() {
      var c = current(LIST);
      if (!c) {
        q(".olf-who-t", li).innerHTML = "<small>Nessun personaggio</small><b>Crea il tuo personaggio</b>";
        q(".olf-who-pic", li).innerHTML = "<i>✦</i>";
        return;
      }
      var v = vOf(c);
      li.style.setProperty("--vc", v.c || "#cc1c2d");
      q(".olf-who-t", li).innerHTML = "<small>Gioca come</small><b>" + esc(c.nome) + "</b>";
      q(".olf-who-pic", li).innerHTML = W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : "<i>" + esc(c.nome.charAt(0)) + "</i>";
    }
    function close() {
      if (!pop) return;
      pop.parentNode && pop.parentNode.removeChild(pop);
      pop = null;
      btn.setAttribute("aria-expanded", "false");
    }
    function open() {
      close();
      var cur = current(LIST);
      pop = d.createElement("div");
      pop.className = "olf-who-pop";
      pop.setAttribute("role", "menu");
      var ok = LIST.filter(function (c) {
          return c.sheet && c.sheet.ok;
        }),
        pend = LIST.filter(function (c) {
          return !(c.sheet && c.sheet.ok);
        });
      pop.innerHTML =
        '<div class="olf-who-h">I tuoi personaggi <span>' +
        LIST.length +
        " di " +
        LIMIT +
        "</span></div>" +
        ok
          .map(function (c) {
            return (
              '<button type="button" role="menuitemradio" class="olf-who-i' +
              (cur && cur.t === c.t ? " is-on" : "") +
              '" data-t="' +
              esc(c.t) +
              '"><span class="olf-who-pic">' +
              (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="">' : "<i>" + esc(c.nome.charAt(0)) + "</i>") +
              "</span><span><b>" +
              esc(c.nome) +
              "</b><small>" +
              esc(sub(c)) +
              "</small></span></button>"
            );
          })
          .join("") +
        pend
          .map(function (c) {
            return '<a class="olf-who-i is-pend" href="/?t=' + esc(c.t) + '"><span class="olf-who-pic"><i>⌛</i></span><span><b>' + esc(c.nome) + "</b><small>Scheda in revisione</small></span></a>";
          })
          .join("") +
        '<div class="olf-who-f"><button type="button" class="olf-who-pf">Apri Portfolio</button>' +
        (LIST.length < LIMIT ? '<a class="olf-who-new" href="/?f=' + esc((C.sheetSections || [])[1] || "") + '">+ Nuovo personaggio</a>' : "") +
        "</div>";
      li.appendChild(pop);
      btn.setAttribute("aria-expanded", "true");
    }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!LIST.length) {
        location.href = "/?f=" + ((C.sheetSections || [])[1] || "");
        return;
      }
      if (pop) close();
      else open();
    });
    li.addEventListener("click", function (e) {
      var i = e.target.closest ? e.target.closest("button.olf-who-i") : null;
      if (i) {
        setCurrent(i.getAttribute("data-t"));
        close();
      }
      if (e.target.closest && e.target.closest(".olf-who-pf")) {
        close();
        openPortfolio("mine");
      }
    });
    d.addEventListener("click", function (e) {
      if (pop && !li.contains(e.target)) close();
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    d.addEventListener("olf-pg", paint);
    mine().then(function (list) {
      LIST = list;
      paint();
    });
  }

  /* ---------- il Portfolio: i tuoi personaggi, il Campo, le Costellazioni ---------- */
  function openPortfolio(pane) {
    var tab = q("#al-side-tab");
    if (!d.body.classList.contains("al-side-open") && tab) tab.click();
    if (pane) {
      var b = q('.olf-pf-tabs [data-p="' + pane + '"]');
      if (b) b.click();
    }
  }
  function portfolio(side, tab) {
    var body = q(".al-side-body", side);
    side.classList.add("olf-pf");
    var head = q(".al-side-head > span", side);
    if (head) head.textContent = "Portfolio";
    side.setAttribute("aria-label", "Portfolio");
    var tl = q(".al-tab-l", tab);
    if (tl) tl.textContent = "Portfolio";
    body.innerHTML =
      '<div class="olf-pf-tabs" role="tablist"><button type="button" role="tab" data-p="mine" class="is-on" aria-selected="true">I miei</button><button type="button" role="tab" data-p="camp" aria-selected="false">Tutta l&rsquo;agenzia</button></div>' +
      '<div class="olf-pf-pane" data-p="mine"><p class="al-muted">Caricamento…</p></div>' +
      '<div class="olf-pf-pane" data-p="camp" hidden><p class="al-muted">Caricamento…</p></div>';
    var filled = {};
    function show(p) {
      qa(".olf-pf-tabs button", body).forEach(function (b) {
        var on = b.getAttribute("data-p") === p;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", String(on));
      });
      qa(".olf-pf-pane", body).forEach(function (x) {
        x.hidden = x.getAttribute("data-p") !== p;
      });
      ls("olf-pf-p", p);
      if (!filled[p]) {
        filled[p] = 1;
        if (p === "mine") fillMine(q('.olf-pf-pane[data-p="mine"]', body), tab);
        else fillCamp(q('.olf-pf-pane[data-p="camp"]', body));
      }
    }
    q(".olf-pf-tabs", body).addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-p]") : null;
      if (b) show(b.getAttribute("data-p"));
    });
    show(ls("olf-pf-p") === "camp" ? "camp" : "mine");
    if (!filled.mine) fillMine(q('.olf-pf-pane[data-p="mine"]', body), tab, true);
    d.addEventListener("olf-pg", function () {
      filled.mine = 0;
      if (!q('.olf-pf-pane[data-p="mine"]', body).hidden) show("mine");
      else fillMine(q('.olf-pf-pane[data-p="mine"]', body), tab, true);
    });
  }
  function pic(c, cls) {
    return '<span class="' + (cls || "olf-pp") + '">' + (W.isUrl(c.ritratto) ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc((c.nome || "?").charAt(0)) + "</i>") + "</span>";
  }
  function fillMine(box, tab, quiet) {
    mine().then(function (list) {
      var cur = current(list);
      if (tab && cur) {
        var v = vOf(cur);
        tab.style.setProperty("--vc", v.c || "#cc1c2d");
        var k = q(".al-tab-k", tab);
        if (k) k.innerHTML = '<span class="olf-tab-pic">' + (W.isUrl(cur.ritratto) ? '<img src="' + esc(cur.ritratto) + '" alt="">' : esc(cur.nome.charAt(0))) + "</span>";
      }
      if (quiet && box.hidden) {
        box.setAttribute("data-wait", "1");
      }
      var newBtn =
        list.length < LIMIT
          ? '<a class="olf-pf-new" href="/?f=' + esc((C.sheetSections || [])[1] || "") + '"><b>+ Crea un nuovo personaggio</b><small>' + list.length + " di " + LIMIT + " personaggi</small></a>"
          : '<p class="olf-pf-full">' + LIMIT + " personaggi su " + LIMIT + ": il tuo roster &egrave; al completo.</p>";
      if (!list.length) {
        box.innerHTML =
          '<div class="olf-pf-empty"><span class="olf-pf-empty-k">✦</span><b>Nessun personaggio, ancora</b><p>Ogni scheda approvata diventa un personaggio: il ritratto, la vocazione e la Primaluce compariranno qui.</p></div>' +
          newBtn;
        return;
      }
      box.innerHTML =
        list
          .map(function (c) {
            var v = vOf(c),
              ok = c.sheet && c.sheet.ok,
              on = cur && cur.t === c.t;
            return (
              '<article class="olf-pc' +
              (on ? " is-cur" : "") +
              (ok ? "" : " is-pend") +
              '" style="--vc:' +
              esc(v.c || "#cc1c2d") +
              '"><a class="olf-pc-pic" href="/?t=' +
              esc(c.t) +
              '">' +
              pic(c, "olf-pc-img") +
              (v.name ? crest(v) : "") +
              (ok ? "" : '<em class="olf-pc-stamp">In revisione</em>') +
              '</a><div class="olf-pc-t"><b>' +
              esc(c.nome) +
              "</b><small>" +
              esc(sub(c)) +
              "</small>" +
              (window.NR && NR().statTiles && ok ? NR().statTiles(c, true) : "") +
              '<div class="olf-pc-acts">' +
              (ok ? (on ? '<span class="olf-pc-on">In gioco</span>' : '<button type="button" class="olf-pc-use" data-t="' + esc(c.t) + '">Gioca come</button>') : "") +
              '<a href="/?t=' +
              esc(c.t) +
              '">Scheda</a></div></div></article>'
            );
          })
          .join("") + newBtn;
      box.onclick = function (e) {
        var b = e.target.closest ? e.target.closest(".olf-pc-use") : null;
        if (b) setCurrent(b.getAttribute("data-t"));
      };
    });
  }
  function fillCamp(box) {
    all().then(function (list) {
      list = list.filter(function (c) {
        return c.nome;
      });
      list.sort(function (a, b) {
        return String(a.nome).localeCompare(String(b.nome));
      });
      var fame = list.filter(function (c) {
        return c.sheet && c.sheet.fame;
      });
      var gods = {},
        kinds = {};
      list.forEach(function (c) {
        var v = vOf(c);
        if (v.name) gods[v.k || v.name] = v;
        if (c.regno) kinds[c.regno] = 1;
      });
      var godOpts = Object.keys(gods)
        .map(function (k) {
          return gods[k];
        })
        .sort(function (a, b) {
          return (a.n || 99) - (b.n || 99);
        });
      box.innerHTML =
        '<section class="olf-stars"><h3><span class="olf-stars-k">✦</span> Nomi incisi</h3><p>I nomi che Lunathion non dimentica: lo staff li mette in evidenza.</p>' +
        (fame.length
          ? '<div class="olf-stars-list">' +
            fame
              .map(function (c) {
                var v = vOf(c);
                return '<a class="olf-star" href="/?t=' + esc(c.t) + '" style="--vc:' + esc(v.c || "#cc1c2d") + '">' + pic(c, "olf-star-pic") + "<b>" + esc(c.nome) + "</b><small>" + esc(sub(c)) + "</small></a>";
              })
              .join("") +
            "</div>"
          : '<p class="olf-stars-none">La galleria aspetta il suo primo ritratto.</p>') +
        "</section>" +
        '<div class="olf-pf-filters"><input type="search" class="olf-pf-q" placeholder="Cerca un nome o un giocatore" aria-label="Cerca un personaggio"><select class="olf-pf-g" aria-label="Casa"><option value="">Tutte le case</option>' +
        godOpts
          .map(function (v) {
            return '<option value="' + esc(v.k || v.name) + '">' + esc((v.kanji ? v.kanji + " · " : "") + v.name) + "</option>";
          })
          .join("") +
        '</select><select class="olf-pf-s" aria-label="Ruolo"><option value="">Tutti i ruoli</option>' +
        Object.keys(kinds)
          .sort()
          .map(function (k) {
            return '<option value="' + esc(k) + '">' + esc(k) + "</option>";
          })
          .join("") +
        '</select></div><p class="olf-pf-count"><b>' +
        list.length +
        "</b> personaggi a Lunathion</p>" +
        '<div class="olf-pf-grid">' +
        list
          .map(function (c) {
            var v = vOf(c);
            return (
              '<a class="olf-gt" href="/?t=' +
              esc(c.t) +
              '" data-g="' +
              esc(v.k || v.name || "") +
              '" data-s="' +
              esc(c.regno || "") +
              '" data-q="' +
              esc(String((c.nome || "") + " " + (c.nick || "") + " " + (v.name || "")).toLowerCase()) +
              '" style="--vc:' +
              esc(v.c || "#cc1c2d") +
              '">' +
              pic(c, "olf-gt-pic") +
              '<span class="olf-gt-t"><b>' +
              esc(c.nome) +
              "</b><small>" +
              esc(window.olfSub ? window.olfSub(c, v) : v.name || "") +
              "</small>" +
              (c.nick ? "<em>" + esc(c.nick) + "</em>" : "") +
              "</span></a>"
            );
          })
          .join("") +
        "</div>";
      var Q = q(".olf-pf-q", box),
        G = q(".olf-pf-g", box),
        S = q(".olf-pf-s", box),
        N = q(".olf-pf-count b", box);
      function filter() {
        var s = Q.value.trim().toLowerCase(),
          g = G.value,
          k = S.value,
          n = 0;
        qa(".olf-gt", box).forEach(function (a) {
          var on = (!s || a.getAttribute("data-q").indexOf(s) > -1) && (!g || a.getAttribute("data-g") === g) && (!k || a.getAttribute("data-s") === k);
          a.hidden = !on;
          if (on) n++;
        });
        N.textContent = n;
      }
      Q.addEventListener("input", filter);
      G.addEventListener("change", filter);
      S.addEventListener("change", filter);
    });
  }

  /* ---------- fuori gioco: sotto il giocatore, i suoi personaggi ---------- */
  function playerRows() {
    qa(".al3-ac:not([data-pgr])").forEach(function (b) {
      b.setAttribute("data-pgr", "1");
      var li = b.closest("li.post"),
        m = li && (String(li.className).match(/(?:^|\s)m(\d+)(?:\s|$)/) || [])[1];
      if (!m) {
        var a = li && q(".nick a", li);
        m = a && (String(a.getAttribute("href") || "").match(/MID=(\d+)/i) || [])[1];
      }
      if (!m) return;
      index().then(function (ix) {
        var mine = (ix.byMid[m] || []).filter(function (x) {
          return x.ok;
        });
        if (!mine.length) return;
        Promise.all(mine.map(sheet)).then(function (cs) {
          var r = d.createElement("div");
          r.className = "olf-ac-pgs";
          r.innerHTML =
            "<small>I suoi personaggi</small><div>" +
            cs
              .map(function (c) {
                var v = vOf(c);
                return '<a href="/?t=' + esc(c.t) + '" title="' + esc(c.nome) + '" style="--vc:' + esc(v.c || "#cc1c2d") + '">' + pic(c, "olf-ac-pic") + "</a>";
              })
              .join("") +
            "</div>";
          b.appendChild(r);
        });
      });
    });
  }

  /* ---------- avvio ---------- */
  var mo = null,
    tm = 0;
  function watch() {
    if (mo || !window.MutationObserver) return;
    mo = new MutationObserver(function () {
      clearTimeout(tm);
      tm = setTimeout(function () {
        scrub(d.body);
        forms();
        playerRows();
      }, 250);
    });
    mo.observe(d.body, { childList: true, subtree: true });
  }
  window.OLF_PG = {
    index: index,
    sheet: sheet,
    all: all,
    mine: mine,
    current: current,
    setCurrent: setCurrent,
    charFor: charFor,
    portfolio: portfolio,
    open: openPortfolio,
    scrub: scrub,
    LIMIT: LIMIT,
  };
  (window.WG_PLUGINS = window.WG_PLUGINS || []).push(function (api) {
    W = api;
    try {
      scrub(d.body);
    } catch (e) {}
    (api.after = api.after || []).push(function () {
      forms();
      who();
      playerRows();
      watch();
    });
  });
})();
/* =====================================================================
   LUNATHION - i dettagli
   Notte di primaluce e Sole di Valbara (i due temi), le icone, la linea di primaluce
   sotto la barra, le Sette Porte (il menu delle destinazioni), l'insegna delle sezioni,
   il telefono in homepage (ora di Lunathion, alba e tramonto, luna, cielo, allerta),
   le cronache del 15026, chi e' in citta', le quattro Case, gli ultimi arrivi, la mappa
   della Mezzaluna, la citta' disegnata sulla testata, i dadi, il Codice e i Prestavolti.
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement,
    B = d.body;
  if (!B || H.classList.contains("lun-on")) return;
  H.classList.add("lun-on");
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var C = window.WG_CONFIG || {};
  var FRAMED = true;
  try {
    FRAMED = window.self !== window.top;
  } catch (e) {}
  function q(s, r) {
    return (r || d).querySelector(s);
  }
  function qa(s, r) {
    return Array.prototype.slice.call((r || d).querySelectorAll(s));
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* ForumFree a volte infila un trattino invisibile negli attributi: si legge senza */
  function attr(el, k) {
    return String((el && el.getAttribute(k)) || "").replace(/[­​]/g, "");
  }
  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }
  function R(n, cls) {
    return window.LUN_RUNA ? window.LUN_RUNA(n, cls) : "";
  }
  var RUNE_KEYS = Object.keys(window.LUN_RUNE || {});
  var HOME_ABS = "https://lunathionprovegdr.forumfree.it",
    ROOT = /^msg\./i.test(location.hostname) ? HOME_ABS : "";

  /* ---------- icone di linea ---------- */
  var ICO = {
    cloud: "M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 18z",
    rain: "M7 15h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 15zM8 18l-1 3M12 18l-1 3M16 18l-1 3",
    snow: "M7 15h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 15zM8 19h.01M12 21h.01M16 19h.01M10 21h.01M14 19h.01",
    storm: "M7 15h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 15zM12 15l-2 4h3l-2 4",
    fog: "M4 9h16M2 13h20M5 17h14M8 21h8",
    partly: "M8 4v1M3.5 6.5l.7.7M2 11h1M12.5 6.5l-.7.7M5.5 11a2.5 2.5 0 0 1 4.6-1.4M9 20h9a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.5 1.3A2.9 2.9 0 0 0 9 20z",
    nightc: "M14 3.5A6 6 0 0 0 19.5 11 6 6 0 0 1 14 3.5zM8 20h9a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.5 1.3A2.9 2.9 0 0 0 8 20z",
    sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    sunrise: "M3 18h18M6.3 13.5a6 6 0 0 1 11.4 0M12 3v5M9 6l3-3 3 3M3.5 21h17",
    sunset: "M3 18h18M6.3 13.5a6 6 0 0 1 11.4 0M12 3v5M9 5l3 3 3-3M3.5 21h17",
    users: "M9 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 3.5a4 4 0 0 1 0 7.5M18 14c2.5.8 4 3.4 4 7",
    letter: "M3 6h18v12H3zM3 6l9 7 9-7",
    book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7",
    scroll: "M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2h4M11 9h5M11 13h5",
    mask: "M2 9c3-2 6-2 10 0 4-2 7-2 10 0-.5 4-2.5 7-5 7-2 0-3-2-5-2s-3 2-5 2c-2.5 0-4.5-3-5-7zM7.5 11h.01M16.5 11h.01",
    bell: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
    calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M8 14h2M14 14h2M8 17h2",
    clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
    flame: "M12 2.5c1.2 4 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.6 1.6-4.4 2.7-5.4 0 2.2 1 3.3 2.3 3.3 0-3.2-1-5.8.5-8.4z",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    blade: "M12 2.5l2 3v10h-4v-10zM7 15.5h10M12 15.5v6M10 21.5h4",
    pin: "M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    portal: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7c3 0 5 2 5 5s-2 5-5 5-4-2-4-4 1.5-3 3-3 2 1 2 2",
    star: "M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z",
    alert: "M12 3 2 20h20zM12 10v4M12 17h.01",
    shield: "M12 3l8 3.5v5.5c0 5-3.5 8.5-8 9.5-4.5-1-8-4.5-8-9.5V6.5z",
    seal: "M12 3l2.6 2.2 3.4-.4.8 3.3 2.9 1.9-1.4 3.1 1.4 3.1-2.9 1.9-.8 3.3-3.4-.4L12 23l-2.6-2.2-3.4.4-.8-3.3-2.9-1.9 1.4-3.1-1.4-3.1 2.9-1.9.8-3.3 3.4.4z",
    witch: "M12 2.5l3.2 5.3-3.2 13.7-3.2-13.7zM8.8 7.8h6.4M12 2.5v19",
    archive: "M3 4h18v4H3zM5 8v12h14V8M10 12h4",
    hourglass: "M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9",
    tag: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
    link: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
    gate: "M5 21V10a7 7 0 0 1 14 0v11M3 21h18M9 21v-9a3 3 0 0 1 6 0v9",
    phone: "M8 2.5h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2zM10.5 18.5h3M10 5h4",
    crescent: "M17 3.5a8.5 8.5 0 1 0 3.5 14A7 7 0 0 1 17 3.5z",
    wing: "M12 20V9M12 10C9 5 4 5 2.5 7.5c2.2 0 3.8 1 4.5 2.8-1.6-.5-3.4 0-4 1.2 2.2 0 4 .6 5 2.2M12 10c3-5 8-5 9.5-2.5-2.2 0-3.8 1-4.5 2.8 1.6-.5 3.4 0 4 1.2-2.2 0-4 .6-5 2.2",
    camera: "M3 8h4l2-3h6l2 3h4v12H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    news: "M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 12h7M7 15h4",
  };
  function ico(n) {
    var p = ICO[n] || ICO.star;
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>';
  }
  window.INC_ICO = ico;
  window.LUN_ICO = ico;
  function icons(root) {
    qa(".lun-i[data-ico]", root).forEach(function (s) {
      if (s.firstChild) return;
      s.innerHTML = ico(attr(s, "data-ico"));
    });
    qa("[data-rune]", root).forEach(function (s) {
      if (s.getAttribute("data-on")) return;
      s.setAttribute("data-on", "1");
      s.innerHTML = R(attr(s, "data-rune"));
    });
  }

  /* ---------- Notte di primaluce e Sole di Valbara: la mezzaluna cambia il tema ---------- */
  function isDay() {
    return H.classList.contains("wg-light");
  }
  var WITCH =
    '<svg class="lun-witch" viewBox="0 0 24 24" aria-hidden="true"><circle class="w-g" cx="12" cy="12" r="8"/><path class="w-s" d="M15.5 4.2a8 8 0 1 0 4.3 11.6A6.4 6.4 0 0 1 15.5 4.2z"/><g class="w-f"><path d="M12 1.5v2.2M12 20.3v2.2M1.5 12h2.2M20.3 12h2.2M4.6 4.6l1.5 1.5M17.9 17.9l1.5 1.5M4.6 19.4l1.5-1.5M17.9 6.1l1.5-1.5"/></g></svg>';
  function themeNames() {
    qa(".wg-theme-btn, .al-theme button, .al-theme a").forEach(function (b) {
      var t = isDay() ? "Notte di primaluce: torna il buio" : "Sole di Valbara: accendi il giorno";
      b.setAttribute("title", t);
      b.setAttribute("aria-label", t);
      if (b.closest(".al-theme") && !b.querySelector(".lun-witch")) b.innerHTML = WITCH;
    });
  }
  if ("MutationObserver" in window) new MutationObserver(themeNames).observe(H, { attributes: true, attributeFilter: ["class"] });
  /* il cambio si apre a cerchio dalla pietra, come una luce stregata che si accende (o si spegne) */
  d.addEventListener(
    "click",
    function (e) {
      var b = e.target.closest ? e.target.closest(".al-theme button") : null;
      if (!b || !d.startViewTransition || RM || b._shrGo) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      var r = b.getBoundingClientRect(),
        x = r.left + r.width / 2,
        y = r.top + r.height / 2,
        Rr = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      H.style.setProperty("--lun-x", x + "px");
      H.style.setProperty("--lun-y", y + "px");
      H.style.setProperty("--lun-r", Rr + "px");
      H.classList.toggle("lun-to-day", !isDay());
      var vt = d.startViewTransition(function () {
        b._shrGo = 1;
        b.click();
        b._shrGo = 0;
      });
      H.classList.add("lun-vt");
      vt.finished.then(function () {
        H.classList.remove("lun-vt", "lun-to-day");
      });
    },
    true,
  );

  /* ---------- la linea di primaluce sotto la barra: una corrente che si accende dove passa il cursore ---------- */
  function band() {
    var bar = q(".wg-topbar");
    if (!bar || q(".lun-band", bar) || FRAMED) return;
    var el = d.createElement("div");
    el.className = "lun-band";
    el.setAttribute("aria-hidden", "true");
    /* le sette Porte sulla linea, con il colore della loro gemma */
    var gems = ["#ED162C", "#EB1A2F", "#3FD39B", "#B9C8FF", "#FFA04D", "#EF2F42", "#A6AEC0"];
    el.innerHTML = '<i class="lun-band-l"></i><i class="lun-band-run"></i><i class="lun-band-hot"></i>' + gems.map(function (c, i) {
      return '<b style="left:' + (8 + i * 14) + "%;--gc:" + c + '"></b>';
    }).join("");
    bar.appendChild(el);
    var raf = 0,
      mx = -999;
    d.addEventListener(
      "pointermove",
      function (e) {
        if (e.clientY > 140) {
          if (mx !== -999) {
            mx = -999;
            el.style.setProperty("--mx", "-999px");
          }
          return;
        }
        mx = e.clientX;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          el.style.setProperty("--mx", mx + "px");
        });
      },
      { passive: true },
    );
  }

  /* ---------- le Sette Porte: le destinazioni di Lunathion, come attraversare il quarzo ---------- */
  var DEST = [
    ["Il Cuore di Lunathion", [["65123571", "Piazza Vecchia"], ["65123572", "Il Quartiere Centrale"], ["65123573", "Cinque Rose"]]],
    ["I Margini della Mezzaluna", [["65123574", "Bosco della Luna"], ["65123575", "Mercato della Carne"], ["65123576", "Prati di Asfodelo"], ["65123577", "Il Quartiere delle Ossa"], ["65123578", "L’Istros"], ["65123579", "Sotto la città"]]],
    ["Oltre le Mura", [["65123580", "Valbara"], ["65123581", "Pangera e la Città Eterna"], ["65123582", "Avallen"], ["65123583", "La Fenditura Settentrionale"]]],
    ["Fuori dal Tempo", [["65123584", "Eventi in città"], ["65123585", "Indagini"], ["65123586", "Ricordi"], ["65123587", "Sogni e visioni"]]],
    ["La Soglia e gli Archivi", [["65097464", "Bacheca"], ["65123565", "Il Codice"], ["65123566", "Il Registro"], ["65123569", "Prestavolti"], ["65123570", "Richieste e legami"]]],
    ["Fuori dalla Mezzaluna", [["65123588", "Chiacchiere"], ["65123589", "Giochi e contest"], ["65123590", "Giocate concluse"]]],
  ];
  var portalBox = null;
  function portalOpen(on) {
    if (!portalBox) return;
    portalBox.hidden = !on;
    H.classList.toggle("lun-portal-on", on);
    qa(".lun-portal-btn").forEach(function (b) {
      b.setAttribute("aria-expanded", String(on));
    });
    if (on) {
      vortex(true);
      var f = q(".lun-pd a", portalBox);
      if (f)
        setTimeout(function () {
          f.focus();
        }, 80);
    } else vortex(false);
  }
  function portal() {
    var bar = q(".wg-topbar");
    if (!bar || FRAMED || q(".lun-portal-btn")) return;
    var right = q(".menuwrap ul.right", bar) || bar;
    var li = d.createElement("li");
    li.className = "menu lun-portal-li";
    li.innerHTML =
      '<button type="button" class="lun-portal-btn" aria-haspopup="dialog" aria-expanded="false" title="Le Sette Porte: dove vuoi andare? (Alt+P)"><span class="lun-pb-ring" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 21V10a7 7 0 0 1 14 0v11M9 21v-9a3 3 0 0 1 6 0v9"/></svg></span><span class="lun-pb-t">Le Porte</span></button>';
    var navs = qa(":scope > li.wg-nav", right);
    right.insertBefore(li, navs.length ? navs[navs.length - 1].nextSibling : right.firstChild);
    var S = C.sections || {};
    portalBox = d.createElement("div");
    portalBox.id = "lun-portal";
    portalBox.setAttribute("role", "dialog");
    portalBox.setAttribute("aria-label", "Le Sette Porte: scegli dove andare");
    portalBox.hidden = true;
    portalBox.innerHTML =
      '<div class="lun-po-bg" data-x="1"></div>' +
      '<div class="lun-po-in">' +
      '<div class="lun-po-vx"><canvas class="lun-po-cv" aria-hidden="true"></canvas><span class="lun-po-img" aria-hidden="true"></span><span class="lun-po-rune" aria-hidden="true">' + R("porta") + "</span>" +
      '<p class="lun-po-where"><small>Il quarzo si accende su</small><b>&hellip;</b><em>Scegli una destinazione</em></p></div>' +
      '<nav class="lun-po-list" aria-label="Destinazioni"><header><p class="lun-po-k">Le Sette Porte &middot; Alt+P</p><h2>Dove vuoi<br>andare stanotte?</h2><p class="lun-po-s">Appoggia la mano sul quarzo e pensa al luogo. La primaluce fa il resto.</p></header>' +
      DEST.map(function (g) {
        return (
          '<section class="lun-pg"><h3>' + esc(g[0]) + "</h3><ul>" +
          g[1]
            .map(function (s) {
              var c = S["f" + s[0]] || {};
              return '<li class="lun-pd"><a href="' + ROOT + "/?f=" + s[0] + '" data-f="' + s[0] + '"' + (c.img ? ' data-img="' + esc(c.img.replace(/w=\d+/, "w=600")) + '"' : "") + ' data-q="' + esc(c.quote || "") + '"><span>' + esc(s[1]) + "</span></a></li>";
            })
            .join("") +
          "</ul></section>"
        );
      }).join("") +
      "</nav>" +
      '<button type="button" class="lun-po-x" data-x="1" aria-label="Chiudi le Porte">&times;</button></div>';
    B.appendChild(portalBox);
    var where = q(".lun-po-where", portalBox),
      img = q(".lun-po-img", portalBox);
    function aim(a) {
      if (!a) return;
      q("b", where).textContent = q("span", a).textContent;
      q("em", where).textContent = attr(a, "data-q") || "";
      var u = attr(a, "data-img");
      img.style.backgroundImage = u ? "url(" + u + ")" : "";
      portalBox.classList.toggle("has-aim", !!u);
    }
    portalBox.addEventListener("mouseover", function (e) {
      var a = e.target.closest(".lun-pd a");
      if (a) aim(a);
    });
    portalBox.addEventListener("focusin", function (e) {
      var a = e.target.closest(".lun-pd a");
      if (a) aim(a);
    });
    portalBox.addEventListener("click", function (e) {
      if (e.target.closest("[data-x]")) return portalOpen(false);
      var a = e.target.closest(".lun-pd a");
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || RM) return;
      e.preventDefault();
      aim(a);
      portalBox.classList.add("is-jump");
      setTimeout(function () {
        location.href = a.href;
      }, 700);
    });
    q(".lun-portal-btn", li).addEventListener("click", function () {
      portalOpen(portalBox.hidden);
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && portalBox && !portalBox.hidden) portalOpen(false);
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "p" || e.key === "P" || e.code === "KeyP")) {
        e.preventDefault();
        portalOpen(portalBox.hidden);
      }
    });
  }
  /* la luce del quarzo: scintille iridescenti che salgono verso l'arco */
  var vx = { on: false, raf: 0 };
  function vortex(on) {
    vx.on = on;
    if (!on || RM) return;
    var cv = q(".lun-po-cv", portalBox);
    if (!cv) return;
    var ctx = cv.getContext("2d"),
      P = [],
      W = 0,
      Hh = 0,
      dpr = Math.min(2, window.devicePixelRatio || 1);
    function size() {
      var r = cv.getBoundingClientRect();
      W = r.width;
      Hh = r.height;
      cv.width = W * dpr;
      cv.height = Hh * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();
    for (var i = 0; i < 320; i++) P.push({ a: Math.random() * 6.283, r: Math.random(), s: 0.004 + Math.random() * 0.012, z: Math.random() });
    var t0 = 0;
    function step(t) {
      if (!vx.on) return;
      var jump = portalBox.classList.contains("is-jump"),
        cx = W / 2,
        cy = Hh / 2,
        M = Math.min(W, Hh) / 2;
      ctx.fillStyle = "rgba(12,10,10,0.2)";
      ctx.fillRect(0, 0, W, Hh);
      P.forEach(function (p) {
        p.a += p.s * (jump ? 4 : 1) * (1.6 - p.r);
        p.r -= 0.0018 * (jump ? 5 : 1) * (0.5 + p.z);
        if (p.r < 0.06) {
          p.r = 1;
          p.a = Math.random() * 6.283;
        }
        var rr = p.r * M * 0.95,
          x = cx + Math.cos(p.a) * rr,
          y = cy + Math.sin(p.a) * rr * 0.92,
          gold = p.z > 0.72;
        ctx.beginPath();
        ctx.fillStyle = gold ? "rgba(221,204,194," + (0.35 + p.z * 0.5) + ")" : p.z > 0.4 ? "rgba(160,232,255," + (0.25 + p.z * 0.5) + ")" : "rgba(240,61,79," + (0.25 + p.z * 0.55) + ")";
        ctx.arc(x, y, 0.6 + p.z * 1.8 * (1.2 - p.r), 0, 6.283);
        ctx.fill();
      });
      vx.raf = requestAnimationFrame(step);
    }
    cancelAnimationFrame(vx.raf);
    vx.raf = requestAnimationFrame(step);
    window.addEventListener("resize", size, { passive: true });
  }

  /* ---------- il telefono nella barra: apre la chat della citta' (la tagboard) e i messaggi privati ---------- */
  function fireBtn() {
    var bar = q(".wg-topbar");
    if (!bar || FRAMED || q(".lun-fire-li", bar)) return;
    var right = q(".menuwrap ul.right", bar);
    if (!right) return;
    var li = d.createElement("li");
    li.className = "menu icon lun-fire-li";
    li.innerHTML = '<a href="#" class="lun-fire-btn" data-olf="iris" data-iris="falo" title="Il telefono: la chat di Lunathion (Alt+I)" aria-label="Il telefono">' + ico("phone") + "<i></i></a>";
    right.insertBefore(li, right.firstChild);
  }

  /* ---------- l'insegna sulle sezioni: il sigillo della Porta (o del luogo) ---------- */
  var SEAL = {
    65097464: "stelle", 65097465: "porta", 65097466: "legame", 65123565: "libro", 65123566: "corona",
    65123567: "stelle", 65123568: "occhio", 65123569: "occhio", 65123570: "legame",
    65123571: "cuore", 65123572: "ali", 65123573: "rosa", 65123574: "luna", 65123575: "bilancia", 65123576: "asfodelo",
    65123577: "barca", 65123578: "fiume", 65123579: "chiave", 65123580: "porta", 65123581: "corona", 65123582: "mezzaluna",
    65123583: "spirale", 65123584: "primaluce", 65123585: "occhio", 65123586: "libro", 65123587: "mezzaluna",
    65123588: "legame", 65123589: "fulmine", 65123590: "barca",
  };
  /* il colore della gemma: le Porte dei quartieri, il resto in oro di primaluce */
  var GEM = { 65123571: "#E23A4F", 65123572: "#D4A84F", 65123573: "#3FD39B", 65123574: "#B9C8FF", 65123575: "#FFA04D", 65123576: "#D8CFB8", 65123577: "#A6AEC0", 65123578: "#4FD8E0", 65123579: "#8C9BB8", 65123580: "#C9A66B", 65123581: "#E58A6A", 65123582: "#B8E0D2", 65123583: "#D9483B", 65123584: "#E23A4F", 65123585: "#B9B1A8", 65123586: "#C9A66B", 65123587: "#8FA0C9" };
  window.LUN_GEM = GEM;
  function seals() {
    qa("li.wg-card").forEach(function (li) {
      if (li.getAttribute("data-lun")) return;
      li.setAttribute("data-lun", "1");
      var f = String(li.id || "").replace(/\D/g, ""),
        top = q(".wg-card-top", li) || li;
      var s = d.createElement("span");
      s.className = "lun-seal";
      s.setAttribute("aria-hidden", "true");
      if (GEM[f]) li.style.setProperty("--gem", GEM[f]);
      s.innerHTML = R(SEAL[f] || "mezzaluna");
      top.insertBefore(s, top.firstChild);
    });
    /* le intestazioni delle sezioni e delle discussioni: una runa grande in filigrana */
    qa(".wg-sec-head").forEach(function (h) {
      if (h.getAttribute("data-lun")) return;
      h.setAttribute("data-lun", "1");
      var f = (String(B.className).match(/(^|\s)f(\d+)(\s|$)/) || [])[2] || (location.search.match(/[?&]f=(\d+)/) || [])[1];
      var s = d.createElement("span");
      s.className = "lun-sec-rune";
      s.setAttribute("aria-hidden", "true");
      if (GEM[f]) h.style.setProperty("--gem", GEM[f]);
      s.innerHTML = R(SEAL[f] || "mezzaluna");
      h.appendChild(s);
    });
  }

  /* ---------- l'ora di Lunathion (fuso dell'Europa centrale: il Mediterraneo di Valbara) ---------- */
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
    GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  function nyNow() {
    var n = new Date();
    try {
      var p = {};
      new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Rome", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23", weekday: "short" })
        .formatToParts(n)
        .forEach(function (x) {
          p[x.type] = x.value;
        });
      var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
      return { y: +p.year, m: +p.month - 1, d: +p.day, h: +p.hour % 24, mi: +p.minute, s: +p.second, wd: wd < 0 ? n.getDay() : wd };
    } catch (e) {
      return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate(), h: n.getHours(), mi: n.getMinutes(), s: n.getSeconds(), wd: n.getDay() };
    }
  }
  /* l'anno di gioco: l'anno vero piu' 13000 (il 2026 e' il 15026 V.E., il 2027 sara' il 15027).
     Lo scarto si cambia nel riquadro homepage con data-lun-offset. */
  function gameYear() {
    var el = q("[data-lun-offset]"),
      off = el ? parseInt(attr(el, "data-lun-offset"), 10) : NaN;
    if (!isNaN(off)) {
      try {
        localStorage.setItem("lun-offset", String(off));
      } catch (e) {}
    } else {
      try {
        off = parseInt(localStorage.getItem("lun-offset"), 10);
      } catch (e) {}
    }
    if (isNaN(off)) off = 13000;
    return nyNow().y + off;
  }
  window.LUN_YEAR = gameYear;
  window.INC_DATE = function () {
    var t = nyNow();
    return new Date(gameYear(), t.m, t.d, 12);
  };
  function season(m, dd) {
    var k = m * 100 + dd;
    if (k >= 1121 || k < 220) return "Inverno";
    if (k < 521) return "Primavera";
    if (k < 822) return "Estate";
    return "Autunno";
  }
  function clock() {
    var boxes = qa("[data-lun-clock]");
    if (!boxes.length || clock.on) return;
    clock.on = 1;
    var gy = gameYear();
    function tick() {
      var t = nyNow();
      boxes.forEach(function (b) {
        var put = function (k, v) {
          qa("[data-c]", b).forEach(function (x) {
            if (attr(x, "data-c") === k && x.textContent !== String(v)) x.textContent = v;
          });
        };
        put("hm", pad(t.h) + ":" + pad(t.mi));
        put("s", pad(t.s));
        put("wd", GIORNI[t.wd]);
        put("date", t.d + " " + MESI[t.m]);
        put("y", gy);
        put("season", season(t.m, t.d));
        put("part", t.h < 5 ? "notte fonda" : t.h < 7 ? "prima dell’alba" : t.h < 12 ? "mattina" : t.h < 18 ? "pomeriggio" : t.h < 21 ? "sera" : "notte");
        put("hm2", pad(t.h) + ":" + pad(t.mi));
        b.classList.toggle("is-night", t.h < 6 || t.h >= 18);
      });
    }
    tick();
    setInterval(tick, 1000);
  }
  /* alba e tramonto a Lunathion (algoritmo del NOAA, semplificato; costa sud-orientale di Valbara) */
  function sunTimes() {
    var box = qa("[data-lun-sun]");
    if (!box.length || sunTimes.on) return;
    sunTimes.on = 1;
    var lat = 40.85,
      lng = 14.27,
      now = new Date(),
      start = Date.UTC(now.getUTCFullYear(), 0, 0),
      N = Math.floor((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - start) / 864e5),
      rad = Math.PI / 180;
    function calc(rise) {
      var lh = lng / 15,
        t = N + ((rise ? 6 : 18) - lh) / 24,
        M = 0.9856 * t - 3.289,
        L = M + 1.916 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 282.634;
      L = (L + 360) % 360;
      var RA = Math.atan(0.91764 * Math.tan(L * rad)) / rad;
      RA = (RA + 360) % 360;
      RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
      var sd = 0.39782 * Math.sin(L * rad),
        cd = Math.cos(Math.asin(sd)),
        ch = (Math.cos(90.833 * rad) - sd * Math.sin(lat * rad)) / (cd * Math.cos(lat * rad));
      if (ch > 1 || ch < -1) return null;
      var Hh = rise ? 360 - Math.acos(ch) / rad : Math.acos(ch) / rad;
      Hh /= 15;
      var T = Hh + RA - 0.06571 * t - 6.622,
        UT = (T - lh + 48) % 24;
      var u = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) + UT * 36e5);
      try {
        return new Intl.DateTimeFormat("it-IT", { timeZone: "Europe/Rome", hour: "2-digit", minute: "2-digit" }).format(u);
      } catch (e) {
        return pad(u.getHours()) + ":" + pad(u.getMinutes());
      }
    }
    var r = calc(true),
      s = calc(false);
    box.forEach(function (b) {
      qa("[data-sun]", b).forEach(function (x) {
        x.textContent = attr(x, "data-sun") === "rise" ? r || "--:--" : s || "--:--";
      });
    });
  }
  /* la fase della luna (i lupi del Bosco ringraziano) */
  var FASI = ["Luna nuova", "Falce crescente", "Primo quarto", "Gibbosa crescente", "Luna piena", "Gibbosa calante", "Ultimo quarto", "Falce calante"];
  function moon() {
    var box = qa("[data-lun-moon]");
    if (!box.length || moon.on) return;
    moon.on = 1;
    var syn = 29.530588853,
      ref = Date.UTC(2000, 0, 6, 18, 14),
      age = (((Date.now() - ref) / 864e5) % syn + syn) % syn,
      f = age / syn,
      idx = Math.round(f * 8) % 8,
      lit = Math.round((1 - Math.cos(f * 2 * Math.PI)) * 50);
    /* il disco: la parte illuminata disegnata con due archi */
    var k = Math.cos(f * 2 * Math.PI),
      wax = f < 0.5,
      rx = Math.abs(k) * 9;
    var path = wax ? "M12 3a9 9 0 0 1 0 18a" + rx + " 9 0 0 " + (k > 0 ? 1 : 0) + " 0-18z" : "M12 3a9 9 0 0 0 0 18a" + rx + " 9 0 0 " + (k > 0 ? 0 : 1) + " 0-18z";
    box.forEach(function (b) {
      qa("[data-moon]", b).forEach(function (x) {
        var k2 = attr(x, "data-moon");
        if (k2 === "n") x.textContent = FASI[idx];
        else if (k2 === "p") x.textContent = lit + "% illuminata";
        else if (k2 === "i") x.innerHTML = '<svg viewBox="0 0 24 24" class="lun-moon" aria-hidden="true"><circle cx="12" cy="12" r="9" class="m-d"/><path class="m-l" d="' + path + '"/></svg>';
      });
      b.classList.toggle("is-full", idx === 4);
    });
  }
  /* il cielo sopra Lunathion (Open-Meteo, senza chiavi), tenuto da parte per 20 minuti */
  var WX = [
    [[0], "Sereno", "sun", "moon"],
    [[1, 2], "Qualche nuvola", "partly", "nightc"],
    [[3], "Coperto", "cloud", "cloud"],
    [[45, 48], "Nebbia sull’Istros", "fog", "fog"],
    [[51, 53, 55, 56, 57], "Pioviggine", "rain", "rain"],
    [[61, 63, 65, 66, 67, 80, 81, 82], "Pioggia", "rain", "rain"],
    [[71, 73, 75, 77, 85, 86], "Neve", "snow", "snow"],
    [[95, 96, 99], "Temporale", "storm", "storm"],
  ];
  function wxPaint(j) {
    var cu = (j && j.current) || {},
      code = +cu.weather_code,
      day = +cu.is_day === 1,
      w = WX.filter(function (x) {
        return x[0].indexOf(code) >= 0;
      })[0] || [[], "Il cielo di Lunathion", "cloud", "cloud"];
    qa(".lun-wx-t").forEach(function (x) {
      x.textContent = isFinite(cu.temperature_2m) ? Math.round(cu.temperature_2m) + "°" : "--°";
    });
    qa(".lun-wx-d").forEach(function (x) {
      x.textContent = w[1];
    });
    qa(".lun-wx-w").forEach(function (x) {
      x.textContent = isFinite(cu.wind_speed_10m) ? Math.round(cu.wind_speed_10m) + " km/h" : "–";
    });
    qa(".lun-wx-i").forEach(function (x) {
      x.innerHTML = ico(day ? w[2] : w[3]);
    });
  }
  function weather() {
    if (!q("[data-lun-wx]") || weather.on) return;
    weather.on = 1;
    var key = "lun-wx",
      old = null;
    try {
      old = JSON.parse(sessionStorage.getItem(key) || "null");
    } catch (e) {}
    if (old && Date.now() - old.at < 20 * 60000) {
      wxPaint(old.j);
      return;
    }
    fetch("https://api.open-meteo.com/v1/forecast?latitude=40.85&longitude=14.27&current=temperature_2m,weather_code,wind_speed_10m,is_day&timezone=Europe%2FRome")
      .then(function (r) {
        return r.json();
      })
      .then(function (j) {
        wxPaint(j);
        try {
          sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), j: j }));
        } catch (e) {}
      })
      .catch(function () {
        qa(".lun-wx-d").forEach(function (x) {
          x.textContent = "Il cielo non risponde";
        });
      });
  }

  /* ---------- l'allerta del Comitium e le cronache del 15026: le regola lo staff nel riquadro homepage ---------- */
  var DEMONI = [
    ["", ""],
    ["Quiete", "Le telecamere riprendono solo turisti."],
    ["Vigilanza", "Pattuglie dell’Aux raddoppiate vicino alle Porte."],
    ["Allarme", "Avvistamenti vicino alle Porte. Evitate i vicoli dopo il tramonto."],
    ["Emergenza", "La 33ª Legione è in strada. Restate in casa."],
    ["Coprifuoco", "Ordine del Governatore: nessuno esce dopo il tramonto."],
  ];
  var FASI_R = [
    ["La Notte delle Porte", "21 dicembre 15025: per un minuto le sette Porte si accendono da sole"],
    ["Il Silenzio del Comitium", "Il Governatore parla di un guasto delle linee. Nessuno ci crede"],
    ["Le Crepe", "Vicino alle Porte si aprono brecce piccole come una moneta, verso Hel"],
    ["Il Tavolo dei Capi", "I Capi dei quartieri si siedono insieme, ognuno con il suo segreto"],
    ["L’Equinozio", "Quello che parla attraverso le Porte avrà un nome"],
  ];
  function levels() {
    qa("[data-lun-alert]").forEach(function (b) {
      if (b.getAttribute("data-on")) return;
      b.setAttribute("data-on", "1");
      var n = Math.max(1, Math.min(5, parseInt(attr(b, "data-lun-alert"), 10) || 2)),
        seg = "";
      for (var i = 1; i <= 5; i++) seg += '<i class="' + (i <= n ? "on" : "") + '" style="--i:' + i + '"></i>';
      b.style.setProperty("--lv", n);
      b.classList.add("lv-" + n);
      b.innerHTML = '<span class="lun-al-ic" aria-hidden="true">' + ico("alert") + '</span><span class="lun-al-v"><small>Allerta del Comitium &middot; livello ' + n + "</small><b>" + DEMONI[n][0] + "</b><em>" + DEMONI[n][1] + '</em></span><span class="lun-al-seg" aria-hidden="true">' + seg + "</span>";
    });
    qa("[data-lun-phase]").forEach(function (b) {
      if (b.getAttribute("data-on")) return;
      b.setAttribute("data-on", "1");
      var n = Math.max(1, Math.min(5, parseInt(attr(b, "data-lun-phase"), 10) || 3)),
        keys = ["porta", "occhio", "spirale", "legame", "stelle"];
      b.style.setProperty("--ph", n);
      b.innerHTML =
        '<ol class="lun-ph-l">' +
        FASI_R.map(function (x, i) {
          return (
            '<li class="' + (i + 1 < n ? "is-past" : i + 1 === n ? "is-now" : "is-next") + '" style="--i:' + i + '"><span class="lun-ph-r">' + R(keys[i]) + "</span><b>" + ["I", "II", "III", "IV", "V"][i] + " &middot; " + esc(x[0]) + "</b><small>" + esc(x[1]) + "</small>" + (i + 1 === n ? "<em>adesso</em>" : "") + "</li>"
          );
        }).join("") +
        '</ol><span class="lun-ph-bar" aria-hidden="true"><i style="width:' + ((n - 1) / 4) * 100 + '%"></i></span>';
    });
  }

  /* ---------- chi c'e' adesso ---------- */
  function online() {
    var box = q("[data-lun-online]");
    if (!box || box.getAttribute("data-on")) return;
    var us = qa(".stats ol.users > li > a, .stats .users a[href*='MID=']");
    var seen = {},
      list = [];
    us.forEach(function (a) {
      var n = (a.textContent || "").trim();
      if (!n || seen[n] || /snapshot|bot\b/i.test(n)) return;
      seen[n] = 1;
      list.push('<li><a href="' + esc(a.getAttribute("href")) + '"><i aria-hidden="true"></i><span>' + esc(n) + "</span></a></li>");
    });
    var g = q(".stats .online_guests"),
      gn = g ? +((g.textContent || "").match(/\d+/) || [0])[0] : 0;
    if (gn) list.push('<li class="is-none">e ' + gn + (gn === 1 ? " turista di passaggio" : " turisti di passaggio") + ": guardano le Porte e scattano foto</li>");
    if (!list.length && !q(".stats")) return;
    box.setAttribute("data-on", "1");
    box.innerHTML = list.length ? list.join("") : '<li class="is-none">Le strade sono vuote, per ora.</li>';
    qa("[data-lun-online-n]").forEach(function (n) {
      n.textContent = Object.keys(seen).length;
    });
  }

  /* ---------- in fondo a ogni pagina: una frase diversa a ogni visita ---------- */
  var FRASI = [
    "Attraverso l’amore, tutto è possibile. Attraverso la Porta, quasi tutto.",
    "Le telecamere vedono tutto. Il Comitium guarda solo quello che vuole.",
    "La primaluce non è gratis: qualcuno la paga sempre.",
    "A Lunathion la notte è giovane, e anche i suoi debiti.",
    "Il fiume ascolta. Il Quartiere delle Ossa ricorda.",
    "Gli Asteri sono lontani. I loro occhi, no.",
    "Ogni Porta ha una gemma. Ogni gemma ha un prezzo.",
    "Dopo il Drop si vive per sempre. Prima, si vive e basta.",
  ];
  function foot() {
    var q0 = q(".lun-foot q");
    if (!q0 || q0.getAttribute("data-on")) return;
    q0.setAttribute("data-on", "1");
    q0.textContent = FRASI[Math.floor(Math.random() * FRASI.length)];
    var y = q(".lun-foot [data-c=y]");
    if (y) y.textContent = gameYear();
  }
  /* nelle discussioni di gioco il testo diventa racconto */
  function gameTopic() {
    if (B.id !== "topic" && B.id !== "forum") return;
    var m = String(B.className).match(/(^|\s)f(\d+)(\s|$)/),
      ids = C.turnSections || [];
    if (m && ids.indexOf(m[2]) >= 0) H.classList.add(B.id === "topic" ? "ex-game-topic" : "lun-game-sec");
  }
  function decorate() {
    gameTopic();
    themeNames();
    foot();
    band();
    portal();
    fireBtn();
    seals();
    icons();
    rolls();
  }

  /* =====================================================================
     HOMEPAGE
     ===================================================================== */
  var castP = null;
  function cast() {
    if (castP) return castP;
    if (window.OLF_PG) {
      castP = window.OLF_PG.all()
        .then(function (l) {
          return (l || []).filter(function (c) {
            return c && c.nome;
          });
        })
        .catch(function () {
          return [];
        });
      return castP;
    }
    return Promise.resolve([]);
  }
  function vOf(c) {
    return (window.NR && window.NR.villageOf && window.NR.villageOf(c)) || (window.NR && window.NR.NONE) || {};
  }
  function raceOf(c) {
    var r = window.lunRace ? window.lunRace(c) : null;
    if (r) return r.k;
    var v = vOf(c);
    return v.sp || "altro";
  }
  /* ---------- le quattro Case: quanti personaggi per Casa e per specie ---------- */
  function census() {
    var box = q("[data-lun-census]");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    var CASE = window.LUN_CASE || [],
      P = window.LUN_POPOLI || [],
      SIGH = { terra: "montagna", cielo: "ali", acque: "fiume", fiamma: "fiamma", nessuna: "mezzaluna" };
    box.innerHTML = CASE.map(function (h, i) {
      var sp = P.filter(function (p) {
        return p[4] === h[0];
      });
      return (
        '<article class="lun-house" data-h="' + h[0] + '" style="--hc:' + h[3] + ";--i:" + i + '"><span class="lun-house-arch" aria-hidden="true"></span>' +
        '<header><span class="lun-house-s" aria-hidden="true">' + R(SIGH[h[0]]) + "</span><small>" + (h[0] === "nessuna" ? "Senza stemma" : "Casa di") + "</small><h3>" + esc(h[1]) + '</h3><em data-n="0">0</em><p>' + esc(h[2]) + "</p></header>" +
        "<ul>" +
        sp.map(function (p) {
          return '<li class="lun-cn' + (/^mezzosangue-/.test(p[0]) ? " is-ms" : "") + '" data-k="' + p[0] + '" style="--vc:' + p[3] + '"><span><b>' + esc(p[1]) + "</b><small>" + esc(p[2]) + '</small></span><em data-n="0">0</em><i class="lun-cn-bar"><u></u></i></li>';
        }).join("") +
        "</ul></article>"
      );
    }).join("");
    cast().then(function (list) {
      var n = {},
        tot = 0;
      list.forEach(function (c) {
        if (!(c.sheet && c.sheet.ok)) return;
        var k = raceOf(c);
        if (k === "mezzosangue") {
          var rr = window.lunRace(c);
          k = "mezzosangue-" + ((rr && rr.house) || "terra");
        }
        n[k] = (n[k] || 0) + 1;
        tot++;
      });
      qa(".lun-cn", box).forEach(function (el) {
        var k = attr(el, "data-k"),
          e = q("em", el),
          x = n[k] || 0;
        e.textContent = x;
        e.setAttribute("data-n", x);
        el.classList.toggle("is-zero", !x);
        el.style.setProperty("--p", tot ? Math.round((x / tot) * 100) + "%" : "0%");
      });
      qa(".lun-house", box).forEach(function (hs) {
        var s = 0;
        qa(".lun-cn em", hs).forEach(function (e) {
          s += +e.textContent || 0;
        });
        var e = q("header em", hs);
        e.textContent = s;
        e.setAttribute("data-n", s);
        hs.classList.toggle("is-zero", !s);
        hs.style.setProperty("--p", tot ? Math.round((s / tot) * 100) + "%" : "0%");
      });
      qa("[data-lun-total]").forEach(function (t) {
        t.textContent = tot;
      });
    });
  }
  /* ---------- ultimi arrivi ---------- */
  function arrivals() {
    var box = q("[data-lun-new]");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    cast().then(function (list) {
      var last = list
        .slice()
        .sort(function (a, b) {
          return +((b.sheet && b.sheet.t) || 0) - +((a.sheet && a.sheet.t) || 0);
        })
        .slice(0, 5);
      if (!last.length) return;
      box.innerHTML = last
        .map(function (c) {
          var v = vOf(c),
            r = window.lunRace ? window.lunRace(c) : null;
          return (
            '<li><a href="' + esc((c.sheet && c.sheet.href) || "/?act=Profile&MID=" + c.mid) + '" style="--vc:' + esc(v.c || "#EB1A2F") + '">' +
            '<span class="lun-na-pic">' + (/^https?:/.test(c.ritratto || "") ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(c.nome.charAt(0)) + "</i>") + "</span>" +
            '<span class="lun-na-t"><b>' + esc(c.nome) + "</b><small>" + esc([r ? r.n : "", c.casata].filter(Boolean).join(" · ") || v.name || "") + "</small></span>" +
            (c.sheet && !c.sheet.ok ? '<em class="is-rev">in revisione</em>' : "<em>" + esc(v.name || "registrato") + "</em>") +
            "</a></li>"
          );
        })
        .join("");
    });
  }

  /* ---------- la mappa della Mezzaluna: Lunathion, i sette quartieri, le sette Porte, l'Istros ---------- */
  /* il disegno (originale, non la carta dei libri): generato da tools/mapgen.py */
  var MAPX = {"paths":{"asfo":"M375.5 146.4L382.7 141.7L390 137.1L397.5 132.8L405.1 128.6L412.8 124.7L420.5 120.9L428.4 117.4L436.4 114L444.4 110.9L452.6 108L460.8 105.3L469 102.8L477.4 100.5L485.8 98.5L494.2 96.6L502.7 95L511.2 93.6L519.8 92.5L528.4 91.5L537 90.8L545.6 90.3L554.2 90.1L562.9 90L571.5 90.2L580.1 90.6L588.8 91.3L597.4 92.1L605.9 93.2L614.5 94.5L623 96.1L631.4 97.8L639.8 99.8L648.2 102L656.5 104.4L664.7 107.1L672.9 109.9L680.9 113L688.9 116.2L696.8 119.7L704.7 123.4L712.4 127.3L720 131.4L727.5 135.7L734.9 140.1L730.7 146.9L726.5 153.6L722.3 160.3L718.1 167.1L713.9 173.8L709.6 180.5L705.4 187.2L701.2 194L697 200.7L692.8 207.4L688.6 214.2L684.4 220.9L680.2 227.6L676 234.3L671.8 241.1L667.6 247.8L663.4 254.5L659.2 261.2L655 268L650.8 274.7L646.6 281.4L642.4 288.2L638.2 294.9L634 301.6L629.8 308.3L625.6 315.1L621.4 321.8L617.2 328.5L613 335.3L608.8 342L606.7 340.7L604.6 339.5L602.5 338.4L600.3 337.3L598.2 336.3L595.9 335.3L593.7 334.4L591.5 333.5L589.2 332.8L586.9 332L584.6 331.3L582.3 330.7L579.9 330.2L577.6 329.7L575.2 329.3L572.8 328.9L570.4 328.6L568 328.4L565.6 328.2L563.2 328.1L560.8 328L558.4 328L556 328.1L553.6 328.2L551.2 328.4L548.8 328.7L546.4 329L544 329.4L541.7 329.8L539.3 330.4L537 330.9L534.6 331.6L532.3 332.3L530 333L527.8 333.8L525.5 334.7L523.3 335.6L521.1 336.6L518.9 337.7L516.8 338.8L514.7 339.9L512.6 341.1L510.6 342.4L508.6 343.7L504.1 337.2L499.7 330.6L495.2 324L490.8 317.4L486.4 310.8L481.9 304.3L477.5 297.7L473.1 291.1L468.6 284.5L464.2 278L459.8 271.4L455.3 264.8L450.9 258.2L446.4 251.7L442 245.1L437.6 238.5L433.1 231.9L428.7 225.3L424.3 218.8L419.8 212.2L415.4 205.6L411 199L406.5 192.5L402.1 185.9L397.6 179.3L393.2 172.7L388.8 166.1L384.3 159.6L379.9 153Z","rose":"M734.9 140.1L742.3 144.9L749.6 149.9L756.7 155L763.7 160.4L770.6 165.9L777.3 171.6L783.8 177.5L790.2 183.6L796.4 189.8L802.5 196.2L808.4 202.7L814.1 209.4L819.6 216.3L825 223.3L830.1 230.4L835.1 237.7L839.9 245.1L844.4 252.7L848.8 260.3L852.9 268.1L856.9 275.9L860.6 283.9L864.2 292L867.5 300.2L870.6 308.4L873.4 316.7L876.1 325.1L878.5 333.6L880.7 342.1L882.6 350.7L884.4 359.4L885.9 368L887.2 376.8L888.2 385.5L880.3 386.3L872.4 387.2L864.5 388L856.6 388.8L848.7 389.7L840.9 390.5L833 391.3L825.1 392.1L817.2 393L809.3 393.8L801.4 394.6L793.5 395.5L785.6 396.3L777.7 397.1L769.8 397.9L762 398.8L754.1 399.6L746.2 400.4L738.3 401.3L730.4 402.1L722.5 402.9L714.6 403.7L706.7 404.6L698.8 405.4L690.9 406.2L683.1 407.1L675.2 407.9L667.3 408.7L659.4 409.6L651.5 410.4L651.2 407.9L650.9 405.5L650.4 403.1L650 400.7L649.4 398.3L648.8 395.9L648.1 393.6L647.4 391.2L646.6 388.9L645.7 386.6L644.8 384.3L643.8 382.1L642.8 379.8L641.7 377.6L640.5 375.5L639.3 373.3L638 371.2L636.7 369.2L635.3 367.2L633.9 365.2L632.4 363.2L630.8 361.3L629.2 359.4L627.6 357.6L625.9 355.8L624.2 354.1L622.4 352.4L620.6 350.8L618.7 349.2L616.8 347.6L614.8 346.1L612.8 344.7L610.8 343.3L608.8 342L613 335.3L617.2 328.5L621.4 321.8L625.6 315.1L629.8 308.3L634 301.6L638.2 294.9L642.4 288.2L646.6 281.4L650.8 274.7L655 268L659.2 261.2L663.4 254.5L667.6 247.8L671.8 241.1L676 234.3L680.2 227.6L684.4 220.9L688.6 214.2L692.8 207.4L697 200.7L701.2 194L705.4 187.2L709.6 180.5L713.9 173.8L718.1 167.1L722.3 160.3L726.5 153.6L730.7 146.9Z","luna":"M888.2 385.5L889 394.1L889.5 402.7L889.9 411.4L890 420L889.9 428.6L889.5 437.3L889 445.9L888.2 454.5L887.2 463.1L885.9 471.6L884.5 480.1L882.8 488.6L880.9 497L878.8 505.4L876.4 513.7L873.8 522L871.1 530.2L868.1 538.3L864.9 546.3L861.5 554.2L857.9 562.1L854 569.8L850 577.5L845.8 585L841.4 592.4L836.8 599.7L832 606.9L827 614L826.4 613.6L825.8 613.1L825 612.6L824 611.8L822.7 610.9L821.1 609.8L819.2 608.6L817.1 607.1L814.6 605.5L811.7 603.6L808.5 601.5L804.9 599.2L800.8 596.7L796.3 594L791.4 591.1L785.9 588L779.8 584.6L773.2 581.1L765.9 577.4L758.1 573.6L749.5 569.7L740.3 565.6L730.3 561.5L722.6 558.6L715.2 555.8L708 553.4L701.1 551.1L694.5 549L688.1 547.1L681.9 545.4L676 543.8L670.3 542.4L664.8 541L659.5 539.8L654.4 538.7L649.4 537.7L644.7 536.8L640.1 536L635.7 535.2L631.4 534.6L627.3 533.9L623.3 533.4L619.4 532.8L615.7 532.4L612.1 531.9L608.6 531.6L605.3 531.2L602 530.9L598.8 530.6L595.8 530.1L593.3 522.6L590.9 515L588.4 507.5L590.7 506.7L593 505.9L595.2 505L597.4 504L599.6 503L601.8 502L603.9 500.9L606 499.7L608.1 498.4L610.1 497.2L612.1 495.8L614.1 494.4L616 493L617.9 491.5L619.7 490L621.6 488.4L623.3 486.7L625.1 485.1L626.7 483.3L628.4 481.6L630 479.7L631.5 477.9L633 476L634.4 474.1L635.8 472.1L637.2 470.1L638.4 468.1L639.7 466L640.9 463.9L642 461.8L643 459.6L644 457.4L645 455.2L645.9 453L646.7 450.7L647.5 448.4L648.2 446.1L648.9 443.8L649.5 441.5L650 439.1L650.5 436.8L650.9 434.4L651.2 432L651.5 429.6L651.7 427.2L651.9 424.8L652 422.4L652 420L652 417.6L651.9 415.2L651.7 412.8L651.5 410.4L659.4 409.6L667.3 408.7L675.2 407.9L683.1 407.1L690.9 406.2L698.8 405.4L706.7 404.6L714.6 403.7L722.5 402.9L730.4 402.1L738.3 401.3L746.2 400.4L754.1 399.6L762 398.8L769.8 397.9L777.7 397.1L785.6 396.3L793.5 395.5L801.4 394.6L809.3 393.8L817.2 393L825.1 392.1L833 391.3L840.9 390.5L848.7 389.7L856.6 388.8L864.5 388L872.4 387.2L880.3 386.3Z","mercato":"M389.7 561.5L379.6 565.7L370.2 569.8L361.6 573.8L353.6 577.7L346.3 581.4L339.6 584.9L333.6 588.3L328 591.4L323.1 594.4L318.6 597.1L314.5 599.6L310.9 601.9L307.7 604L304.9 605.8L302.4 607.4L300.3 608.9L298.5 610.1L297 611.2L295.7 612.1L294.7 612.8L294 613.3L293.4 613.7L291.3 611.5L286.3 604.3L281.5 597L276.9 589.5L272.5 582L268.3 574.3L264.3 566.5L260.5 558.6L256.9 550.6L253.6 542.5L250.4 534.3L247.5 526L244.8 517.7L242.3 509.3L240 500.8L238 492.3L236.2 483.7L234.6 475.1L233.3 466.4L232.2 457.7L231.3 449L230.6 440.3L230.2 431.5L238.1 431.2L246.1 431L254 430.7L261.9 430.4L269.8 430.1L277.8 429.9L285.7 429.6L293.6 429.3L301.6 429L309.5 428.7L317.4 428.5L325.3 428.2L333.3 427.9L341.2 427.6L349.1 427.4L357.1 427.1L365 426.8L372.9 426.5L380.8 426.3L388.8 426L396.7 425.7L404.6 425.4L412.6 425.1L420.5 424.9L428.4 424.6L436.3 424.3L444.3 424L452.2 423.8L460.1 423.5L468.1 423.2L468.2 425.7L468.4 428.1L468.6 430.5L468.9 432.9L469.3 435.4L469.7 437.8L470.2 440.2L470.8 442.5L471.4 444.9L472.1 447.2L472.9 449.6L473.7 451.9L474.6 454.1L475.5 456.4L476.5 458.6L477.6 460.8L478.7 463L479.8 465.2L481.1 467.3L482.4 469.3L483.7 471.4L485.1 473.4L486.5 475.4L488 477.3L489.6 479.2L491.2 481L492.8 482.8L494.5 484.6L496.2 486.3L498 488L499.9 489.6L501.7 491.2L503.6 492.7L505.6 494.2L507.6 495.6L509.6 497L511.7 498.3L513.8 499.5L515.9 500.7L518 501.9L520.2 503L522.5 504L524.7 505L527 505.9L529.3 506.7L531.6 507.5L529.1 515L526.7 522.6L524.2 530.1L521.2 530.6L518 530.9L514.7 531.2L511.4 531.6L507.9 531.9L504.3 532.4L500.6 532.8L496.7 533.4L492.7 533.9L488.6 534.6L484.3 535.2L479.9 536L475.3 536.8L470.6 537.7L465.6 538.7L460.5 539.8L455.2 541L449.7 542.4L444 543.8L438.1 545.4L431.9 547.1L425.5 549L418.9 551.1L412 553.4L404.8 555.8L397.4 558.6Z","centro":"M230.2 431.5L230 422.7L230.1 413.9L230.3 405.2L230.8 396.4L231.6 387.6L232.6 378.9L233.8 370.2L235.2 361.5L236.9 352.9L238.8 344.3L240.9 335.8L243.3 327.3L245.9 318.9L248.7 310.6L251.7 302.3L254.9 294.1L258.4 286.1L262.1 278.1L266 270.2L270.1 262.4L274.4 254.7L278.9 247.2L283.6 239.8L288.5 232.5L293.6 225.3L298.8 218.3L304.3 211.4L310 204.6L315.8 198.1L321.8 191.6L327.9 185.4L334.3 179.3L340.8 173.3L347.4 167.6L354.2 162L361.2 156.6L368.2 151.4L375.5 146.4L379.9 153L384.3 159.6L388.8 166.1L393.2 172.7L397.6 179.3L402.1 185.9L406.5 192.5L411 199L415.4 205.6L419.8 212.2L424.3 218.8L428.7 225.3L433.1 231.9L437.6 238.5L442 245.1L446.4 251.7L450.9 258.2L455.3 264.8L459.8 271.4L464.2 278L468.6 284.5L473.1 291.1L477.5 297.7L481.9 304.3L486.4 310.8L490.8 317.4L495.2 324L499.7 330.6L504.1 337.2L508.6 343.7L506.5 345.1L504.6 346.6L502.6 348.1L500.7 349.6L498.9 351.2L497.1 352.9L495.3 354.6L493.6 356.3L491.9 358.1L490.3 360L488.7 361.8L487.2 363.8L485.7 365.7L484.3 367.7L482.9 369.8L481.6 371.8L480.4 373.9L479.2 376.1L478 378.2L476.9 380.4L475.9 382.7L475 384.9L474.1 387.2L473.2 389.5L472.4 391.8L471.7 394.2L471 396.5L470.5 398.9L469.9 401.3L469.5 403.7L469.1 406.1L468.7 408.5L468.4 411L468.2 413.4L468.1 415.9L468 418.3L468 420.8L468.1 423.2L460.1 423.5L452.2 423.8L444.3 424L436.3 424.3L428.4 424.6L420.5 424.9L412.6 425.1L404.6 425.4L396.7 425.7L388.8 426L380.8 426.3L372.9 426.5L365 426.8L357.1 427.1L349.1 427.4L341.2 427.6L333.3 427.9L325.3 428.2L317.4 428.5L309.5 428.7L301.6 429L293.6 429.3L285.7 429.6L277.8 429.9L269.8 430.1L261.9 430.4L254 430.7L246.1 431L238.1 431.2Z","piazza":"M531.6 507.5L529.3 506.7L527 505.9L524.8 505L522.6 504L520.4 503L518.2 502L516.1 500.9L514 499.7L511.9 498.4L509.9 497.2L507.9 495.8L505.9 494.4L504 493L502.1 491.5L500.3 490L498.4 488.4L496.7 486.7L494.9 485.1L493.3 483.3L491.6 481.6L490 479.7L488.5 477.9L487 476L485.6 474.1L484.2 472.1L482.8 470.1L481.6 468.1L480.3 466L479.1 463.9L478 461.8L477 459.6L476 457.4L475 455.2L474.1 453L473.3 450.7L472.5 448.4L471.8 446.1L471.1 443.8L470.5 441.5L470 439.1L469.5 436.8L469.1 434.4L468.8 432L468.5 429.6L468.3 427.2L468.1 424.8L468 422.4L468 420L468 417.6L468.1 415.2L468.3 412.8L468.5 410.4L468.8 408L469.1 405.6L469.5 403.2L470 400.9L470.5 398.5L471.1 396.2L471.8 393.9L472.5 391.6L473.3 389.3L474.1 387L475 384.8L476 382.6L477 380.4L478 378.2L479.1 376.1L480.3 374L481.6 371.9L482.8 369.9L484.2 367.9L485.6 365.9L487 364L488.5 362.1L490 360.3L491.6 358.4L493.3 356.7L494.9 354.9L496.7 353.3L498.4 351.6L500.3 350L502.1 348.5L504 347L505.9 345.6L507.9 344.2L509.9 342.8L511.9 341.6L514 340.3L516.1 339.1L518.2 338L520.4 337L522.6 336L524.8 335L527 334.1L529.3 333.3L531.6 332.5L533.9 331.8L536.2 331.1L538.5 330.5L540.9 330L543.2 329.5L545.6 329.1L548 328.8L550.4 328.5L552.8 328.3L555.2 328.1L557.6 328L560 328L562.4 328L564.8 328.1L567.2 328.3L569.6 328.5L572 328.8L574.4 329.1L576.8 329.5L579.1 330L581.5 330.5L583.8 331.1L586.1 331.8L588.4 332.5L590.7 333.3L593 334.1L595.2 335L597.4 336L599.6 337L601.8 338L603.9 339.1L606 340.3L608.1 341.6L610.1 342.8L612.1 344.2L614.1 345.6L616 347L617.9 348.5L619.7 350L621.6 351.6L623.3 353.3L625.1 354.9L626.7 356.7L628.4 358.4L630 360.3L631.5 362.1L633 364L634.4 365.9L635.8 367.9L637.2 369.9L638.4 371.9L639.7 374L640.9 376.1L642 378.2L643 380.4L644 382.6L645 384.8L645.9 387L646.7 389.3L647.5 391.6L648.2 393.9L648.9 396.2L649.5 398.5L650 400.9L650.5 403.2L650.9 405.6L651.2 408L651.5 410.4L651.7 412.8L651.9 415.2L652 417.6L652 420L652 422.4L651.9 424.8L651.7 427.2L651.5 429.6L651.2 432L650.9 434.4L650.5 436.8L650 439.1L649.5 441.5L648.9 443.8L648.2 446.1L647.5 448.4L646.7 450.7L645.9 453L645 455.2L644 457.4L643 459.6L642 461.8L640.9 463.9L639.7 466L638.4 468.1L637.2 470.1L635.8 472.1L634.4 474.1L633 476L631.5 477.9L630 479.7L628.4 481.6L626.7 483.3L625.1 485.1L623.3 486.7L621.6 488.4L619.7 490L617.9 491.5L616 493L614.1 494.4L612.1 495.8L610.1 497.2L608.1 498.4L606 499.7L603.9 500.9L601.8 502L599.6 503L597.4 504L595.2 505L593 505.9L590.7 506.7L588.4 507.5L590.3 513.2L592.1 518.8L593.9 524.5L595.8 530.1L598.1 530.6L600.4 530.8L602.8 531L605.3 531.2L607.8 531.5L610.4 531.8L613 532.1L615.7 532.4L618.5 532.7L621.4 533.1L624.3 533.5L627.3 533.9L630.4 534.4L633.5 534.9L636.8 535.4L640.1 536L643.5 536.6L647.1 537.3L650.7 538L654.4 538.7L658.2 539.6L662.1 540.4L666.1 541.4L670.3 542.4L674.6 543.4L678.9 544.6L683.5 545.8L688.1 547.1L692.9 548.5L697.8 550L702.8 551.6L708 553.4L713.4 555.2L718.8 557.2L724.5 559.3L730.3 561.5L702.6 551.6L693 548.6L683 545.7L672.4 542.9L661.3 540.2L649.8 537.8L637.8 535.6L625.5 533.7L612.8 532L599.8 530.7L586.7 529.8L573.4 529.2L560 529L546.6 529.2L533.3 529.8L520.2 530.7L507.2 532L494.5 533.7L482.2 535.6L470.2 537.8L458.7 540.2L447.6 542.9L437 545.7L427 548.6L417.4 551.6L389.7 561.5L395.5 559.3L401.2 557.2L406.6 555.2L412 553.4L417.2 551.6L422.2 550L427.1 548.5L431.9 547.1L436.5 545.8L441.1 544.6L445.4 543.4L449.7 542.4L453.9 541.4L457.9 540.4L461.8 539.6L465.6 538.7L469.3 538L472.9 537.3L476.5 536.6L479.9 536L483.2 535.4L486.5 534.9L489.6 534.4L492.7 533.9L495.7 533.5L498.6 533.1L501.5 532.7L504.3 532.4L507 532.1L509.6 531.8L512.2 531.5L514.7 531.2L517.2 531L519.6 530.8L521.9 530.6L524.2 530.1L526.1 524.5L527.9 518.8L529.7 513.2Z","ossa":"M797.3 649.3L792.7 654L787.9 658.7L783.1 663.2L778.2 667.6L773.1 671.9L768 676.2L762.9 680.3L757.6 684.3L752.3 688.2L746.8 692L741.3 695.7L735.8 699.3L730.1 702.8L724.4 706.1L718.7 709.4L712.8 712.5L706.9 715.5L701 718.4L695 721.1L688.9 723.8L682.8 726.3L676.6 728.7L670.4 731L664.1 733.1L657.8 735.2L651.5 737.1L645.1 738.8L638.7 740.5L632.2 742L625.8 743.4L619.3 744.6L612.7 745.8L606.2 746.8L599.6 747.6L593 748.3L586.5 748.9L579.8 749.4L573.2 749.7L566.6 749.9L560 750L553.4 749.9L546.8 749.7L540.2 749.4L533.5 748.9L527 748.3L520.4 747.6L513.8 746.8L507.3 745.8L500.7 744.6L494.2 743.4L487.8 742L481.3 740.5L474.9 738.8L468.5 737.1L462.2 735.2L455.9 733.1L449.6 731L443.4 728.7L437.2 726.3L431.1 723.8L425 721.1L419 718.4L413.1 715.5L407.2 712.5L401.3 709.4L395.6 706.1L389.9 702.8L384.2 699.3L378.7 695.7L373.2 692L367.7 688.2L362.4 684.3L357.1 680.3L352 676.2L346.9 671.9L341.8 667.6L336.9 663.2L332.1 658.7L327.3 654L322.7 649.3L327.9 645.8L333.2 642.3L338.5 638.9L343.9 635.6L349.3 632.3L354.8 629.2L360.3 626.1L365.8 623.1L371.4 620.2L377.1 617.4L382.8 614.6L388.5 612L394.3 609.4L400.1 607L405.9 604.6L411.8 602.3L417.7 600.1L423.7 598L429.7 595.9L435.7 594L441.7 592.2L447.8 590.4L453.9 588.8L460 587.2L466.1 585.7L472.3 584.4L478.5 583.1L484.7 581.9L490.9 580.8L497.1 579.8L503.4 578.9L509.6 578.1L515.9 577.3L522.2 576.7L528.5 576.2L534.8 575.8L541.1 575.4L547.4 575.2L553.7 575L560 575L566.3 575L572.6 575.2L578.9 575.4L585.2 575.8L591.5 576.2L597.8 576.7L604.1 577.3L610.4 578.1L616.6 578.9L622.9 579.8L629.1 580.8L635.3 581.9L641.5 583.1L647.7 584.4L653.9 585.7L660 587.2L666.1 588.8L672.2 590.4L678.3 592.2L684.3 594L690.3 595.9L696.3 598L702.3 600.1L708.2 602.3L714.1 604.6L719.9 607L725.7 609.4L731.5 612L737.2 614.6L742.9 617.4L748.6 620.2L754.2 623.1L759.7 626.1L765.2 629.2L770.7 632.3L776.1 635.6L781.5 638.9L786.8 642.3L792.1 645.8Z"},"river":"M133.1 888.5L135.5 879L138.1 869.6L140.9 860.3L143.9 851L147.1 841.8L150.6 832.6L154.2 823.5L158 814.5L162 805.6L166.3 796.8L170.7 788.1L175.3 779.5L180.1 771L185.1 762.6L190.3 754.3L195.6 746.1L201.2 738.1L206.9 730.2L212.8 722.4L218.8 714.7L225.1 707.2L231.5 699.8L238 692.6L244.7 685.5L251.6 678.6L258.6 671.8L265.8 665.1L273.1 658.7L280.6 652.4L288.2 646.2L296 640.3L303.8 634.5L311.8 628.9L319.9 623.5L328.2 618.2L336.5 613.1L345 608.3L353.6 603.6L362.2 599.1L371 594.8L379.9 590.7L388.8 586.7L397.9 583L407 579.5L416.2 576.2L425.4 573.1L434.8 570.2L444.2 567.6L453.6 565.1L463.1 562.8L472.7 560.8L482.3 558.9L491.9 557.3L501.6 555.9L511.3 554.7L521 553.7L530.7 553L540.5 552.4L550.2 552.1L560 552L569.8 552.1L579.5 552.4L589.3 553L599 553.7L608.7 554.7L618.4 555.9L628.1 557.3L637.7 558.9L647.3 560.8L656.9 562.8L666.4 565.1L675.8 567.6L685.2 570.2L694.6 573.1L703.8 576.2L713 579.5L722.1 583L731.2 586.7L740.1 590.7L749 594.8L757.8 599.1L766.4 603.6L775 608.3L783.5 613.1L791.8 618.2L800.1 623.5L808.2 628.9L816.2 634.5L824 640.3L831.8 646.2L839.4 652.4L846.9 658.7L854.2 665.1L861.4 671.8L868.4 678.6L875.3 685.5L882 692.6L888.5 699.8L894.9 707.2L901.2 714.7L907.2 722.4L913.1 730.2L918.8 738.1L924.4 746.1L929.7 754.3L934.9 762.6L939.9 771L944.7 779.5L949.3 788.1L953.7 796.8L958 805.6L962 814.5L965.8 823.5L969.4 832.6L972.9 841.8L976.1 851L979.1 860.3L981.9 869.6L984.5 879L986.9 888.5","sea":"","coast":"","land":"M0 0H1000V900H0Z","roads":"M230 420a330 330 0 1 0 660 0a330 330 0 1 0 -660 0ZM468 420a92 92 0 1 0 184 0a92 92 0 1 0 -184 0ZM508.6 343.7L375.5 146.4M608.8 342L734.9 140.1M608.8 342L734.9 140.1M651.5 410.4L888.2 385.5M651.5 410.4L888.2 385.5M588.4 507.5L730.3 561.5M531.6 507.5L389.7 561.5M468.1 423.2L230.2 431.5M468.1 423.2L230.2 431.5M508.6 343.7L375.5 146.4M550.8 156.2L556.8 328.1M346.6 276.1L483.7 368.6M762.9 272.6L634.4 365.9M335.2 515.4L475.3 455.9M774.2 506.5L645.3 454.5M560 90L554 -10M845.8 255Q957.3 208.7 1010 70M233.2 465.9Q91.1 452.8 -10 480M560 750L564 910","ring":"M221 420a339 339 0 1 0 678 0a339 339 0 1 0 -678 0Z","tex":{"centro":"M220 80V620M235 80V620M250 80V620M265 80V620M280 80V620M295 80V620M310 80V620M325 80V620M340 80V620M355 80V620M370 80V620M385 80V620M400 80V620M415 80V620M430 80V620M445 80V620M460 80V620M475 80V620M490 80V620M505 80V620M520 80V620M535 80V620M550 80V620M220 80H560M220 95H560M220 110H560M220 125H560M220 140H560M220 155H560M220 170H560M220 185H560M220 200H560M220 215H560M220 230H560M220 245H560M220 260H560M220 275H560M220 290H560M220 305H560M220 320H560M220 335H560M220 350H560M220 365H560M220 380H560M220 395H560M220 410H560M220 425H560M220 440H560M220 455H560M220 470H560M220 485H560M220 500H560M220 515H560M220 530H560M220 545H560M220 560H560M220 575H560M220 590H560M220 605H560","piazza":"M559.4 519.5l17.5 2.6l2.4 10.4M532.8 514.4l-3.8 16.5l-10 1.5M600.3 483.5l5.1 11.6l-5.4 5.4M557.8 476.9l9.3 0.7M520.2 418.5l-16 7.9l-7.9 -7.2M568.8 472.1l8.5 11.2M474.7 387.2l17.2 2.8l2.2 10.2M506.1 399.6l0.3 10.7M614.6 401.6l-7 11.5l-7.9 -1.4M536.2 506.7l5.7 7l-2.7 4.7M527.2 422.9l-11.2 9.1M586.3 335.3l-15.4 0.6l-3.7 -8.5M502.6 468.7l1.1 10.5l-5.6 2.9M563.8 424.8l14.9 1.4l2.4 8.6M594 382l-5.4 8.1M604.8 467.2l-4.4 8.9l-5.9 -0.5M536.6 526.5l-8.6 14.7M635.2 428.9l-0.4 8.4l-4.8 1.6M612.7 355.5l2.9 16.4l-8.5 5.2M640.2 432.9l0 7l-3.9 1.5M633.7 399l7.7 2.7M582.9 361.2l-5.3 5.9M487.9 467.4l-12.7 10.5M590.1 334.6l12.7 5.8M579.3 504.6l9.9 14.6M554.1 345.2l-4.9 6.9M527.5 373.1l1 7.1l-3.7 2.1M573.6 337.8l4.7 9.9l-4.5 4.8M554.9 383.7l14.4 0.4M524.2 378.7l-9.4 4l-4.3 -4.4M490.9 376l15.6 0.2l3.3 8.8M545 393.8l-9.1 13.4l-9.5 -2.2M598.6 352.9l4.5 5.8M547.5 338.6l-9.7 7.1l-6.1 -3.9M531.8 434.5l3.9 6M575.1 389.2l-4 10.8l-6.9 0.1M627.5 452.2l11.4 1.8l1.5 6.8M546.4 385.8l-4.7 11.4M607.5 464.9l4.6 7.2l-3 4.1M531.1 403.4l-5.4 7.3M518.8 341.4l-2.1 12.3l-7.4 1.5M561 443.3l-2.1 10.3l-6.2 1.1M577.5 479.9l-13.1 2.5l-4.3 -6.8M498.5 487.8l16.5 5.4l0.6 10.4M591.8 440.9l-14.8 3.7M563.5 438.1l-6.6 4.7M582.8 417.1l7.4 8.9M586.6 349.6l0.9 12.4M633.9 433.5l2.6 7.7M584.9 517.8l-11.3 8.9l-7.4 -4.4M584.2 364.2l-6.8 6.7M492.8 435.9l-5.9 6.9M576 419.9l-12.2 7l-6.6 -5.3M578.7 344.1l-8.6 8.9M553.4 429.9l-0.1 9.6l-5.4 2.1M610.1 477.3l-14.1 7.1l-7 -6.3M623 392.2l-6.5 2.7M537 340.2l5.3 15.1M526.1 442l15.3 8.7l-1.5 10.5M591.1 493.1l-13.6 9.4l-8.2 -5.6M517 447.6l-12.4 2.9M590.9 369.6l-2.4 15.2M605.6 341.2l-15.2 5.4l-6.3 -7.3M544 405.6l10.8 8.1l-2.2 7.8M508.5 404.8l16.8 4.8l1 10.4M560.7 498l-15.4 1M587.8 344.5l-8 7.1l-5.7 -2.9M582.3 494.5l-11.9 10.8l-8.6 -4.3M587.3 497.5l6.4 3.1l-0.3 4.3M593 460.1l12.8 1.4M631.3 410.2l15.4 8.2M485.6 408.4l-10.3 6.6M627.6 361.9l14.3 4.3M539 521.4l6.8 9l-3.5 5.7M610.7 390.5l-4.6 13.3M515.4 393.7l7.7 5.6M632.7 425.2l14.1 1.7l2.1 8.2M514.9 499.7l-7 5l-4.3 -2.9M564.5 421.6l8.7 6M513.4 363.3l-4.5 9.5l-6.3 -0.4M491.5 374.9l-4.1 10.5M538.9 501.5l13 4.6l0.3 8.3M602.7 496.2l-10.4 8.2l-6.8 -4M480.6 441.3l-6.5 6.9l-5.3 -2.1M644.9 397.2l-9.6 6.4l-5.7 -4M647.4 445.9l4.9 8.6M492.4 469.4l7.3 1M551.8 447.2l5.8 10.3l-4.5 5.5M582.2 409.7l4.8 6.4l-2.5 4.1M543.5 346.2l7.8 0.6","luna":"M663.8 535.5a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0M679 469.5a4.2 4.2 0 1 0 8.5 0a4.2 4.2 0 1 0 -8.5 0M832.1 484.2a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0M709.8 408.8a4.3 4.3 0 1 0 8.6 0a4.3 4.3 0 1 0 -8.6 0M767.1 429.4a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0M752 451.2a2.7 2.7 0 1 0 5.3 0a2.7 2.7 0 1 0 -5.3 0M834.6 415.5a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0M715 476a4 4 0 1 0 8.1 0a4 4 0 1 0 -8.1 0M821.2 488.1a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0M660.8 488.3a2.5 2.5 0 1 0 4.9 0a2.5 2.5 0 1 0 -4.9 0M821.9 483.5a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0 -6.2 0M752.3 494.2a3.7 3.7 0 1 0 7.3 0a3.7 3.7 0 1 0 -7.3 0M822.9 499.6a2.7 2.7 0 1 0 5.5 0a2.7 2.7 0 1 0 -5.5 0M788.7 532.9a3.2 3.2 0 1 0 6.5 0a3.2 3.2 0 1 0 -6.5 0M812.8 468.4a2.3 2.3 0 1 0 4.5 0a2.3 2.3 0 1 0 -4.5 0M711 536.2a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0M727.2 419.1a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0M828.5 538.4a3.3 3.3 0 1 0 6.6 0a3.3 3.3 0 1 0 -6.6 0M775.7 436.7a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0M644.8 457.7a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0M837.8 525.5a2.9 2.9 0 1 0 5.9 0a2.9 2.9 0 1 0 -5.9 0M687.8 507.5a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0M779.5 417.8a4 4 0 1 0 8.1 0a4 4 0 1 0 -8.1 0M778.6 516.1a3.8 3.8 0 1 0 7.5 0a3.8 3.8 0 1 0 -7.5 0M790.8 513.1a2.7 2.7 0 1 0 5.3 0a2.7 2.7 0 1 0 -5.3 0M811.8 458.2a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M635.8 471.6a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0M682.2 500.5a4.3 4.3 0 1 0 8.6 0a4.3 4.3 0 1 0 -8.6 0M824.2 438.1a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0M836.1 493.5a4.3 4.3 0 1 0 8.7 0a4.3 4.3 0 1 0 -8.7 0M715.8 456.4a3.3 3.3 0 1 0 6.5 0a3.3 3.3 0 1 0 -6.5 0M683.7 511.4a4 4 0 1 0 8.1 0a4 4 0 1 0 -8.1 0M662.9 522.7a3.4 3.4 0 1 0 6.7 0a3.4 3.4 0 1 0 -6.7 0M785.1 431.5a3.5 3.5 0 1 0 6.9 0a3.5 3.5 0 1 0 -6.9 0M605.3 505a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M831.3 580.4a4.3 4.3 0 1 0 8.5 0a4.3 4.3 0 1 0 -8.5 0M796.6 499.9a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M738.6 405.1a3.1 3.1 0 1 0 6.3 0a3.1 3.1 0 1 0 -6.3 0M813.7 576.3a2.7 2.7 0 1 0 5.5 0a2.7 2.7 0 1 0 -5.5 0M790.2 546.3a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M880.7 388.9a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0M761.3 563.9a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0M653.4 535.5a4.2 4.2 0 1 0 8.3 0a4.2 4.2 0 1 0 -8.3 0M689.4 493.6a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0M764.9 495.3a2.7 2.7 0 1 0 5.3 0a2.7 2.7 0 1 0 -5.3 0M801.7 488.3a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0M761.9 432.2a2.6 2.6 0 1 0 5.1 0a2.6 2.6 0 1 0 -5.1 0M769 491.5a2.3 2.3 0 1 0 4.7 0a2.3 2.3 0 1 0 -4.7 0M744.1 531a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M833.2 474.9a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M824.4 478.6a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0M681.4 543.4a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M849.4 474.1a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M743.5 558.9a3.2 3.2 0 1 0 6.3 0a3.2 3.2 0 1 0 -6.3 0M694.5 536.4a4 4 0 1 0 7.9 0a4 4 0 1 0 -7.9 0M686.2 446.1a3.4 3.4 0 1 0 6.7 0a3.4 3.4 0 1 0 -6.7 0M848.1 541.2a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0M867.1 518.8a3.2 3.2 0 1 0 6.3 0a3.2 3.2 0 1 0 -6.3 0M723.4 422.6a2.9 2.9 0 1 0 5.7 0a2.9 2.9 0 1 0 -5.7 0M740.1 414.9a4.4 4.4 0 1 0 8.7 0a4.4 4.4 0 1 0 -8.7 0M737.5 559.4a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M801.5 465a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M722.3 462.1a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0M821.7 484a2.7 2.7 0 1 0 5.5 0a2.7 2.7 0 1 0 -5.5 0M816.5 428a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0M750.4 543.4a2.9 2.9 0 1 0 5.7 0a2.9 2.9 0 1 0 -5.7 0M751.7 426.6a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0M719.9 485.6a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0M654.4 421a3.6 3.6 0 1 0 7.3 0a3.6 3.6 0 1 0 -7.3 0M768 428a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0M791.1 481.8a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0M809.9 560a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M776.8 538.5a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0M726.6 456.9a2.3 2.3 0 1 0 4.5 0a2.3 2.3 0 1 0 -4.5 0M698.9 547.1a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M628.1 493.3a2.8 2.8 0 1 0 5.5 0a2.8 2.8 0 1 0 -5.5 0M827.2 458.1a2.5 2.5 0 1 0 5.1 0a2.5 2.5 0 1 0 -5.1 0M782.4 551.5a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0M723.4 530.4a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0M765.2 407.9a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M664.9 436.8a4 4 0 1 0 8.1 0a4 4 0 1 0 -8.1 0M700.6 484.5a2.4 2.4 0 1 0 4.7 0a2.4 2.4 0 1 0 -4.7 0M881 444.7a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0M759.2 444.9a3.1 3.1 0 1 0 6.3 0a3.1 3.1 0 1 0 -6.3 0M879.9 427.3a2.2 2.2 0 1 0 4.5 0a2.2 2.2 0 1 0 -4.5 0M710.3 542.8a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0M626 522.1a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0 -7.6 0M781.9 448.6a4 4 0 1 0 7.9 0a4 4 0 1 0 -7.9 0M785.3 535a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0M814.8 482.2a3.7 3.7 0 1 0 7.5 0a3.7 3.7 0 1 0 -7.5 0M843.8 579.6a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M680.1 540.6a3.4 3.4 0 1 0 6.7 0a3.4 3.4 0 1 0 -6.7 0M692.5 417.7a3.3 3.3 0 1 0 6.5 0a3.3 3.3 0 1 0 -6.5 0M811.9 451.8a3.2 3.2 0 1 0 6.3 0a3.2 3.2 0 1 0 -6.3 0M642.5 498.7a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0M784 489.2a2.5 2.5 0 1 0 5.1 0a2.5 2.5 0 1 0 -5.1 0M765.7 545a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M777.9 490.3a2.3 2.3 0 1 0 4.7 0a2.3 2.3 0 1 0 -4.7 0M863.7 462.3a4.4 4.4 0 1 0 8.7 0a4.4 4.4 0 1 0 -8.7 0M658.4 526.7a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M811.7 589.7a3.1 3.1 0 1 0 6.1 0a3.1 3.1 0 1 0 -6.1 0M834.5 506.3a2.9 2.9 0 1 0 5.7 0a2.9 2.9 0 1 0 -5.7 0M787.2 569.7a3.4 3.4 0 1 0 6.7 0a3.4 3.4 0 1 0 -6.7 0M795.4 551.2a4.4 4.4 0 1 0 8.7 0a4.4 4.4 0 1 0 -8.7 0M798.3 434.1a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M842.5 497.4a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M648.1 485.4a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M701.6 462.8a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M769.5 530.5a3 3 0 1 0 6.1 0a3 3 0 1 0 -6.1 0M646.5 505.4a3.6 3.6 0 1 0 7.1 0a3.6 3.6 0 1 0 -7.1 0M731.1 459.6a3 3 0 1 0 6.1 0a3 3 0 1 0 -6.1 0M709.8 490a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0M771.7 567.6a3.3 3.3 0 1 0 6.6 0a3.3 3.3 0 1 0 -6.6 0M736.4 411.8a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0M801.8 439.4a4.2 4.2 0 1 0 8.3 0a4.2 4.2 0 1 0 -8.3 0M815 573.3a2.7 2.7 0 1 0 5.3 0a2.7 2.7 0 1 0 -5.3 0M881.7 455.5a3.8 3.8 0 1 0 7.7 0a3.8 3.8 0 1 0 -7.7 0M651.5 487.5a2.3 2.3 0 1 0 4.5 0a2.3 2.3 0 1 0 -4.5 0M749.7 547.7a2.6 2.6 0 1 0 5.3 0a2.6 2.6 0 1 0 -5.3 0M853.8 559.2a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0M737.3 507.8a3.5 3.5 0 1 0 6.9 0a3.5 3.5 0 1 0 -6.9 0M866.9 491.5a3.9 3.9 0 1 0 7.7 0a3.9 3.9 0 1 0 -7.7 0M833.1 554.4a3.9 3.9 0 1 0 7.9 0a3.9 3.9 0 1 0 -7.9 0M854.5 484.9a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0M866.3 418.2a3.7 3.7 0 1 0 7.3 0a3.7 3.7 0 1 0 -7.3 0M592.8 524.5a2.7 2.7 0 1 0 5.5 0a2.7 2.7 0 1 0 -5.5 0M712.1 515.9a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M792.6 421.1a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M613.6 518.1a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0M808.4 457.4a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M817.5 517.7a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0 -6.2 0M818.8 584.8a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0M840.9 511.3a2.3 2.3 0 1 0 4.5 0a2.3 2.3 0 1 0 -4.5 0M778 557.1a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M843.5 428.7a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0M811.6 579.3a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M678.2 435.5a2.6 2.6 0 1 0 5.3 0a2.6 2.6 0 1 0 -5.3 0M787.2 536.6a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0 -7.6 0M797.6 503.5a3 3 0 1 0 5.9 0a3 3 0 1 0 -5.9 0M871.4 444.1a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0 -7.4 0M704.2 527.3a3 3 0 1 0 6.1 0a3 3 0 1 0 -6.1 0M678.6 466.3a3 3 0 1 0 5.9 0a3 3 0 1 0 -5.9 0M690.9 498.9a3.9 3.9 0 1 0 7.9 0a3.9 3.9 0 1 0 -7.9 0M840.2 512.6a2.4 2.4 0 1 0 4.7 0a2.4 2.4 0 1 0 -4.7 0M733.8 517.4a4.1 4.1 0 1 0 8.3 0a4.1 4.1 0 1 0 -8.3 0M664.5 465.6a4.4 4.4 0 1 0 8.7 0a4.4 4.4 0 1 0 -8.7 0M865.5 489.9a3.6 3.6 0 1 0 7.1 0a3.6 3.6 0 1 0 -7.1 0M636.5 481a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0M814.9 594.5a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M768.7 577a2.7 2.7 0 1 0 5.5 0a2.7 2.7 0 1 0 -5.5 0M804.5 524.4a2.5 2.5 0 1 0 5.1 0a2.5 2.5 0 1 0 -5.1 0M834 473.9a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0 -6.2 0M772.3 429.7a2.7 2.7 0 1 0 5.3 0a2.7 2.7 0 1 0 -5.3 0M760.8 444.6a2.6 2.6 0 1 0 5.3 0a2.6 2.6 0 1 0 -5.3 0M796.1 498.7a2.3 2.3 0 1 0 4.5 0a2.3 2.3 0 1 0 -4.5 0M662.7 474a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0M653.3 442.6a3.2 3.2 0 1 0 6.3 0a3.2 3.2 0 1 0 -6.3 0M716.5 420.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0M587.1 514a4.3 4.3 0 1 0 8.7 0a4.3 4.3 0 1 0 -8.7 0M793 581.6a2.6 2.6 0 1 0 5.3 0a2.6 2.6 0 1 0 -5.3 0M787.7 447.5a3.7 3.7 0 1 0 7.5 0a3.7 3.7 0 1 0 -7.5 0M838.4 429.4a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M884.5 443.6a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M694.3 540.3a2.3 2.3 0 1 0 4.7 0a2.3 2.3 0 1 0 -4.7 0M795.9 519.4a4.3 4.3 0 1 0 8.6 0a4.3 4.3 0 1 0 -8.6 0M692.8 514.3a4.3 4.3 0 1 0 8.6 0a4.3 4.3 0 1 0 -8.6 0M716.1 445.4a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M803.7 446.2a4 4 0 1 0 7.9 0a4 4 0 1 0 -7.9 0M692.1 415.3a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0M829.2 564.4a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0 -7.6 0M847.6 445.6a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M744.1 427.8a3.1 3.1 0 1 0 6.3 0a3.1 3.1 0 1 0 -6.3 0M740.5 537.7a2.7 2.7 0 1 0 5.3 0a2.7 2.7 0 1 0 -5.3 0M689.7 474.3a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M702.5 451.7a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0M786.6 557.4a4.1 4.1 0 1 0 8.3 0a4.1 4.1 0 1 0 -8.3 0M835.9 578.3a2.8 2.8 0 1 0 5.7 0a2.8 2.8 0 1 0 -5.7 0M775.3 421.1a2.5 2.5 0 1 0 4.9 0a2.5 2.5 0 1 0 -4.9 0M826.6 530.3a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0M782 401.2a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M767.9 430.3a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0M868.2 504.9a3.5 3.5 0 1 0 7.1 0a3.5 3.5 0 1 0 -7.1 0M819.6 510.3a3.8 3.8 0 1 0 7.5 0a3.8 3.8 0 1 0 -7.5 0M708.7 510.8a4.4 4.4 0 1 0 8.7 0a4.4 4.4 0 1 0 -8.7 0M664 519.7a4.1 4.1 0 1 0 8.3 0a4.1 4.1 0 1 0 -8.3 0M625 510.9a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M800.9 444.8a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M831.2 536a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M832.1 434a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M653.7 427.4a3.2 3.2 0 1 0 6.5 0a3.2 3.2 0 1 0 -6.5 0M826.4 448.5a4.2 4.2 0 1 0 8.5 0a4.2 4.2 0 1 0 -8.5 0M774.6 418.4a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0 -7.6 0M856.1 431.3a4.3 4.3 0 1 0 8.6 0a4.3 4.3 0 1 0 -8.6 0M855 475.4a2.7 2.7 0 1 0 5.3 0a2.7 2.7 0 1 0 -5.3 0M798 514.9a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M663 515.4a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0M728.5 542.6a2.8 2.8 0 1 0 5.5 0a2.8 2.8 0 1 0 -5.5 0M628.1 515.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M701 431.9a3.9 3.9 0 1 0 7.9 0a3.9 3.9 0 1 0 -7.9 0M667.2 510.1a3.5 3.5 0 1 0 7.1 0a3.5 3.5 0 1 0 -7.1 0M790.4 499a2.7 2.7 0 1 0 5.3 0a2.7 2.7 0 1 0 -5.3 0M639.3 479.7a3.2 3.2 0 1 0 6.5 0a3.2 3.2 0 1 0 -6.5 0M641.6 473.4a2.2 2.2 0 1 0 4.5 0a2.2 2.2 0 1 0 -4.5 0M882.1 478.1a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M707.5 525.9a2.3 2.3 0 1 0 4.7 0a2.3 2.3 0 1 0 -4.7 0M700.3 469.1a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0M658.5 435.3a3.1 3.1 0 1 0 6.3 0a3.1 3.1 0 1 0 -6.3 0M868.7 489a4.2 4.2 0 1 0 8.5 0a4.2 4.2 0 1 0 -8.5 0M715.5 535.1a2.4 2.4 0 1 0 4.9 0a2.4 2.4 0 1 0 -4.9 0M773.9 464.5a3.6 3.6 0 1 0 7.1 0a3.6 3.6 0 1 0 -7.1 0M837.4 566.1a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0M701 424.7a2.3 2.3 0 1 0 4.7 0a2.3 2.3 0 1 0 -4.7 0M657 479.6a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0M795.5 570.1a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0 -7.4 0M873 513.2a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0M775.3 438.2a4.3 4.3 0 1 0 8.7 0a4.3 4.3 0 1 0 -8.7 0M710.4 526.2a3.3 3.3 0 1 0 6.7 0a3.3 3.3 0 1 0 -6.7 0M836.9 576.4a3.5 3.5 0 1 0 6.9 0a3.5 3.5 0 1 0 -6.9 0M632.6 499.2a2.7 2.7 0 1 0 5.3 0a2.7 2.7 0 1 0 -5.3 0M800.7 412.7a2.4 2.4 0 1 0 4.7 0a2.4 2.4 0 1 0 -4.7 0M700.6 450.5a3.2 3.2 0 1 0 6.3 0a3.2 3.2 0 1 0 -6.3 0M767.2 398.7a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0M871.5 425.8a3.3 3.3 0 1 0 6.5 0a3.3 3.3 0 1 0 -6.5 0M718.1 418a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0M782.9 562.6a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0 -7.4 0M828.7 549.3a4 4 0 1 0 8.1 0a4 4 0 1 0 -8.1 0M808.3 410.2a2.6 2.6 0 1 0 5.3 0a2.6 2.6 0 1 0 -5.3 0M660.2 477.4a2.8 2.8 0 1 0 5.7 0a2.8 2.8 0 1 0 -5.7 0M788.6 516.8a2.7 2.7 0 1 0 5.3 0a2.7 2.7 0 1 0 -5.3 0M718.8 448.9a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0M601.8 523.3a3.4 3.4 0 1 0 6.7 0a3.4 3.4 0 1 0 -6.7 0M870.9 468.4a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M840.2 460.8a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0M656.1 473.7a2.4 2.4 0 1 0 4.9 0a2.4 2.4 0 1 0 -4.9 0M835.5 436.4a3.3 3.3 0 1 0 6.5 0a3.3 3.3 0 1 0 -6.5 0M643.1 453.7a3.5 3.5 0 1 0 7.1 0a3.5 3.5 0 1 0 -7.1 0M826.2 434.9a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0M759.1 566.5a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0M758.8 548.7a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0M674.6 504.8a3.9 3.9 0 1 0 7.7 0a3.9 3.9 0 1 0 -7.7 0M677.1 438.3a4.2 4.2 0 1 0 8.3 0a4.2 4.2 0 1 0 -8.3 0M812.8 435.9a2.5 2.5 0 1 0 4.9 0a2.5 2.5 0 1 0 -4.9 0M683.8 536a4.3 4.3 0 1 0 8.6 0a4.3 4.3 0 1 0 -8.6 0M840.4 409a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0M799.5 437.8a2.5 2.5 0 1 0 5.1 0a2.5 2.5 0 1 0 -5.1 0M802.4 500.4a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0M710.9 485.2a3.5 3.5 0 1 0 6.9 0a3.5 3.5 0 1 0 -6.9 0M855.7 489.3a2.6 2.6 0 1 0 5.3 0a2.6 2.6 0 1 0 -5.3 0M764.4 410.4a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0M839.2 392a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M661.1 448.7a2.3 2.3 0 1 0 4.7 0a2.3 2.3 0 1 0 -4.7 0M833.1 593.7a3.9 3.9 0 1 0 7.9 0a3.9 3.9 0 1 0 -7.9 0M805.4 463.9a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M859.3 508.3a2.6 2.6 0 1 0 5.3 0a2.6 2.6 0 1 0 -5.3 0M695.1 451.4a2.3 2.3 0 1 0 4.5 0a2.3 2.3 0 1 0 -4.5 0M882.6 388.6a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0M643.2 530.2a2.6 2.6 0 1 0 5.3 0a2.6 2.6 0 1 0 -5.3 0M731 521.7a2.5 2.5 0 1 0 4.9 0a2.5 2.5 0 1 0 -4.9 0M819.8 538.7a4 4 0 1 0 7.9 0a4 4 0 1 0 -7.9 0M803.4 571.8a2.7 2.7 0 1 0 5.5 0a2.7 2.7 0 1 0 -5.5 0M791.6 538.6a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0M699.2 469.2a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M683.7 520.6a4.3 4.3 0 1 0 8.5 0a4.3 4.3 0 1 0 -8.5 0M779.7 457.2a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0M826.7 512.9a3.3 3.3 0 1 0 6.6 0a3.3 3.3 0 1 0 -6.6 0M732.7 429.6a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M826.2 438.7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M857.9 439.5a3.2 3.2 0 1 0 6.3 0a3.2 3.2 0 1 0 -6.3 0M695.8 478.2a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0M818.2 604.3a4 4 0 1 0 8.1 0a4 4 0 1 0 -8.1 0M705.2 485a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M876.3 480.1a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M608.9 521.8a2.9 2.9 0 1 0 5.7 0a2.9 2.9 0 1 0 -5.7 0M672 528.8a3.8 3.8 0 1 0 7.7 0a3.8 3.8 0 1 0 -7.7 0M751.1 484.1a3.1 3.1 0 1 0 6.3 0a3.1 3.1 0 1 0 -6.3 0M750.4 546.2a3.3 3.3 0 1 0 6.5 0a3.3 3.3 0 1 0 -6.5 0M722.5 443.4a4.3 4.3 0 1 0 8.6 0a4.3 4.3 0 1 0 -8.6 0M614.9 492.2a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M788.3 590.5a3.9 3.9 0 1 0 7.7 0a3.9 3.9 0 1 0 -7.7 0M607.9 528.4a3.1 3.1 0 1 0 6.2 0a3.1 3.1 0 1 0 -6.2 0M792.8 572.1a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M770.6 417.2a2.3 2.3 0 1 0 4.7 0a2.3 2.3 0 1 0 -4.7 0M760.2 507.9a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0M689.3 423.1a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0M818.9 401.9a4.1 4.1 0 1 0 8.3 0a4.1 4.1 0 1 0 -8.3 0M810.2 423.1a3.7 3.7 0 1 0 7.3 0a3.7 3.7 0 1 0 -7.3 0M775.4 408.3a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M781.3 403.7a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0M736.9 470.9a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0M694.9 434.2a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0M736 481.5a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0M819.9 566.3a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0M667.2 531a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0M836.6 451.3a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0 -7.6 0M642.4 530.9a3 3 0 1 0 6.1 0a3 3 0 1 0 -6.1 0M757.4 448.1a3.5 3.5 0 1 0 6.9 0a3.5 3.5 0 1 0 -6.9 0M716.4 506.8a2.9 2.9 0 1 0 5.9 0a2.9 2.9 0 1 0 -5.9 0M619.7 516.6a3.2 3.2 0 1 0 6.3 0a3.2 3.2 0 1 0 -6.3 0M699.4 518a3.1 3.1 0 1 0 6.1 0a3.1 3.1 0 1 0 -6.1 0M826.3 472.6a4.3 4.3 0 1 0 8.6 0a4.3 4.3 0 1 0 -8.6 0","rose":"M802.9 337.9a4.2 4.2 0 1 0 8.5 0a4.2 4.2 0 1 0 -8.5 0M778.8 385.1h8.2v10h-8.2ZM841.1 310a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0M854.9 297.5h11.8v9.2h-11.8ZM810.1 391.7a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M824.3 324.6h11.6v7h-11.6ZM764.9 215.4a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0M734.7 218.7h9.4v7.2h-9.4ZM722.7 199.6h8.3v9.1h-8.3ZM693.7 212.1a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M814.8 338.6h15.1v9h-15.1ZM842.2 292.2a4.8 4.8 0 1 0 9.5 0a4.8 4.8 0 1 0 -9.5 0M682.6 314.3a6.2 6.2 0 1 0 12.5 0a6.2 6.2 0 1 0 -12.5 0M781.8 391.8h9.5v9.6h-9.5ZM694.4 324a4.3 4.3 0 1 0 8.7 0a4.3 4.3 0 1 0 -8.7 0M853.9 297.6a5.6 5.6 0 1 0 11.1 0a5.6 5.6 0 1 0 -11.1 0M765.4 193.1h8.6v9.6h-8.6ZM698.8 342h10.2v6.9h-10.2ZM722 271.7h15.7v6.3h-15.7ZM703 373.8a4 4 0 1 0 8.1 0a4 4 0 1 0 -8.1 0M879.2 369.1a4.5 4.5 0 1 0 8.9 0a4.5 4.5 0 1 0 -8.9 0M688.1 252.3a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M765.6 296.9a5.2 5.2 0 1 0 10.5 0a5.2 5.2 0 1 0 -10.5 0M718.5 200.5h14.5v7.3h-14.5ZM670.1 304.6a4.8 4.8 0 1 0 9.5 0a4.8 4.8 0 1 0 -9.5 0M706.2 253.8a6 6 0 1 0 12.1 0a6 6 0 1 0 -12.1 0M798.1 257.6a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M752.3 322.5h9.4v11h-9.4ZM660.1 302a7 7 0 1 0 13.9 0a7 7 0 1 0 -13.9 0M822 229h13.2v9.8h-13.2ZM707.2 355.6h11.7v11h-11.7ZM790.2 332.6h10v8h-10ZM766.7 254.5h10.2v10h-10.2ZM789.8 239.8h11.9v10.3h-11.9ZM755.5 303.9a5.9 5.9 0 1 0 11.8 0a5.9 5.9 0 1 0 -11.8 0M715.3 369h10.9v9.9h-10.9ZM771.3 372.6h12.9v6.8h-12.9ZM713.8 386.6a6.6 6.6 0 1 0 13.3 0a6.6 6.6 0 1 0 -13.3 0M792.8 187.3h12.7v9.3h-12.7ZM737.2 220.3a5.4 5.4 0 1 0 10.7 0a5.4 5.4 0 1 0 -10.7 0M684.5 394.3h12.2v10.3h-12.2ZM638.1 347.2a6.9 6.9 0 1 0 13.8 0a6.9 6.9 0 1 0 -13.8 0M763.6 168.3h15.1v6.7h-15.1ZM776.5 324.6h13.9v9.5h-13.9ZM735.6 153h14.4v7.9h-14.4ZM759.4 331.7a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0M702.4 298.1h14.7v6.6h-14.7ZM869.7 322.7h10v6.6h-10ZM664.6 262.3h9.8v7.4h-9.8ZM664.1 353h9.6v6.2h-9.6ZM816.7 317.4h10.6v11.5h-10.6ZM825.5 275.1h8.8v8.6h-8.8ZM771.4 258.8h9.4v8.2h-9.4ZM761 178.5a4.6 4.6 0 1 0 9.3 0a4.6 4.6 0 1 0 -9.3 0M701.2 213.1h10.9v9.4h-10.9ZM658.8 398.2h9v8.7h-9ZM751 386.2h14.1v11.9h-14.1ZM783 356.6h15.4v10.8h-15.4ZM786.9 304.9h10.4v9.1h-10.4ZM643.6 321.1h14.5v8h-14.5ZM808.4 296.2a6.6 6.6 0 1 0 13.1 0a6.6 6.6 0 1 0 -13.1 0M748.7 365.4a6 6 0 1 0 11.9 0a6 6 0 1 0 -11.9 0M725 276.2a6.6 6.6 0 1 0 13.1 0a6.6 6.6 0 1 0 -13.1 0M780.6 367.6a6 6 0 1 0 12.1 0a6 6 0 1 0 -12.1 0M823.8 292.7a6 6 0 1 0 11.9 0a6 6 0 1 0 -11.9 0M813.9 310.2h15.6v9.2h-15.6ZM774.9 276.6a6.3 6.3 0 1 0 12.7 0a6.3 6.3 0 1 0 -12.7 0M726.7 152.8a4.3 4.3 0 1 0 8.6 0a4.3 4.3 0 1 0 -8.6 0M850.5 266.9h10.4v8.7h-10.4ZM772.4 180.7a4.9 4.9 0 1 0 9.9 0a4.9 4.9 0 1 0 -9.9 0","asfo":"M592.3 190.1h4.8v3.8h-4.8ZM440.9 118.2h6.6v5.3h-6.6ZM560.7 232.5h6.9v5.6h-6.9ZM592.7 195.4h4.6v3.7h-4.6ZM422.6 213.4h6.6v5.3h-6.6ZM484.5 225.7h5.1v4.1h-5.1ZM617.1 321.2h4.2v3.3h-4.2ZM530 228.9h4.2v3.4h-4.2ZM552.5 203.8h7.5v6h-7.5ZM687.2 191.4h4.1v3.3h-4.1ZM436.6 170.3h4.4v3.5h-4.4ZM608.1 231.2h5.8v4.6h-5.8ZM505.6 197.2h6.8v5.5h-6.8ZM490.8 144.2h5.9v4.8h-5.9ZM651.3 196.7h7.7v6.1h-7.7ZM704.7 131.7h6v4.8h-6ZM675.5 165.5h6.6v5.3h-6.6ZM496.1 313.4h7.6v6.1h-7.6ZM703.8 159.9h5.6v4.5h-5.6ZM481.6 245.4h4.5v3.6h-4.5ZM522.7 252.7h4.8v3.8h-4.8ZM603.2 297.7h7.5v6h-7.5ZM525.2 299.3h6.9v5.5h-6.9ZM500.8 218.9h5.3v4.2h-5.3ZM457.8 156.8h4.2v3.4h-4.2ZM608.7 325.1h7.7v6.2h-7.7ZM639.2 247.8h5.2v4.1h-5.2ZM707.9 156.6h7.1v5.7h-7.1ZM417 156.3h7.7v6.2h-7.7ZM510.6 300.4h4.8v3.8h-4.8ZM601.5 305.8h5.7v4.6h-5.7ZM498.9 325.2h5.1v4.1h-5.1ZM529.6 244.8h5.1v4.1h-5.1ZM592.2 149.5h6.9v5.5h-6.9ZM409.1 178h4.5v3.6h-4.5ZM521.3 264.9h6.5v5.2h-6.5ZM462.2 115h5.4v4.3h-5.4ZM589.2 183.6h7.7v6.2h-7.7ZM605.2 310.5h6.5v5.2h-6.5ZM522.5 143.2h6.1v4.9h-6.1ZM649.8 261.5h5.7v4.5h-5.7ZM505.2 290.2h5.2v4.2h-5.2ZM535 152.2h5.4v4.3h-5.4ZM523.1 129.6h8v6.4h-8ZM601.2 278h4.7v3.7h-4.7ZM510.5 322.6h4.4v3.5h-4.4ZM488.5 281.1h5.1v4h-5.1ZM458 239.6h5.8v4.6h-5.8ZM648.6 109.9h6.2v5h-6.2ZM630.1 288.3h7.5v6h-7.5ZM598.4 327.1h6.4v5.1h-6.4ZM536.5 305.5h5.2v4.1h-5.2ZM615.6 255.6h5.7v4.5h-5.7ZM689.2 137.2h6.2v4.9h-6.2ZM496.9 290.2h4.4v3.5h-4.4ZM574.8 314h5.8v4.6h-5.8ZM576.8 93.1h4.1v3.3h-4.1ZM468.6 176.6h7v5.6h-7ZM481.4 236.6h4.8v3.8h-4.8ZM488.2 253h7.6v6.1h-7.6ZM415.9 162.6h5.7v4.6h-5.7ZM499 109.8h6.3v5.1h-6.3ZM528.3 102.9h4.3v3.4h-4.3ZM548.1 113.7h5.4v4.3h-5.4ZM527.6 243.6h8v6.4h-8ZM573.2 152.1h6.1v4.9h-6.1ZM530.3 259.6h7.9v6.3h-7.9ZM458.4 120.9h5.9v4.7h-5.9ZM671 132.6h7.7v6.2h-7.7ZM590.5 214h5.5v4.4h-5.5ZM676.2 137.2h4.1v3.3h-4.1ZM563.4 174.8h7.3v5.9h-7.3ZM510.8 122.1h5.2v4.2h-5.2ZM626.9 114.2h5.4v4.3h-5.4ZM654.8 194.9h4.9v4h-4.9ZM529.6 325.8h6.5v5.2h-6.5ZM499.3 142.9h7.4v5.9h-7.4ZM487.6 270.5h6.8v5.4h-6.8ZM547.8 171.1h7.6v6.1h-7.6ZM538.8 186.3h7.3v5.8h-7.3ZM565.8 309.9h5v4h-5ZM513.7 197.8h5.6v4.5h-5.6ZM610.5 321.6h7.1v5.6h-7.1ZM429.6 120.1h5.6v4.5h-5.6ZM585.6 107.6h5.5v4.4h-5.5ZM528.7 271.4h7.3v5.8h-7.3ZM506.5 318h6.9v5.5h-6.9ZM449.5 133.2h5.6v4.5h-5.6ZM557.1 166.6h8v6.4h-8ZM526.1 253.7h7.8v6.3h-7.8ZM586.2 216.2h4.4v3.5h-4.4ZM612 139.7h4.3v3.4h-4.3ZM688.1 152.2h5.6v4.5h-5.6ZM637.6 207h4.1v3.3h-4.1ZM622.6 202.2h4.7v3.7h-4.7ZM644.6 112.5h7v5.6h-7ZM460.2 269.4h7v5.6h-7ZM594 241h4.1v3.3h-4.1ZM468.1 205.8h7.1v5.7h-7.1ZM545.8 194.3h5.3v4.2h-5.3ZM506.5 216.9h4.3v3.4h-4.3ZM488.3 311.6h7.7v6.2h-7.7ZM466.1 175.6h7.7v6.1h-7.7ZM540.9 220.2h6.5v5.2h-6.5ZM487.7 290.3h7.5v6h-7.5ZM461.9 253.8h4.7v3.8h-4.7ZM572.4 285.6h6v4.8h-6ZM491.7 263.4h5.2v4.1h-5.2ZM481.4 219.4h5.8v4.6h-5.8ZM477.2 181.8h6.7v5.3h-6.7ZM692.3 173.8h7.3v5.9h-7.3ZM613 298.7h6v4.8h-6ZM394.6 165.9h4.3v3.4h-4.3ZM439.9 155.8h6.3v5h-6.3ZM441.9 215.7h7.8v6.2h-7.8ZM451.4 257.3h6.3v5h-6.3ZM582.8 125.2h6.4v5.1h-6.4ZM671.4 196.3h6.4v5.1h-6.4ZM516.7 181.7h8v6.4h-8ZM478.7 216.2h6.2v5h-6.2ZM502 182.7h5.6v4.5h-5.6ZM594 209.1h5.7v4.5h-5.7ZM445.6 213.3h5.5v4.4h-5.5ZM525.1 300.3h4.6v3.6h-4.6ZM592.8 269.2h4.5v3.6h-4.5ZM544.4 118.5h5.2v4.1h-5.2ZM497.8 250.1h5.9v4.7h-5.9ZM533.3 331.4h6.7v5.3h-6.7ZM691.3 198.2h6.8v5.5h-6.8ZM636 138.6h4.3v3.4h-4.3ZM468 216.5h4.1v3.3h-4.1ZM596.7 165.4h4.6v3.6h-4.6ZM551.7 122.5h5.9v4.7h-5.9ZM450.2 168.6h6.3v5h-6.3ZM514.8 169.7h6.2v5h-6.2ZM392.2 170.8h7.4v5.9h-7.4ZM496.2 97.7h7.4v5.9h-7.4ZM609.2 338.4h6.4v5.1h-6.4ZM490 149.2h6.5v5.2h-6.5ZM502.4 205h6.4v5.1h-6.4ZM535.4 185.5h5.9v4.7h-5.9ZM642.1 281.1h5.1v4.1h-5.1ZM527.9 235.5h4.3v3.4h-4.3ZM531.5 286.8h6.6v5.3h-6.6ZM518.1 203.8h8v6.4h-8ZM635.2 270.7h5.6v4.5h-5.6ZM565.5 217.9h4.5v3.6h-4.5ZM553.5 273.6h6.8v5.4h-6.8ZM622.4 231.7h7.3v5.9h-7.3ZM598.4 219.9h7.3v5.8h-7.3ZM613.5 150.7h5.5v4.4h-5.5ZM618.2 121h7.5v6h-7.5ZM569.8 93.9h7.2v5.7h-7.2ZM517.9 212.9h6.7v5.3h-6.7ZM489.8 253.1h6v4.8h-6ZM515 135.2h5.2v4.2h-5.2ZM512.3 281.2h6.3v5h-6.3ZM530.3 177.6h5.6v4.5h-5.6ZM535.6 147.3h4.2v3.4h-4.2ZM621.8 152.2h4.7v3.8h-4.7ZM614 151h4.7v3.7h-4.7ZM515 96.1h6.1v4.9h-6.1ZM595.8 157.1h5.5v4.4h-5.5ZM690.5 153.2h7.5v6h-7.5ZM468.7 281.7h7.5v6h-7.5ZM581.9 92.1h6.3v5h-6.3ZM401.2 140.8h7.1v5.7h-7.1ZM469 251.6h4.8v3.8h-4.8ZM554.7 289.1h5.8v4.7h-5.8ZM694.6 127.4h5.1v4.1h-5.1ZM643.4 286.5h4.6v3.7h-4.6ZM552.9 130.8h4.2v3.4h-4.2ZM393 161.3h5.8v4.6h-5.8ZM498.6 211h4.6v3.7h-4.6ZM524.2 171.3h6.6v5.3h-6.6ZM664.8 115.1h4.3v3.4h-4.3ZM700.1 142.7h4.3v3.4h-4.3ZM638.4 247.2h6.4v5.1h-6.4ZM663.3 194.3h6.3v5.1h-6.3ZM633.7 242.2h6.8v5.4h-6.8ZM595.5 320.4h7.6v6.1h-7.6ZM466 228.7h5.2v4.2h-5.2ZM701.6 135.7h6.4v5.1h-6.4ZM419.2 128.9h5.3v4.2h-5.3ZM601.6 99.6h6.8v5.4h-6.8ZM693 183.4h7.8v6.2h-7.8ZM472.9 236.8h4.3v3.5h-4.3ZM647.1 107.8h6.4v5.1h-6.4ZM608.5 176.7h7.7v6.2h-7.7ZM674.7 226.8h6.4v5.1h-6.4ZM470.5 177.5h4.9v3.9h-4.9ZM708.9 166h6.2v5h-6.2ZM529 162h8v6.4h-8ZM570.6 287.3h7v5.6h-7ZM466 265.1h6.4v5.1h-6.4ZM526.9 107.8h6.8v5.4h-6.8ZM623 110.9h7.5v6h-7.5ZM413.9 133.7h5.3v4.2h-5.3ZM557.2 160.1h5.6v4.4h-5.6ZM450.2 190.8h7.3v5.8h-7.3ZM441.2 226.9h5.6v4.5h-5.6ZM561.3 132.8h5.3v4.3h-5.3ZM572.8 95.6h5.3v4.2h-5.3ZM466.9 272.2h7.7v6.1h-7.7ZM517.6 169.4h6.1v4.9h-6.1ZM422.7 141.4h7.3v5.8h-7.3ZM536.6 92.7h5.2v4.2h-5.2ZM529.5 182h6.6v5.2h-6.6ZM670.3 202.8h4.3v3.4h-4.3ZM658.1 147.8h6v4.8h-6ZM534.2 110.2h4.5v3.6h-4.5ZM566 211h5.8v4.7h-5.8ZM596.7 227.3h5.9v4.8h-5.9ZM680.6 168h7.7v6.2h-7.7ZM490.1 177.2h4.3v3.4h-4.3ZM465.3 189.4h5.5v4.4h-5.5ZM685.6 141.7h7v5.6h-7ZM588.6 117.5h7.2v5.8h-7.2ZM505.7 286.6h4.9v3.9h-4.9ZM622.2 300.6h7.4v5.9h-7.4ZM654.4 109h7.9v6.3h-7.9ZM488.4 285.8h6.7v5.3h-6.7ZM616.5 235.6h4.7v3.7h-4.7ZM515.4 284.5h5.2v4.1h-5.2ZM451.1 243.2h5.6v4.5h-5.6ZM636.2 142.4h6.1v4.9h-6.1ZM680.3 187.3h4.9v3.9h-4.9ZM640.6 260.2h6.3v5.1h-6.3ZM642.4 173h6v4.8h-6ZM500.5 183.7h4.2v3.4h-4.2ZM469.8 182.2h7.2v5.8h-7.2ZM503.9 164.5h7.2v5.8h-7.2ZM591.9 306.1h5.5v4.4h-5.5ZM699.9 158h4.8v3.8h-4.8ZM659.4 184.7h5.2v4.1h-5.2ZM561.1 109.2h5.7v4.5h-5.7ZM492.8 239.3h6.6v5.3h-6.6ZM465.5 157.9h6.6v5.3h-6.6ZM500.6 240.1h8v6.4h-8ZM505.5 170.4h5.2v4.2h-5.2ZM687 162.4h4.8v3.8h-4.8ZM525.1 218.3h5v4h-5ZM529.1 104.3h7.7v6.2h-7.7ZM523.2 157.1h6.9v5.5h-6.9ZM501.7 101.5h5.2v4.2h-5.2ZM630.3 306.7h5.2v4.2h-5.2ZM492 275.1h5v4h-5ZM642.1 197.3h6.2v5h-6.2ZM606.9 124.2h7.5v6h-7.5ZM570.3 159.9h6.4v5.1h-6.4ZM683.7 219.8h4.3v3.5h-4.3ZM596 237.8h6.2v5h-6.2ZM464.4 129.9h7v5.6h-7ZM472.2 112.4h7.2v5.8h-7.2ZM557.9 235.5h6.4v5.1h-6.4ZM492.1 217.6h4.7v3.8h-4.7ZM653.6 140.1h7v5.6h-7ZM467.8 149.5h7.8v6.3h-7.8ZM689.3 123.4h6.3v5.1h-6.3ZM621.6 299.6h7v5.6h-7ZM632.8 184.4h4.3v3.5h-4.3ZM446.3 172.3h5.2v4.1h-5.2ZM632.1 208.7h4.4v3.5h-4.4ZM592.2 160.6h5.8v4.6h-5.8ZM439.6 116.7h7.8v6.3h-7.8ZM394.3 158.4h6.6v5.3h-6.6ZM487 261h4.3v3.4h-4.3ZM487.3 239.2h5.9v4.8h-5.9ZM489.8 110.2h7.5v6h-7.5ZM563.2 174.6h5.8v4.7h-5.8ZM443 126.9h4.2v3.4h-4.2ZM650.7 114.4h6.9v5.5h-6.9ZM612.3 183.6h7.2v5.8h-7.2ZM465 130.9h7.8v6.3h-7.8ZM543.3 306.7h4.7v3.7h-4.7ZM697.8 194.5h5v4h-5ZM396.3 175.6h4.5v3.6h-4.5ZM472.4 193.1h7.7v6.1h-7.7ZM517.8 95.9h4.9v3.9h-4.9ZM516.5 133.5h4.9v3.9h-4.9Z","mercato":"M275.5 579.1h26.1v9.3h-26.1ZM353.8 533.7h22.8v9h-22.8ZM392.5 559.9h15.5v8.5h-15.5ZM448.2 452.5h21.3v7.3h-21.3ZM328.9 511.6h27.6v8.9h-27.6ZM426.4 446.3h22.5v9.5h-22.5ZM368 428h25.4v6.5h-25.4ZM459.2 499.8h17.4v7.1h-17.4ZM277.7 487.4h17.8v7.8h-17.8ZM398.6 444.2h27v8.5h-27ZM401.3 523.2h17.6v8.3h-17.6ZM271.7 455h20.3v8.3h-20.3ZM461.3 467.5h27.8v8h-27.8ZM294.8 598.4h23.7v8.9h-23.7ZM297.6 454.1h25.8v9.7h-25.8ZM365.5 461.4h17.7v9.4h-17.7ZM347.8 560.8h16v6.1h-16ZM394.8 451.7h22.9v7.5h-22.9ZM389.5 488.9h27.7v7.3h-27.7ZM373.5 438h18.9v7.3h-18.9ZM295.5 484.5h19.6v8.2h-19.6ZM293.8 552.5h18.7v9.9h-18.7ZM305.6 536.5h20.6v9.7h-20.6ZM327.1 475.9h18.1v7.2h-18.1ZM241.4 437.5h14.7v7.1h-14.7ZM376.4 566.2h19.9v8.9h-19.9ZM523.9 509.5h21.4v9.9h-21.4ZM476.8 465.5h18.5v7.6h-18.5ZM325.2 588h24.2v6h-24.2ZM270.4 511.4h17.3v6h-17.3ZM409.7 519.4h25.2v9.2h-25.2ZM269.4 483.2h16.1v8.3h-16.1ZM239.1 435.7h15.8v9.8h-15.8ZM368.6 434h17.5v9.3h-17.5ZM245.2 456.6h20.7v8.8h-20.7ZM355.1 433.4h27v9h-27ZM242.6 454.3h22.4v7.8h-22.4ZM335.7 534.7h21.7v9h-21.7ZM292.3 583.6h17.9v8.2h-17.9ZM294.7 588.1h19.9v9.7h-19.9ZM326.4 522.2h14.7v6.8h-14.7ZM450.3 510.8h25v8.2h-25ZM321.3 533.8h17.7v6.5h-17.7ZM246 491.8h22.6v8.3h-22.6ZM422.4 446h18.1v7.1h-18.1ZM339.1 577.4h16.2v6.7h-16.2ZM345.6 516.8h26.9v6.5h-26.9ZM262.2 505.2h27.3v9.2h-27.3ZM300.6 501.4h25.4v7.3h-25.4ZM419.9 462.4h16.1v6.2h-16.1ZM439.1 454.7h18.2v9.2h-18.2ZM451 509.8h27.7v8.6h-27.7ZM385.1 490.6h14.1v6.1h-14.1ZM315.7 582.1h23.9v9.3h-23.9ZM292.2 561.5h18.6v9.1h-18.6ZM525.7 508.4h23.2v9.6h-23.2ZM251 447.3h27v8h-27ZM400 432.1h21.9v6.7h-21.9ZM244.9 506.6h27.7v7.5h-27.7ZM419.6 444.4h16.8v8.6h-16.8Z","ossa":"M488.6 577.6h4.8v6.8h-4.8ZM524.9 577.6h4.8v6.8h-4.8ZM533.2 577.6h4.8v6.8h-4.8ZM551.2 577.6h4.8v6.8h-4.8ZM561 577.6h4.8v6.8h-4.8ZM568.9 577.6h4.8v6.8h-4.8ZM587.3 577.6h4.8v6.8h-4.8ZM596.4 577.6h4.8v6.8h-4.8ZM605.6 577.6h4.8v6.8h-4.8ZM613.9 577.6h4.8v6.8h-4.8ZM443.6 588.6h4.8v6.8h-4.8ZM452.9 588.6h4.8v6.8h-4.8ZM469.9 588.6h4.8v6.8h-4.8ZM487.8 588.6h4.8v6.8h-4.8ZM497.8 588.6h4.8v6.8h-4.8ZM506.5 588.6h4.8v6.8h-4.8ZM516.1 588.6h4.8v6.8h-4.8ZM524.6 588.6h4.8v6.8h-4.8ZM533.9 588.6h4.8v6.8h-4.8ZM542.7 588.6h4.8v6.8h-4.8ZM561.5 588.6h4.8v6.8h-4.8ZM570.6 588.6h4.8v6.8h-4.8ZM579.4 588.6h4.8v6.8h-4.8ZM588.4 588.6h4.8v6.8h-4.8ZM596 588.6h4.8v6.8h-4.8ZM606.1 588.6h4.8v6.8h-4.8ZM615.6 588.6h4.8v6.8h-4.8ZM624.1 588.6h4.8v6.8h-4.8ZM632.3 588.6h4.8v6.8h-4.8ZM642.4 588.6h4.8v6.8h-4.8ZM651 588.6h4.8v6.8h-4.8ZM658.9 588.6h4.8v6.8h-4.8ZM669.5 588.6h4.8v6.8h-4.8ZM407.9 599.6h4.8v6.8h-4.8ZM417.3 599.6h4.8v6.8h-4.8ZM434.6 599.6h4.8v6.8h-4.8ZM444.2 599.6h4.8v6.8h-4.8ZM452.7 599.6h4.8v6.8h-4.8ZM461.1 599.6h4.8v6.8h-4.8ZM478.8 599.6h4.8v6.8h-4.8ZM488 599.6h4.8v6.8h-4.8ZM498 599.6h4.8v6.8h-4.8ZM507.4 599.6h4.8v6.8h-4.8ZM516.1 599.6h4.8v6.8h-4.8ZM523.9 599.6h4.8v6.8h-4.8ZM532.7 599.6h4.8v6.8h-4.8ZM542.7 599.6h4.8v6.8h-4.8ZM561 599.6h4.8v6.8h-4.8ZM578.8 599.6h4.8v6.8h-4.8ZM588.6 599.6h4.8v6.8h-4.8ZM595.8 599.6h4.8v6.8h-4.8ZM622.8 599.6h4.8v6.8h-4.8ZM632.2 599.6h4.8v6.8h-4.8ZM641.5 599.6h4.8v6.8h-4.8ZM650.7 599.6h4.8v6.8h-4.8ZM659.1 599.6h4.8v6.8h-4.8ZM668 599.6h4.8v6.8h-4.8ZM678 599.6h4.8v6.8h-4.8ZM695.1 599.6h4.8v6.8h-4.8ZM705.4 599.6h4.8v6.8h-4.8ZM389.7 610.6h4.8v6.8h-4.8ZM398.2 610.6h4.8v6.8h-4.8ZM406.9 610.6h4.8v6.8h-4.8ZM416.9 610.6h4.8v6.8h-4.8ZM426.5 610.6h4.8v6.8h-4.8ZM435.3 610.6h4.8v6.8h-4.8ZM444.6 610.6h4.8v6.8h-4.8ZM461.5 610.6h4.8v6.8h-4.8ZM470 610.6h4.8v6.8h-4.8ZM480.5 610.6h4.8v6.8h-4.8ZM496.9 610.6h4.8v6.8h-4.8ZM507.5 610.6h4.8v6.8h-4.8ZM515.8 610.6h4.8v6.8h-4.8ZM525.3 610.6h4.8v6.8h-4.8ZM534.1 610.6h4.8v6.8h-4.8ZM541.6 610.6h4.8v6.8h-4.8ZM552.6 610.6h4.8v6.8h-4.8ZM561.3 610.6h4.8v6.8h-4.8ZM569.7 610.6h4.8v6.8h-4.8ZM578.7 610.6h4.8v6.8h-4.8ZM587.5 610.6h4.8v6.8h-4.8ZM605 610.6h4.8v6.8h-4.8ZM615.1 610.6h4.8v6.8h-4.8ZM624.5 610.6h4.8v6.8h-4.8ZM631.7 610.6h4.8v6.8h-4.8ZM642.2 610.6h4.8v6.8h-4.8ZM649.8 610.6h4.8v6.8h-4.8ZM658.9 610.6h4.8v6.8h-4.8ZM677.8 610.6h4.8v6.8h-4.8ZM685.9 610.6h4.8v6.8h-4.8ZM695.6 610.6h4.8v6.8h-4.8ZM704.7 610.6h4.8v6.8h-4.8ZM714.1 610.6h4.8v6.8h-4.8ZM363.6 621.6h4.8v6.8h-4.8ZM379.6 621.6h4.8v6.8h-4.8ZM389.8 621.6h4.8v6.8h-4.8ZM399.2 621.6h4.8v6.8h-4.8ZM407.1 621.6h4.8v6.8h-4.8ZM435.5 621.6h4.8v6.8h-4.8ZM444.3 621.6h4.8v6.8h-4.8ZM451.6 621.6h4.8v6.8h-4.8ZM461.3 621.6h4.8v6.8h-4.8ZM471.3 621.6h4.8v6.8h-4.8ZM479.1 621.6h4.8v6.8h-4.8ZM487.9 621.6h4.8v6.8h-4.8ZM514.9 621.6h4.8v6.8h-4.8ZM525.3 621.6h4.8v6.8h-4.8ZM534 621.6h4.8v6.8h-4.8ZM542.8 621.6h4.8v6.8h-4.8ZM552.1 621.6h4.8v6.8h-4.8ZM578 621.6h4.8v6.8h-4.8ZM597.2 621.6h4.8v6.8h-4.8ZM606.5 621.6h4.8v6.8h-4.8ZM613.9 621.6h4.8v6.8h-4.8ZM622.6 621.6h4.8v6.8h-4.8ZM632.8 621.6h4.8v6.8h-4.8ZM641.3 621.6h4.8v6.8h-4.8ZM651.6 621.6h4.8v6.8h-4.8ZM660 621.6h4.8v6.8h-4.8ZM678.3 621.6h4.8v6.8h-4.8ZM694.7 621.6h4.8v6.8h-4.8ZM704.5 621.6h4.8v6.8h-4.8ZM713.5 621.6h4.8v6.8h-4.8ZM722 621.6h4.8v6.8h-4.8ZM731 621.6h4.8v6.8h-4.8ZM741 621.6h4.8v6.8h-4.8ZM749.2 621.6h4.8v6.8h-4.8ZM344.4 632.6h4.8v6.8h-4.8ZM354.1 632.6h4.8v6.8h-4.8ZM362.7 632.6h4.8v6.8h-4.8ZM371.5 632.6h4.8v6.8h-4.8ZM380.5 632.6h4.8v6.8h-4.8ZM390.5 632.6h4.8v6.8h-4.8ZM399 632.6h4.8v6.8h-4.8ZM407.9 632.6h4.8v6.8h-4.8ZM426.1 632.6h4.8v6.8h-4.8ZM444.5 632.6h4.8v6.8h-4.8ZM453 632.6h4.8v6.8h-4.8ZM462.2 632.6h4.8v6.8h-4.8ZM471.3 632.6h4.8v6.8h-4.8ZM479.2 632.6h4.8v6.8h-4.8ZM488.5 632.6h4.8v6.8h-4.8ZM498 632.6h4.8v6.8h-4.8ZM506.5 632.6h4.8v6.8h-4.8ZM515 632.6h4.8v6.8h-4.8ZM525.4 632.6h4.8v6.8h-4.8ZM533.6 632.6h4.8v6.8h-4.8ZM541.8 632.6h4.8v6.8h-4.8ZM552.5 632.6h4.8v6.8h-4.8ZM560 632.6h4.8v6.8h-4.8ZM568.8 632.6h4.8v6.8h-4.8ZM577.6 632.6h4.8v6.8h-4.8ZM587.2 632.6h4.8v6.8h-4.8ZM596.9 632.6h4.8v6.8h-4.8ZM614.9 632.6h4.8v6.8h-4.8ZM624.1 632.6h4.8v6.8h-4.8ZM633 632.6h4.8v6.8h-4.8ZM642.4 632.6h4.8v6.8h-4.8ZM650.6 632.6h4.8v6.8h-4.8ZM658.7 632.6h4.8v6.8h-4.8ZM669.5 632.6h4.8v6.8h-4.8ZM678 632.6h4.8v6.8h-4.8ZM687.1 632.6h4.8v6.8h-4.8ZM712.8 632.6h4.8v6.8h-4.8ZM730.6 632.6h4.8v6.8h-4.8ZM750.2 632.6h4.8v6.8h-4.8ZM759.3 632.6h4.8v6.8h-4.8ZM326 643.6h4.8v6.8h-4.8ZM335.6 643.6h4.8v6.8h-4.8ZM344.1 643.6h4.8v6.8h-4.8ZM371.6 643.6h4.8v6.8h-4.8ZM388.9 643.6h4.8v6.8h-4.8ZM398.9 643.6h4.8v6.8h-4.8ZM408 643.6h4.8v6.8h-4.8ZM416.2 643.6h4.8v6.8h-4.8ZM425 643.6h4.8v6.8h-4.8ZM435.5 643.6h4.8v6.8h-4.8ZM444.5 643.6h4.8v6.8h-4.8ZM452.9 643.6h4.8v6.8h-4.8ZM462.1 643.6h4.8v6.8h-4.8ZM470.1 643.6h4.8v6.8h-4.8ZM479.3 643.6h4.8v6.8h-4.8ZM489.2 643.6h4.8v6.8h-4.8ZM497.4 643.6h4.8v6.8h-4.8ZM515.4 643.6h4.8v6.8h-4.8ZM524.6 643.6h4.8v6.8h-4.8ZM534.6 643.6h4.8v6.8h-4.8ZM541.9 643.6h4.8v6.8h-4.8ZM552.2 643.6h4.8v6.8h-4.8ZM560.7 643.6h4.8v6.8h-4.8ZM569.6 643.6h4.8v6.8h-4.8ZM578.1 643.6h4.8v6.8h-4.8ZM588.2 643.6h4.8v6.8h-4.8ZM597.5 643.6h4.8v6.8h-4.8ZM605.4 643.6h4.8v6.8h-4.8ZM615.1 643.6h4.8v6.8h-4.8ZM623.3 643.6h4.8v6.8h-4.8ZM632.9 643.6h4.8v6.8h-4.8ZM640.8 643.6h4.8v6.8h-4.8ZM650.5 643.6h4.8v6.8h-4.8ZM658.6 643.6h4.8v6.8h-4.8ZM678.3 643.6h4.8v6.8h-4.8ZM686 643.6h4.8v6.8h-4.8ZM696.6 643.6h4.8v6.8h-4.8ZM704.7 643.6h4.8v6.8h-4.8ZM714.2 643.6h4.8v6.8h-4.8ZM721.9 643.6h4.8v6.8h-4.8ZM750.2 643.6h4.8v6.8h-4.8ZM757.8 643.6h4.8v6.8h-4.8ZM767.6 643.6h4.8v6.8h-4.8ZM336.1 654.6h4.8v6.8h-4.8ZM344.7 654.6h4.8v6.8h-4.8ZM354.3 654.6h4.8v6.8h-4.8ZM361.8 654.6h4.8v6.8h-4.8ZM371.1 654.6h4.8v6.8h-4.8ZM380.3 654.6h4.8v6.8h-4.8ZM390.4 654.6h4.8v6.8h-4.8ZM398.4 654.6h4.8v6.8h-4.8ZM406.7 654.6h4.8v6.8h-4.8ZM417.4 654.6h4.8v6.8h-4.8ZM425.7 654.6h4.8v6.8h-4.8ZM443 654.6h4.8v6.8h-4.8ZM452.3 654.6h4.8v6.8h-4.8ZM461.6 654.6h4.8v6.8h-4.8ZM469.8 654.6h4.8v6.8h-4.8ZM480.2 654.6h4.8v6.8h-4.8ZM498 654.6h4.8v6.8h-4.8ZM505.9 654.6h4.8v6.8h-4.8ZM516.2 654.6h4.8v6.8h-4.8ZM534.2 654.6h4.8v6.8h-4.8ZM541.8 654.6h4.8v6.8h-4.8ZM560.9 654.6h4.8v6.8h-4.8ZM569.5 654.6h4.8v6.8h-4.8ZM578.6 654.6h4.8v6.8h-4.8ZM586.8 654.6h4.8v6.8h-4.8ZM596.7 654.6h4.8v6.8h-4.8ZM606.5 654.6h4.8v6.8h-4.8ZM614.2 654.6h4.8v6.8h-4.8ZM633.2 654.6h4.8v6.8h-4.8ZM640.7 654.6h4.8v6.8h-4.8ZM650.6 654.6h4.8v6.8h-4.8ZM660.4 654.6h4.8v6.8h-4.8ZM669.3 654.6h4.8v6.8h-4.8ZM678.3 654.6h4.8v6.8h-4.8ZM687.4 654.6h4.8v6.8h-4.8ZM695.7 654.6h4.8v6.8h-4.8ZM705 654.6h4.8v6.8h-4.8ZM713.3 654.6h4.8v6.8h-4.8ZM732.5 654.6h4.8v6.8h-4.8ZM740.1 654.6h4.8v6.8h-4.8ZM750.2 654.6h4.8v6.8h-4.8ZM767.8 654.6h4.8v6.8h-4.8ZM776.6 654.6h4.8v6.8h-4.8ZM352.7 665.6h4.8v6.8h-4.8ZM363 665.6h4.8v6.8h-4.8ZM371.8 665.6h4.8v6.8h-4.8ZM380 665.6h4.8v6.8h-4.8ZM390.4 665.6h4.8v6.8h-4.8ZM408.4 665.6h4.8v6.8h-4.8ZM416.5 665.6h4.8v6.8h-4.8ZM426.3 665.6h4.8v6.8h-4.8ZM443.9 665.6h4.8v6.8h-4.8ZM452 665.6h4.8v6.8h-4.8ZM461.2 665.6h4.8v6.8h-4.8ZM469.8 665.6h4.8v6.8h-4.8ZM480 665.6h4.8v6.8h-4.8ZM488.6 665.6h4.8v6.8h-4.8ZM506.6 665.6h4.8v6.8h-4.8ZM515.1 665.6h4.8v6.8h-4.8ZM524 665.6h4.8v6.8h-4.8ZM534.4 665.6h4.8v6.8h-4.8ZM542.6 665.6h4.8v6.8h-4.8ZM551 665.6h4.8v6.8h-4.8ZM560.6 665.6h4.8v6.8h-4.8ZM569.8 665.6h4.8v6.8h-4.8ZM587.3 665.6h4.8v6.8h-4.8ZM597.3 665.6h4.8v6.8h-4.8ZM624.6 665.6h4.8v6.8h-4.8ZM632 665.6h4.8v6.8h-4.8ZM640.9 665.6h4.8v6.8h-4.8ZM650.6 665.6h4.8v6.8h-4.8ZM659 665.6h4.8v6.8h-4.8ZM667.7 665.6h4.8v6.8h-4.8ZM677.5 665.6h4.8v6.8h-4.8ZM686.6 665.6h4.8v6.8h-4.8ZM694.7 665.6h4.8v6.8h-4.8ZM704.2 665.6h4.8v6.8h-4.8ZM714.5 665.6h4.8v6.8h-4.8ZM722.3 665.6h4.8v6.8h-4.8ZM732.2 665.6h4.8v6.8h-4.8ZM741.3 665.6h4.8v6.8h-4.8ZM748.9 665.6h4.8v6.8h-4.8ZM759.1 665.6h4.8v6.8h-4.8ZM768.2 665.6h4.8v6.8h-4.8ZM371.3 676.6h4.8v6.8h-4.8ZM379.6 676.6h4.8v6.8h-4.8ZM390.4 676.6h4.8v6.8h-4.8ZM397.8 676.6h4.8v6.8h-4.8ZM406.9 676.6h4.8v6.8h-4.8ZM416.5 676.6h4.8v6.8h-4.8ZM426.6 676.6h4.8v6.8h-4.8ZM433.9 676.6h4.8v6.8h-4.8ZM442.6 676.6h4.8v6.8h-4.8ZM451.8 676.6h4.8v6.8h-4.8ZM462.4 676.6h4.8v6.8h-4.8ZM471.1 676.6h4.8v6.8h-4.8ZM479.4 676.6h4.8v6.8h-4.8ZM487.7 676.6h4.8v6.8h-4.8ZM498.2 676.6h4.8v6.8h-4.8ZM506.2 676.6h4.8v6.8h-4.8ZM525.6 676.6h4.8v6.8h-4.8ZM534.5 676.6h4.8v6.8h-4.8ZM552.6 676.6h4.8v6.8h-4.8ZM561.1 676.6h4.8v6.8h-4.8ZM569.9 676.6h4.8v6.8h-4.8ZM579.2 676.6h4.8v6.8h-4.8ZM587.4 676.6h4.8v6.8h-4.8ZM597.3 676.6h4.8v6.8h-4.8ZM605.8 676.6h4.8v6.8h-4.8ZM613.8 676.6h4.8v6.8h-4.8ZM622.8 676.6h4.8v6.8h-4.8ZM632 676.6h4.8v6.8h-4.8ZM641.1 676.6h4.8v6.8h-4.8ZM659.7 676.6h4.8v6.8h-4.8ZM669.3 676.6h4.8v6.8h-4.8ZM677.5 676.6h4.8v6.8h-4.8ZM685.9 676.6h4.8v6.8h-4.8ZM695 676.6h4.8v6.8h-4.8ZM703.7 676.6h4.8v6.8h-4.8ZM722.3 676.6h4.8v6.8h-4.8ZM732.6 676.6h4.8v6.8h-4.8ZM741 676.6h4.8v6.8h-4.8ZM758.1 676.6h4.8v6.8h-4.8ZM371.5 687.6h4.8v6.8h-4.8ZM398.7 687.6h4.8v6.8h-4.8ZM417 687.6h4.8v6.8h-4.8ZM425.7 687.6h4.8v6.8h-4.8ZM433.9 687.6h4.8v6.8h-4.8ZM451.9 687.6h4.8v6.8h-4.8ZM460.7 687.6h4.8v6.8h-4.8ZM470.2 687.6h4.8v6.8h-4.8ZM489 687.6h4.8v6.8h-4.8ZM497.7 687.6h4.8v6.8h-4.8ZM506.3 687.6h4.8v6.8h-4.8ZM515.5 687.6h4.8v6.8h-4.8ZM524.4 687.6h4.8v6.8h-4.8ZM533.2 687.6h4.8v6.8h-4.8ZM551.3 687.6h4.8v6.8h-4.8ZM560.8 687.6h4.8v6.8h-4.8ZM570.3 687.6h4.8v6.8h-4.8ZM578.2 687.6h4.8v6.8h-4.8ZM586.8 687.6h4.8v6.8h-4.8ZM597.6 687.6h4.8v6.8h-4.8ZM606.1 687.6h4.8v6.8h-4.8ZM614.1 687.6h4.8v6.8h-4.8ZM632.3 687.6h4.8v6.8h-4.8ZM642.4 687.6h4.8v6.8h-4.8ZM659.1 687.6h4.8v6.8h-4.8ZM669.6 687.6h4.8v6.8h-4.8ZM678.2 687.6h4.8v6.8h-4.8ZM686.8 687.6h4.8v6.8h-4.8ZM695.3 687.6h4.8v6.8h-4.8ZM704.2 687.6h4.8v6.8h-4.8ZM713.9 687.6h4.8v6.8h-4.8ZM723.2 687.6h4.8v6.8h-4.8ZM732 687.6h4.8v6.8h-4.8ZM740.1 687.6h4.8v6.8h-4.8ZM389.9 698.6h4.8v6.8h-4.8ZM407.6 698.6h4.8v6.8h-4.8ZM417.2 698.6h4.8v6.8h-4.8ZM426 698.6h4.8v6.8h-4.8ZM435 698.6h4.8v6.8h-4.8ZM444.4 698.6h4.8v6.8h-4.8ZM461.4 698.6h4.8v6.8h-4.8ZM470.7 698.6h4.8v6.8h-4.8ZM480.3 698.6h4.8v6.8h-4.8ZM489.3 698.6h4.8v6.8h-4.8ZM506.6 698.6h4.8v6.8h-4.8ZM515.2 698.6h4.8v6.8h-4.8ZM525 698.6h4.8v6.8h-4.8ZM534.4 698.6h4.8v6.8h-4.8ZM542.7 698.6h4.8v6.8h-4.8ZM552.3 698.6h4.8v6.8h-4.8ZM560.7 698.6h4.8v6.8h-4.8ZM569.3 698.6h4.8v6.8h-4.8ZM577.9 698.6h4.8v6.8h-4.8ZM587.7 698.6h4.8v6.8h-4.8ZM605.9 698.6h4.8v6.8h-4.8ZM623.6 698.6h4.8v6.8h-4.8ZM632.2 698.6h4.8v6.8h-4.8ZM641.4 698.6h4.8v6.8h-4.8ZM650.4 698.6h4.8v6.8h-4.8ZM660.6 698.6h4.8v6.8h-4.8ZM668.2 698.6h4.8v6.8h-4.8ZM677.6 698.6h4.8v6.8h-4.8ZM685.8 698.6h4.8v6.8h-4.8ZM704 698.6h4.8v6.8h-4.8ZM714.6 698.6h4.8v6.8h-4.8ZM721.8 698.6h4.8v6.8h-4.8ZM416.6 709.6h4.8v6.8h-4.8ZM443 709.6h4.8v6.8h-4.8ZM452.6 709.6h4.8v6.8h-4.8ZM470.8 709.6h4.8v6.8h-4.8ZM480 709.6h4.8v6.8h-4.8ZM487.7 709.6h4.8v6.8h-4.8ZM497.3 709.6h4.8v6.8h-4.8ZM505.7 709.6h4.8v6.8h-4.8ZM542.6 709.6h4.8v6.8h-4.8ZM551.3 709.6h4.8v6.8h-4.8ZM561.4 709.6h4.8v6.8h-4.8ZM578.6 709.6h4.8v6.8h-4.8ZM605.7 709.6h4.8v6.8h-4.8ZM613.7 709.6h4.8v6.8h-4.8ZM623.2 709.6h4.8v6.8h-4.8ZM641 709.6h4.8v6.8h-4.8ZM650.7 709.6h4.8v6.8h-4.8ZM659.4 709.6h4.8v6.8h-4.8ZM677.9 709.6h4.8v6.8h-4.8ZM687.2 709.6h4.8v6.8h-4.8ZM696 709.6h4.8v6.8h-4.8ZM705.4 709.6h4.8v6.8h-4.8ZM433.6 720.6h4.8v6.8h-4.8ZM444.5 720.6h4.8v6.8h-4.8ZM452.7 720.6h4.8v6.8h-4.8ZM460.7 720.6h4.8v6.8h-4.8ZM471.2 720.6h4.8v6.8h-4.8ZM479.6 720.6h4.8v6.8h-4.8ZM498.4 720.6h4.8v6.8h-4.8ZM506.2 720.6h4.8v6.8h-4.8ZM516.2 720.6h4.8v6.8h-4.8ZM525.1 720.6h4.8v6.8h-4.8ZM532.8 720.6h4.8v6.8h-4.8ZM542.1 720.6h4.8v6.8h-4.8ZM551.5 720.6h4.8v6.8h-4.8ZM560.9 720.6h4.8v6.8h-4.8ZM569.6 720.6h4.8v6.8h-4.8ZM587.3 720.6h4.8v6.8h-4.8ZM604.8 720.6h4.8v6.8h-4.8ZM623.1 720.6h4.8v6.8h-4.8ZM632.1 720.6h4.8v6.8h-4.8ZM640.6 720.6h4.8v6.8h-4.8ZM659.2 720.6h4.8v6.8h-4.8ZM668 720.6h4.8v6.8h-4.8ZM685.8 720.6h4.8v6.8h-4.8ZM461.9 731.6h4.8v6.8h-4.8ZM470.6 731.6h4.8v6.8h-4.8ZM479.3 731.6h4.8v6.8h-4.8ZM487.7 731.6h4.8v6.8h-4.8ZM525.5 731.6h4.8v6.8h-4.8ZM534.4 731.6h4.8v6.8h-4.8ZM542.9 731.6h4.8v6.8h-4.8ZM560.9 731.6h4.8v6.8h-4.8ZM569.5 731.6h4.8v6.8h-4.8ZM578.7 731.6h4.8v6.8h-4.8ZM587 731.6h4.8v6.8h-4.8ZM595.9 731.6h4.8v6.8h-4.8ZM615.3 731.6h4.8v6.8h-4.8ZM632.6 731.6h4.8v6.8h-4.8ZM642.4 731.6h4.8v6.8h-4.8ZM650.1 731.6h4.8v6.8h-4.8ZM507 742.6h4.8v6.8h-4.8ZM514.6 742.6h4.8v6.8h-4.8ZM533.9 742.6h4.8v6.8h-4.8ZM543.2 742.6h4.8v6.8h-4.8ZM551.9 742.6h4.8v6.8h-4.8ZM560.3 742.6h4.8v6.8h-4.8ZM569.4 742.6h4.8v6.8h-4.8ZM578.4 742.6h4.8v6.8h-4.8ZM596.5 742.6h4.8v6.8h-4.8ZM606.3 742.6h4.8v6.8h-4.8Z"},"bridges":"M190 826.3L127.9 798.6M930 826.3L992.1 798.6","boats":"M560 531Q530 553.1 516.3 575.3","gates":{"mortali":[550.8,156.2],"angeli":[346.6,276.1],"rosa":[762.9,272.6],"mercanti":[335.2,515.4],"fiume":[774.2,506.5],"cuore":[560.0,426.0],"morti":[560.0,684.0]},"ley":"M175.9 487.7Q335.2 515.4 340.9 395.7Q346.6 276.1 448.7 216.1Q550.8 156.2 656.8 214.4Q762.9 272.6 768.5 389.6Q774.2 506.5 667.1 466.3Q560 426 560 555L560 684","lblpaths":{"asfo":"M383 113.4A354 354 0 0 1 726.2 107.4","rose":"M768.1 133.6A354 354 0 0 1 908.6 358.5","luna":"M913.8 407.6A354 354 0 0 1 846.3 628.2","mercato":"M273.7 628.2A354 354 0 0 1 207.9 457","centro":"M206.2 407.6A354 354 0 0 1 342.1 141","ossa":"M393.8 732.6A354 354 0 0 0 726.2 732.6","piazza":"M468.2 367A106 106 0 0 1 651.8 367"},"pins":{"asfo":[55.6,23.2],"rose":[73.9,34.2],"luna":[75.5,55.4],"mercato":[37.4,58.6],"centro":[37.2,36.0],"piazza":[56.0,42.2],"ossa":[56.0,75.8],"istros":[79.3,68.7],"sotto":[50.6,52.7],"comitium":[43.0,38.3]},"center":[560.0,420.0]};
  var PX = MAPX.pins;
  var DIST = [
    { f: "65123571", id: "piazza", n: "Piazza Vecchia", k: "La Porta del Cuore · gemma di rubino", c: "#E23A4F", x: PX.piazza[0], y: PX.piazza[1], z: 1.9, path: MAPX.paths.piazza,
      d: "Il quartiere più antico: vicoli stretti, lampioni di ferro, gallerie d’arte, locali che chiudono all’alba e studenti dell’università in cerca di guai. Qui i mezzosangue trovano casa, perché qui nessuno chiede troppo.",
      p: ["La Porta del Cuore", "Le gallerie lungo il fiume", "I locali notturni"], ctl: "L’Oracolo", r: 2 },
    { f: "65123572", id: "centro", n: "Il Quartiere Centrale", k: "La Porta degli Angeli · gemma d’oro", c: "#D4A84F", x: PX.centro[0], y: PX.centro[1], z: 2.2, path: MAPX.paths.centro,
      d: "Grattacieli di vetro, una griglia di strade dritte voluta dal Governatore e telecamere a ogni incrocio. Sopra tutto, le torri del Comitium: da lì la 33ª Legione e gli angeli guardano la città.",
      p: ["Il Comitium", "La Porta degli Angeli", "Le torri degli uffici"], ctl: "Il Governatore, un Arcangelo", r: 1 },
    { f: "65123573", id: "rose", n: "Cinque Rose", k: "La Porta della Rosa · gemma di smeraldo", c: "#3FD39B", x: PX.rose[0], y: PX.rose[1], z: 1.9, path: MAPX.paths.rose,
      d: "Ville bianche, cancelli di ferro e giardini che fioriscono anche d’inverno. È il territorio dei Fae: dietro ogni siepe una famiglia antica, dietro ogni famiglia un rancore più antico ancora.",
      p: ["La Porta della Rosa", "Le ville dei Fae", "I giardini pensili"], ctl: "Il Re d’Autunno", r: 2 },
    { f: "65123574", id: "luna", n: "Bosco della Luna", k: "La Porta del Fiume · pietra di luna", c: "#B9C8FF", x: PX.luna[0], y: PX.luna[1], z: 1.9, path: MAPX.paths.luna,
      d: "Viali alberati, case basse, il tempio di Luna e la Tana dei lupi. Di giorno è un quartiere tranquillo per famiglie; nelle notti di luna piena è meglio non attraversarlo senza permesso.",
      p: ["La Porta del Fiume", "Il tempio di Luna", "La Tana"], ctl: "Il Primo dei lupi", r: 2 },
    { f: "65123575", id: "mercato", n: "Mercato della Carne", k: "La Porta dei Mercanti · gemma d’ambra", c: "#FFA04D", x: PX.mercato[0], y: PX.mercato[1], z: 1.9, path: MAPX.paths.mercato,
      d: "Magazzini sul porto, bische, banchi che vendono qualsiasi cosa e ring dove si scommette sulla vita degli altri. Al Mercato tutto si compra: basta sapere a chi chiedere, e cosa non chiedere mai.",
      p: ["La Porta dei Mercanti", "I moli", "Il ring sotterraneo"], ctl: "La Regina Vipera", r: 4 },
    { f: "65123576", id: "asfo", n: "Prati di Asfodelo", k: "La Porta dei Mortali · perla", c: "#D8CFB8", x: PX.asfo[0], y: PX.asfo[1], z: 1.9, path: MAPX.paths.asfo,
      d: "Case popolari, mercati rionali, panni stesi tra un palazzo e l’altro. È il quartiere degli umani: non ha un Capo e non ha voce nel governo della città. Ha però memoria, e molta pazienza. Per ora.",
      p: ["La Porta dei Mortali", "Il mercato rionale", "I tetti"], ctl: "Nessuno: gli umani non hanno un Capo", r: 3 },
    { f: "65123577", id: "ossa", n: "Il Quartiere delle Ossa", k: "La Porta dei Morti · gemma d’onice", c: "#A6AEC0", x: PX.ossa[0], y: PX.ossa[1], z: 2, path: MAPX.paths.ossa,
      d: "Oltre l’Istros c’è la Città Dormiente: mausolei, nebbia e silenzio. Ci si arriva solo sulle barche nere, e solo pagando il pedaggio. I vivi non dovrebbero restarci a lungo.",
      p: ["La Porta dei Morti", "I mausolei", "L’approdo delle barche nere"], ctl: "Il Re di Sotto", r: 3 },
    { f: "65123578", id: "istros", n: "L’Istros", k: "Il fiume a mezzaluna · la Corte Azzurra", c: "#4FD8E0", x: PX.istros[0], y: PX.istros[1], z: 2.2, pin: 1,
      d: "Il fiume che dà alla città la sua forma. Moli, battelli, ponti e, sotto la superficie, la Corte Azzurra della Casa delle Molte Acque. Il fiume vede tutto, e a volte restituisce quello che prende.",
      p: ["La Corte Azzurra", "I moli del nord", "Le barche nere"], ctl: "La Regina del Fiume", r: 2 },
    { f: "65123579", id: "sotto", n: "Sotto la città", k: "Fogne, cantine, linee di primaluce", c: "#8C9BB8", x: PX.sotto[0], y: PX.sotto[1], z: 2.6, pin: 1,
      d: "Sotto l’asfalto ci sono fogne, cantine dimenticate e le grandi condutture di primaluce che alimentano la città. Le telecamere qui non arrivano. Per questo ci va chi non vuole farsi vedere.",
      p: ["Le condutture di primaluce", "Le cantine del Mercato", "Il vecchio acquedotto"], ctl: "Nessuno sa chi", r: 5 },
  ];
  var GATEC = { morti: "#A6AEC0", cuore: "#E23A4F", fiume: "#B9C8FF", rosa: "#3FD39B", mortali: "#D8CFB8", mercanti: "#FFA04D", angeli: "#D4A84F" },
    GATEN = { morti: "Porta dei Morti", cuore: "Porta del Cuore", fiume: "Porta del Fiume", rosa: "Porta della Rosa", mortali: "Porta dei Mortali", mercanti: "Porta dei Mercanti", angeli: "Porta degli Angeli" };
  function mapArt() {
    var X = MAPX,
      T = X.tex;
    var clips = DIST.filter(function (D) {
      return D.path;
    })
      .map(function (D) {
        return '<clipPath id="lun-cl-' + D.id + '"><path d="' + D.path + '"/></clipPath>';
      })
      .join("");
    return (
      '<svg class="lun-map-art" viewBox="0 0 1000 900" role="group" aria-label="Lunathion: i quartieri del gioco">' +
      '<defs><pattern id="lun-wv" width="26" height="12" patternUnits="userSpaceOnUse"><path d="M0 6c3.5-3.5 9.5-3.5 13 0s9.5 3.5 13 0" class="m-wave"/></pattern>' +
      '<radialGradient id="lun-glowg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#DECEC4" stop-opacity=".6"/><stop offset="1" stop-color="#DECEC4" stop-opacity="0"/></radialGradient>' +
      '<path id="lun-lp-river" d="' + X.river + '"/>' +
      clips + "</defs>" +
      '<rect class="m-sea" width="1000" height="900" data-sea="1"/>' +
      '<path class="m-land-out" d="' + X.land + '" data-sea="1"/>' +

      '<path class="m-river" d="' + X.river + '" pointer-events="none"/><path class="m-river-in" d="' + X.river + '" pointer-events="none"/>' +
      '<path class="m-ring" d="' + X.ring + '" pointer-events="none"/>' +
      DIST.filter(function (D) {
        return D.path;
      })
        .map(function (D) {
          return '<path class="m-d" id="lun-md-' + D.id + '" data-f="' + D.f + '" d="' + D.path + '" style="--dc:' + D.c + '"><title>' + esc(D.n) + "</title></path>";
        })
        .join("") +
      '<g class="m-deco" pointer-events="none">' +
      Object.keys(T)
        .map(function (k) {
          return '<g clip-path="url(#lun-cl-' + k + ')"><path class="m-tex is-' + k + '" d="' + T[k] + '"/></g>';
        })
        .join("") +
      '<path class="m-road" d="' + X.roads + '"/><path class="m-bridge" d="' + X.bridges + '"/><path class="m-boat" d="' + X.boats + '"/>' +
      '<path class="m-ley" d="' + X.ley + '"/><path class="m-ley is-run" d="' + X.ley + '"/>' +
      Object.keys(X.gates)
        .map(function (k) {
          var g = X.gates[k];
          return '<g class="m-gate" transform="translate(' + g[0] + " " + g[1] + ')" style="--gc:' + GATEC[k] + '"><title>' + GATEN[k] + '</title><circle class="m-gate-h" r="16"/><path d="M-6 8V-1a6 6 0 0 1 12 0v9M-9 8h18"/><circle class="m-gate-g" cy="-10" r="2.6"/></g>';
        })
        .join("") +
      "</g>" +
      '<circle class="m-glow" cx="' + X.center[0] + '" cy="' + X.center[1] + '" r="90" fill="url(#lun-glowg)" pointer-events="none"/>' +
      '<g class="m-lbls" pointer-events="none"><text class="m-lbl is-sea is-river"><textPath href="#lun-lp-river" startOffset="6%">FIUME ISTROS</textPath></text><text class="m-lbl is-sea is-river"><textPath href="#lun-lp-river" startOffset="82%">ISTROS</textPath></text>' +
      '<text class="m-lbl is-out" x="40" y="60">MONTI LACONI</text><text class="m-lbl is-out" x="850" y="40">VALBARA</text>' +
      '<text class="m-lbl is-out is-road" x="' + (X.center[0] + 14) + '" y="40">STRADA DEL NORD</text><text class="m-lbl is-out is-road" x="40" y="' + (X.center[1] + 40) + '">STRADA DELL’OVEST</text>' +
      '<text class="m-lbl is-out is-road" x="858" y="112">STRADA DELL’EST</text><text class="m-lbl is-out is-road" x="' + (X.center[0] + 14) + '" y="880">STRADA DEL SUD</text></g>' +
      '<g class="m-rose" transform="translate(920 220)" pointer-events="none"><circle r="30"/><circle r="22"/><path d="M0-40V40M-40 0H40"/><path class="m-rose-n" d="M7-20a13 13 0 1 0 5 22 10 10 0 0 1-5-22z"/><text y="-46">N</text></g>' +
      "</svg>"
    );
  }
  function secCard(f) {
    var li = q('.board li[id="f' + f + '"]') || q(".board .f" + f),
      o = { n: 0, last: null, isNew: false };
    if (!li) return o;
    var cnt = q(".wg-count", li),
      m = cnt ? String(cnt.textContent).match(/\d+/) : null;
    o.n = m ? +m[0] : 0;
    o.isNew = /(^|\s)on(\s|$)/.test(li.className);
    return o;
  }
  var LIVE = {};
  function liveTopics(f) {
    if (LIVE[f]) return LIVE[f];
    LIVE[f] = fetch("/?f=" + f, { credentials: "same-origin" })
      .then(function (r) {
        return r.arrayBuffer();
      })
      .then(function (buf) {
        try {
          return new TextDecoder(d.characterSet || "utf-8").decode(buf);
        } catch (e) {
          return new TextDecoder().decode(buf);
        }
      })
      .then(function (h) {
        var doc = new DOMParser().parseFromString(h, "text/html");
        return qa("ol.big_list > li", doc)
          .filter(function (li) {
            return q(".bb h3 a", li);
          })
          .slice(0, 4)
          .map(function (li) {
            var a = q(".bb h3 a", li),
              r = q(".yy .replies em", li);
            return {
              t: a.textContent.trim(),
              h: a.getAttribute("href"),
              d: ((q(".bb .desc", li) || {}).textContent || "").trim(),
              w: ((q(".zz .when", li) || {}).textContent || "").trim(),
              who: ((q(".zz .who a", li) || {}).textContent || "").trim(),
              r: r ? +r.textContent || 0 : 0,
              on: !/(^|\s)off(\s|$)/.test(li.className),
            };
          });
      })
      .catch(function () {
        return [];
      });
    return LIVE[f];
  }
  function risk(n) {
    var s = "";
    for (var i = 1; i <= 5; i++) s += "<i" + (i <= n ? ' class="on"' : "") + "></i>";
    return '<span class="lun-risk" style="--r:' + n + '" title="Allerta ' + n + ' su 5">' + s + "</span>";
  }
  function map() {
    var box = q("[data-lun-map]");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    var S = C.sections || {};
    var info = {};
    DIST.forEach(function (D) {
      info[D.f] = secCard(D.f);
    });
    box.innerHTML =
      '<div class="lun-map"><div class="lun-map-world">' + mapArt() +
      DIST.map(function (D) {
        var I = info[D.f];
        return (
          '<button type="button" class="lun-pin' + (D.hq ? " is-hq" : "") + (D.pin ? " is-spot" : "") + (I.isNew ? " is-new" : "") + '" data-f="' + D.f + '" style="left:' + D.x + "%;top:" + D.y + "%;--dc:" + D.c + '"><i>' + (D.hq || D.pin ? R(D.hq ? "protezione" : SEAL[D.f]) : "") + "</i><span>" + esc(D.n) + "</span>" +
          (I.n ? '<em class="lun-pin-n" title="Giocate aperte">' + I.n + "</em>" : "") + "</button>"
        );
      }).join("") +
      "</div>" +
      '<div class="lun-map-tools"><button type="button" data-z="in" aria-label="Avvicina">+</button><button type="button" data-z="out" aria-label="Allontana">&minus;</button><button type="button" data-z="home" aria-label="Tutta la citt&agrave;">&#8962;</button></div>' +
      '<p class="lun-map-k">trascina per spostarti &middot; clic e rotella (o +) per avvicinarti</p>' +
      "</div>" +
      '<aside class="lun-dist" aria-live="polite"><div class="lun-dist-in"><div class="lun-dchips" role="toolbar" aria-label="Luoghi">' +
      DIST.map(function (D) {
        return '<button type="button" data-f="' + D.f + '" style="--dc:' + D.c + '"><i></i>' + esc(D.n) + "</button>";
      }).join("") +
      '</div><div class="lun-dcard"></div></div></aside>';
    var stage = q(".lun-map", box),
      world = q(".lun-map-world", box),
      card = q(".lun-dcard", box),
      sc = 1,
      tx = 0,
      ty = 0,
      cur = "";
    function Wd() {
      return stage.clientWidth;
    }
    function Ht() {
      return stage.clientHeight;
    }
    function apply(anim) {
      var w = Wd(),
        h = Ht();
      sc = Math.max(1, Math.min(3.4, sc));
      tx = Math.min(0, Math.max(w - w * sc, tx));
      ty = Math.min(0, Math.max(h - h * sc, ty));
      world.classList.toggle("is-anim", !!anim && !RM);
      world.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + sc + ")";
      world.style.setProperty("--z", sc);
      stage.classList.toggle("is-zoomed", sc > 1.01);
    }
    function zoomAt(ns, px, py, anim) {
      ns = Math.max(1, Math.min(3.4, ns));
      var wx = (px - tx) / sc,
        wy = (py - ty) / sc;
      sc = ns;
      tx = px - wx * sc;
      ty = py - wy * sc;
      apply(anim);
    }
    function focusOn(D) {
      sc = D.z || 1.9;
      tx = Wd() / 2 - (D.x / 100) * Wd() * sc;
      ty = Ht() / 2 - (D.y / 100) * Ht() * sc;
      apply(true);
    }
    function intro() {
      var tot = 0,
        hot = null;
      DIST.forEach(function (D) {
        var I = info[D.f];
        tot += I.n;
        if (I.n && (!hot || I.n > info[hot.f].n)) hot = D;
      });
      card.style.removeProperty("--dc");
      card.className = "lun-dcard is-intro";
      card.innerHTML =
        '<div class="lun-dc-in"><p class="lun-dc-k">Il Comitium &middot; mappa della Mezzaluna</p><h3>Lunathion</h3>' +
        '<p class="lun-dc-q">Sette quartieri, sette Porte, un fiume che disegna la luna.</p>' +
        '<p class="lun-dc-d">Trascina la mappa per spostarti e avvicinati con la rotella o con il +. Scegli un quartiere o un luogo per aprirne la voce: chi lo comanda, quanto &egrave; alta l&rsquo;allerta e quali giocate sono aperte adesso. La linea luminosa che attraversa la citt&agrave; collega le sette Porte.</p>' +
        '<dl class="lun-dc-meta"><div><dt>Luoghi</dt><dd>' + DIST.length + "</dd></div><div><dt>Giocate aperte</dt><dd>" + tot + "</dd></div><div><dt>Zona calda</dt><dd>" + (hot ? esc(hot.n) : "tutto tace") + "</dd></div></dl>" +
        '<p class="lun-dc-tip">Oltre le mura: <a href="/?f=65123580">Valbara</a> &middot; <a href="/?f=65123581">Pangera</a> &middot; <a href="/?f=65123582">Avallen</a> &middot; <a href="/?f=65123583">la Fenditura</a></p></div>';
    }
    function show(D) {
      var I = info[D.f],
        s = S["f" + D.f] || {};
      card.className = "lun-dcard";
      card.style.setProperty("--dc", D.c);
      card.innerHTML =
        '<div class="lun-dc-img"' + (s.img ? ' style="background-image:url(' + esc(s.img.replace(/w=\d+/, "w=700")) + ')"' : "") + '><span class="lun-dc-k">' + esc(D.k) + "</span><h3>" + esc(D.n) + "</h3>" +
        '<button type="button" class="lun-dc-x" data-x="1" aria-label="Torna a tutta la citt&agrave;">&times;</button></div>' +
        '<div class="lun-dc-in">' +
        (s.quote ? '<p class="lun-dc-q">' + esc(s.quote) + "</p>" : "") +
        '<p class="lun-dc-d">' + esc(D.d) + "</p>" +
        '<dl class="lun-dc-meta"><div><dt>Capo</dt><dd>' + esc(D.ctl) + "</dd></div><div><dt>Allerta</dt><dd>" + risk(D.r) + "</dd></div><div><dt>Giocate</dt><dd>" + (I.n ? I.n + (I.n === 1 ? " aperta" : " aperte") : "nessuna") + "</dd></div></dl>" +
        '<p class="lun-dc-l"><span>Luoghi</span>' + D.p.map(function (x) {
          return "<i>" + esc(x) + "</i>";
        }).join("") + "</p>" +
        '<p class="lun-dc-h">Ultime giocate</p><ul class="lun-dc-live"><li class="is-wait"><i></i><i></i><i></i></li></ul>' +
        '<p class="lun-dc-acts"><a class="lun-btn is-main" href="/?f=' + D.f + '">Entra &rarr;</a><a class="lun-btn" href="/?act=Post&amp;CODE=00&amp;f=' + D.f + '">+ Apri una giocata</a></p>' +
        "</div>";
      liveTopics(D.f).then(function (list) {
        if (cur !== D.f) return;
        var ul = q(".lun-dc-live", card);
        if (!ul) return;
        ul.innerHTML = list.length
          ? list
              .map(function (t) {
                return (
                  '<li><a href="' + esc(t.h) + '"' + (t.on ? ' class="is-new"' : "") + "><b>" + esc(t.t) + "</b>" + (t.d ? "<small>" + esc(t.d) + "</small>" : "") +
                  "<em>" + esc([t.w, t.who ? "di " + t.who : "", t.r ? t.r + (t.r === 1 ? " risposta" : " risposte") : "appena aperta"].filter(Boolean).join(" · ")) + "</em></a></li>"
                );
              })
              .join("")
          : '<li class="is-none">Qui tutto tace, per ora. Apri tu la prima giocata.</li>';
      });
    }
    function select(f) {
      var D = DIST.filter(function (x) {
        return x.f === f;
      })[0];
      cur = D ? D.f : "";
      qa(".m-d, .lun-pin, .lun-dchips button", box).forEach(function (el) {
        var on = attr(el, "data-f") === cur;
        el.classList.toggle("is-on", on);
        if (el.tagName === "BUTTON" && el.closest(".lun-dchips")) el.setAttribute("aria-pressed", String(on));
      });
      stage.classList.toggle("has-sel", !!D);
      if (D) {
        show(D);
        focusOn(D);
      } else {
        intro();
        sc = 1;
        tx = ty = 0;
        apply(true);
      }
    }
    function hover(f, on) {
      qa('.m-d[data-f="' + f + '"], .lun-pin[data-f="' + f + '"]', box).forEach(function (el) {
        el.classList.toggle("is-hover", on);
      });
      stage.classList.toggle("is-hovering", on);
    }
    var drag = null,
      moved = false;
    stage.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || e.target.closest(".lun-map-tools")) return;
      drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty, id: e.pointerId };
      moved = false;
      stage.classList.add("is-live");
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      if (!moved && Math.abs(dx) + Math.abs(dy) > 5) {
        moved = true;
        stage.classList.add("is-drag");
      }
      if (moved) {
        tx = drag.tx + dx;
        ty = drag.ty + dy;
        apply(false);
      }
    });
    window.addEventListener("pointerup", function () {
      if (!drag) return;
      drag = null;
      stage.classList.remove("is-drag");
      setTimeout(function () {
        moved = false;
      }, 0);
    });
    stage.addEventListener("pointerleave", function () {
      if (!drag) stage.classList.remove("is-live");
    });
    stage.addEventListener(
      "wheel",
      function (e) {
        if (!(e.ctrlKey || stage.classList.contains("is-live"))) return;
        e.preventDefault();
        var r = stage.getBoundingClientRect();
        zoomAt(sc * (e.deltaY < 0 ? 1.18 : 1 / 1.18), e.clientX - r.left, e.clientY - r.top, false);
      },
      { passive: false },
    );
    stage.addEventListener("dblclick", function (e) {
      if (e.target.closest(".lun-map-tools")) return;
      var r = stage.getBoundingClientRect();
      zoomAt(sc * 1.6, e.clientX - r.left, e.clientY - r.top, true);
    });
    box.addEventListener("click", function (e) {
      var t = e.target;
      var z = t.closest("[data-z]");
      if (z) {
        var k = attr(z, "data-z");
        if (k === "home") return select("");
        return zoomAt(sc * (k === "in" ? 1.4 : 1 / 1.4), Wd() / 2, Ht() / 2, true);
      }
      if (t.closest("[data-x]")) return select("");
      if (moved) return;
      var hit = t.closest(".lun-pin, .lun-dchips button") || (t.closest && t.closest(".m-d"));
      if (hit) return select(attr(hit, "data-f"));
      if (t.closest && t.closest("[data-sea]")) select("");
    });
    qa(".m-d, .lun-pin", box).forEach(function (el) {
      el.addEventListener("mouseenter", function () {
        hover(attr(el, "data-f"), true);
      });
      el.addEventListener("mouseleave", function () {
        hover(attr(el, "data-f"), false);
      });
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && cur) select("");
    });
    window.addEventListener("resize", function () {
      apply(false);
    });
    box.lunSelect = select;
    intro();
    apply(false);
  }

  /* ---------- la Mezzaluna: la mappa o i quartieri, a scelta ----------
     Le sezioni di gioco escono dall'elenco del forum e diventano un carosello di archi: una Porta per
     sezione, con la foto, la gemma del quartiere in chiave di volta, l'ultima giocata e i numeri.
     Se lo script non parte, l'elenco originale resta dov'era. */
  function world() {
    function T(el) {
      return el ? String(el.textContent || "").replace(/\s+/g, " ").trim() : "";
    }
    var w = q("[data-lun-world]");
    if (!w) return;
    var sl = q("[data-lun-slider]", w);
    if (!sl || sl.getAttribute("data-on")) return;
    var cats = qa("ul.board > li.wg-cat-game");
    if (!cats.length || !q("li.wg-card", cats[0])) return;
    sl.setAttribute("data-on", "1");
    var S = C.sections || {},
      slides = [],
      groups = [];
    cats.forEach(function (cat, ci) {
      var name = T(q(".mtitle", cat)) || "Lunathion",
        first = slides.length;
      qa(".big_list > li.wg-card", cat).forEach(function (li) {
        var id = String(li.id || "").replace(/^f/, ""),
          a = q(".wg-card-title a", li);
        if (!id || !a) return;
        var cnt = [0].concat(T(q(".wg-count", li)).match(/\d+/g) || []),
          last = q(".wg-last-title", li),
          D = DIST.filter(function (x) {
            return x.f === id;
          })[0],
          s = S["f" + id] || {};
        slides.push({
          id: id,
          ci: ci,
          cat: name,
          n: T(a),
          h: attr(a, "href") || "/?f=" + id,
          d: T(q(".wg-card-desc", li)),
          t: +cnt[1] || 0,
          r: +cnt[2] || 0,
          lt: last ? T(last) : "",
          lh: last ? attr(last, "href") : "",
          lw: T(q(".wg-last-when", li)),
          lu: T(q(".wg-last-who a", li)),
          on: li.classList.contains("on"),
          img: s.img ? s.img.replace(/w=\d+/, "w=640") : "",
          c: GEM[id] || (D && D.c) || "#E23A4F",
          seal: SEAL[id] || "porta",
          D: D,
        });
      });
      if (slides.length > first) groups.push({ ci: ci, n: name, from: first, k: slides.length - first, el: cat });
    });
    if (!slides.length) return;
    function two(n) {
      return (n < 10 ? "0" : "") + n;
    }
    sl.innerHTML =
      '<div class="lun-sl-bar"><div class="lun-sl-chips" role="toolbar" aria-label="Zone della citt&agrave;">' +
      groups
        .map(function (g) {
          return '<button type="button" data-g="' + g.ci + '">' + esc(g.n) + "<em>" + g.k + "</em></button>";
        })
        .join("") +
      '</div><div class="lun-sl-nav"><span class="lun-sl-pos"><b>01</b> / ' + two(slides.length) + '</span><button type="button" data-d="-1" aria-label="Indietro"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-d="1" aria-label="Avanti"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>' +
      '<div class="lun-sl-track" tabindex="0" role="region" aria-label="I quartieri dove si gioca">' +
      slides
        .map(function (x, i) {
          var D = x.D;
          return (
            '<article class="lun-sl' + (x.on ? " is-new" : "") + '" data-g="' + x.ci + '" style="--gc:' + x.c + ";--i:" + i + '">' +
            '<a class="lun-sl-a" href="' + esc(x.h) + '">' +
            '<span class="lun-sl-img"' + (x.img ? ' style="background-image:url(' + esc(x.img) + ')"' : "") + "></span>" +
            '<span class="lun-sl-gem" aria-hidden="true"></span>' +
            '<span class="lun-sl-top"><span class="lun-sl-no">' + two(i + 1) + '</span><span class="lun-sl-cat">' + esc(x.cat) + "</span>" + (x.on ? '<em class="lun-sl-new">Nuovo</em>' : "") + "</span>" +
            '<span class="lun-sl-body">' +
            '<span class="lun-sl-seal" aria-hidden="true">' + R(x.seal) + "</span>" +
            (D ? '<span class="lun-sl-k">' + esc(D.k) + "</span>" : "") +
            '<b class="lun-sl-t">' + esc(x.n) + "</b>" +
            (x.d ? '<span class="lun-sl-d">' + esc(x.d) + "</span>" : "") +
            '<span class="lun-sl-meta"><i><b>' + x.t + "</b> " + (x.t === 1 ? "giocata" : "giocate") + "</i><i><b>" + x.r + "</b> " + (x.r === 1 ? "risposta" : "risposte") + "</i>" + (D ? "<i>" + risk(D.r) + "</i>" : "") + "</span>" +
            '<span class="lun-sl-last">' + (x.lt ? "<small>Ultima giocata</small><b>" + esc(x.lt) + "</b><em>" + esc([x.lu, x.lw].filter(Boolean).join(" · ")) + "</em>" : "<small>Ultima giocata</small><em>Qui tutto tace, per ora: apri tu la prima.</em>") + "</span>" +
            "</span></a>" +
            (D && D.path ? '<button type="button" class="lun-sl-map" data-f="' + x.id + '" title="Mostra sulla mappa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>Sulla mappa</button>' : "") +
            "</article>"
          );
        })
        .join("") +
      '</div><div class="lun-sl-prog" aria-hidden="true"><i></i></div>';
    var qn = q("[data-lun-qn]", w);
    if (qn) qn.textContent = slides.length;
    /* l'elenco del forum: le sezioni di gioco ora vivono qui, il fuori gioco diventa un indice in colonne */
    groups.forEach(function (g) {
      g.el.classList.add("lun-moved");
    });
    var board = q("ul.board");
    if (board) board.classList.add("lun-dir");
    var track = q(".lun-sl-track", sl),
      cards = qa(".lun-sl", sl),
      chips = qa(".lun-sl-chips button", sl),
      pos = q(".lun-sl-pos b", sl),
      bar = q(".lun-sl-prog i", sl);
    function step() {
      return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth;
    }
    function first() {
      return Math.max(0, Math.min(cards.length - 1, Math.round(track.scrollLeft / step())));
    }
    function sync() {
      var i = first(),
        g = cards[i] ? attr(cards[i], "data-g") : "";
      pos.textContent = two(i + 1);
      chips.forEach(function (b) {
        b.classList.toggle("is-on", attr(b, "data-g") === g);
      });
      var max = track.scrollWidth - track.clientWidth;
      bar.style.width = (max > 0 ? ((track.scrollLeft + track.clientWidth) / track.scrollWidth) * 100 : 100) + "%";
    }
    function go(i) {
      i = Math.max(0, Math.min(cards.length - 1, i));
      track.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: RM ? "auto" : "smooth" });
    }
    var raf = 0;
    track.addEventListener(
      "scroll",
      function () {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(sync);
      },
      { passive: true },
    );
    sl.addEventListener("click", function (e) {
      var t = e.target;
      var d = t.closest("[data-d]");
      if (d) return go(first() + (+attr(d, "data-d")) * Math.max(1, Math.floor(track.clientWidth / step()) - 1));
      var c = t.closest(".lun-sl-chips button");
      if (c) {
        var g = groups.filter(function (x) {
          return String(x.ci) === attr(c, "data-g");
        })[0];
        if (g) go(g.from);
        return;
      }
      var m = t.closest(".lun-sl-map");
      if (m) {
        view("map");
        var mb = q("[data-lun-map]", w);
        if (mb && mb.lunSelect) mb.lunSelect(attr(m, "data-f"));
      }
    });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        go(first() + (e.key === "ArrowRight" ? 1 : -1));
      }
    });
    /* trascinare con il mouse, come su un telefono */
    var dr = null,
      dragged = false;
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dr = { x: e.clientX, l: track.scrollLeft };
      dragged = false;
    });
    window.addEventListener("pointermove", function (e) {
      if (!dr) return;
      var dx = e.clientX - dr.x;
      if (!dragged && Math.abs(dx) > 6) {
        dragged = true;
        track.classList.add("is-drag");
      }
      if (dragged) track.scrollLeft = dr.l - dx;
    });
    window.addEventListener("pointerup", function () {
      if (!dr) return;
      dr = null;
      if (dragged) {
        track.classList.remove("is-drag");
        go(first());
      }
    });
    track.addEventListener(
      "click",
      function (e) {
        if (dragged) {
          e.preventDefault();
          e.stopPropagation();
          dragged = false;
        }
      },
      true,
    );
    track.addEventListener("dragstart", function (e) {
      e.preventDefault();
    });
    /* il selettore Mappa / Quartieri (si ricorda la scelta) */
    var seg = qa(".lun-seg [data-view]", w),
      panes = qa("[data-pane]", w);
    var pill = q(".lun-seg-pill", w);
    function view(v) {
      seg.forEach(function (b) {
        var on = attr(b, "data-view") === v;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", String(on));
        if (on && pill && b.offsetWidth) {
          pill.style.setProperty("--pw", b.offsetWidth + "px");
          pill.style.setProperty("--px", b.offsetLeft + "px");
        }
      });
      panes.forEach(function (p) {
        p.hidden = attr(p, "data-pane") !== v;
      });
      w.setAttribute("data-view", v);
      try {
        localStorage.setItem("lun-world", v);
      } catch (e) {}
      if (v === "quartieri") sync();
      else window.dispatchEvent(new Event("resize"));
    }
    seg.forEach(function (b) {
      b.addEventListener("click", function () {
        view(attr(b, "data-view"));
      });
    });
    /* dalla barra laterale (III-VI): apre i quartieri sulla zona giusta */
    w.addEventListener("lun-cat", function (e) {
      var g = groups.filter(function (x) {
        return x.el.id === e.detail;
      })[0];
      view("quartieri");
      if (g) setTimeout(function () {
        go(g.from);
      }, 60);
    });
    var saved = "";
    try {
      saved = localStorage.getItem("lun-world") || "";
    } catch (e) {}
    view(saved === "quartieri" ? "quartieri" : "map");
    sync();
  }

  /* ---------- la testata: Lunathion di notte disegnata in codice. Le torri del Comitium, cupole,
     cipressi e palme, finestre accese, il lungofiume con i lampioni e la Porta del Cuore di quarzo.
     La linea di primaluce attraversa le sette Porte; "Tocca la Porta" la accende tutta.
     Sul cielo: stelle, la luna, e ogni tanto un angelo che passa. ---------- */
  function rnd(seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function () {
      h += 0x6d2b79f5;
      var t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var HERO_GATES = [
    [150, 402, "#A6AEC0", "Porta dei Morti", "Quartiere delle Ossa", "65123577"],
    [372, 372, "#B9C8FF", "Porta del Fiume", "Bosco della Luna", "65123574"],
    [590, 300, "#D4A84F", "Porta degli Angeli", "Il Quartiere Centrale", "65123572"],
    [1008, 382, "#3FD39B", "Porta della Rosa", "Cinque Rose", "65123573"],
    [1214, 396, "#D8CFB8", "Porta dei Mortali", "Prati di Asfodelo", "65123576"],
    [1440, 410, "#FFA04D", "Porta dei Mercanti", "Mercato della Carne", "65123575"],
  ];
  function skyline() {
    var r = rnd("lunathion-15026"),
      W = 1600,
      BASE = 470,
      win = { far: "", mid: "" },
      far = "",
      mid = "",
      deco = "",
      refl = "";
    function windows(x, y, w, h, layer, dens) {
      var cols = Math.max(1, Math.floor((w - 6) / 7)),
        rows = Math.max(1, Math.floor((h - 10) / 9)),
        s = "";
      for (var i = 0; i < cols; i++)
        for (var j = 0; j < rows; j++) {
          if (r() > dens) continue;
          var k = r(),
            cl = k < 0.05 ? "w-r" : k < 0.09 ? "w-c" : k < 0.55 ? "w-g" : "w-d";
          s += '<rect class="' + cl + '" x="' + (x + 4 + i * 7) + '" y="' + (y + 7 + j * 9) + '" width="3" height="4"/>';
        }
      win[layer] += s;
    }
    /* i monti Laconi, lontanissimi */
    var mt = "M0 " + (BASE - 120);
    for (var x = 0; x <= W; x += 80) mt += "L" + x + " " + (BASE - 120 - Math.round(Math.abs(Math.sin(x / 260)) * 60 + r() * 24));
    mt += "L" + W + " " + BASE + "L0 " + BASE + "Z";
    /* lo strato lontano: palazzi alti e le cinque torri del Comitium */
    x = 0;
    while (x < W) {
      var w = 30 + Math.floor(r() * 46),
        h = 70 + Math.floor(r() * 150);
      if (x > 470 && x < 720) {
        x = 720;
        continue;
      }
      far += '<rect x="' + x + '" y="' + (BASE - h) + '" width="' + w + '" height="' + h + '"/>';
      if (r() < 0.35) far += '<rect x="' + (x + w / 2 - 1) + '" y="' + (BASE - h - 18) + '" width="2" height="18"/>';
      windows(x, BASE - h, w, h - 20, "far", 0.16);
      x += w + Math.floor(r() * 10);
    }
    [[500, 34, 250], [546, 38, 300], [592, 44, 360], [644, 38, 290], [690, 30, 230]].forEach(function (T, i) {
      var tx = T[0],
        tw = T[1],
        th = T[2],
        ty = BASE - th;
      far += '<path class="t-com" d="M' + tx + " " + BASE + "V" + (ty + 26) + "L" + (tx + tw / 2) + " " + ty + "L" + (tx + tw) + " " + (ty + 26) + "V" + BASE + 'Z"/>' + '<rect x="' + (tx + tw / 2 - 1) + '" y="' + (ty - 34) + '" width="2" height="34"/>';
      deco += '<circle class="d-beacon" cx="' + (tx + tw / 2) + '" cy="' + (ty - 34) + '" r="2.2" style="--i:' + i + '"/>';
      windows(tx + 2, ty + 30, tw - 4, th - 40, "far", 0.3);
    });
    /* lo strato di mezzo: case, cupole, campanili, gradoni art deco, cipressi e palme */
    x = -10;
    while (x < W) {
      var kind = r(),
        mw = 40 + Math.floor(r() * 70),
        mh = 50 + Math.floor(r() * 110),
        my = BASE - mh;
      if (kind < 0.18) {
        mid += '<rect x="' + x + '" y="' + my + '" width="' + mw + '" height="' + mh + '"/><path d="M' + x + " " + my + "a" + mw / 2 + " " + mw / 2.6 + " 0 0 1 " + mw + ' 0z"/><rect x="' + (x + mw / 2 - 1.5) + '" y="' + (my - mw / 2.6 - 12) + '" width="3" height="12"/>';
      } else if (kind < 0.3) {
        var bw = 16 + Math.floor(r() * 8);
        mid += '<rect x="' + x + '" y="' + (my - 60) + '" width="' + bw + '" height="' + (mh + 60) + '"/><path d="M' + (x - 2) + " " + (my - 60) + "L" + (x + bw / 2) + " " + (my - 92) + "L" + (x + bw + 2) + " " + (my - 60) + 'z"/>';
        mw = bw;
      } else if (kind < 0.55) {
        mid += '<path d="M' + x + " " + BASE + "V" + my + "h" + mw * 0.15 + "v-14h" + mw * 0.15 + "v-12h" + mw * 0.4 + "v12h" + mw * 0.15 + "v14h" + mw * 0.15 + "V" + BASE + 'z"/>';
      } else {
        mid += '<rect x="' + x + '" y="' + my + '" width="' + mw + '" height="' + mh + '"/>';
      }
      windows(x, my, mw, mh - 14, "mid", 0.28);
      if (r() < 0.12) {
        var nc = r() < 0.5 ? "n-r" : "n-c";
        deco += '<rect class="d-neon ' + nc + '" x="' + (x + 6) + '" y="' + (my + 12) + '" width="' + Math.min(40, mw - 12) + '" height="3" rx="1.5"/>';
      }
      x += mw + Math.floor(r() * 6);
      if (r() < 0.45) {
        var px = x + 4;
        if (r() < 0.5) mid += '<path class="t-cyp" d="M' + px + " " + BASE + "c-7-22-6-48 0-70 6 22 7 48 0 70z\"/>";
        else mid += '<path class="t-palm" d="M' + px + " " + BASE + "c1-30 2-50 0-74M" + px + " " + (BASE - 74) + "c-10-2-18 2-24 10M" + px + " " + (BASE - 74) + "c10-3 18 1 24 8M" + px + " " + (BASE - 74) + "c-4-8-12-12-20-12M" + px + " " + (BASE - 74) + 'c5-8 13-11 21-10"/>';
        x += 10;
      }
    }
    /* il lungofiume: parapetto, lampioni e la Porta del Cuore */
    var lamps = "";
    for (var lx = 40; lx < W; lx += 96) {
      lamps += '<path d="M' + lx + " " + BASE + "v-46M" + (lx - 7) + " " + (BASE - 46) + "h14\"/><circle class=\"d-lamp\" cx=\"" + lx + '" cy="' + (BASE - 49) + '" r="3.2"/>';
      refl += '<rect class="r-lamp" x="' + (lx - 2) + '" y="' + (BASE + 6) + '" width="4" height="' + (40 + Math.floor(r() * 40)) + '"/>';
    }
    for (var rx = 0; rx < W; rx += 14) if (r() < 0.25) refl += '<rect class="r-win" x="' + rx + '" y="' + (BASE + 4) + '" width="2" height="' + (10 + Math.floor(r() * 50)) + '"/>';
    var gx = 800,
      gate =
        '<g class="lun-heart" data-lun-gate="1" transform="translate(' + gx + " " + BASE + ')">' +
        '<path class="g-aura" d="M-92 0V-150a92 92 0 0 1 184 0V0"/>' +
        '<path class="g-q" d="M-62 0V-132a62 62 0 0 1 124 0V0h-22V-128a40 40 0 0 0-80 0V0z"/>' +
        '<path class="g-in" d="M-40 0V-128a40 40 0 0 1 80 0V0"/>' +
        '<path class="g-facet" d="M-62-132L-40-128M62-132L40-128M0-194V-168M-44-176l14 14M44-176l-14 14"/>' +
        '<path class="g-gem" d="M0-212l12 12-12 14-12-14z"/>' +
        '<path class="g-step" d="M-86 0h172M-74-8h148"/>' +
        '<rect class="g-hit" x="-92" y="-220" width="184" height="226"/></g>';
    /* la linea di primaluce: attraversa le Porte da ovest a est, passando per il Cuore */
    var LP = HERO_GATES.slice(0, 3).concat([[800, 330, "#E23A4F"]]).concat(HERO_GATES.slice(3)),
      ley = "M-20 " + (LP[0][1] + 20);
    LP.forEach(function (p, i) {
      var prev = i ? LP[i - 1] : [-20, LP[0][1] + 20];
      var cx1 = (prev[0] + p[0]) / 2;
      ley += "C" + cx1 + " " + prev[1] + " " + cx1 + " " + p[1] + " " + p[0] + " " + p[1];
    });
    ley += "C" + (1440 + 100) + " 410 1560 420 1620 430";
    var gems = HERO_GATES.map(function (g, i) {
      return '<g class="h-gate" style="--gc:' + g[2] + ";--i:" + i + '" transform="translate(' + g[0] + " " + g[1] + ')"><circle class="h-gate-a" r="14"/><path d="M-5 7V0a5 5 0 0 1 10 0v7"/><circle class="h-gate-g" cy="-7" r="2.2"/><title>' + g[3] + " · " + g[4] + "</title></g>";
    }).join("");
    return (
      '<svg class="lun-sky-l is-mt" viewBox="0 0 ' + W + ' 560" preserveAspectRatio="xMidYMax slice"><path d="' + mt + '"/></svg>' +
      '<svg class="lun-sky-l is-far" viewBox="0 0 ' + W + ' 560" preserveAspectRatio="xMidYMax slice"><g class="l-b">' + far + '</g><g class="l-w">' + win.far + "</g></svg>" +
      '<svg class="lun-sky-l is-mid" viewBox="0 0 ' + W + ' 560" preserveAspectRatio="xMidYMax slice"><g class="l-b">' + mid + '</g><g class="l-w">' + win.mid + "</g>" + deco + "</svg>" +
      '<svg class="lun-sky-l is-near" viewBox="0 0 ' + W + ' 560" preserveAspectRatio="xMidYMax slice">' +
      '<defs><linearGradient id="lun-rv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#272122"/><stop offset="1" stop-color="#080707"/></linearGradient></defs>' +
      '<rect class="n-river" x="0" y="' + BASE + '" width="' + W + '" height="90" fill="url(#lun-rv)"/><g class="n-refl">' + refl + "</g>" +
      '<path class="n-rip" d="M0 ' + (BASE + 22) + "h" + W + "M0 " + (BASE + 44) + "h" + W + "M0 " + (BASE + 70) + "h" + W + '"/>' +
      '<path class="n-wall" d="M0 ' + BASE + "H" + W + "M0 " + (BASE - 6) + "H" + W + '"/><g class="n-lamps">' + lamps + "</g>" +
      '<path class="n-ley" d="' + ley + '"/><path class="n-ley is-run" d="' + ley + '" pathLength="1"/>' + gems +
      "</svg>"
    );
  }
  var WHISPER = [
    "La Porta ha ascoltato.",
    "Il quarzo trattiene la tua luce, e la passa alle altre sei.",
    "Da qualche parte, oltre il fiume, qualcuno ha sentito.",
    "La gemma del Cuore si scalda sotto la tua mano.",
    "Un turista ti fotografa. Le telecamere del Comitium anche.",
    "Per un istante, tutte e sette le Porte si accendono insieme.",
    "Il desiderio è partito. La risposta arriverà quando vorrà.",
  ];
  /* la Porta del Cuore come cornice della testata: un arco di quarzo disegnato sulle misure vere,
     con le sette gemme delle Porte sulla ghiera e il rubino del Cuore in chiave di volta */
  var ARCH_GEMS = [
    ["#A6AEC0", "Porta dei Morti"],
    ["#B9C8FF", "Porta del Fiume"],
    ["#D4A84F", "Porta degli Angeli"],
    ["#3FD39B", "Porta della Rosa"],
    ["#D8CFB8", "Porta dei Mortali"],
    ["#FFA04D", "Porta dei Mercanti"],
  ];
  function archSvg(h) {
    var r = h.getBoundingClientRect(),
      W = Math.round(r.width),
      H = Math.round(r.height),
      hud = q(".lun-hud", h),
      base = H - (hud ? hud.offsetHeight : 62),
      top = W < 700 ? 70 : 82,
      half = Math.round(Math.max(Math.min(W * 0.37, 640), Math.min(W * 0.46, 330))),
      ax = W / 2,
      band = Math.round(Math.max(16, Math.min(30, half * 0.05))),
      ry = Math.round(Math.min(half * 0.78, (base - top) * 0.62)),
      sp = top + ry,
      f = function (v) {
        return Math.round(v * 10) / 10;
      };
    function crown(hw, rr, sweep) {
      return "A" + f(hw) + " " + f(rr) + " 0 0 " + sweep + " ";
    }
    var outer = "M" + f(ax - half) + " " + base + "V" + sp + crown(half, ry, 1) + f(ax + half) + " " + sp + "V" + base,
      bandP = outer + "H" + f(ax + half - band) + "V" + sp + crown(half - band, ry - band, 0) + f(ax - half + band) + " " + sp + "V" + base + "Z",
      mid = "M" + f(ax - half + band / 2) + " " + base + "V" + sp + crown(half - band / 2, ry - band / 2, 1) + f(ax + half - band / 2) + " " + sp + "V" + base,
      vous = "",
      facet = "";
    for (var a = 6; a < 180; a += 6) {
      var t = (a * Math.PI) / 180,
        c = Math.cos(t),
        s = Math.sin(t);
      vous += "M" + f(ax + half * c) + " " + f(sp - ry * s) + "L" + f(ax + (half - band) * c) + " " + f(sp - (ry - band) * s);
      if (a % 12 === 0) facet += "M" + f(ax + (half - band * 0.15) * c) + " " + f(sp - (ry - band * 0.15) * s) + "L" + f(ax + (half - band * 0.6) * Math.cos(t + 0.05)) + " " + f(sp - (ry - band * 0.6) * Math.sin(t + 0.05));
    }
    for (var y = sp + 46; y < base - 10; y += 46) vous += "M" + f(ax - half) + " " + f(y) + "h" + band + "M" + f(ax + half - band) + " " + f(y) + "h" + band;
    var gems = ARCH_GEMS.map(function (g, i) {
      var ang = [162, 138, 114, 66, 42, 18][i],
        t = (ang * Math.PI) / 180,
        gx = ax + (half - band / 2) * Math.cos(t),
        gy = sp - (ry - band / 2) * Math.sin(t),
        k = Math.max(5, band * 0.26);
      return '<path class="a-gem" style="--gc:' + g[0] + ";--i:" + (i < 3 ? i : i + 1) + '" d="M' + f(gx) + " " + f(gy - k) + "l" + f(k * 0.8) + " " + f(k) + "l" + f(-k * 0.8) + " " + f(k) + "l" + f(-k * 0.8) + " " + f(-k) + 'z"><title>' + g[1] + "</title></path>";
    }).join("");
    var K = Math.max(11, band * 0.62),
      ky = top + band / 2;
    h.style.setProperty("--tip-y", Math.round(top + band + 18) + "px");
    h.style.setProperty("--c-top", Math.round(top + Math.max(80, ry * 0.36)) + "px");
    h.style.setProperty("--c-w", Math.round(Math.min((half - band) * 2 - 60, 780)) + "px");
    return (
      '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" aria-hidden="true">' +
      '<defs><linearGradient id="lun-a-q" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6eeea" stop-opacity=".22"/><stop offset=".45" stop-color="#e8364a" stop-opacity=".16"/><stop offset=".7" stop-color="#f6eeea" stop-opacity=".2"/><stop offset="1" stop-color="#9e1426" stop-opacity=".2"/></linearGradient>' +
      '<linearGradient id="lun-a-q2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".5" stop-color="#ef2539" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient>' +
      '<linearGradient id="lun-a-q3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".5" stop-color="#ff6b7a" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></linearGradient>' +
      '<radialGradient id="lun-a-veil" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs>' +
      '<path class="a-shade" fill-rule="evenodd" d="M0 0H' + W + "V" + H + "H0Z" + outer + 'Z"/>' +
      '<path class="a-veil" fill-rule="evenodd" d="M0 0H' + W + "V" + H + "H0Z" + outer + 'Z"/>' +
      '<path class="a-step" d="M' + f(ax - half - 40) + " " + (base - 1) + "H" + f(ax + half + 40) + "M" + f(ax - half - 20) + " " + (base - 7) + "H" + f(ax + half + 20) + '"/>' +
      '<path class="a-band" fill-rule="evenodd" d="' + bandP + '"/>' +
      '<path class="a-vous" d="' + vous + '"/><path class="a-facet" d="' + facet + '"/>' +
      '<path class="a-edge" d="' + "M" + f(ax - half - 9) + " " + base + "V" + sp + crown(half + 9, ry + 9, 1) + f(ax + half + 9) + " " + sp + "V" + base + '"/>' +
      '<path class="a-run" d="' + mid + '" pathLength="1"/>' + gems +
      '<path class="a-key" d="M' + f(ax) + " " + f(ky - K) + "l" + f(K * 0.78) + " " + f(K) + "l" + f(-K * 0.78) + " " + f(K * 1.15) + "l" + f(-K * 0.78) + " " + f(-K * 1.15) + 'z"/>' +
      '<path class="a-hit" fill-rule="evenodd" d="' + bandP + '"/><circle class="a-hit" cx="' + f(ax) + '" cy="' + f(ky) + '" r="' + f(K * 2.2) + '"/>' +
      "</svg>"
    );
  }
  function hero() {
    var h = q("[data-lun-hero]");
    if (!h || h.getAttribute("data-on")) return;
    h.setAttribute("data-on", "1");
    /* a tutta larghezza: la testata esce dalla colonna e prende la finestra intera */
    var root = d.documentElement;
    function vw() {
      root.style.setProperty("--lun-vw", root.clientWidth + "px");
    }
    vw();
    var city = q("[data-lun-city]", h);
    if (city) city.innerHTML = skyline();
    var archBox = q("[data-lun-arch]", h),
      archT = 0;
    function drawArch() {
      if (archBox) archBox.innerHTML = archSvg(h);
    }
    drawArch();
    window.addEventListener(
      "resize",
      function () {
        clearTimeout(archT);
        archT = setTimeout(function () {
          vw();
          drawArch();
        }, 120);
      },
      { passive: true },
    );
    var layers = qa(".lun-sky-l", h),
      gate = archBox,
      tip = q(".lun-gate-tip", h),
      btn = q("[data-lun-touch]", h),
      out = btn ? q("small", btn) : null,
      tx = 0,
      x = 0,
      user = 0,
      t0 = performance.now();
    /* la Porta: al passaggio dice il suo nome */
    if (gate && tip) {
      gate.addEventListener("mouseover", function (e) {
        if (!e.target.closest || !e.target.closest(".a-hit")) return;
        tip.classList.add("on");
        gate.classList.add("is-hover");
      });
      gate.addEventListener("mouseout", function (e) {
        if (!e.target.closest || !e.target.closest(".a-hit")) return;
        tip.classList.remove("on");
        gate.classList.remove("is-hover");
      });
      gate.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest(".a-hit")) touch();
      });
    }
    var n = 0;
    try {
      n = +localStorage.getItem("lun-touch") || 0;
    } catch (e) {}
    function touch() {
      if (h.classList.contains("is-touch")) return;
      n++;
      try {
        localStorage.setItem("lun-touch", String(n));
      } catch (e) {}
      h.classList.add("is-touch");
      if (out) out.textContent = WHISPER[Math.floor(Math.random() * WHISPER.length)] + (n > 1 ? " (" + n + " volte, finora)" : "");
      burst = 1;
      setTimeout(function () {
        h.classList.remove("is-touch");
      }, RM ? 400 : 3600);
    }
    if (btn) btn.addEventListener("click", touch);
    h.addEventListener(
      "pointermove",
      function (e) {
        if (e.pointerType === "touch") return;
        var rr = h.getBoundingClientRect();
        tx = (e.clientX - rr.left) / rr.width - 0.5;
        user = performance.now();
        trail(e.clientX - rr.left, e.clientY - rr.top);
      },
      { passive: true },
    );
    /* il cielo e la luce: stelle, angeli di passaggio, primaluce che sale dalla citta' e la scia del cursore */
    var cv = q(".lun-motes", h),
      ctx = cv ? cv.getContext("2d") : null,
      W = 0,
      Hh = 0,
      dpr = Math.min(2, window.devicePixelRatio || 1),
      S = [],
      P = [],
      T = [],
      A = null,
      burst = 0;
    function size() {
      if (!cv) return;
      var rr = h.getBoundingClientRect();
      W = rr.width;
      Hh = rr.height;
      cv.width = W * dpr;
      cv.height = Hh * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function trail(px, py) {
      if (RM || !ctx) return;
      T.push({ x: px, y: py, a: 1 });
      if (T.length > 36) T.shift();
    }
    if (ctx) {
      size();
      window.addEventListener("resize", size, { passive: true });
      var sr = rnd("stelle");
      for (var i = 0; i < 130; i++) S.push({ x: sr(), y: sr() * 0.55, s: 0.3 + sr() * 1.1, w: sr() * 6.28 });
      for (var j = 0; j < 60; j++) P.push({ x: Math.random(), y: 0.55 + Math.random() * 0.45, v: 0.0004 + Math.random() * 0.001, s: 0.6 + Math.random() * 1.6, w: Math.random() * 6.28, c: Math.random() });
    }
    function angel(now) {
      if (A || RM || Math.random() > 0.004) return;
      var dir = Math.random() < 0.5 ? 1 : -1;
      A = { x: dir > 0 ? -0.05 : 1.05, y: 0.12 + Math.random() * 0.22, v: dir * (0.0009 + Math.random() * 0.0007), s: 5 + Math.random() * 5, t: now };
    }
    function loop(now) {
      if (!RM) {
        if (now - user > 3000) tx = Math.sin((now - t0) / 7000) * 0.25;
        x += (tx - x) * 0.05;
        layers.forEach(function (l, i) {
          l.style.transform = "translate3d(" + (-x * [6, 14, 26, 40][i] || 0).toFixed(2) + "px,0,0)";
        });
      }
      if (ctx && !RM && h.getBoundingClientRect().bottom > 0) {
        ctx.clearRect(0, 0, W, Hh);
        S.forEach(function (s) {
          s.w += 0.02;
          ctx.fillStyle = "rgba(246,242,239," + (0.25 + 0.35 * Math.abs(Math.sin(s.w))) * s.s + ")";
          ctx.fillRect(s.x * W, s.y * Hh, s.s, s.s);
        });
        angel(now);
        if (A) {
          A.x += A.v;
          var ax = A.x * W,
            ay = A.y * Hh + Math.sin((now - A.t) / 400) * 3,
            fl = Math.sin((now - A.t) / 160) * 0.6;
          ctx.strokeStyle = "rgba(235,225,220,.55)";
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(ax - A.s * 1.6, ay - A.s * fl);
          ctx.quadraticCurveTo(ax - A.s * 0.6, ay - A.s * 0.2, ax, ay);
          ctx.quadraticCurveTo(ax + A.s * 0.6, ay - A.s * 0.2, ax + A.s * 1.6, ay - A.s * fl);
          ctx.stroke();
          if (A.x < -0.08 || A.x > 1.08) A = null;
        }
        var boost = burst ? 3 : 1;
        if (burst) burst = Math.max(0, burst - 0.006);
        P.forEach(function (p) {
          p.w += 0.012;
          p.y -= p.v * boost;
          if (p.y < 0.3) {
            p.y = 0.98;
            p.x = Math.random();
          }
          var px = (p.x + Math.sin(p.w) * 0.008) * W,
            py = p.y * Hh,
            al = Math.min(1, (p.y - 0.3) * 3) * (0.35 + 0.3 * Math.sin(p.w * 3));
          ctx.beginPath();
          ctx.fillStyle = p.c < 0.7 ? "rgba(221,204,194," + al + ")" : p.c < 0.85 ? "rgba(170,232,255," + al + ")" : "rgba(241,68,86," + al + ")";
          ctx.arc(px, py, p.s * (burst ? 1.4 : 1), 0, 6.283);
          ctx.fill();
        });
        if (T.length > 1) {
          ctx.lineCap = "round";
          for (var k = 1; k < T.length; k++) {
            var a = T[k - 1],
              b = T[k];
            b.a *= 0.93;
            ctx.strokeStyle = "rgba(228,215,207," + b.a * 0.75 + ")";
            ctx.shadowColor = "rgba(239,37,57,.9)";
            ctx.shadowBlur = 12;
            ctx.lineWidth = 1.5 * b.a + 0.2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
          T = T.filter(function (p) {
            return p.a > 0.04;
          });
        }
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
  /* le scorciatoie sotto la testata (il calendario si apre dalla clessidra della barra) */
  function quick() {
    qa("[data-lun-cal]").forEach(function (a) {
      if (a.getAttribute("data-on")) return;
      a.setAttribute("data-on", "1");
      a.addEventListener("click", function (e) {
        var b = q(".wg-topbar .al-tt-btn");
        if (!b) return;
        e.preventDefault();
        b.click();
      });
    });
  }

  /* =====================================================================
     IL CODICE: le discussioni della sezione Il Codice si scrivono in BBCode semplice
     e la skin le impagina. Regole di scrittura:
     - una riga tutta in grassetto = un capitolo (finisce nell'indice);
     - una riga tutta in corsivo e breve = un sottotitolo;
     - righe che iniziano con "- " = elenco; con "Nome: testo" diventano voci;
     - "Nota:", "Attenzione:", "Esempio:", "Consiglio:", "Importante:", "In breve:" a inizio riga = riquadri;
     - [tabella: dadi], [tabella: azioni], [tabella: vocazioni], [tabella: talenti], [tabella: rune],
       [tabella: retaggi] = tabelle automatiche;
     - un blocco [code] diventa un modello con il tasto Copia.
     ===================================================================== */
  var MANUAL = [
    ["81312427", "Benvenuti a Lunathion", "La città, la Repubblica e il 15026"],
    ["81312425", "I quartieri e le Porte", "Sette quartieri, sette Porte, un fiume"],
    ["81312424", "Popoli e Case", "Specie, Case, Drop e Natura"],
    ["81312421", "Regolamento", "Come si gioca insieme"],
    ["81312419", "Forgiati nella Primaluce", "Dadi, azioni, vocazioni, talenti"],
    ["81312418", "La scheda", "Come si scrive, con il modello"],
  ];
  var VOC_ACT = { legionario: ["Combattere", "Comandare"], ausiliario: ["Combattere", "Scrutare"], investigatore: ["Studiare", "Scrutare"], antiquario: ["Studiare", "Persuadere"], guaritore: ["Incanalare", "Legare"], contrabbandiere: ["Ingannare", "Muoversi"], mistico: ["Incanalare", "Studiare"], ribelle: ["Ingannare", "Congegnare"] };
  var TU_M = { sempre: "Sempre attivo", incarico: "1 volta per incarico", scena: "1 volta per scena", resistere: "Per resistere", "tra gli incarichi": "Tra gli incarichi" };
  var RETAGGI = [
    ["umano", "Umani", "Tenacia", "Andare oltre i propri limiti con la sola testardaggine: un dado in più, un’azione in più. A 4 il corpo cede."],
    ["mezzosangue", "Mezzosangue", "Sangue misto", "Il potere del genitore Vanir si sveglia a strappi. A 4 sfugge al controllo, davanti a tutti."],
    ["fae", "Fae", "Furia", "Fuoco, ombra, luce: la magia dei Fae oltre il normale. A 4 trabocca e ferisce chi ti sta vicino."],
    ["angelo", "Angeli", "Tempesta", "Ali più veloci, colpi più forti, a volte il fulmine. A 4 la tempesta sceglie da sola dove cadere."],
    ["mutaforma", "Mutaforma", "Bestia", "Sensi, forza, la trasformazione. A 4 l’animale prende il sopravvento."],
    ["strega", "Streghe", "Bilancio", "Incantesimi più grandi di te. A 4 il prezzo arriva tutto insieme."],
    ["mer", "Mer", "Marea", "La forza dell’acqua, anche fuori dall’acqua. A 4 devi tornare al fiume, subito."],
    ["ninfa", "Ninfe", "Radici", "Il potere del tuo luogo, lontano dal tuo luogo. A 4 devi tornarci."],
    ["spiritello", "Spiritelli", "Scintilla", "L’elemento di cui sei fatto, più forte. A 4 divampi, o ti spegni."],
    ["vampyr", "Vampyr", "Fame", "Velocità, forza e fascino oltre il vivente. A 4 risponde la sete al posto tuo."],
    ["daemonaki", "Daemonaki", "Abisso", "Quello che Hel ti ha lasciato nel sangue. A 4 Hel ti chiama per nome."],
  ];
  function mWidget(k) {
    var GODS = window.OLF_GODS || [],
      GLY = window.OLF_GLYPH || function () {
        return "";
      };
    if (k === "azioni")
      return (
        '<div class="lun-mw lun-mw-act">' +
        (window.LUN_ATTR || [])
          .map(function (A, i) {
            return (
              '<section style="--i:' + i + '"><header><b>' + esc(A[1]) + "</b><small>" + esc(A[2]) + "</small></header><ul>" +
              A[3]
                .map(function (x) {
                  return "<li><b>" + esc(x[2]) + "</b><span>" + esc(x[3]) + "</span></li>";
                })
                .join("") +
              "</ul></section>"
            );
          })
          .join("") +
        "</div>"
      );
    if (k === "vocazioni" || k === "archetipi")
      return (
        '<div class="lun-mw lun-mw-voc">' +
        GODS.map(function (g) {
          var a = VOC_ACT[g.k] || [];
          return (
            '<article style="--tc:' + g.c + '"><span class="fc-tal-g">' + GLY(g) + "</span><div><h4>" + esc(g.name) + "</h4><p>" + esc(g.land.split(":").slice(1).join(":").trim() || g.land) + "</p>" +
            (a.length ? '<p class="lun-mw-pts"><i>' + esc(a[0]) + " 2</i><i>" + esc(a[1]) + " 1</i></p>" : "") + "</div></article>"
          );
        }).join("") +
        "</div>"
      );
    if (k === "talenti") {
      var T = window.LUN_TALENTI || {};
      return (
        '<div class="lun-mw lun-mw-tal"><div class="lun-mw-tabs" role="tablist">' +
        GODS.map(function (g, i) {
          return '<button type="button" role="tab" data-t="' + g.k + '" style="--tc:' + g.c + '" aria-selected="' + (i === 0) + '"><span class="fc-tal-g">' + GLY(g) + "</span>" + esc(g.name) + "</button>";
        }).join("") +
        "</div>" +
        GODS.map(function (g, i) {
          return (
            '<div class="fc-tals" data-p="' + g.k + '"' + (i ? " hidden" : "") + ">" +
            (T[g.k] || [])
              .map(function (t, j) {
                return '<article class="fc-tal" style="--tc:' + g.c + ";--i:" + j + '"><span class="fc-tal-g">' + GLY(g) + '</span><div><p class="fc-tal-k">' + esc(g.name + " · " + (TU_M[t[1]] || t[1])) + "</p><h4>" + esc(t[0]) + "</h4><p>" + esc(t[2]) + "</p></div></article>";
              })
              .join("") +
            "</div>"
          );
        }).join("") +
        "</div>"
      );
    }
    if (k === "case") {
      var CS = window.LUN_CASE || [],
        SIGH = { terra: "montagna", cielo: "ali", acque: "fiume", fiamma: "fiamma", nessuna: "mezzaluna" };
      return (
        '<div class="lun-mw lun-mw-case">' +
        CS.map(function (x) {
          var sp = (window.LUN_POPOLI || [])
            .filter(function (p) {
              return p[4] === x[0];
            })
            .map(function (p) {
              return p[1];
            });
          return '<article style="--tc:' + x[3] + '"><span class="lun-mw-cs">' + R(SIGH[x[0]]) + '</span><p class="fc-tal-k">' + (x[0] === "nessuna" ? "Senza stemma" : "Casa di") + "</p><h4>" + esc(x[1]) + "</h4><p>" + esc(sp.join(", ")) + "</p></article>";
        }).join("") +
        "</div>"
      );
    }
    if (k === "rune" || k === "sigilli") {
      var RU = window.LUN_RUNE || {};
      return (
        '<div class="lun-mw lun-mw-rune">' +
        Object.keys(RU)
          .map(function (x, i) {
            return '<figure class="lun-glyph" style="--i:' + i + '">' + R(x) + "<figcaption><b>" + esc(RU[x][0]) + "</b><small>" + esc(RU[x][1]) + "</small></figcaption></figure>";
          })
          .join("") +
        "</div>"
      );
    }
    if (k === "retaggi" || k === "nature")
      return (
        '<div class="lun-mw lun-mw-ret">' +
        RETAGGI.map(function (x) {
          var p = (window.LUN_POPOLI || []).filter(function (y) {
            return y[0] === x[0];
          })[0];
          return '<article style="--tc:' + (p ? p[3] : "#EB1A2F") + '"><p class="fc-tal-k">' + esc(x[1]) + "</p><h4>" + esc(x[2]) + '</h4><span class="lun-mw-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span><p>' + esc(x[3]) + "</p></article>";
        }).join("") +
        "</div>"
      );
    if (k === "dadi")
      return (
        '<div class="lun-mw lun-mw-dice">' +
        [
          ["6 6", "is-crit", "Critico", "Due 6: riesci, con un vantaggio in più."],
          ["6", "is-ok", "Successo pieno", "Riesci, senza conseguenze."],
          ["4 5", "is-mix", "Con un prezzo", "Riesci, ma qualcosa costa: una ferita, un rumore, una telecamera che ti riprende."],
          ["1 2 3", "is-ko", "Va storto", "Non riesci e la situazione peggiora."],
        ]
          .map(function (x) {
            return (
              '<article class="' + x[1] + '"><span class="lun-dice">' +
              x[0]
                .split(" ")
                .map(function (n) {
                  return '<i data-n="' + n + '">' + n + "</i>";
                })
                .join("") +
              "</span><h4>" + x[2] + "</h4><p>" + x[3] + "</p></article>"
            );
          })
          .join("") +
        "</div>"
      );
    return "";
  }
  function manual() {
    if (B.id !== "topic" || !/(^|\s)f65123565(\s|$)/.test(B.className) || q(".lun-man")) return;
    var post = q("#topic .post");
    if (!post) return;
    var host = qa("table.color td", post).sort(function (a, b) {
      return b.textContent.length - a.textContent.length;
    })[0];
    if (!host || host.textContent.trim().length < 40) return;
    var tid = (location.search.match(/[?&]t=(\d+)/) || [])[1] || "",
      idx = -1;
    MANUAL.forEach(function (m, i) {
      if (m[0] === tid) idx = i;
    });
    var title = ((q(".av-thead .mtitle h1") || q(".av-thead .mtitle") || {}).textContent || d.title.split(" - ")[0] || "Il Codice").trim();
    var lines = [],
      cur = [];
    function flush() {
      lines.push({ nodes: cur });
      cur = [];
    }
    Array.prototype.slice.call(host.childNodes).forEach(function (n) {
      if (n.nodeName === "BR") return flush();
      if (n.nodeType === 1 && /^(P|DIV|TABLE|UL|OL|BLOCKQUOTE|H[1-6]|CENTER|HR)$/.test(n.nodeName)) {
        flush();
        lines.push({ block: n });
        return;
      }
      cur.push(n);
    });
    flush();
    function html(nodes) {
      var w = d.createElement("div");
      nodes.forEach(function (n) {
        w.appendChild(n.cloneNode(true));
      });
      return w.innerHTML.trim();
    }
    function only(nodes, tag) {
      var el = nodes.filter(function (n) {
        return !(n.nodeType === 3 && !n.nodeValue.trim());
      });
      return el.length === 1 && el[0].nodeName === tag ? el[0] : null;
    }
    var intro = [],
      secs = [],
      sec = null,
      list = null;
    function put(h) {
      (sec ? sec.body : intro).push(h);
    }
    function endList() {
      if (!list) return;
      var terms = list.every(function (x) {
        return x.t;
      });
      put(
        terms
          ? '<dl class="lun-mdl">' +
              list
                .map(function (x) {
                  return "<div><dt>" + x.t + "</dt><dd>" + x.d + "</dd></div>";
                })
                .join("") +
              "</dl>"
          : '<ul class="lun-mul">' +
              list
                .map(function (x) {
                  return "<li>" + (x.t ? "<b>" + x.t + "</b> " : "") + x.d + "</li>";
                })
                .join("") +
              "</ul>",
      );
      list = null;
    }
    lines.forEach(function (L) {
      if (L.block) {
        endList();
        var bl = L.block;
        if (bl.nodeName === "P" && !sec && bl.textContent.trim()) {
          var ii = q("i", bl);
          if (ii) intro.push('<p class="lun-mlead">' + ii.innerHTML + "</p>");
          return;
        }
        put('<div class="lun-mblock">' + bl.outerHTML + "</div>");
        return;
      }
      var nodes = L.nodes,
        text = nodes
          .map(function (n) {
            return n.textContent;
          })
          .join("")
          .trim();
      if (!text && !nodes.some(function (n) { return n.nodeName === "IMG"; })) return endList();
      var b = only(nodes, "B"),
        it = only(nodes, "I");
      var tb = text.match(/^\[\s*tabella\s*:\s*(azioni|vocazioni|archetipi|talenti|dadi|rune|sigilli|retaggi|nature|case)\s*\]$/i);
      if (tb) {
        endList();
        put(mWidget(tb[1].toLowerCase()));
        return;
      }
      if (b && text.length < 90) {
        endList();
        sec = { t: b.innerHTML, body: [] };
        secs.push(sec);
        return;
      }
      if (it && text.length < 70) {
        endList();
        put('<h3 class="lun-mh3">' + it.innerHTML + "</h3>");
        return;
      }
      var h = html(nodes);
      if (/^-\s/.test(text)) {
        h = h.replace(/^(\s|&nbsp;)*-\s*/, "");
        var t = "",
          dd = h,
          mb = h.match(/^<b>([\s\S]*?)<\/b>\s*:?\s*/);
        if (mb) {
          t = mb[1];
          dd = h.slice(mb[0].length);
        } else {
          var k = h.indexOf(": ");
          if (k > 0 && k < 60 && h.slice(0, k).indexOf("<") < 0) {
            t = h.slice(0, k);
            dd = h.slice(k + 2);
          }
        }
        (list = list || []).push({ t: t, d: dd });
        return;
      }
      endList();
      var co = text.match(/^(Nota|Attenzione|Esempio|Consiglio|Importante|In breve)\s*:/i);
      if (co) {
        var kind = co[1].toLowerCase().replace(/\s+/g, "-");
        put('<aside class="lun-mco is-' + kind + '"><b>' + esc(co[1]) + "</b><p>" + h.replace(new RegExp("^(<[^>]+>)*\\s*" + co[1] + "\\s*:\\s*(</[^>]+>)?", "i"), "") + "</p></aside>");
        return;
      }
      if (!sec && !intro.length && it) {
        intro.push('<p class="lun-mlead">' + it.innerHTML + "</p>");
        return;
      }
      put(sec ? "<p>" + h + "</p>" : '<p class="lun-mlead">' + h + "</p>");
    });
    endList();
    if (!secs.length) return;
    var words = host.textContent.split(/\s+/).length,
      mins = Math.max(1, Math.round(words / 200));
    var ROM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];
    function rom(i) {
      return ROM[i] || String(i + 1);
    }
    var art = d.createElement("article");
    art.className = "lun-man";
    art.innerHTML =
      '<header class="lun-man-cover"><span class="lun-man-rune" aria-hidden="true">' + R(["mezzaluna", "porta", "stelle", "libro", "primaluce", "occhio"][idx] || "libro") + "</span>" +
      '<p class="lun-man-k"><b>Il Codice</b>' + (idx >= 0 ? "<span>libro " + rom(idx) + " di " + rom(MANUAL.length - 1) + "</span>" : "") + "<span>" + mins + " min di lettura</span><span>" + secs.length + " capitoli</span></p>" +
      "<h1>" + esc(title) + "</h1>" + intro.join("") +
      '<nav class="lun-man-ch" aria-label="I libri del Codice">' +
      MANUAL.map(function (m, i) {
        return '<a href="/?t=' + m[0] + '"' + (i === idx ? ' aria-current="page" class="on"' : "") + "><b>" + rom(i) + "</b><span>" + esc(m[1]) + "<small>" + esc(m[2]) + "</small></span></a>";
      }).join("") +
      "</nav></header>" +
      '<div class="lun-man-body"><nav class="lun-man-toc" aria-label="In questo libro"><p>In questo libro</p><ol>' +
      secs.map(function (x, i) {
        return '<li><a href="#lun-m' + (i + 1) + '"><b>' + rom(i) + "</b>" + x.t + "</a></li>";
      }).join("") +
      '</ol><span class="lun-man-prog" aria-hidden="true"><i></i></span></nav><div class="lun-man-main">' +
      secs.map(function (x, i) {
        return '<section class="lun-man-sec" id="lun-m' + (i + 1) + '"><h2><span>' + rom(i) + "</span>" + x.t + "</h2>" + x.body.join("") + "</section>";
      }).join("") +
      "</div></div>" +
      (idx >= 0
        ? '<footer class="lun-man-nav">' +
          (idx > 0 ? '<a class="is-prev" href="/?t=' + MANUAL[idx - 1][0] + '"><small>&larr; libro precedente</small><b>' + esc(MANUAL[idx - 1][1]) + "</b></a>" : "<span></span>") +
          (idx < MANUAL.length - 1 ? '<a class="is-next" href="/?t=' + MANUAL[idx + 1][0] + '"><small>libro successivo &rarr;</small><b>' + esc(MANUAL[idx + 1][1]) + "</b></a>" : '<a class="is-next" href="/?f=65123568"><small>pronto? &rarr;</small><b>Scrivi la tua scheda</b></a>') +
          "</footer>"
        : "");
    host.innerHTML = "";
    host.appendChild(art);
    H.classList.add("lun-manual");
    var td = host.closest("table.color");
    td = td ? td.closest("td") : null;
    if (td) td.classList.add("lun-man-td");
    qa(".lun-mblock .code_top", art).forEach(function (top) {
      var code = top.parentNode.querySelector(".code");
      if (!code) return;
      var bt = d.createElement("button");
      bt.type = "button";
      bt.className = "lun-mcopy";
      bt.textContent = "Copia";
      bt.addEventListener("click", function () {
        var txt = code.innerText;
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject())
          .then(function () {
            bt.textContent = "Copiato";
            bt.classList.add("is-ok");
            setTimeout(function () {
              bt.textContent = "Copia";
              bt.classList.remove("is-ok");
            }, 1800);
          })
          .catch(function () {
            var r = d.createRange();
            r.selectNodeContents(code);
            var sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(r);
          });
      });
      top.appendChild(bt);
    });
    art.addEventListener("click", function (e) {
      var b = e.target.closest(".lun-mw-tabs button");
      if (!b) return;
      var w = b.closest(".lun-mw-tal"),
        k = attr(b, "data-t");
      qa(".lun-mw-tabs button", w).forEach(function (x) {
        x.setAttribute("aria-selected", String(x === b));
      });
      qa(".fc-tals", w).forEach(function (p) {
        p.hidden = attr(p, "data-p") !== k;
      });
    });
    /* l'indice segue la lettura, e la barra sotto l'indice dice quanto manca */
    var links = qa(".lun-man-toc a", art),
      prog = q(".lun-man-prog i", art);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (en) {
          en.forEach(function (x) {
            if (!x.isIntersecting) return;
            links.forEach(function (l) {
              l.classList.toggle("on", l.getAttribute("href") === "#" + x.target.id);
            });
          });
        },
        { rootMargin: "-20% 0px -70% 0px" },
      );
      qa(".lun-man-sec", art).forEach(function (x) {
        io.observe(x);
      });
    }
    var main = q(".lun-man-main", art);
    window.addEventListener(
      "scroll",
      function () {
        if (!prog || !main) return;
        var r = main.getBoundingClientRect(),
          p = Math.max(0, Math.min(1, (innerHeight * 0.3 - r.top) / Math.max(1, r.height - innerHeight * 0.4)));
        prog.style.width = Math.round(p * 100) + "%";
      },
      { passive: true },
    );
    /* i link interni scorrono dolcemente */
    art.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#lun-m"]');
      if (!a) return;
      var t = q(a.getAttribute("href"));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", a.getAttribute("href"));
    });
  }


  /* ---------- i tiri, Forgiati nella Primaluce ----------
     [tira 3d Studiare rischiosa]   azione: un d6 per punto, conta il piu' alto
     [tira 0d Combattere disperata] con zero punti si tirano due dadi e conta il piu' basso
     [resisti 2d Terra]             resistenza: lo Sforzo e' 6 meno il dado piu' alto
     [fortuna 2d]  [ingaggio 2d]    fortuna e ingaggio
     [orologio 3/6 Le guardie]      un orologio con 3 spicchi pieni su 6
     Il risultato dipende dal numero del messaggio: e' uguale per tutti e modificare il testo non lo cambia. */
  var ROLL = /\[\s*(?:(tira|resisti|fortuna|ingaggio)\s+(\d)\s*d(?:6)?(?![a-z0-9])([^\]]{0,60})|orologio\s+(\d{1,2})\s*\/\s*(\d{1,2})([^\]]{0,60}))\]/gi;
  function fold2(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  var POS = { controllata: "controllata", rischiosa: "rischiosa", disperata: "disperata" },
    EFF = { nullo: 1, limitato: 1, standard: 1, grande: 1, eccezionale: 1 };
  var HINT = {
    controllata: { mid: "ci riesci, con un piccolo prezzo", ko: "non ci riesci: puoi riprovare in un altro modo" },
    rischiosa: { mid: "ci riesci, ma arriva una conseguenza", ko: "le cose vanno storte" },
    disperata: { mid: "ci riesci, a caro prezzo", ko: "le cose vanno molto male" },
  };
  function roll(m, seed) {
    var kind = m[1].toLowerCase(),
      n = Math.max(0, Math.min(9, +m[2])),
      zero = n === 0,
      k = zero ? 2 : n,
      r = rnd(seed),
      faces = [];
    for (var i = 0; i < k; i++) faces.push(1 + Math.floor(r() * 6));
    var top = zero ? Math.min.apply(null, faces) : Math.max.apply(null, faces),
      keep = faces.indexOf(top);
    var sixes = faces.filter(function (f) {
        return f === 6;
      }).length,
      crit = !zero && sixes >= 2;
    var words = String(m[3] || "").trim().split(/\s+/).filter(Boolean),
      pos = "",
      eff = "",
      lab = [];
    words.forEach(function (w) {
      var f = fold2(w);
      if (POS[f] && !pos) pos = POS[f];
      else if (EFF[f] && !eff) eff = f;
      else lab.push(w);
    });
    var lv = crit ? "crit" : top === 6 ? "ok" : top >= 4 ? "mid" : "ko",
      out = "",
      hint = "";
    if (kind === "resisti") {
      var st = crit ? -1 : 6 - top;
      out = crit ? "Critico: recuperi 1 Sforzo" : st === 0 ? "Resisti senza fatica" : "Resisti: " + st + " Sforzo";
      lv = crit ? "crit" : st <= 1 ? "ok" : st <= 3 ? "mid" : "ko";
    } else if (kind === "ingaggio") {
      out = crit ? "Critico: si parte in vantaggio" : top === 6 ? "Si parte da posizione controllata" : top >= 4 ? "Si parte da posizione rischiosa" : "Si parte da posizione disperata";
    } else if (kind === "fortuna") {
      out = crit ? "Critico: effetto eccezionale" : top === 6 ? "Buono: effetto pieno" : top >= 4 ? "Così così: effetto limitato" : "Male: effetto scarso o nullo";
    } else {
      out = crit ? "Critico" : top === 6 ? "Successo pieno" : top >= 4 ? "Successo con un prezzo" : "Va storto";
      if ((lv === "mid" || lv === "ko") && HINT[pos || "rischiosa"]) hint = HINT[pos || "rischiosa"][lv];
      if (crit) hint = "ci riesci, e meglio del previsto";
    }
    return { kind: kind, n: n, zero: zero, faces: faces, keep: keep, top: top, lv: lv, out: out, hint: hint, pos: pos, eff: eff, what: lab.join(" ") };
  }
  function clockSvg(a, b) {
    b = Math.max(2, Math.min(12, b));
    a = Math.max(0, Math.min(b, a));
    var o = "";
    for (var i = 0; i < b; i++) {
      var a0 = (i / b) * Math.PI * 2 - Math.PI / 2,
        a1 = ((i + 1) / b) * Math.PI * 2 - Math.PI / 2;
      o += '<path class="' + (i < a ? "on" : "") + '" d="M0 0L' + (Math.cos(a0) * 10).toFixed(2) + " " + (Math.sin(a0) * 10).toFixed(2) + "A10 10 0 0 1 " + (Math.cos(a1) * 10).toFixed(2) + " " + (Math.sin(a1) * 10).toFixed(2) + 'Z"/>';
    }
    return '<svg class="lun-clock-svg" viewBox="-11 -11 22 22" aria-hidden="true">' + o + "</svg>";
  }
  var KINDS = { tira: "Azione", resisti: "Resistenza", fortuna: "Fortuna", ingaggio: "Ingaggio" };
  function rolls() {
    if (B.id !== "topic" && B.id !== "send") return;
    qa("li.post").forEach(function (li) {
      if (li.getAttribute("data-lun-dice")) return;
      var pid = String(li.id || "").replace(/[^0-9]/g, "");
      var w = d.createTreeWalker(li, NodeFilter.SHOW_TEXT),
        nodes = [],
        tn0;
      while ((tn0 = w.nextNode())) if (/\[\s*(tira|resisti|fortuna|ingaggio|orologio)\s/i.test(tn0.nodeValue) && !(tn0.parentNode.closest && tn0.parentNode.closest("textarea, pre, .code"))) nodes.push(tn0);
      li.setAttribute("data-lun-dice", "1");
      if (!nodes.length) return;
      var k = 0;
      nodes.forEach(function (tn) {
        var s = tn.nodeValue,
          frag = d.createDocumentFragment(),
          last = 0,
          m;
        ROLL.lastIndex = 0;
        while ((m = ROLL.exec(s))) {
          frag.appendChild(d.createTextNode(s.slice(last, m.index)));
          var span = d.createElement("span");
          if (m[4] != null) {
            var ca = +m[4],
              cb = +m[5];
            span.className = "lun-clock" + (ca >= cb ? " is-full" : "");
            span.title = "Orologio: " + ca + " spicchi su " + cb;
            span.innerHTML = clockSvg(ca, cb) + "<b>" + esc(String(m[6] || "").trim() || "Orologio") + "</b><small>" + Math.min(ca, cb) + "/" + cb + (ca >= cb ? " · pieno" : "") + "</small>";
          } else if (!pid) {
            span.className = "lun-roll is-wait";
            span.innerHTML = '<i class="lun-die">?</i><b>' + esc(m[0].replace(/^\[\s*|\s*\]$/g, "")) + "</b><em>i dadi si tirano quando il messaggio è inviato</em>";
          } else {
            var Rr = roll(m, "lunathion:" + pid + ":" + k++);
            span.className = "lun-roll is-" + Rr.lv + " k-" + Rr.kind;
            span.title = "Tiro legato al messaggio n. " + pid + ": è uguale per tutti e non cambia.";
            span.innerHTML =
              '<span class="lun-dice">' +
              Rr.faces
                .map(function (f, i) {
                  return '<i class="lun-die' + (i === Rr.keep ? " is-keep" : "") + (f === 6 ? " is-six" : "") + '">' + f + "</i>";
                })
                .join("") +
              "</span>" +
              '<span class="lun-roll-t"><small>' + KINDS[Rr.kind] + (Rr.zero ? " · zero dadi" : " · " + Rr.n + "d") + (Rr.pos ? " · " + Rr.pos : "") + (Rr.eff ? " · effetto " + Rr.eff : "") + "</small>" + (Rr.what ? "<u>" + esc(Rr.what) + "</u>" : "") + "<strong>" + esc(Rr.out) + "</strong>" + (Rr.hint ? "<em>" + esc(Rr.hint) + "</em>" : "") + "</span>";
          }
          frag.appendChild(span);
          last = ROLL.lastIndex;
        }
        frag.appendChild(d.createTextNode(s.slice(last)));
        tn.parentNode.replaceChild(frag, tn);
      });
    });
  }

  /* ---------- Prestavolti: la galleria si compone da sola dalle schede ---------- */
  function prestavolti() {
    if (B.id !== "forum" || !/[?&]f=65123569(&|$)/.test(location.search) || q(".ex-pv")) return;
    var host = q(".forum") || q(".mainbg");
    if (!host || !window.OLF_PG) return;
    var box = d.createElement("section");
    box.className = "ex-pv";
    box.innerHTML =
      '<header class="ex-pv-h"><span class="ex-pv-k">L’archivio delle telecamere</span><h2>Volti gi&agrave; registrati</h2><p>Si aggiorna da sola con le schede: il volto di ogni personaggio approvato o in revisione. Prima di prenotare, controlla che il tuo non sia gi&agrave; preso.</p></header><div class="ex-pv-grid"><p class="ex-pv-wait">Il Comitium sfoglia l&rsquo;archivio&hellip;</p></div>';
    host.parentNode.insertBefore(box, host);
    window.OLF_PG.index()
      .then(function (ix) {
        return Promise.all(ix.list.map(window.OLF_PG.sheet));
      })
      .then(function (list) {
        var g = q(".ex-pv-grid", box);
        list = list.filter(function (c) {
          return c && c.nome;
        });
        list.sort(function (a, b) {
          return String(a.pv || a.nome).localeCompare(String(b.pv || b.nome));
        });
        if (!list.length) {
          g.innerHTML = '<p class="ex-pv-wait">Nessun volto registrato, per ora: il primo &egrave; tuo.</p>';
          return;
        }
        g.innerHTML = list
          .map(function (c) {
            var v = vOf(c);
            return (
              '<a class="ex-pv-i' + (c.sheet && c.sheet.ok ? "" : " is-pend") + '" href="/?t=' + esc(c.t) + '" style="--vc:' + esc(v.c || "#EB1A2F") + '"><span class="ex-pv-pic">' +
              (/^https?:/.test(c.ritratto || "") ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<i>" + esc(c.nome.charAt(0)) + "</i>") +
              "</span>" + (c.pv ? "<b>" + esc(c.pv) + "</b><small>" + esc(c.nome) : "<b>" + esc(c.nome) + "</b><small>volto da indicare") + (c.nick ? " &middot; " + esc(c.nick) : "") + "</small>" +
              (c.sheet && c.sheet.ok ? "" : "<em>in revisione</em>") + "</a>"
            );
          })
          .join("");
      })
      .catch(function () {});
  }
  function home() {
    if (FRAMED) return;
    manual();
    prestavolti();
    if (B.id !== "board") return;
    icons();
    hero();
    quick();
    clock();
    sunTimes();
    moon();
    weather();
    levels();
    online();
    census();
    arrivals();
    map();
    world();
  }

  /* ---------- avvio: subito, poi quando il motore ha costruito la pagina ---------- */
  function all() {
    try {
      decorate();
    } catch (e) {}
    try {
      home();
    } catch (e) {}
  }
  all();
  function run(W) {
    W.after = W.after || [];
    W.after.push(all);
  }
  if (window.WG && window.WG.ready) run(window.WG);
  else (window.WG_PLUGINS = window.WG_PLUGINS || []).push(run);
  var tm = 0,
    until = Date.now() + 20000;
  if ("MutationObserver" in window)
    new MutationObserver(function () {
      if (Date.now() > until) return;
      clearTimeout(tm);
      tm = setTimeout(decorate, 180);
    }).observe(B, { childList: true, subtree: true });
  setTimeout(all, 1200);
  setTimeout(all, 3500);
})();

/* =====================================================================
   OLTRE LA FOSCHIA - il Messaggio Iride
   Una finestra arcobaleno che si apre da ogni pagina (la moneta dell'Iride nella
   barra, o Alt+I): "Il Falo'" e' la tagboard del Campo come una chat, "Messaggi
   privati" e' il vero Messenger di ForumFree. Dentro la finestra le pagine si mostrano in versione
   compatta (html.olf-framed).
   ===================================================================== */
(function () {
  "use strict";
  var d = document,
    H = d.documentElement,
    CID = "1086345",
    HOME = "https://lunathionprovegdr.forumfree.it",
    MSG = "https://msg.forumfree.it/?act=Msg&CODE=01&c=" + CID,
    NEW = "https://msg.forumfree.it/?act=Msg&CODE=04&c=" + CID,
    framed = false;
  try {
    framed = window.self !== window.top;
  } catch (e) {
    framed = true;
  }
  var onMsg = /(^|\.)msg\.forumfree\.it$/i.test(location.hostname);
  if (onMsg) H.classList.add("olf-on-msg");

  /* ---------- dentro la finestra ---------- */
  if (framed) {
    H.classList.add("olf-framed");
    if (onMsg) H.classList.add("olf-fr-msg");
    var falo = /[?&]olf=falo(&|$)/.test(location.search);
    if (falo) H.classList.add("olf-fr-falo");
    /* i collegamenti che escono dal Messenger o dal falo' si aprono nella pagina vera */
    d.addEventListener(
      "click",
      function (e) {
        var a = e.target.closest ? e.target.closest("a[href]") : null;
        if (!a) return;
        var raw = a.getAttribute("href") || "";
        if (!raw || raw.charAt(0) === "#" || /^javascript:/i.test(raw) || a.target === "_blank") return;
        var u = a.href;
        if (onMsg && /msg\.forumfree\.it/i.test(u) && /act=Msg/i.test(u)) return;
        a.target = "_top";
      },
      true,
    );
    if (falo) {
      var tries = 0;
      var lift = function () {
        var hub = d.querySelector(".mx-iris") || d.querySelector(".wg-hub");
        if (!hub || !d.body) {
          if (tries++ < 40) setTimeout(lift, 150);
          return;
        }
        if (d.querySelector(".olf-falo-root")) return;
        var root = d.createElement("div");
        root.className = "olf-falo-root";
        d.body.insertBefore(root, d.body.firstChild);
        root.appendChild(hub);
      };
      if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", lift);
      else lift();
    }
    return;
  }

  /* ---------- la finestra, su ogni pagina del forum ---------- */
  var box = null;
  function store(k, v) {
    try {
      if (arguments.length < 2) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }
  function build() {
    if (box) return box;
    box = d.createElement("div");
    box.id = "olf-iris";
    box.className = "olf-iris";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Il telefono");
    box.hidden = true;
    box.innerHTML =
      '<div class="olf-iris-in">' +
      '<div class="olf-iris-bar"><span class="olf-iris-dots"><button type="button" class="olf-iris-x" aria-label="Chiudi"></button><i></i><i></i></span><span class="lun-fire-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M17 3.5a8.5 8.5 0 1 0 3.5 14A7 7 0 0 1 17 3.5z"/></svg></span>' +
      '<span class="olf-iris-tt"><b>Il telefono</b><em>la chat di Lunathion, pettegolezzi compresi</em></span>' +
      "</div>" +
      '<div class="olf-iris-body"><div class="olf-iris-wait"><span class="olf-iris-rb"></span><p>Il telefono si accende&hellip;</p></div>' +
      '<iframe data-p="falo" title="La chat di Lunathion" hidden></iframe></div>' +
      '<div class="olf-iris-foot" data-for="falo"><span>La chat la leggono tutti, forse anche il Comitium: per i segreti ci sono i messaggi privati.</span></div>' +
      "</div>";
    d.body.appendChild(box);
    box.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest(".olf-iris-x")) close();
    });
    box.querySelectorAll("iframe").forEach(function (f) {
      f.addEventListener("load", function () {
        if (!f.hidden) box.classList.add("is-ready");
      });
    });
    return box;
  }
  function load(p, url, force) {
    var f = box.querySelector('iframe[data-p="' + p + '"]');
    if (!f.getAttribute("src") || force) {
      box.classList.remove("is-ready");
      f.setAttribute("src", url);
    }
  }
  function show(p) {
    /* il telefono e' solo la chat: i messaggi privati restano nel loro menu */
    p = "falo";
    build();
    store("olf-iris-p", p);
    box.querySelectorAll(".olf-iris-tabs button").forEach(function (b) {
      var on = b.getAttribute("data-p") === p;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", String(on));
    });
    box.querySelectorAll("iframe").forEach(function (f) {
      f.hidden = f.getAttribute("data-p") !== p;
    });
    box.querySelectorAll(".olf-iris-foot").forEach(function (x) {
      x.hidden = x.getAttribute("data-for") !== p;
    });
    var f = box.querySelector('iframe[data-p="' + p + '"]');
    if (f.getAttribute("src")) box.classList.add("is-ready");
    else load(p, HOME + "/?olf=falo");
  }
  function open(p) {
    build();
    box.hidden = false;
    d.body.classList.add("olf-iris-open");
    show(p || store("olf-iris-p") || "falo");
  }
  function close() {
    if (!box) return;
    box.hidden = true;
    d.body.classList.remove("olf-iris-open");
  }
  function toggle(p) {
    if (box && !box.hidden) close();
    else open(p);
  }
  window.OLF_IRIS = { open: open, close: close, toggle: toggle };
  if (onMsg) return;
  /* la moneta dell'Iride nella barra apre la finestra invece del menu */
  d.addEventListener(
    "click",
    function (e) {
      var a = e.target.closest ? e.target.closest("[data-olf='iris']") : null;
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      toggle(a.getAttribute("data-iris") || "");
    },
    true,
  );
  d.addEventListener("keydown", function (e) {
    if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "i" || e.key === "I" || e.code === "KeyI")) {
      e.preventDefault();
      toggle();
    } else if (e.key === "Escape" && box && !box.hidden) close();
  });
})();

