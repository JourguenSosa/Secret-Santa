(function () {
"use strict";

/* Team pages: team.html (overview) and person.html?id=... (one page per member). */

const EMOJI = {
  mountains: "⛰️", nature: "🌲", tacos: "🌮", pizza: "🍕", beer: "🍺", coffee: "☕", concert: "🎤",
  saturn: "🪐", pillars: "🌌", chilaquiles: "🍳", sushi: "🍣", grill: "🍖", spooky: "🦇",
  gallopinto: "🍚", soccer: "⚽", badminton: "🏸", books: "📚", history: "📜", poetry: "✒️",
  garden: "🌷", watercolor: "🎨", embroidery: "🧵", beads: "📿", chocolate: "🍫", fantasy: "🐉",
  redpanda: "🐼", drpepper: "🥤", hawaiian: "🍍", boardgames: "🎲", running: "🏃", camera: "📷",
  aerial: "🤸", hiking: "🥾", costarica: "🇨🇷", languages: "🗣️", shawarma: "🌯", family: "👨‍👩‍👧",
  cookies: "🍪", sunset: "🌅", movies: "🎬", instantcamera: "📸", gym: "🏋️", treadmill: "🏃",
  mtbike: "🚵", programming: "💻", videogames: "🎮", dachshund: "🐕", aurora: "🌌",
  headphones: "🎧", universe: "✨", ocean: "🌊", fractal: "🌀", pinkflowers: "🌸", romance: "💌",
  travel: "🧳", plants: "🪴", woods: "🌳", sunrise: "🌄", anime: "📺", beach: "🏖️",
  kitchengarden: "🥕", roadtrip: "🚗", lego: "🧱", cultures: "🌍", dance: "💃", lotr: "💍",
  wine: "🍷", mimosa: "🥂", stadium: "🏟️", traveling: "✈️", bowling: "🎳", pool: "🎱", explore: "🧭",
  gym2: "🏋️", organizedhome: "🏠", greenery: "🌿", guitar: "🎸", harrystyles: "🎤"
};

const $ = (id) => document.getElementById(id);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function themeFor(person) {
  return "theme-" + (person.gender === "m" ? "m" : "f");
}

// Each person's photo lives in images/team photos/ (see "photo" in team-data.js).
// If the photo is missing, the initial letter stays.
const PHOTO_DIR = "images/team photos/";

function avatar(person, size) {
  const a = el("span", "initial " + (size || ""), person.name.charAt(0));
  a.setAttribute("aria-hidden", "true");
  if (person.photo) {
    const img = new Image();
    img.alt = person.name;
    img.onload = () => {
      a.textContent = "";
      a.appendChild(img);
      a.removeAttribute("aria-hidden");
    };
    img.src = PHOTO_DIR + encodeURIComponent(person.photo);
  }
  return a;
}

function interestCard(item) {
  const c = el("div", "card");
  const img = el("img");
  img.src = "images/team/" + item.img + ".jpg";
  img.alt = "";
  img.loading = "lazy";
  img.addEventListener("error", () => {
    const ph = el("div", "ph", EMOJI[item.img] || "🎁");
    ph.setAttribute("aria-hidden", "true");
    img.replaceWith(ph);
  });
  c.appendChild(img);
  c.appendChild(el("h4", "", item.title));
  c.appendChild(el("p", "", item.text));
  return c;
}

function personLink(person) {
  const a = el("a", "person-link " + themeFor(person));
  a.href = "person.html?id=" + encodeURIComponent(person.id);
  a.appendChild(avatar(person));
  const box = el("span", "person-meta");
  box.appendChild(el("strong", "", person.name));
  box.appendChild(el("small", "", person.tagline));
  a.appendChild(box);
  return a;
}

function renderTeam() {
  const manager = TEAM.filter((p) => p.role === "manager");
  const leads = TEAM.filter((p) => p.role === "lead");
  const members = TEAM.filter((p) => p.role === "member");

  const mg = $("managerRow");
  manager.forEach((p) => mg.appendChild(personLink(p)));
  const ld = $("leadsRow");
  leads.forEach((p) => ld.appendChild(personLink(p)));
  const mb = $("membersGrid");
  members.forEach((p) => mb.appendChild(personLink(p)));
}

function renderPerson() {
  const id = new URLSearchParams(window.location.search).get("id");
  const person = TEAM.find((p) => p.id === id);
  if (!person) {
    $("person").hidden = true;
    $("notFound").hidden = false;
    return;
  }
  document.body.classList.add(themeFor(person));
  document.title = person.name + " | Secret Santa";
  $("pAvatar").replaceWith(avatar(person, "xl"));
  $("pName").textContent = person.name;
  $("pTagline").textContent = person.tagline;
  if (person.message) {
    $("pMessage").textContent = person.message;
  } else {
    $("pMessage").closest(".block").hidden = true;
  }
  if (person.interests.length) {
    const grid = $("pInterests");
    person.interests.forEach((i) => grid.appendChild(interestCard(i)));
  } else {
    $("pInterests").closest(".block").hidden = true;
    $("comingSoon").hidden = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "team") renderTeam();
  if (page === "person") renderPerson();
});
})();
