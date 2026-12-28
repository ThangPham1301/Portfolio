const $ = (selector) => document.querySelector(selector);
const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
let lang = 0;
try {
  lang = Number(localStorage.getItem("thang-language") === "vi");
} catch {}
const t = (en, vi) => (lang ? vi : en);
function technology(name) {
  const key =
    Object.keys(icons).find((k) => icons[k] === name) ||
    { "React Native": "react", "Django REST Framework": "django" }[name];
  return (key ? `<img src="assets/icons/${key}.svg" alt="" width="16" height="16">` : "") + name;
}
const tags = (p) =>
  '<div class="tags">' + p.stack.map((x) => "<span>" + technology(x) + "</span>").join("") + "</div>";
const repo = (path) => (path.startsWith("https:") ? path : root + path);
const href = (p) => "project.html?project=" + p.id;
const meta = (p, i) =>
  `<div class="meta">${String(i + 1).padStart(2, "0")} / ${p.type[lang]} · ${p.role}</div>`;
const translatable = [...document.querySelectorAll("[data-vi]")];
translatable.forEach((el) => (el.dataset.en = el.textContent.trim()));
const icons = {
  flutter: "Flutter",
  dart: "Dart",
  fastapi: "FastAPI",
  supabase: "Supabase",
  react: "React",
  nextjs: "Next.js",
  typescript: "TypeScript",
  javascript: "JavaScript",
  tailwindcss: "Tailwind CSS",
  html5: "HTML",
  css3: "CSS",
  java: "Java",
  spring: "Spring Boot",
  python: "Python",
  django: "Django",
  nodejs: "Node.js",
  express: "Express",
  expo: "Expo",
  postgresql: "PostgreSQL",
  mongodb: "MongoDB",
  docker: "Docker",
  git: "Git",
};
const rail = $("#track");
let motion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (rail) {
  const list = Object.entries(icons)
    .map(
      ([key, name]) =>
        `<span><img width="44" height="44" src="assets/icons/${key}.svg" alt="">${name}</span>`,
    )
    .join("");
  rail.innerHTML = `<div>${list}</div><div aria-hidden="true">${list}</div>`;
  $("#motion").onclick = () => {
    motion = !motion;
    updateRail();
  };
  $("#letter").onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const message = f.get("message") + "\n\n" + f.get("sender") + "\n" + f.get("email");
    location.href =
      $(".email").href +
      "?subject=" +
      encodeURIComponent(f.get("subject")) +
      "&body=" +
      encodeURIComponent(message);
  };
}
function updateRail() {
  rail.classList.toggle("paused", !motion);
  $("#motion").textContent = motion
    ? t("Pause icons", "Dừng chuyển động")
    : t("Play icons", "Chạy biểu tượng");
}
const landscapes = {
  innoir: ["bridge", "Trường Tiền Bridge", "Cầu Trường Tiền"],
  "goi-hue": ["lotus", "The conical hat", "Nón bài thơ"],
  "document-qa": ["mountains", "Ngự Bình Mountain", "Núi Ngự Bình"],
  "spotify-mini": ["boats", "Perfume River", "Sông Hương"],
  grabtutor: ["covered", "Thanh Toàn Bridge", "Cầu ngói Thanh Toàn"],
  "smart-office": ["incense", "Thủy Xuân Incense Village", "Làng hương Thủy Xuân"],
};
function renderGallery() {
  $("#projects").innerHTML = projects
    .map((p, i) => {
      const [view, en, vi] = landscapes[p.id];
      return `<div class="chapter ${i % 2 ? "east" : "west"}">
<div class="landmark ${view}" data-view="${view}"><span>${t(en, vi)}</span></div>
<article id="${p.id}" class="project p${i}">
 ${demo(p)}
 <div class="copy">${meta(p, i)}<h3><a href="${href(p)}">${p.title}</a></h3>
 <p>${p.brief[lang]}</p>${tags(p)}
 <a class="explore" href="${href(p)}" aria-label="${t("View project", "Xem dự án")} ${p.title}">${t("View project", "Xem dự án")}${icon("arrow")}</a></div></article></div>`;
    })
    .join("");
  renderSkills();
  updateRail();
}
function renderDetail() {
  const id = new URLSearchParams(location.search).get("project");
  const i = projects.findIndex((p) => p.id === id),
    p = projects[i];
  const back = `<a class="textlink back" href="index.html#${p?.id || "work"}">← ${t("All projects", "Tất cả dự án")}</a>`;
  if (!p) {
    $("#detail").innerHTML = back + "<h1>" + t("Project not found", "Không tìm thấy dự án") + "</h1>";
    return;
  }
  document.title = (id === "innoir" ? "PBL6 · " : "") + p.title + " — Phạm Nhật Thắng";
  const prev = projects[(i + projects.length - 1) % projects.length],
    next = projects[(i + 1) % projects.length];
  const links = p.commits.length
    ? `<div class="commits">${p.commits.map((c) => `<a class="textlink" href="${repo(p.repos[c[2]][1])}/commit/${c[3]}">${c[lang]}${icon("arrow")}</a>`).join("")}</div>`
    : "";
  $("#detail").innerHTML = `${back}
 <div class="study-top p${i}"><div>${meta(p, i)}
 <h1>${p.title}</h1><p>${p.brief[lang]}</p>${tags(p)}
 <div class="period">${t("Contribution period", "Thời gian tham gia")} · ${p.period}</div>
 ${p.repos.length ? `<div class="links">${p.repos.map(([name, url]) => `<a class="button" href="${repo(url)}">${icon("github")} ${name}</a>`).join("")}</div>` : `<div class="private">${t("Team project · Private repository", "Dự án nhóm · Kho mã riêng tư")}</div>`}
 </div>${demo(p)}</div>
 ${architecture(p)}

 <section class="study-block efforts" id="work-notes"><div class="eyebrow"><i></i>02 · ${p.role}</div><h2>${t("My work", "Phần mình thực hiện")}</h2><ol class="contributions">${p.work.map((v, n) => `<li><strong>${facets[p.id].work[n][lang]}</strong>${v[lang]}</li>`).join("")}</ol>${links}</section>
 <section class="study-block pair decision" id="decision"><div><div class="eyebrow"><i></i>03 · ${t("Engineering", "Kỹ thuật")}</div><h2>${t("Design decision", "Quyết định kỹ thuật")}</h2></div><div class="decision-copy"><p>${p.decision[lang]}</p>${p.id === "innoir" ? refundExample() : ""}</div></section>
 <div class="pager"><a href="${href(prev)}"><small>← ${t("Previous", "Dự án trước")}</small>${prev.title}</a><a href="${href(next)}"><small>${t("Next", "Dự án sau")} →</small>${next.title}</a></div>`;
}
function render() {
  document.documentElement.lang = t("en", "vi");
  translatable.forEach((el) => (el.textContent = el.dataset[t("en", "vi")]));
  $("#lang").innerHTML = t("EN <i>/</i> <span>VI</span>", "<span>EN</span> <i>/</i> VI");
  $("#lang").setAttribute("aria-label", t("Chuyển sang tiếng Việt", "Switch to English"));
  if ($("#projects")) renderGallery();
  else renderDetail();
  document.dispatchEvent(new Event("contentready"));
}
$("#lang").onclick = () => {
  const anchor = [
    ...document.querySelectorAll(".project, #about, #skills, #contact, .study-block"),
  ].find((el) => {
    const r = el.getBoundingClientRect();
    return r.top <= innerHeight * 0.4 && r.bottom >= innerHeight * 0.4;
  });
  const marker = anchor?.id;
  const top = anchor?.getBoundingClientRect().top;
  lang = 1 - lang;
  render();
  if (marker)
    scrollBy({
      top: document.getElementById(marker).getBoundingClientRect().top - top,
      behavior: "instant",
    });
  try {
    localStorage.setItem("thang-language", t("en", "vi"));
  } catch {}
};
function menu(open) {
  $("#menu").setAttribute("aria-expanded", open);
  $("#nav").classList.toggle("open", open);
}
$("#menu").onclick = (e) => {
  const open = !$("#nav").classList.contains("open");
  menu(open);
  if (open && !e.detail) $("#nav a").focus();
};
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#nav").classList.contains("open")) {
    menu(false);
    $("#menu").focus();
  }
});
render();
if (location.hash && document.getElementById(location.hash.slice(1)))
  document.getElementById(location.hash.slice(1)).scrollIntoView({ behavior: "instant" });
