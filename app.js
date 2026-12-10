"use strict";

/* =====================================================================
   EDIT ME: all the content lives in this block.
   ===================================================================== */
const CONFIG = {
  name: "Naidelyn",

  letter:
    "Dear Naidelyn,\n\n" +
    "Some people find candidates. You find the exact right person in a pile of a thousand profiles, " +
    "and you make it look easy. That is a superpower.\n\n" +
    "You light up a room with your energy, your love for giving gifts and planning fun activities, " +
    "and the way you make everyone feel like family.\n\n" +
    "I hope this season brings you waterfalls, great birria, thrillers on the couch, " +
    "and the best company, at IBM and beyond.\n\n" +
    "With love,\nJour, your Secret Santa",

  admire: [
    { icon: "🎯", title: "Sharp as a sourcer", text: "You find talent nobody else can find. Boolean strings fear you." },
    { icon: "🎁", title: "Born giver", text: "You love giving gifts and organizing activities, and it shows." },
    { icon: "💛", title: "Family first", text: "The way you value time with family and friends is inspiring." },
    { icon: "🧠", title: "Always growing", text: "Psychology, self-help and spirituality: you keep leveling up." },
    { icon: "✨", title: "Great taste", text: "Thrift finds, bags, restaurants. You always spot the gem." }
  ],

  song: {
    title: "DtMF",
    artist: "Bad Bunny",
    why: "Because you saw him live, and because you turn every moment into one worth keeping a thousand photos of.",
    link: "" // optional: paste an https:// link (Spotify, YouTube...)
  },

  booleanString:
    '("Naidelyn" AND (Talent OR Sourcing OR Wizard)) AND (birria OR tacos OR "Caribbean food") ' +
    'AND (thrillers OR suspense) AND "Bad Bunny" NOT "bad vibes"',

  skills: [
    { label: "Finding unicorns", value: 100 },
    { label: "Boolean search black belt", value: 98 },
    { label: "Birria radar", value: 95 },
    { label: "Thrift store instincts", value: 97 },
    { label: "Party planning", value: 99 }
  ],

  perks: [
    "Unlimited second-hand clothes and bag finds",
    "Waterfall views included",
    "Family and friends time: non-negotiable",
    "Open to offers, but only birria-based ones"
  ],

  // Swap any file in the images/ folder for your own photo (keep the same name).
  interests: [
    { image: "images/nature.png", title: "Nature", text: "Waterfalls, fresh air" },
    { image: "images/family.jpg", title: "Family", text: "Afternoons together" },
    { image: "images/sewing.jpg", title: "Sewing", text: "Making it yours" },
    { image: "images/restaurants.jpg", title: "New restaurants", text: "Always exploring" },
    { image: "images/thrillers.jpg", title: "Thrillers", text: "Suspense, please" },
    { image: "images/gym.jpg", title: "Gym", text: "Strong and focused" },
    { image: "images/books.jpg", title: "Books", text: "Psychology, self-help, spirituality" },
    { image: "images/food.jpg", title: "Caribbean food", text: "Flavor from home" },
    { image: "images/birria.jpg", title: "Birria tacos", text: "The hunt for the best ones" },
    { image: "images/bags.jpg", title: "Bags", text: "A true collection" },
    { image: "images/thrift.jpg", title: "Thrift finds", text: "Second-hand gems" },
    { image: "images/activities.jpg", title: "Activities", text: "Organizer of fun" }
  ],

  setlist: [
    { song: "Tití Me Preguntó", note: "Every time someone asks about your weekend plans." },
    { song: "Me Porto Bonito", note: "Your whole performance review, in one line." },
    { song: "Efecto", note: "The effect you have on every hiring manager." },
    { song: "Yo Perreo Sola", note: "Gym playlist, obviously." },
    { song: "DtMF", note: "Because the best moments deserve photos." }
  ],

  // Christmas countdown target
  christmasMonth: 11, // 0-based: 11 = December
  christmasDay: 25
};

/* =====================================================================
   Helpers
   ===================================================================== */
const $ = (id) => document.getElementById(id);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function card(item, extraClass) {
  const c = el("div", "card" + (extraClass ? " " + extraClass : ""));
  if (item.image) {
    const img = el("img");
    img.src = item.image;
    img.alt = "";
    img.loading = "lazy";
    c.appendChild(img);
  } else {
    c.appendChild(el("span", "big", item.icon));
  }
  c.appendChild(el("h4", "", item.title));
  c.appendChild(el("p", "", item.text));
  return c;
}

/* =====================================================================
   Confetti
   ===================================================================== */
const canvas = $("fx");
const ctx = canvas.getContext("2d");
let pieces = [];
let rafId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function burst(count) {
  if (reduceMotion) return;
  const colors = ["#ffd36b", "#e5484d", "#3fb27f", "#6ea8ff", "#ffffff"];
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 16,
      vy: Math.random() * -14 - 4,
      size: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 160 + Math.random() * 60
    });
  }
  if (!rafId) rafId = requestAnimationFrame(tick);
}

