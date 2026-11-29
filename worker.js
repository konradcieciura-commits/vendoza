export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return new Response(JSON.stringify({ ok: true, app: "VENDOZA", version: "0.4.0" }), {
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
      background: rgba(12, 15, 23, 0.95);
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
      gap: 10px;
      flex-wrap: wrap;
    }
    .brand {
      display: flex;
      align-items: baseline;
      gap: 8px;
      text-decoration: none;
    }
    .logo {
      font-size: 1.45rem;
      font-weight: 900;
      letter-spacing: 0.05em;
      color: var(--accent);
      text-shadow: 0 0 18px rgba(245, 158, 11, 0.22);
    }
    .tagline {
      font-size: 0.8rem;
      color: var(--muted);
    }
    .top-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .btn-login-top {
      background: var(--card);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 14px;
      font-size: 0.9rem;
      font-weight: 700;
      cursor: pointer;
    }
    .btn-login-top:hover { border-color: var(--accent); }
    .btn-add-top {
      background: linear-gradient(135deg, #f59e0b, #ea580c);
      color: #140d04;
      font-weight: 800;
      border: none;
      border-radius: 10px;
      padding: 10px 16px;
      font-size: 0.92rem;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(245, 158, 11, 0.22);
    }
    .btn-add-top:hover { background: linear-gradient(135deg, #fbbf24, #f97316); }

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
    .panel {
      display: none;
      border-color: rgba(245, 158, 11, 0.45);
    }
    .panel.open { display: block; }

    .auth-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-bottom: 14px;
    }
    .auth-tab {
      background: var(--surface);
      color: var(--muted);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px;
      font-weight: 700;
      cursor: pointer;
    }
    .auth-tab.active {
      background: var(--accent-soft);
      color: #fcd34d;
      border-color: var(--accent);
    }

    .social-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 12px;
    }
    @media (max-width: 560px) {
      .social-row { grid-template-columns: 1fr; }
    }
    .btn-apple {
      background: #f8fafc;
      color: #090d16;
      font-weight: 800;
      border: none;
      cursor: pointer;
    }
    .btn-fb {
      background: #1877f2;
      color: #ffffff;
      font-weight: 800;
      border: none;
      cursor: pointer;
    }
    .divider {
      text-align: center;
      font-size: 0.8rem;
      color: var(--muted);
      margin: 10px 0 6px;
    }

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

    .photo-preview {
      margin-top: 10px;
      display: none;
    }
    .photo-preview.has-img { display: block; }
    .photo-preview img {
      max-width: 240px;
      max-height: 170px;
      border-radius: 10px;
      border: 1px solid var(--border);
      object-fit: cover;
      display: block;
    }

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
      overflow: hidden;
      display: flex;
      flex-direction: column;
      cursor: pointer;
      transition: border-color 0.15s ease, transform 0.15s ease;
    }
    .ad-card:hover {
      border-color: rgba(245, 158, 11, 0.65);
      transform: translateY(-2px);
    }
    .ad-thumb {
      width: 100%;
      height: 175px;
      object-fit: cover;
      background: #0b0f19;
      display: block;
    }
    .ad-no-img {
      width: 100%;
      height: 120px;
      background: #0f1522;
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--muted);
      font-size: 0.85rem;
    }
    .ad-body {
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      flex: 1;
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

    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 50;
      background: rgba(5, 8, 15, 0.82);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      overflow-y: auto;
    }
    .modal-backdrop.open { display: flex; }
    .modal-box {
      background: var(--card);
      border: 1px solid rgba(245, 158, 11, 0.45);
      border-radius: 16px;
      max-width: 680px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      padding: 20px;
    }
    .modal-img {
      width: 100%;
      max-height: 360px;
      object-fit: cover;
      border-radius: 12px;
      margin-bottom: 14px;
      border: 1px solid var(--border);
    }
    .user-pill {
      font-size: 0.85rem;
      color: #fcd34d;
      padding: 6px 10px;
      border-radius: 8px;
      background: var(--accent-soft);
    }
    .auth-msg {
      margin-top: 10px;
      font-size: 0.85rem;
      color: #fcd34d;
    }
  </style>
