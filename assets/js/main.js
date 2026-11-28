/* Sanitary Pad Vending Machine — Group 31. Page behaviour, gallery and dispense simulator. */

/* ---------- Project data: edit names here ---------- */
const PROJECT = {
  repoUrl: "https://github.com/mayuriw603-maker/Sanitary-Pad-Vending-Machine",
  guide: "Dr. Kiran Wakchaure",
  team: [
    { name: "Shravni Kalamkar", role: "Member 1" },
    { name: "Dikavisha Shinde", role: "Member 2" },
    { name: "Shruti Palkhede", role: "Member 3" },
    { name: "Mayuri Wagh", role: "Member 4" },
  ],
};

const GALLERY = [
  { src: "media/images/project-poster.jpg", caption: "Project summary poster", tags: ["cad", "build"] },
  { src: "media/images/cabinet-interior.jpg", caption: "Cabinet interior with three spiral dispensers", tags: ["build"] },
  { src: "media/images/spiral-motors.jpg", caption: "Spiral motors and wiring", tags: ["build", "electronics"] },
  { src: "media/images/coin-acceptor.jpg", caption: "Coin acceptor on the front panel", tags: ["electronics", "build"] },
  { src: "media/images/cad-cabinet-walkthrough-poster.jpg", caption: "SolidWorks cabinet layout", tags: ["cad"] },
  { src: "media/images/cad-door-animation-poster.jpg", caption: "SolidWorks door opening", tags: ["cad"] },
  { src: "media/images/working-demo-poster.jpg", caption: "Working demo: coin acceptor and controller", tags: ["demo", "electronics"] },
  { src: "media/images/internal_components/vending-controller-closeup.jpg", caption: "Coin acceptor and EDL Vending Controller V2 board inside the door", tags: ["electronics"] },
  { src: "media/images/internal_components/coin-acceptor-and-vending-controller.jpg", caption: "Coin acceptor wired to the vending controller", tags: ["electronics"] },
  { src: "media/images/internal_components/motors-smps-wiring-interior.jpg", caption: "Motors, SMPS and wiring inside the cabinet", tags: ["build", "electronics"] },
  { src: "media/images/internal_components/vending-motor-switch-board.jpg", caption: "Vending motor with its turn-sensing switch board", tags: ["electronics"] },
];

document.addEventListener("DOMContentLoaded", () => {
  setupHeader();
  setupProjectData();
  setupGallery();
  setupLightbox();
  setupSimulator();
});

/* ---------- header, theme, share, presentation ---------- */
function setupHeader() {
  const root = document.documentElement;
  const themeButton = document.getElementById("theme-toggle");
  const updateThemeLabel = () => {
    themeButton.textContent = root.getAttribute("data-theme") === "light" ? "Dark" : "Light";
  };
  updateThemeLabel();
  themeButton.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("spvm-theme", next);
    } catch (e) {}
    updateThemeLabel();
  });

  const menuButton = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  const bar = document.getElementById("scroll-progress-bar");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const shareButton = document.getElementById("share-button");
  shareButton.addEventListener("click", async () => {
    const data = { title: document.title, url: location.href };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(location.href);
        shareButton.textContent = "Link copied";
        setTimeout(() => (shareButton.textContent = "Share"), 2000);
      }
    } catch (e) {}
  });

  const presentButton = document.getElementById("presentation-toggle");
  presentButton.addEventListener("click", () => {
    const on = document.body.classList.toggle("presenting");
    presentButton.setAttribute("aria-pressed", String(on));
    presentButton.textContent = on ? "Exit present" : "Present";
  });
}

