/* Builds the page from data.js. You should not need to edit this file. */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const list = (a) => (a && a.length ? `<ul>${a.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : "");
const certById = (id) => CERTIFICATES.find((c) => c.id === id);
const photoCap = (id) => (GALLERY.find((g) => g.id === id) || {}).cap || "";

function img(kind, id, alt, { small = true, cls = "", eager = false } = {}) {
  /* New images you add need only one file: if no size is listed, the full image is used. */
  const size = SIZES[`${kind}/${id}`];
  return `<img ${cls ? `class="${cls}" ` : ""}src="img/${kind}/${id}${small && size ? "-s" : ""}.jpg"${size ? ` width="${size[0]}" height="${size[1]}"` : ""} alt="${esc(alt)}"${eager ? "" : ' loading="lazy"'}>`;
}
const shot = (id) => `<button type="button" class="shot" data-photo="${id}" aria-label="Enlarge photo: ${esc(photoCap(id))}">${img("photo", id, photoCap(id))}</button>`;
const certLink = (id, label = "View certificate") => `<button type="button" class="textbtn" data-cert="${id}">${label}</button>`;

/* Front page */
$("achievements").tBodies[0].innerHTML = ACHIEVEMENTS.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");

/* Education */
$("edu-list").innerHTML = EDUCATION.map((e) => `
  <article class="row edu">
    <div class="dates">${esc(e.dates)}</div>
    <div><h3>${esc(e.course)}</h3><p class="org">${esc(e.school)}</p><ul>${e.notes.map((n) => `<li>${esc(n.text || n)}${n.cert ? ` <button type="button" class="textbtn inline" data-cert="${n.cert}" aria-label="View certificate: ${esc(n.text)}">View certificate</button>` : ""}</li>`).join("")}</ul></div>
    <div class="result">${esc(e.result)}</div>
  </article>`).join("");

/* Experience */
const expRow = (e) => `
  <article class="row">
    <div class="dates">${esc(e.dates)}</div>
    <div><h3>${esc(e.role)}</h3><p class="org">${esc(e.org)}</p>
      ${e.summary ? `<p class="muted">${esc(e.summary)}</p>` : ""}${list(e.points)}
      ${(e.photos || []).length ? `<div class="strip">${e.photos.map(shot).join("")}</div>` : ""}
      ${(e.certs || []).length ? `<div class="links">${e.certs.map((c) => certLink(c)).join("")}</div>` : ""}
    </div>
  </article>`;
function drawExperience(type) {
  const rows = EXPERIENCE.filter((e) => type === "All" || e.type === type);
  const main = rows.filter((e) => e.main), early = rows.filter((e) => !e.main);
  $("exp-main").innerHTML = main.map(expRow).join("");
  $("exp-early").innerHTML = early.map(expRow).join("");
  $("exp-more").hidden = !early.length;
  if (!main.length) $("exp-more").open = true;
}
function chips(id, names, draw) {
  const box = $(id);
  box.innerHTML = names.map((n, i) => `<button type="button" aria-pressed="${i === 0}">${esc(n)}</button>`).join("");
  box.addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    box.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    draw(b.textContent);
  });
}
const uniq = (a) => [...new Set(a)];
chips("exp-chips", ["All", "Work", "Leadership", "Volunteering"], drawExperience);
drawExperience("All");

/* Projects */
$("project-list").innerHTML = PROJECTS.map((p, i) => {
  const pic = p.photos[0];
  const paper = !pic && (p.certs || [])[0];
  const cls = i === 0 ? "lead-p" : (PROJECTS.length - 1) % 3 && i <= 4 - 2 * ((PROJECTS.length - 1) % 3 === 2) ? "wide" : "";
  return `<button type="button" class="proj ${cls}" data-project="${p.id}">
    ${pic ? `<span class="pic">${img("photo", pic, photoCap(pic), { small: i !== 0 })}</span>` : paper ? `<span class="pic paper">${img("cert", paper, "")}</span>` : ""}
    <span class="txt"><strong>${esc(p.title)}</strong><span class="when">${esc(p.context)}, ${esc(p.year)}</span>
    <span>${esc(p.blurb)}</span><span class="res">${esc(p.result)}</span></span></button>`;
}).join("");

/* Recognition */
let recType = "All";
const yearsIn = (d) => { const y = (d.match(/\d{4}/g) || []).map(Number); return y.length > 1 ? Array.from({ length: y[1] - y[0] + 1 }, (_, i) => y[0] + i) : y; };
function drawRecognition() {
  const yr = $("rec-year").value;
  const rows = RECOGNITION.filter((r) => (recType === "All" || r.type === recType) && (!yr || yearsIn(r.date).includes(+yr)));
  $("rec-list").innerHTML = rows.map((r) => `
    <article class="rec ${/^(Champion|1st)/.test(r.result) ? "first" : ""}">
      <div class="dates">${esc(r.date)}</div>
      <div><h3>${esc(r.title)}</h3><p class="muted">${esc(r.detail)}</p>
        <div class="links">${r.cert ? certLink(r.cert) : ""}${r.photo ? `<button type="button" class="textbtn" data-photo="${r.photo}">View photo</button>` : ""}${r.project ? `<button type="button" class="textbtn" data-project="${r.project}">Open project</button>` : ""}</div></div>
      <div class="res">${esc(r.result)}</div>
    </article>`).join("") || `<p class="none" style="padding:22px 0 0">Nothing here for this type and year. Choose another year or “All”.</p>`;
}
$("rec-year").innerHTML = `<option value="">All years</option>` + uniq(RECOGNITION.flatMap((r) => yearsIn(r.date))).sort((a, b) => b - a).map((y) => `<option>${y}</option>`).join("");
$("rec-year").addEventListener("change", drawRecognition);
chips("rec-chips", ["All", ...uniq(RECOGNITION.map((r) => r.type))], (t) => { recType = t; drawRecognition(); });
drawRecognition();

/* Certificates */
let shownCerts = CERTIFICATES;
const opts = (label, vals) => `<option value="">${label}</option>` + vals.map((v) => `<option>${esc(v)}</option>`).join("");
$("cert-cat").innerHTML = opts("All categories", uniq(CERTIFICATES.map((c) => c.cat)).sort());
$("cert-year").innerHTML = opts("All years", uniq(CERTIFICATES.map((c) => c.year)).sort((a, b) => b - a));
$("cert-org").innerHTML = opts("All organisations", uniq(CERTIFICATES.map((c) => c.org)).sort());
let certsOpen = false, galCat = "All";
const CERTS_FIRST = 12;
function drawCertificates() {
  const q = $("cert-q").value.trim().toLowerCase(), cat = $("cert-cat").value, yr = $("cert-year").value, org = $("cert-org").value;
  shownCerts = CERTIFICATES.filter((c) => (!cat || c.cat === cat) && (!yr || c.year === +yr) && (!org || c.org === org) && (!q || `${c.title} ${c.org}`.toLowerCase().includes(q)));
  $("cert-count").textContent = shownCerts.length ? `${shownCerts.length} ${shownCerts.length === 1 ? "certificate" : "certificates"}` : "No certificates match. Clear the search or choose another filter.";
  const few = !certsOpen && shownCerts.length > CERTS_FIRST;
  $("cert-all").hidden = !few;
  $("cert-all").textContent = `Show all ${shownCerts.length} certificates`;
  $("cert-list").innerHTML = (few ? shownCerts.slice(0, CERTS_FIRST) : shownCerts).map((c) => `
    <button type="button" class="cert" data-cert="${c.id}"><span class="mat">${img("cert", c.id, "")}</span>
    <b>${esc(c.title)}</b><span>${esc(c.org)}, ${esc(c.date)}</span></button>`).join("");
}
["cert-q", "cert-cat", "cert-year", "cert-org"].forEach((id) => $(id).addEventListener("input", drawCertificates));
$("cert-all").addEventListener("click", () => { certsOpen = true; drawCertificates(); $("cert-list").children[CERTS_FIRST].focus(); });
drawCertificates();

/* Skills */
const pairs = (a) => a.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
$("skill-list").innerHTML = SKILLS.map((g) => `<div><h3>${esc(g.group)}</h3><dl>${pairs(g.items)}</dl></div>`).join("");

/* Gallery: one card per event album, grouped by year */
const photoYear = (g) => g.date.slice(-4);
const newest = (x, y) => y - x;
const ALBUMS = [];
GALLERY.filter((g) => !g.hide).forEach((g) => {
  const id = `${photoYear(g)} ${g.album}`;
  let a = ALBUMS.find((x) => x.id === id);
  if (!a) ALBUMS.push(a = { id, title: g.album, year: photoYear(g), date: g.date, cat: g.cat, photos: [] });
  a.photos.push(g);
});
const photoCount = (n) => `${n} ${n === 1 ? "photo" : "photos"}`;
$("gal-year").innerHTML = opts("All years", uniq(ALBUMS.map((a) => a.year)).sort(newest));
function drawGallery() {
  const yr = $("gal-year").value;
  const rows = ALBUMS.filter((a) => (galCat === "All" || a.cat === galCat) && (!yr || a.year === yr));
  $("gal-list").innerHTML = uniq(rows.map((a) => a.year)).sort(newest).map((y) => `<h3 class="year">${y}</h3><div class="albums">${rows.filter((a) => a.year === y).map((a) => `
    <button type="button" class="album" data-album="${esc(a.id)}"><span class="cover">${img("photo", a.photos[0].id, "")}</span>
    <b>${esc(a.title)}</b><span>${!a.date || a.date === y ? "" : `${esc(a.date)}, `}${photoCount(a.photos.length)}</span></button>`).join("")}</div>`).join("") || `<p class="none">No albums for this category and year. Choose another year or “All”.</p>`;
}
chips("gal-chips", ["All", ...uniq(GALLERY.map((g) => g.cat))], (c) => { galCat = c; drawGallery(); });
$("gal-year").addEventListener("change", drawGallery);
drawGallery();

/* Contact */
$("mail").textContent = SITE.email; $("mail").href = `mailto:${SITE.email}`;
$("tel").textContent = SITE.phone; $("tel").href = `tel:${SITE.phone.replace(/[^+\d]/g, "")}`;
$("li").textContent = SITE.linkedin.replace("https://www.", ""); $("li").href = SITE.linkedin;
$("copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(SITE.email); $("copy").textContent = "Email copied"; }
  catch { getSelection().selectAllChildren($("mail")); $("copy").textContent = "Selected, press copy"; }
  setTimeout(() => ($("copy").textContent = "Copy email"), 2500);
});

/* Viewer for certificates, photos and projects */
const viewer = $("viewer");
let set = [], at = 0, kind = "", back = "", downloads = null;
if (window.claude && claude.use) claude.use("downloads").then((d) => { downloads = d; if (viewer.open) show(); }).catch(() => {});

function show() {
  const item = set[at];
  $("v-msg").textContent = "";
  $("v-foot").hidden = kind === "project" || kind === "album";
  $("v-close").textContent = back ? `Back to ${back.kind}` : "Close";
  $("v-pos").textContent = `${at + 1} of ${set.length}`;
  $("v-prev").disabled = at === 0; $("v-next").disabled = at === set.length - 1;
  $("v-save").hidden = !(kind === "cert" && (downloads || !window.claude));
  if (kind === "cert") {
    $("v-title").textContent = item.title;
    $("v-body").innerHTML = img("cert", item.id, `Certificate: ${item.title}`, { small: false, cls: "v-img", eager: true }) + `<p class="v-cap">${esc(item.org)}, ${esc(item.date)}</p>`;
  } else if (kind === "photo") {
    $("v-title").textContent = item.cap;
    $("v-body").innerHTML = img("photo", item.id, item.cap, { small: false, cls: "v-img", eager: true }) + `<p class="v-cap">${esc(item.date)}</p>`;
  } else if (kind === "album") {
    $("v-title").textContent = item.title;
    $("v-body").innerHTML = `<p class="muted">${item.date ? `${esc(item.date)}, ` : ""}${photoCount(item.photos.length)}</p><div class="gallery">${item.photos.map((g) => `<figure class="gal">${shot(g.id)}<figcaption>${esc(g.cap)}</figcaption></figure>`).join("")}</div>`;
  } else {
    $("v-title").textContent = item.title;
    $("v-body").innerHTML = `<div class="case"><p class="muted">${esc(item.context)}, ${esc(item.year)}</p>
      ${item.venue ? `<dl class="when-where">${[["Date", item.when], ["Venue", item.venue], ["Time", item.time]].filter((x) => x[1]).map((x) => `<div><dt>${x[0]}</dt><dd>${esc(x[1])}</dd></div>`).join("")}</dl>` : ""}
      <h4>Objective</h4><p>${esc(item.objective)}</p><h4>My role</h4><p>${esc(item.role)}</p>
      <h4>What I did</h4>${list(item.did)}<h4>Outcome</h4><p class="out">${esc(item.outcome)}</p>
      ${item.team ? `<h4>Team members</h4>${list(item.team)}` : ""}</div>
      ${item.mentors ? `<div class="case wide-case"><h4>Mentors</h4><dl class="mentors">${pairs(item.mentors)}</dl></div>` : ""}
      ${(item.speakers || []).map(([h, who]) => `<div class="case wide-case"><h4>${esc(h)}</h4><dl class="mentors">${pairs(who)}</dl></div>`).join("")}
      ${item.photos.length ? `<div class="strip">${item.photos.map(shot).join("")}</div>` : ""}
      ${(item.certs || []).map((c) => certLink(c)).join("")}`;
  }
  viewer.scrollTop = 0;
}
function openViewer(k, items, id) {
  kind = k; set = items; at = Math.max(0, items.findIndex((x) => x.id === id));
  show();
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop = 0;
}
document.addEventListener("click", (ev) => {
  const b = ev.target.closest("[data-cert],[data-photo],[data-project],[data-album]");
  if (!b) return;
  const { cert, photo, project, album } = b.dataset;
  const from = viewer.open && (kind === "project" || kind === "album") ? { kind, id: set[at].id } : "";
  back = from;
  if (cert) openViewer("cert", b.closest("#cert-list") ? shownCerts : [certById(cert)], cert);
  else if (photo) openViewer("photo", from && from.kind === "album" ? set[at].photos : b.closest(".strip") ? [...b.closest(".strip").querySelectorAll("[data-photo]")].map((x) => GALLERY.find((g) => g.id === x.dataset.photo)) : GALLERY.filter((g) => g.id === photo), photo);
  else if (album) openViewer("album", ALBUMS, album);
  else openViewer("project", PROJECTS, project);
});
const step = (n) => { if (kind !== "project" && kind !== "album" && set[at + n]) { at += n; show(); } };
$("v-prev").addEventListener("click", () => step(-1));
$("v-next").addEventListener("click", () => step(1));
$("v-close").addEventListener("click", () => {
  if (!back) return viewer.close();
  const b = back; back = ""; openViewer(b.kind, b.kind === "album" ? ALBUMS : PROJECTS, b.id);
});
viewer.addEventListener("click", (ev) => { if (ev.target === viewer) viewer.close(); });
viewer.addEventListener("close", () => { back = ""; });
viewer.addEventListener("keydown", (ev) => { if (ev.key === "ArrowLeft") step(-1); if (ev.key === "ArrowRight") step(1); });
$("v-save").addEventListener("click", async () => {
  const c = set[at], filename = `Amsyar Nurhakim - ${c.title.replace(/[^\w .-]/g, " ").replace(/\s+/g, " ").trim()}.jpg`;
  if (!downloads) {
    const a = document.createElement("a");
    a.href = `img/cert/${c.id}.jpg`; a.download = filename; a.target = "_blank";
    return a.click();
  }
  try {
    const data = await (await fetch(`img/cert/${c.id}.jpg`)).blob();
    await downloads.save({ filename, data });
  } catch { $("v-msg").textContent = "The image was not saved. Press Download image to try again."; }
});

/* Menu */
const nav = $("nav"), menuBtn = document.querySelector(".menu-btn");
const setMenu = (open) => { nav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); };
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") setMenu(false); });
const spots = [...document.querySelectorAll("section[id],footer[id]")];
const mark = () => {
  let cur = spots[0].id;
  for (const s of spots) if (s.getBoundingClientRect().top < innerHeight * 0.35) cur = s.id;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = "contact";
  nav.querySelectorAll("a").forEach((a) => (a.hash === `#${cur}` ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
};
addEventListener("scroll", mark, { passive: true });
mark();
