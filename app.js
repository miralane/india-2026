// ============================================================================
// INDIA '26 — Interactive Editorial Logic
// ============================================================================

const STORE_KEY = "india26_editorial_shortlist_v1";
const INR_PER_USD = 92.3;
const DEPARTURE_ISO = "2026-12-19T14:35:00-08:00";

let shortlist = loadShortlist();
let mumbaiFilter = "all";
let foodFilter = "all";
let phraseLang = "hindi";

// Flat ordered list of all cards for Previous / Next navigation inside Dossier Modal
const ALL_CARDS = [];
STOPS.forEach(stop => {
  stop.cards.forEach(card => {
    ALL_CARDS.push({
      ...card,
      stopId: stop.id,
      stopTitle: stop.title,
      stopSubtitle: stop.subtitle,
      isShortlistable: Boolean(stop.isShortlistable) && !card.isHotel
    });
  });
});

let currentModalIdx = 0;

function loadShortlist() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return ["kusama", "flamingos", "shivaji-park"];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : ["kusama", "flamingos", "shivaji-park"];
  } catch {
    return ["kusama", "flamingos", "shivaji-park"];
  }
}

function saveShortlist() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(shortlist));
  } catch {}
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

// ================= LIVE IST CLOCK & COUNTDOWN =================
function updateTime() {
  const now = new Date();
  try {
    const ist = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    }).format(now);
    document.getElementById("ist-clock").textContent = `IST ${ist}`;
  } catch {
    document.getElementById("ist-clock").textContent = "IST UTC+5:30";
  }

  const diff = new Date(DEPARTURE_ISO).getTime() - now.getTime();
  const cdEl = document.getElementById("countdown-text");
  if (!cdEl) return;
  if (diff <= 0) {
    cdEl.textContent = "EXPEDITION UNDERWAY";
  } else {
    const days = Math.floor(diff / 86400000);
    const hrs = Math.floor((diff % 86400000) / 3600000);
    cdEl.textContent = `${days}D ${hrs}H UNTIL SEATTLE DEPARTURE`;
  }
}
updateTime();
setInterval(updateTime, 30000);

// ================= VIEW NAVIGATION =================
function switchView(viewName) {
  document.querySelectorAll(".view-section").forEach(sec => {
    sec.classList.toggle("active", sec.id === `view-${viewName}`);
  });
  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-link").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.getElementById("brand-home").addEventListener("click", e => {
  e.preventDefault();
  switchView("places");
});

document.querySelectorAll("[data-jump-view]").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.jumpView));
});

// ================= PLACES STRIP ROWS =================
function toggleShortlist(cardId) {
  if (shortlist.includes(cardId)) {
    shortlist = shortlist.filter(id => id !== cardId);
    showToast("Removed from Mumbai shortlist");
  } else {
    shortlist.push(cardId);
    showToast("Added to Mumbai shortlist");
  }
  saveShortlist();
  renderPlacesRows();
  if (document.getElementById("dossier-modal").classList.contains("open")) {
    renderDossierAction(ALL_CARDS[currentModalIdx]);
  }
}

async function copyShortlist() {
  const mumbaiStop = STOPS.find(s => s.id === "mumbai");
  const picked = mumbaiStop.cards.filter(c => shortlist.includes(c.id));
  const lines = [
    "Mumbai Shortlist (Dec 27–29):",
    "",
    ...(picked.length
      ? picked.map(c => `- ${c.title} (${c.meta})`)
      : ["- No Mumbai outings shortlisted yet"])
  ];
  try {
    await navigator.clipboard.writeText(lines.join("\n"));
    showToast(`Copied ${picked.length} Mumbai picks to clipboard`);
  } catch {
    showToast(`${picked.length} Mumbai picks saved in this browser`);
  }
}

document.getElementById("btn-copy-shortlist-footer").addEventListener("click", copyShortlist);