function setupProjectData() {
  const names = PROJECT.team.map((member, i) => `${i + 1}.\u00a0${member.name.replace(/ /g, "\u00a0")}`).join("  ·  ");
  document.querySelectorAll("[data-team-inline]").forEach((el) => (el.textContent = names));
  document.querySelectorAll("[data-guide]").forEach((el) => (el.textContent = PROJECT.guide));
  document.getElementById("repo-link").href = PROJECT.repoUrl;

  const grid = document.getElementById("team-grid");
  const people = [...PROJECT.team, { name: PROJECT.guide, role: "Project Guide" }];
  people.forEach((person) => {
    const card = document.createElement("div");
    card.className = "team-card";
    card.innerHTML = `<div class="role"></div><div class="name"></div>`;
    card.querySelector(".role").textContent = person.role;
    card.querySelector(".name").textContent = person.name;
    grid.appendChild(card);
  });
}

/* ---------- gallery ---------- */
function setupGallery() {
  const grid = document.getElementById("gallery-grid");
  GALLERY.forEach((item) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item";
    figure.dataset.tags = item.tags.join(" ");
    figure.innerHTML = `<button type="button"><img loading="lazy" alt=""></button><figcaption></figcaption>`;
    const img = figure.querySelector("img");
    img.src = item.src;
    img.alt = item.caption;
    img.dataset.lightbox = "";
    img.dataset.caption = item.caption;
    figure.querySelector("figcaption").textContent = item.caption;
    grid.appendChild(figure);
  });

  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      const filter = button.dataset.filter;
      grid.querySelectorAll(".gallery-item").forEach((figure) => {
        figure.hidden = filter !== "all" && !figure.dataset.tags.split(" ").includes(filter);
      });
    });
  });
}

/* ---------- lightbox ---------- */
function setupLightbox() {
  const box = document.getElementById("lightbox");
  const boxImg = document.getElementById("lightbox-img");
  const boxCaption = document.getElementById("lightbox-caption");
  const close = () => box.classList.remove("open");

  document.addEventListener("click", (event) => {
    const img = event.target.closest("img[data-lightbox]");
    if (!img) {
      return;
    }
    boxImg.src = img.currentSrc || img.src;
    boxImg.alt = img.alt;
    boxCaption.textContent = img.dataset.caption || img.alt;
    box.classList.add("open");
  });
  document.getElementById("lightbox-close").addEventListener("click", close);
  box.addEventListener("click", (event) => {
    if (event.target === box) {
      close();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      close();
    }
  });
}

