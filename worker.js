export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return new Response(JSON.stringify({ ok: true, app: "VENDOZA", version: "0.2.1" }), {
        headers: { "content-type": "application/json; charset=utf-8" }
      });
    }

    const html = `<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>VENDOZA — Ogólnopolski portal ogłoszeniowy</title>
  <style>
    :root {
      --bg: #0c0f17;
      --surface: #131824;
      --card: #1a2132;
      --text: #f8fafc;
      --muted: #9aa5b8;
      --accent: #f59e0b;
      --accent-soft: rgba(245, 158, 11, 0.16);
      --accent-hover: #fb923c;
      --price: #fbbf24;
      --border: #2b354b;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }
    .topbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: rgba(12, 15, 23, 0.94);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
      padding: 12px 16px;
    }
    .topbar-inner {
      max-width: 1120px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .brand {
      display: flex;
      align-items: baseline;
      gap: 8px;
      text-decoration: none;
    }
    .logo {
      font-size: 1.5rem;
      font-weight: 900;
      letter-spacing: 0.05em;
      color: var(--accent);
      text-shadow: 0 0 18px rgba(245, 158, 11, 0.22);
    }
    .tagline {
      font-size: 0.82rem;
      color: var(--muted);
    }
    .btn-add-top {
      background: linear-gradient(135deg, #f59e0b, #ea580c);
      color: #140d04;
      font-weight: 800;
      border: none;
      border-radius: 10px;
      padding: 10px 16px;
      font-size: 0.95rem;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(245, 158, 11, 0.22);
    }
    .btn-add-top:hover {
      background: linear-gradient(135deg, #fbbf24, #f97316);
    }

    .hero-search {
      background:
        radial-gradient(circle at 50% 0%, rgba(245, 158, 11, 0.14), transparent 65%),
        linear-gradient(180deg, #161d2e 0%, var(--bg) 100%);
      border-bottom: 1px solid var(--border);
      padding: 18px 16px 22px;
    }
    .search-box {
      max-width: 1120px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 2fr 1.3fr 1fr auto;
      gap: 10px;
    }
    @media (max-width: 860px) {
      .search-box { grid-template-columns: 1fr; }
    }

    .container {
      max-width: 1120px;
      margin: 20px auto;
      padding: 0 16px;
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 18px;
      margin-bottom: 18px;
    }
    .add-panel {
      display: none;
      border-color: rgba(245, 158, 11, 0.45);
    }
    .add-panel.open { display: block; }

    h2 { margin: 0 0 12px; font-size: 1.15rem; color: #fffbeb; }
    label {
      display: block;
      font-size: 0.85rem;
      color: var(--muted);
      margin-top: 10px;
    }
    input, select, textarea, button {
      width: 100%;
      padding: 11px 12px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 0.95rem;
    }
    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: var(--accent);
      box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.18);
    }
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    @media (max-width: 700px) {
      .form-grid { grid-template-columns: 1fr; }
    }
    .full { grid-column: 1 / -1; }
    .auto-extra {
      display: none;
      margin-top: 10px;
      padding: 12px;
      border-radius: 10px;
      background: #0f1420;
      border: 1px dashed rgba(245, 158, 11, 0.45);
    }
    .auto-extra.visible { display: block; }

    .btn-submit {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: #140d04;
      font-weight: 800;
      border: none;
      margin-top: 14px;
      cursor: pointer;
    }
    .btn-secondary {
      background: transparent;
      color: var(--muted);
      border: 1px solid var(--border);
      margin-top: 8px;
      cursor: pointer;
    }

    .cats-strip {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 8px;
      margin-bottom: 16px;
    }
    .cat-pill {
      white-space: nowrap;
      width: auto;
      padding: 8px 14px;
      border-radius: 999px;
      background: var(--card);
      border: 1px solid var(--border);
      color: var(--text);
      font-size: 0.85rem;
      cursor: pointer;
    }
    .cat-pill.active {
      background: var(--accent);
      color: #140d04;
      border-color: var(--accent);
      font-weight: 800;
    }

    .results-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 14px;
    }
    .sort-select {
      width: auto;
      min-width: 190px;
    }
    .ads-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 14px;
    }
    .ad-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 8px;
      transition: border-color 0.15s ease, transform 0.15s ease;
    }
    .ad-card:hover {
      border-color: rgba(245, 158, 11, 0.5);
      transform: translateY(-1px);
    }
    .ad-title { font-weight: 700; font-size: 1.02rem; }
    .ad-price { color: var(--price); font-weight: 800; font-size: 1.12rem; }
    .ad-meta { font-size: 0.82rem; color: var(--muted); }
    .ad-badge {
      display: inline-block;
      font-size: 0.76rem;
      padding: 3px 9px;
      border-radius: 6px;
      background: var(--accent-soft);
      color: #fcd34d;
      border: 1px solid rgba(245, 158, 11, 0.28);
      margin-top: 4px;
    }
    .ad-desc { font-size: 0.9rem; color: #cbd5e1; margin: 4px 0 0; }
  </style>
</head>
<body>
  <div class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="#">
        <span class="logo">VENDOZA</span>
        <span class="tagline">Ogłoszenia z całej Polski</span>
      </a>
      <button type="button" class="btn-add-top" id="toggleAddBtn">+ Dodaj ogłoszenie</button>
    </div>
  </div>

  <section class="hero-search">
    <form class="search-box" id="searchForm">
      <input id="qInput" type="search" placeholder="Czego szukasz? np. felgi, iPhone, sterownik, sofa..." />
      <select id="qCategory"></select>
      <input id="qCity" type="text" placeholder="Miejscowość (np. Radomsko)" />
      <button type="submit" class="btn-add-top" style="margin:0;">Szukaj</button>
    </form>
  </section>

  <main class="container">
    <section class="card add-panel" id="addPanel">
      <h2>Nowe ogłoszenie w VENDOZA</h2>
      <form id="adForm">
        <div class="form-grid">
          <div class="full">
            <label>Tytuł ogłoszenia *</label>
            <input id="adTitle" required placeholder="np. Oryginalne felgi 17 5x112 + opony zimowe" />
          </div>

          <div>
            <label>Kategoria *</label>
            <select id="adCategory" required></select>
          </div>

          <div>
            <label>Cena (PLN) *</label>
            <input id="adPrice" type="number" min="0" step="1" required placeholder="np. 1200" />
          </div>

          <div>
            <label>Miejscowość *</label>
            <input id="adCity" required placeholder="np. Radomsko" />
          </div>

          <div>
            <label>Stan</label>
            <select id="adCondition">
              <option>Używany</option>
              <option>Nowy</option>
              <option>Po regeneracji</option>
              <option>Uszkodzony / na części</option>
            </select>
          </div>

          <div class="full">
            <div class="auto-extra" id="autoExtra">
              <strong>Dane dodatkowe dla motoryzacji (opcjonalnie):</strong>
              <div class="form-grid" style="margin-top:6px;">
                <div>
                  <label>Marka</label>
                  <input id="adMake" placeholder="np. Volkswagen, Audi, BMW" />
                </div>
                <div>
                  <label>Model</label>
                  <input id="adModel" placeholder="np. Golf V, A4 B5, Touran" />
                </div>
              </div>
            </div>
          </div>

          <div class="full">
            <label>Opis ogłoszenia</label>
            <textarea id="adDesc" rows="3" placeholder="Opisz stan, parametry, numer części, możliwości wysyłki lub odbioru osobistego..."></textarea>
          </div>
        </div>

        <button type="submit" class="btn-submit">Opublikuj ogłoszenie</button>
        <button type="button" class="btn-secondary" id="cancelAddBtn">Zwiń formularz</button>
      </form>
    </section>

    <div class="cats-strip" id="catsStrip"></div>

    <div class="results-header">
      <div id="resultsCount" class="ad-meta">Ładowanie ogłoszeń...</div>
      <select id="sortSelect" class="sort-select">
        <option value="newest">Najnowsze</option>
        <option value="price_asc">Cena: od najniższej</option>
        <option value="price_desc">Cena: od najwyższej</option>
      </select>
    </div>

    <div class="ads-grid" id="adsGrid"></div>
  </main>

  <script>
    const CATEGORIES = [
      "Motoryzacja — Samochody osobowe",
      "Motoryzacja — Części samochodowe",
      "Motoryzacja — Felgi i opony",
      "Motoryzacja — Motocykle i quady",
      "Motoryzacja — Dostawcze i ciężarowe",
      "Elektronika — Smartfony i telefony",
      "Elektronika — Laptopy i komputery",
      "Elektronika — Audio, TV i RTV",
      "Elektronika — Warsztat i pomiarowe",
      "Dom i ogród — Meble",
      "Dom i ogród — Wyposażenie i AGD",
      "Dom i ogród — Narzędzia i budowa",
      "Dom i ogród — Ogród i rośliny",
      "Nieruchomości — Mieszkania i domy",
      "Nieruchomości — Działki i lokale",
      "Sport, hobby i rozrywka",
      "Dla dzieci",
      "Moda i dodatki",
      "Usługi i fachowcy",
      "Praca",
      "Inne"
    ];

    const STORAGE_KEY = "vendoza_ads_v2";
    const INITIAL_ADS = [
      {
        id: 1,
        title: "Sterownik silnika po testach na stole — gotowy do adaptacji",
        category: "Motoryzacja — Części samochodowe",
        price: 250,
        city: "Radomsko",
        condition: "Po regeneracji",
        make: "Volkswagen",
        model: "Golf V / Touran",
        desc: "Sprawdzony na stole, weryfikacja komunikacji i pamięci. Odbiór osobisty lub wysyłka.",
        createdAt: Date.now() - 3600000
      },
      {
        id: 2,
        title: "Komplet felg aluminiowych 16 cali 5x112 — proste, bez pęknięć",
        category: "Motoryzacja — Felgi i opony",
        price: 680,
        city: "Częstochowa",
        condition: "Używany",
        make: "Audi / VW",
        model: "A4 / Passat / Golf",
        desc: "Normalne ślady użytkowania, ranty ładne. Możliwość dowozu w okolicy.",
        createdAt: Date.now() - 7200000
      },
      {
        id: 3,
        title: "Stacja lutownicza hot-air + kolba — sprawna, komplet końcówek",
        category: "Elektronika — Warsztat i pomiarowe",
        price: 290,
        city: "Piotrków Trybunalski",
        condition: "Używany",
        make: "",
        model: "",
        desc: "Grzeje równo, regulacja temperatury i nawiewu działa bez zarzutu.",
        createdAt: Date.now() - 10800000
      }
    ];

    function loadAds() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return INITIAL_ADS;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length ? parsed : INITIAL_ADS;
      } catch {
        return INITIAL_ADS;
      }
    }

    function saveAds(list) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch {}
    }

    let ads = loadAds();
    let activeCategory = "ALL";

    const qCategory = document.getElementById("qCategory");
    const adCategory = document.getElementById("adCategory");
    const catsStrip = document.getElementById("catsStrip");
    const addPanel = document.getElementById("addPanel");
    const autoExtra = document.getElementById("autoExtra");

    function initCategories() {
      qCategory.innerHTML = '<option value="ALL">Wszystkie kategorie</option>' +
        CATEGORIES.map(c => \`<option value="\${escapeAttr(c)}">\${escapeHtml(c)}</option>\`).join("");

      adCategory.innerHTML = CATEGORIES.map(c =>
        \`<option value="\${escapeAttr(c)}">\${escapeHtml(c)}</option>\`
      ).join("");

      renderCategoryPills();
      toggleAutoExtra();
    }

    function renderCategoryPills() {
      const pills = ['<button type="button" class="cat-pill ' + (activeCategory === "ALL" ? "active" : "") + '" data-cat="ALL">Wszystkie</button>'];
      CATEGORIES.forEach(cat => {
        const isActive = activeCategory === cat;
        pills.push(\`<button type="button" class="cat-pill \${isActive ? "active" : ""}" data-cat="\${escapeAttr(cat)}">\${escapeHtml(cat)}</button>\`);
      });
      catsStrip.innerHTML = pills.join("");
      catsStrip.querySelectorAll(".cat-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          activeCategory = btn.dataset.cat;
          qCategory.value = activeCategory;
          renderCategoryPills();
          renderAds();
        });
      });
    }

    function toggleAutoExtra() {
      const isAuto = adCategory.value.startsWith("Motoryzacja");
      autoExtra.classList.toggle("visible", isAuto);
    }

    function openAddPanel(focusTitle = true) {
      addPanel.classList.add("open");
      addPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      if (focusTitle) {
        setTimeout(() => document.getElementById("adTitle").focus(), 200);
      }
    }

    function closeAddPanel() {
      addPanel.classList.remove("open");
    }

    document.getElementById("toggleAddBtn").addEventListener("click", () => {
      if (addPanel.classList.contains("open")) {
        closeAddPanel();
      } else {
        openAddPanel(true);
      }
    });

    document.getElementById("cancelAddBtn").addEventListener("click", closeAddPanel);
    adCategory.addEventListener("change", toggleAutoExtra);

    document.getElementById("adForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const newAd = {
        id: Date.now(),
        title: document.getElementById("adTitle").value.trim(),
        category: adCategory.value,
        price: Number(document.getElementById("adPrice").value || 0),
        city: document.getElementById("adCity").value.trim(),
        condition: document.getElementById("adCondition").value,
        make: document.getElementById("adMake").value.trim(),
        model: document.getElementById("adModel").value.trim(),
        desc: document.getElementById("adDesc").value.trim(),
        createdAt: Date.now()
      };
      ads.unshift(newAd);
      saveAds(ads);
      e.target.reset();
      toggleAutoExtra();
      closeAddPanel();
      renderAds();
    });

    document.getElementById("searchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      activeCategory = qCategory.value;
      renderCategoryPills();
      renderAds();
    });

    document.getElementById("qInput").addEventListener("input", renderAds);
    document.getElementById("qCity").addEventListener("input", renderAds);
    document.getElementById("qCategory").addEventListener("change", () => {
      activeCategory = qCategory.value;
      renderCategoryPills();
      renderAds();
    });
    document.getElementById("sortSelect").addEventListener("change", renderAds);

    function renderAds() {
      const q = document.getElementById("qInput").value.trim().toLowerCase();
      const city = document.getElementById("qCity").value.trim().toLowerCase();
      const sort = document.getElementById("sortSelect").value;

      let list = ads.filter(a => {
        const matchCat = activeCategory === "ALL" || a.category === activeCategory;
        const matchCity = !city || (a.city || "").toLowerCase().includes(city);
        const hay = [a.title, a.category, a.city, a.make, a.model, a.desc].join(" ").toLowerCase();
        const matchQ = !q || hay.includes(q);
        return matchCat && matchCity && matchQ;
      });

      if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
      else if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
      else list.sort((a, b) => (b.createdAt || b.id) - (a.createdAt || a.id));

      document.getElementById("resultsCount").textContent =
        \`Znaleziono ogłoszeń: \${list.length}\`;

      const grid = document.getElementById("adsGrid");
      if (!list.length) {
        grid.innerHTML = '<div class="card full"><p class="ad-meta">Brak ogłoszeń dla podanych filtrów. Możesz dodać własne przyciskiem „+ Dodaj ogłoszenie”.</p></div>';
        return;
      }

      grid.innerHTML = list.map(a => {
        const veh = [a.make, a.model].filter(Boolean).join(" ");
        return \`
          <article class="ad-card">
            <div>
              <div class="ad-title">\${escapeHtml(a.title)}</div>
              <div class="ad-price">\${Number(a.price).toLocaleString("pl-PL")} zł</div>
              <div class="ad-meta">\${escapeHtml(a.city)} • \${escapeHtml(a.condition || "Używany")}</div>
              <span class="ad-badge">\${escapeHtml(a.category)}</span>
              \${veh ? \`<div class="ad-meta" style="margin-top:6px;">Pasuje do / dotyczy: \${escapeHtml(veh)}</div>\` : ""}
              \${a.desc ? \`<p class="ad-desc">\${escapeHtml(a.desc)}</p>\` : ""}
            </div>
          </article>
        \`;
      }).join("");
    }

    function escapeHtml(str) {
      return String(str)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
    }
    function escapeAttr(str) {
      return escapeHtml(str).replaceAll("'", "&#39;");
    }

    initCategories();
    renderAds();
  </script>
</body>
</html>`;

    return new Response(html, {
      headers: { "content-type": "text/html; charset=utf-8" }
    });
  }
};