function renderPlacesRows() {
  const container = document.getElementById("places-rows");
  container.innerHTML = STOPS.map(stop => {
    let cards = stop.cards;
    if (stop.isShortlistable && mumbaiFilter !== "all") {
      cards = cards.filter(c => c.vibe === mumbaiFilter);
    }

    const showArrow = cards.length >= 4;
    const mumbaiHeaderTools = stop.isShortlistable ? `
      <div class="stop-row-controls">
        <div class="inline-filters" id="mumbai-inline-filters">
          ${["all", "Art & Tech", "Wildlife", "History", "Local Culture"].map(v => `
            <button class="filter-link ${mumbaiFilter === v ? "active" : ""}" data-vibe="${v}" type="button">
              ${v === "all" ? "All" : v}
            </button>
          `).join("")}
        </div>
        <button class="text-action underlined" id="btn-copy-inline" type="button">
          Shortlist (${shortlist.length}) · Copy
        </button>
      </div>
    ` : "";

    return `
      <div class="stop-row" id="row-${stop.id}">
        <div class="stop-row-header">
          <div class="stop-row-title-wrap">
            <h2>${stop.title}</h2>
            <span class="micro-label">${stop.subtitle}</span>
          </div>
          ${mumbaiHeaderTools}
        </div>
        <div class="strip-outer">
          <div class="card-strip" id="strip-${stop.id}">
            ${cards.map(card => {
              const saved = shortlist.includes(card.id);
              return `
                <div class="place-card" role="button" tabindex="0" data-card-id="${card.id}" aria-label="Read facts about ${card.title}">
                  ${stop.isShortlistable && !card.isHotel ? `
                    <button
                      class="shortlist-btn ${saved ? "saved" : ""}"
                      data-shortlist="${card.id}"
                      type="button"
                      title="${saved ? "Shortlisted — click to remove" : "Add to Mumbai shortlist"}"
                      aria-label="${saved ? "Remove from shortlist" : "Add to shortlist"}"
                    >${saved ? "✓" : "+"}</button>
                  ` : ""}
                  <div class="place-card-img">
                    <img src="${card.img}" alt="${card.title}" loading="lazy" />
                  </div>
                  <div class="place-card-body">
                    <h3 class="place-card-title">${card.title}</h3>
                    <div class="place-card-meta">${card.meta}</div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
          ${showArrow ? `
            <button class="strip-arrow" data-scroll-strip="strip-${stop.id}" type="button" aria-label="Scroll ${stop.title} cards right">&rarr;</button>
          ` : ""}
        </div>
      </div>
    `;
  }).join("");

  // Bind card clicks -> open dossier modal
  container.querySelectorAll(".place-card").forEach(cardEl => {
    const open = () => {
      const idx = ALL_CARDS.findIndex(c => c.id === cardEl.dataset.cardId);
      if (idx !== -1) openDossier(idx);
    };
    cardEl.addEventListener("click", e => {
      if (e.target.closest(".shortlist-btn")) return;
      open();
    });
    cardEl.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  // Bind shortlist buttons
  container.querySelectorAll(".shortlist-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      toggleShortlist(btn.dataset.shortlist);
    });
  });

  // Bind Mumbai filter links
  const mFilters = document.getElementById("mumbai-inline-filters");
  if (mFilters) {
    mFilters.querySelectorAll(".filter-link").forEach(btn => {
      btn.addEventListener("click", () => {
        mumbaiFilter = btn.dataset.vibe;
        renderPlacesRows();
      });
    });
  }

  const copyInline = document.getElementById("btn-copy-inline");
  if (copyInline) copyInline.addEventListener("click", copyShortlist);

  // Bind horizontal scroll arrows
  container.querySelectorAll(".strip-arrow").forEach(arrow => {
    arrow.addEventListener("click", () => {
      const strip = document.getElementById(arrow.dataset.scrollStrip);
      if (!strip) return;
      const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 8;
      strip.scrollBy({ left: atEnd ? -strip.scrollWidth : 240, behavior: "smooth" });
    });
  });
}

// ================= EDITORIAL DOSSIER MODAL =================
const modalEl = document.getElementById("dossier-modal");

function renderDossierAction(card) {
  const slot = document.getElementById("dossier-extra-action");
  if (!card.isShortlistable) {
    slot.innerHTML = `<span class="micro-label">${currentModalIdx + 1} / ${ALL_CARDS.length}</span>`;
    return;
  }
  const saved = shortlist.includes(card.id);
  slot.innerHTML = `
    <button class="text-action underlined" id="dossier-shortlist-toggle" type="button">
      ${saved ? "✓ In Mumbai Shortlist" : "+ Add to Mumbai Shortlist"}
    </button>
  `;
  document.getElementById("dossier-shortlist-toggle").addEventListener("click", () => {
    toggleShortlist(card.id);
  });
}

function openDossier(idx) {
  currentModalIdx = (idx + ALL_CARDS.length) % ALL_CARDS.length;
  const card = ALL_CARDS[currentModalIdx];

  document.getElementById("dossier-kicker").textContent = `${card.stopTitle} · ${card.meta}`;
  document.getElementById("dossier-img").src = card.img;
  document.getElementById("dossier-img").alt = card.title;
  document.getElementById("dossier-title").textContent = card.title;
  document.getElementById("dossier-lead").textContent = card.lead;
  document.getElementById("dossier-notice").textContent = card.notice;

  document.getElementById("dossier-facts").innerHTML = card.facts.map(f => `
    <div class="fact-cell">
      <div class="fact-num">${f.num}</div>
      <div class="fact-label">${f.label}</div>
    </div>
  `).join("");

  renderDossierAction(card);
  modalEl.classList.add("open");
  modalEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeDossier() {
  modalEl.classList.remove("open");
  modalEl.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("dossier-close").addEventListener("click", closeDossier);
document.getElementById("dossier-prev").addEventListener("click", () => openDossier(currentModalIdx - 1));
document.getElementById("dossier-next").addEventListener("click", () => openDossier(currentModalIdx + 1));

modalEl.addEventListener("click", e => {
  if (e.target === modalEl) closeDossier();
});

document.addEventListener("keydown", e => {
  if (!modalEl.classList.contains("open")) return;
  if (e.key === "Escape") closeDossier();
  if (e.key === "ArrowLeft") openDossier(currentModalIdx - 1);
  if (e.key === "ArrowRight") openDossier(currentModalIdx + 1);
});

// ================= ROUTE LEDGER & ANIMATION =================
function renderRouteLedger(activeId = "delhi-1") {
  const ledger = document.getElementById("route-ledger");
  ledger.innerHTML = STOPS.map((stop, idx) => `
    <button class="ledger-leg ${stop.id === activeId ? "active" : ""}" data-stop="${stop.id}" type="button">
      <div class="ledger-leg-top">
        <h3>0${idx + 1}. ${stop.title}</h3>
        <span class="micro-label">${stop.subtitle.split("·")[0].trim()}</span>
      </div>
      <p class="ledger-leg-details">${stop.summary}</p>
      <div class="ledger-leg-specs">
        <span>${stop.stay}</span>
        <span>${stop.transit}</span>
        <span>${stop.weather}</span>
      </div>
    </button>
  `).join("");

  ledger.querySelectorAll(".ledger-leg").forEach(btn => {
    btn.addEventListener("click", () => {
      renderRouteLedger(btn.dataset.stop);
      // Clicking again or clicking opens that stop on Places
      const row = document.getElementById(`row-${btn.dataset.stop}`);
      if (row) {
        switchView("places");
        setTimeout(() => row.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
      }
    });
  });
}

document.querySelectorAll(".map-node").forEach(node => {
  node.addEventListener("click", () => renderRouteLedger(node.dataset.stop));
});

let routePlaying = false;
document.getElementById("btn-animate-route").addEventListener("click", () => {
  const btn = document.getElementById("btn-animate-route");
  const dot = document.getElementById("map-traveler");
  if (routePlaying) {
    routePlaying = false;
    dot.style.opacity = "0";
    btn.textContent = "Trace Route";
    return;
  }

  routePlaying = true;
  btn.textContent = "Stop";
  const segs = [
    { path: "mpath-1", stop: "jaipur" },
    { path: "mpath-2", stop: "gunasvel" },
    { path: "mpath-3", stop: "mumbai" },
    { path: "mpath-4", stop: "delhi-2" }
  ];
  renderRouteLedger("delhi-1");

  let i = 0;
  function step() {
    if (!routePlaying) return;
    if (i >= segs.length) {
      setTimeout(() => {
        routePlaying = false;
        dot.style.opacity = "0";
        btn.textContent = "Trace Route";
      }, 600);
      return;
    }
    const seg = segs[i++];
    const p = document.getElementById(seg.path);
    const len = p.getTotalLength();
    const t0 = performance.now();
    dot.style.opacity = "1";

    function frame(now) {
      if (!routePlaying) return;
      const t = Math.min((now - t0) / 1100, 1);
      const pt = p.getPointAtLength(t * len);
      dot.setAttribute("cx", pt.x);
      dot.setAttribute("cy", pt.y);
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        renderRouteLedger(seg.stop);
        setTimeout(step, 550);
      }
    }
    requestAnimationFrame(frame);
  }
  setTimeout(step, 300);
});

// ================= FOOD GALLERY =================
function renderFoodGallery() {
  const grid = document.getElementById("food-gallery");
  const list = foodFilter === "all" ? FOODS : FOODS.filter(f => f.city === foodFilter);
  grid.innerHTML = list.map(f => `
    <article class="food-tile">
      <div class="food-tile-img">
        <img src="${f.img}" alt="${f.name}" loading="lazy" />
      </div>
      <div class="food-tile-body">
        <div class="food-tile-top">
          <span class="micro-label">${f.city}</span>
          <span class="micro-label">${f.spice}</span>
        </div>
        <h3>${f.name}</h3>
        <div class="food-phonetic">${f.phonetic}</div>
        <p>${f.desc}</p>
        <div class="food-story-note">${f.story}</div>
      </div>
    </article>
  `).join("");
}

document.getElementById("food-filters").addEventListener("click", e => {
  const btn = e.target.closest(".filter-link");
  if (!btn) return;
  foodFilter = btn.dataset.city;
  document.querySelectorAll("#food-filters .filter-link").forEach(b => b.classList.toggle("active", b === btn));
  renderFoodGallery();
});

// ================= FIELD NOTES: CONVERTER & PHRASES =================
const inrInput = document.getElementById("input-inr");
const usdInput = document.getElementById("input-usd");

inrInput.addEventListener("input", () => {
  const v = parseFloat(inrInput.value);
  usdInput.value = Number.isFinite(v) ? (v / INR_PER_USD).toFixed(2) : "";
});

usdInput.addEventListener("input", () => {
  const v = parseFloat(usdInput.value);
  inrInput.value = Number.isFinite(v) ? Math.round(v * INR_PER_USD) : "";
});

document.querySelectorAll(".ledger-row[data-inr]").forEach(row => {
  row.addEventListener("click", () => {
    const inr = Number(row.dataset.inr);
    inrInput.value = inr;
    usdInput.value = (inr / INR_PER_USD).toFixed(2);
  });
});

function renderPhrases() {
  const list = document.getElementById("phrase-list");
  list.innerHTML = PHRASES[phraseLang].map((p, idx) => `
    <button class="ledger-row" data-pidx="${idx}" type="button">
      <span>
        ${p.word}
        <span class="phrase-sub">${p.phonetic} · ${p.meaning}</span>
      </span>
      <span class="micro-label">Listen</span>
    </button>
  `).join("");

  list.querySelectorAll(".ledger-row").forEach(btn => {
    btn.addEventListener("click", () => {
      const p = PHRASES[phraseLang][Number(btn.dataset.pidx)];
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(p.word);
        u.lang = p.lang;
        u.rate = 0.9;
        window.speechSynthesis.speak(u);
        showToast(`Speaking "${p.word}" (${p.phonetic})`);
      } else {
        showToast(`${p.word} — ${p.phonetic}`);
      }
    });
  });
}

document.querySelectorAll("[data-lang]").forEach(btn => {
  btn.addEventListener("click", () => {
    phraseLang = btn.dataset.lang;
    document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("active", b === btn));
    renderPhrases();
  });
});

// ================= INIT =================
renderPlacesRows();
renderRouteLedger();
renderFoodGallery();
renderPhrases();