</head>
<body>
  <div class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="#">
        <span class="logo">VENDOZA</span>
        <span class="tagline">Ogłoszenia z całej Polski</span>
      </a>
      <div class="top-actions">
        <span id="userBadge" class="user-pill" style="display:none;"></span>
        <button type="button" class="btn-login-top" id="toggleLoginBtn">Zaloguj / Rejestracja</button>
        <button type="button" class="btn-add-top" id="toggleAddBtn">+ Dodaj ogłoszenie</button>
      </div>
    </div>
  </div>

  <section class="hero-search">
    <form class="search-box" id="searchForm">
      <input id="qInput" type="search" placeholder="Czego szukasz? np. felgi, sterownik, narzędzia..." />
      <select id="qCategory"></select>
      <input id="qCity" type="text" placeholder="Miejscowość (np. Radomsko)" />
      <button type="submit" class="btn-add-top" style="margin:0;">Szukaj</button>
    </form>
  </section>

  <main class="container">
    <!-- Panel logowania i rejestracji -->
    <section class="card panel" id="loginPanel">
      <h2>Konto w VENDOZA</h2>

      <div id="loggedInBox" style="display:none;">
        <p class="ad-meta">Zalogowano jako: <strong id="loggedInName" style="color:#fffbeb;"></strong></p>
        <button type="button" class="btn-secondary" id="logoutBtn">Wyloguj się</button>
      </div>

      <div id="authFormsWrap">
        <div class="auth-tabs">
          <button type="button" class="auth-tab active" id="tabLoginBtn">Zaloguj się</button>
          <button type="button" class="auth-tab" id="tabRegisterBtn">Zarejestruj się</button>
        </div>

        <div class="social-row">
          <button type="button" class="btn-apple" id="appleAuthBtn">Kontynuuj przez Apple</button>
          <button type="button" class="btn-fb" id="fbAuthBtn">Kontynuuj przez Facebooka</button>
        </div>
        <div class="divider">lub wpisz dane konta</div>

        <form id="loginForm">
          <label>Login lub e-mail *</label>
          <input id="loginUser" required placeholder="np. sprzedawca_pl" />
          <label>Hasło *</label>
          <input id="loginPass" type="password" required placeholder="Wpisz hasło" />
          <button type="submit" class="btn-submit">Zaloguj się</button>
        </form>

        <form id="registerForm" style="display:none;">
          <label>Nazwa użytkownika / nick *</label>
          <input id="regUser" required placeholder="np. sprzedawca_radomsko" />
          <label>E-mail lub telefon *</label>
          <input id="regContact" required placeholder="np. kontakt@domena.pl lub 600..." />
          <label>Hasło *</label>
          <input id="regPass" type="password" required minlength="4" placeholder="Minimum 4 znaki" />
          <button type="submit" class="btn-submit">Zarejestruj się</button>
        </form>

        <div id="authMsg" class="auth-msg"></div>
      </div>

      <button type="button" class="btn-secondary" id="closeLoginBtn">Zamknij panel</button>
    </section>

    <!-- Panel dodawania ogłoszenia -->
    <section class="card panel" id="addPanel">
      <h2>Nowe ogłoszenie w VENDOZA</h2>
      <form id="adForm">
        <div class="form-grid">
          <div class="full">
            <label>Tytuł ogłoszenia *</label>
            <input id="adTitle" required placeholder="np. Felgi aluminiowe 17 5x112 — komplet" />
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
            <label>Zdjęcie ogłoszenia</label>
            <input id="adPhoto" type="file" accept="image/*" />
            <div class="photo-preview" id="photoPreviewWrap">
              <img id="photoPreviewImg" alt="Podgląd zdjęcia" />
              <button type="button" class="btn-secondary" id="clearPhotoBtn">Usuń zdjęcie</button>
            </div>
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
            <textarea id="adDesc" rows="3" placeholder="Opisz stan, parametry, kontakt lub odbiór osobisty..."></textarea>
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

  <div class="modal-backdrop" id="adModal" aria-hidden="true">
    <div class="modal-box" id="adModalContent"></div>
  </div>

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

    const ADS_KEY = "vendoza_ads_v4";
    const USERS_KEY = "vendoza_users_v1";
    const SESSION_KEY = "vendoza_user_v1";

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
        author: "Konto testowe VENDOZA",
        photo: "",
        desc: "Sprawdzony na stole, weryfikacja komunikacji i pamięci. Odbiór osobisty lub wysyłka po uzgodnieniu.",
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
        author: "Konto testowe VENDOZA",
        photo: "",
        desc: "Normalne ślady użytkowania, ranty ładne. Kliknij ogłoszenie, aby zobaczyć pełne informacje.",
        createdAt: Date.now() - 7200000
      }
    ];

    function loadAds() {
      try {
        const raw = localStorage.getItem(ADS_KEY);
        if (!raw) return INITIAL_ADS;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length ? parsed : INITIAL_ADS;
      } catch {
        return INITIAL_ADS;
      }
    }

    function saveAds(list) {
      try { localStorage.setItem(ADS_KEY, JSON.stringify(list)); } catch {}
    }

    function loadUsers() {
      try {
        const raw = localStorage.getItem(USERS_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch {
        return [];
      }
    }

    function saveUsers(list) {
      try { localStorage.setItem(USERS_KEY, JSON.stringify(list)); } catch {}
    }

    function loadUser() {
      try { return localStorage.getItem(SESSION_KEY) || ""; } catch { return ""; }
    }

    function saveUser(u) {
      try {
        if (u) localStorage.setItem(SESSION_KEY, u);
        else localStorage.removeItem(SESSION_KEY);
      } catch {}
    }

    let ads = loadAds();
    let users = loadUsers();
    let currentUser = loadUser();
    let activeCategory = "ALL";
    let currentPhotoData = "";

    const qCategory = document.getElementById("qCategory");
    const adCategory = document.getElementById("adCategory");
    const catsStrip = document.getElementById("catsStrip");
    const addPanel = document.getElementById("addPanel");
    const loginPanel = document.getElementById("loginPanel");
    const autoExtra = document.getElementById("autoExtra");
    const adModal = document.getElementById("adModal");
    const adModalContent = document.getElementById("adModalContent");
    const tabLoginBtn = document.getElementById("tabLoginBtn");
    const tabRegisterBtn = document.getElementById("tabRegisterBtn");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const authMsg = document.getElementById("authMsg");

    function setAuthMode(mode) {
      const isReg = mode === "register";
      tabLoginBtn.classList.toggle("active", !isReg);
      tabRegisterBtn.classList.toggle("active", isReg);
      loginForm.style.display = isReg ? "none" : "block";
      registerForm.style.display = isReg ? "block" : "none";
      authMsg.textContent = "";
    }

    tabLoginBtn.addEventListener("click", () => setAuthMode("login"));
    tabRegisterBtn.addEventListener("click", () => setAuthMode("register"));

    function completeLogin(displayName) {
      currentUser = displayName;
      saveUser(currentUser);
      updateAuthUI();
      loginPanel.classList.remove("open");
    }

    // Hook pod przyszłe prawdziwe OAuth (Apple / Facebook)
    document.getElementById("appleAuthBtn").addEventListener("click", () => {
      completeLogin("Użytkownik Apple");
    });

    document.getElementById("fbAuthBtn").addEventListener("click", () => {
      completeLogin("Użytkownik Facebook");
    });

    function updateAuthUI() {
      const badge = document.getElementById("userBadge");
      const toggleLoginBtn = document.getElementById("toggleLoginBtn");
      const loggedInBox = document.getElementById("loggedInBox");
      const authFormsWrap = document.getElementById("authFormsWrap");
      const loggedInName = document.getElementById("loggedInName");

      if (currentUser) {
        badge.textContent = "Konto: " + currentUser;
        badge.style.display = "inline-block";
        toggleLoginBtn.textContent = "Konto";
        loggedInBox.style.display = "block";
        authFormsWrap.style.display = "none";
        loggedInName.textContent = currentUser;
      } else {
        badge.style.display = "none";
        toggleLoginBtn.textContent = "Zaloguj / Rejestracja";
        loggedInBox.style.display = "none";
        authFormsWrap.style.display = "block";
      }
    }

    document.getElementById("toggleLoginBtn").addEventListener("click", () => {
      addPanel.classList.remove("open");
      loginPanel.classList.toggle("open");
      if (loginPanel.classList.contains("open")) {
        loginPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    document.getElementById("closeLoginBtn").addEventListener("click", () => {
      loginPanel.classList.remove("open");
    });

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const loginVal = document.getElementById("loginUser").value.trim().toLowerCase();
      const passVal = document.getElementById("loginPass").value;
      const found = users.find(u =>
        (u.username.toLowerCase() === loginVal || (u.contact || "").toLowerCase() === loginVal) &&
        u.password === passVal
      );
      if (found) {
        loginForm.reset();
        completeLogin(found.username);
      } else {
        authMsg.textContent = "Nie znaleziono konta lub złe hasło. Kliknij «Zarejestruj się», aby utworzyć nowe konto.";
      }
    });

    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("regUser").value.trim();
      const contact = document.getElementById("regContact").value.trim();
      const password = document.getElementById("regPass").value;
      if (!username || !contact || password.length < 4) return;

      const exists = users.some(u => u.username.toLowerCase() === username.toLowerCase());
      if (exists) {
        authMsg.textContent = "Taka nazwa użytkownika już istnieje. Wybierz inną.";
        return;
      }

      users.push({ username, contact, password, createdAt: Date.now() });
      saveUsers(users);
      registerForm.reset();
      completeLogin(username);
    });

    document.getElementById("logoutBtn").addEventListener("click", () => {
      currentUser = "";
      saveUser("");
      updateAuthUI();
    });

    document.getElementById("adPhoto").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxSide = 900;
          let { width, height } = img;
          if (width > maxSide || height > maxSide) {
            if (width > height) {
              height = Math.round((height * maxSide) / width);
              width = maxSide;
            } else {
              width = Math.round((width * maxSide) / height);
              height = maxSide;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          currentPhotoData = canvas.toDataURL("image/jpeg", 0.78);
          document.getElementById("photoPreviewImg").src = currentPhotoData;
          document.getElementById("photoPreviewWrap").classList.add("has-img");
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("clearPhotoBtn").addEventListener("click", () => {
      currentPhotoData = "";
      document.getElementById("adPhoto").value = "";
      document.getElementById("photoPreviewImg").src = "";
      document.getElementById("photoPreviewWrap").classList.remove("has-img");
    });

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

    document.getElementById("toggleAddBtn").addEventListener("click", () => {
      loginPanel.classList.remove("open");
      addPanel.classList.toggle("open");
      if (addPanel.classList.contains("open")) {
        addPanel.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => document.getElementById("adTitle").focus(), 180);
      }
    });

    document.getElementById("cancelAddBtn").addEventListener("click", () => {
      addPanel.classList.remove("open");
    });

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
        author: currentUser || "Gość",
        photo: currentPhotoData,
        desc: document.getElementById("adDesc").value.trim(),
        createdAt: Date.now()
      };
      ads.unshift(newAd);
      saveAds(ads);
      e.target.reset();
      currentPhotoData = "";
      document.getElementById("photoPreviewImg").src = "";
      document.getElementById("photoPreviewWrap").classList.remove("has-img");
      toggleAutoExtra();
      addPanel.classList.remove("open");
      renderAds();
    });

    function openAdModal(ad) {
      const veh = [ad.make, ad.model].filter(Boolean).join(" ");
      adModalContent.innerHTML = \`
        \${ad.photo ? \`<img class="modal-img" src="\${ad.photo}" alt="\${escapeAttr(ad.title)}" />\` : ""}
        <div class="ad-price" style="font-size:1.35rem;">\${Number(ad.price).toLocaleString("pl-PL")} zł</div>
        <h2 style="margin-top:6px;">\${escapeHtml(ad.title)}</h2>
        <div class="ad-meta">\${escapeHtml(ad.city)} • \${escapeHtml(ad.condition || "Używany")} • Dodane przez: \${escapeHtml(ad.author || "Gość")}</div>
        <span class="ad-badge">\${escapeHtml(ad.category)}</span>
        \${veh ? \`<p class="ad-meta" style="margin-top:10px;"><strong>Pojazd / dopasowanie:</strong> \${escapeHtml(veh)}</p>\` : ""}
        <p class="ad-desc" style="margin-top:12px;white-space:pre-line;">\${escapeHtml(ad.desc || "Brak dodatkowego opisu.")}</p>
        <button type="button" class="btn-secondary" id="closeModalBtn" style="margin-top:18px;">Zamknij ogłoszenie</button>
      \`;
      adModal.classList.add("open");
      document.getElementById("closeModalBtn").addEventListener("click", closeAdModal);
    }

    function closeAdModal() {
      adModal.classList.remove("open");
    }

    adModal.addEventListener("click", (e) => {
      if (e.target === adModal) closeAdModal();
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
        const hay = [a.title, a.category, a.city, a.make, a.model, a.desc, a.author].join(" ").toLowerCase();
        const matchQ = !q || hay.includes(q);
        return matchCat && matchCity && matchQ;
      });

      if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
      else if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
      else list.sort((a, b) => (b.createdAt || b.id) - (a.createdAt || a.id));

      document.getElementById("resultsCount").textContent =
        \`Znaleziono ogłoszeń: \${list.length} (kliknij ogłoszenie, aby otworzyć)\`;

      const grid = document.getElementById("adsGrid");
      if (!list.length) {
        grid.innerHTML = '<div class="card full"><p class="ad-meta">Brak ogłoszeń dla podanych filtrów.</p></div>';
        return;
      }

      grid.innerHTML = "";
      list.forEach(a => {
        const card = document.createElement("article");
        card.className = "ad-card";
        const veh = [a.make, a.model].filter(Boolean).join(" ");
        card.innerHTML = \`
          \${a.photo
            ? \`<img class="ad-thumb" src="\${a.photo}" alt="\${escapeAttr(a.title)}" />\`
            : \`<div class="ad-no-img">Brak zdjęcia • Kliknij, aby otworzyć</div>\`
          }
          <div class="ad-body">
            <div class="ad-title">\${escapeHtml(a.title)}</div>
            <div class="ad-price">\${Number(a.price).toLocaleString("pl-PL")} zł</div>
            <div class="ad-meta">\${escapeHtml(a.city)} • \${escapeHtml(a.condition || "Używany")}</div>
            <span class="ad-badge">\${escapeHtml(a.category)}</span>
            \${veh ? \`<div class="ad-meta" style="margin-top:4px;">\${escapeHtml(veh)}</div>\` : ""}
          </div>
        \`;
        card.addEventListener("click", () => openAdModal(a));
        grid.appendChild(card);
      });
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

    updateAuthUI();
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