function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces = pieces.filter((p) => p.life > 0 && p.y < canvas.height + 20);
  for (const p of pieces) {
    p.vy += 0.35;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life -= 1;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  }
  rafId = pieces.length ? requestAnimationFrame(tick) : null;
  if (!pieces.length) ctx.clearRect(0, 0, canvas.width, canvas.height);
}

/* =====================================================================
   Gift opening
   ===================================================================== */
function openGift() {
  const btn = $("giftBtn");
  btn.classList.add("open");
  burst(180);
  setTimeout(() => {
    $("gift").classList.add("done");
    $("app").hidden = false;
    startLetter();
    observeReveals();
    animateSkills();
  }, 900);
  btn.disabled = true;
}

/* =====================================================================
   Letter typing
   ===================================================================== */
let typingTimer = null;

function startLetter() {
  const target = $("letterText");
  const full = CONFIG.letter;
  if (reduceMotion) {
    target.textContent = full;
    return;
  }
  let i = 0;
  clearInterval(typingTimer);
  typingTimer = setInterval(() => {
    i += 1;
    target.textContent = full.slice(0, i);
    if (i >= full.length) clearInterval(typingTimer);
  }, 28);
}

function skipLetter() {
  clearInterval(typingTimer);
  $("letterText").textContent = CONFIG.letter;
}

/* =====================================================================
   Countdown
   ===================================================================== */
function updateCountdown() {
  const now = new Date();
  let target = new Date(now.getFullYear(), CONFIG.christmasMonth, CONFIG.christmasDay);
  if (now > target) target = new Date(now.getFullYear() + 1, CONFIG.christmasMonth, CONFIG.christmasDay);
  const diff = Math.max(0, target - now);
  $("cdD").textContent = String(Math.floor(diff / 86400000));
  $("cdH").textContent = String(Math.floor((diff / 3600000) % 24));
  $("cdM").textContent = String(Math.floor((diff / 60000) % 60));
  $("cdS").textContent = String(Math.floor((diff / 1000) % 60));
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 19) return "Good afternoon";
  return "Good evening";
}

/* =====================================================================
   Rendering
   ===================================================================== */
function renderStatic() {
  $("greeting").textContent = greeting() + ", " + CONFIG.name;

  const adm = $("admireGrid");
  CONFIG.admire.forEach((a) => adm.appendChild(card(a)));

  $("songTitle").textContent = CONFIG.song.title;
  $("songArtist").textContent = CONFIG.song.artist;
  $("songWhy").textContent = CONFIG.song.why;
  if (/^https:\/\//i.test(CONFIG.song.link)) {
    const a = $("songLink");
    a.href = CONFIG.song.link;
    a.hidden = false;
  }

  $("boolean").textContent = CONFIG.booleanString;

  const skills = $("skills");
  CONFIG.skills.forEach((s) => {
    const row = el("div", "skill");
    const top = el("div", "skill-top");
    top.appendChild(el("span", "", s.label));
    top.appendChild(el("span", "", s.value + "%"));
    const bar = el("div", "bar");
    const fill = el("i");
    fill.dataset.value = String(s.value);
    bar.appendChild(fill);
    row.appendChild(top);
    row.appendChild(bar);
    skills.appendChild(row);
  });

  const perks = $("perks");
  CONFIG.perks.forEach((p) => perks.appendChild(el("li", "", p)));

  const ig = $("interestGrid");
  CONFIG.interests.forEach((i) => ig.appendChild(card(i)));

  const tn = $("teamNames");
  TEAM.forEach((p, i) => {
    if (i) tn.appendChild(document.createTextNode(" · "));
    const a = el("a", "", p.name);
    a.href = "person.html?id=" + encodeURIComponent(p.id);
    tn.appendChild(a);
  });

  const sl = $("setlist");
  CONFIG.setlist.forEach((s) => {
    const li = el("li");
    li.appendChild(el("b", "", s.song));
    li.appendChild(document.createTextNode(": " + s.note));
    sl.appendChild(li);
  });
}

function animateSkills() {
  setTimeout(() => {
    document.querySelectorAll(".bar i").forEach((f) => {
      f.style.width = f.dataset.value + "%";
    });
  }, 400);
}

function observeReveals() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((i) => i.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((i) => io.observe(i));
}

/* =====================================================================
   Tabs
   ===================================================================== */
function initTabs() {
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      tabs.forEach((x) => {
        x.classList.toggle("active", x === t);
        x.setAttribute("aria-selected", String(x === t));
      });
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
      $("panel-" + t.dataset.tab).classList.add("active");
      if (t.dataset.tab === "letter") startLetter();
    });
  });
}

/* =====================================================================
   Init
   ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderStatic();
  initTabs();
  updateCountdown();
  setInterval(updateCountdown, 1000);

  $("giftBtn").addEventListener("click", openGift);
  $("letterText").addEventListener("click", skipLetter);
  $("confettiBtn").addEventListener("click", () => burst(160));
});