/* ---------- dispense simulator ---------- */
function setupSimulator() {
  const SVG_NS = "http://www.w3.org/2000/svg";
  const ROW_Y = [110, 200, 290];      // rail height of each coil
  const COIL_START = 180;              // outlet end (left)
  const PITCH = 24;                    // spacing between coil turns
  const TURNS = 15;
  const CAPACITY = 14;
  const rowsGroup = document.getElementById("sim-rows");
  const trayGroup = document.getElementById("sim-tray-pads");
  const creditEl = document.getElementById("sim-credit");
  const messageEl = document.getElementById("sim-message");
  const stockEl = document.getElementById("sim-stock");
  const logEl = document.getElementById("sim-log");
  const coinButton = document.getElementById("sim-coin");
  const columnButtons = document.querySelectorAll(".sim-btn[data-column]");

  let credit = 0;
  let busy = false;
  let collected = 0;
  let rows = [];

  const make = (tag, attrs) => {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  };

  function log(message) {
    const li = document.createElement("li");
    li.textContent = message;
    logEl.prepend(li);
  }

  function build() {
    rowsGroup.innerHTML = "";
    trayGroup.innerHTML = "";
    collected = 0;
    rows = ROW_Y.map((y, index) => {
      const group = make("g", {});
      group.appendChild(make("line", { x1: COIL_START - 10, y1: y + 4, x2: 560, y2: y + 4, class: "sim-rail" }));
      const coil = make("g", { class: "sim-coil" });
      for (let t = 0; t < TURNS; t++) {
        coil.appendChild(make("ellipse", { cx: COIL_START + t * PITCH, cy: y - 22, rx: 9, ry: 26 }));
      }
      group.appendChild(coil);
      const motor = make("rect", { x: 548, y: y - 46, width: 44, height: 50, rx: 4, class: "sim-motor" });
      group.appendChild(motor);
      const label = make("text", { x: 570, y: y + 22, "text-anchor": "middle", class: "sim-label" });
      label.textContent = `M${index + 1}`;
      group.appendChild(label);
      const pads = [];
      for (let k = 0; k < CAPACITY; k++) {
        const pad = make("rect", { x: COIL_START + 6 + k * PITCH, y: y - 44, width: 12, height: 46, rx: 3, class: "sim-pad" });
        group.appendChild(pad);
        pads.push(pad);
      }
      rowsGroup.appendChild(group);
      return { y, coil, motor, pads };
    });
    updateUi();
  }

  function updateUi() {
    creditEl.textContent = String(credit).padStart(2, "0");
    columnButtons.forEach((button) => {
      const row = rows[Number(button.dataset.column)];
      button.disabled = busy || credit < 1 || row.pads.length === 0;
    });
    coinButton.disabled = busy;
    stockEl.textContent = `Stock — coil 1: ${rows[0].pads.length}, coil 2: ${rows[1].pads.length}, coil 3: ${rows[2].pads.length} · collected: ${collected}`;
  }

  function animate(duration, step) {
    return new Promise((resolve) => {
      const start = performance.now();
      const frame = (now) => {
        const t = Math.min(1, (now - start) / duration);
        step(t);
        if (t < 1) {
          requestAnimationFrame(frame);
        } else {
          resolve();
        }
      };
      requestAnimationFrame(frame);
    });
  }

  async function vend(index) {
    const row = rows[index];
    if (busy || credit < 1 || row.pads.length === 0) {
      return;
    }
    busy = true;
    credit -= 1;
    messageEl.textContent = `DISPENSING — COIL ${index + 1}`;
    log(`Motor ${index + 1} ON — coil turning one revolution`);
    row.motor.classList.add("active");
    row.coil.classList.add("spinning");
    updateUi();

    const startX = row.pads.map((pad) => Number(pad.getAttribute("x")));
    await animate(1100, (t) => {
      row.pads.forEach((pad, k) => pad.setAttribute("x", startX[k] - PITCH * t));
      row.coil.setAttribute("transform", `translate(${Math.sin(t * Math.PI * 2) * 3} 0)`);
    });
    row.coil.removeAttribute("transform");
    row.motor.classList.remove("active");
    row.coil.classList.remove("spinning");
    log(`Turn switch triggered — motor ${index + 1} OFF`);

    const front = row.pads.shift();
    const fromX = Number(front.getAttribute("x"));
    const fromY = Number(front.getAttribute("y"));
    const toX = 60 + (collected % 6) * 18;
    const toY = 330;
    await animate(650, (t) => {
      const ease = t * t;
      front.setAttribute("x", fromX + (toX - fromX) * t);
      front.setAttribute("y", fromY + (toY - fromY) * ease);
    });
    front.remove();
    const trayPad = make("rect", { x: toX, y: 338, width: 12, height: 38, rx: 3, class: "sim-pad" });
    trayGroup.appendChild(trayPad);
    collected += 1;
    log("Pad delivered to tray — please collect");
    messageEl.textContent = credit > 0 ? "SELECT COIL" : "PLEASE INSERT COIN";
    busy = false;
    updateUi();
  }

  coinButton.addEventListener("click", () => {
    if (busy) {
      return;
    }
    credit += 1;
    messageEl.textContent = "COIN ACCEPTED — SELECT COIL";
    log("Coin accepted — pulse sent to controller");
    updateUi();
  });
  columnButtons.forEach((button) => {
    button.addEventListener("click", () => vend(Number(button.dataset.column)));
  });
  document.getElementById("sim-reset").addEventListener("click", () => {
    if (busy) {
      return;
    }
    credit = 0;
    logEl.innerHTML = "";
    messageEl.textContent = "PLEASE INSERT COIN";
    build();
    log("Machine refilled");
  });

  build();
}
