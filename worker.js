export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return new Response(JSON.stringify({ ok: true, app: "VENDOZA" }), {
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
      --bg: #0f172a;
      --card: #1e293b;
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --border: #334155;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }
    header {
      border-bottom: 1px solid var(--border);
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }
    .logo { font-size: 1.35rem; font-weight: 800; letter-spacing: 0.04em; color: var(--accent); }
    .container { max-width: 980px; margin: 24px auto; padding: 0 16px; }
    .grid { display: grid; grid-template-columns: 1fr 1.4fr; gap: 20px; }
    @media (max-width: 780px) { .grid { grid-template-columns: 1fr; } }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 18px;
    }
    h2 { margin: 0 0 14px; font-size: 1.1rem; }
    label { display: block; font-size: 0.9rem; color: var(--muted); margin-top: 10px; }
    input, select, textarea, button {
      width: 100%;
      margin-top: 6px;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: #0f172a;
      color: var(--text);
      font-size: 0.95rem;
    }
    button {
      background: var(--accent);
      color: #082f49;
      font-weight: 700;
      border: none;
      cursor: pointer;
      margin-top: 14px;
    }
    .ad {
      border-bottom: 1px solid var(--border);
      padding: 12px 0;
    }
    .ad:last-child { border-bottom: none; }
    .price { color: #4ade80; font-weight: 700; }
    .meta { font-size: 0.85rem; color: var(--muted); }
  </style>
</head>
<body>
  <header>
    <div class="logo">VENDOZA</div>
    <div class="meta">Ogólnopolski portal ogłoszeniowy • Start v0.1</div>
  </header>

  <div class="container">
    <div class="grid">
      <div class="card">
        <h2>Dodaj ogłoszenie</h2>
        <form id="adForm">
          <label>Tytuł</label>
          <input id="title" required placeholder="np. Felgi aluminiowe 16 5x112" />

          <label>Cena (PLN)</label>
          <input id="price" type="number" min="0" step="1" required placeholder="np. 650" />

          <label>Lokalizacja</label>
          <input id="city" required placeholder="np. Radomsko" />

          <label>Kategoria</label>
          <select id="category">
            <option>Motoryzacja</option>
            <option>Elektronika</option>
            <option>Dom i ogród</option>
            <option>Inne</option>
          </select>

          <label>Opis</label>
          <textarea id="desc" rows="3" placeholder="Krótki opis stanu i odbioru..."></textarea>

          <button type="submit">Opublikuj ogłoszenie</button>
        </form>
      </div>

      <div class="card">
        <h2>Aktualne ogłoszenia</h2>
        <input id="search" placeholder="Szukaj po tytule lub mieście..." />
        <div id="adsList"></div>
      </div>
    </div>
  </div>

  <script>
    const STORAGE_KEY = "vendoza_ads_v1";
    const defaultAds = [
      {
        id: 1,
        title: "Sterownik silnika po diagnostyce — test na stole",
        price: 250,
        city: "Radomsko",
        category: "Motoryzacja",
        desc: "Sprawdzony, gotowy do adaptacji lub dalszej konfiguracji."
      }
    ];

    function loadAds() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : defaultAds;
      } catch {
        return defaultAds;
      }
    }

    function saveAds(ads) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(ads)); } catch {}
    }

    let ads = loadAds();

    function renderAds() {
      const q = document.getElementById("search").value.trim().toLowerCase();
      const list = document.getElementById("adsList");
      const filtered = ads.filter(a =>
        a.title.toLowerCase().includes(q) || a.city.toLowerCase().includes(q)
      );

      if (!filtered.length) {
        list.innerHTML = '<p class="meta">Brak ogłoszeń spełniających kryteria.</p>';
        return;
      }

      list.innerHTML = filtered.map(a => \`
        <div class="ad">
          <div><strong>\${escapeHtml(a.title)}</strong></div>
          <div class="price">\${Number(a.price).toLocaleString("pl-PL")} zł</div>
          <div class="meta">\${escapeHtml(a.category)} • \${escapeHtml(a.city)}</div>
          <p>\${escapeHtml(a.desc || "")}</p>
        </div>
      \`).join("");
    }

    function escapeHtml(str) {
      return String(str)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
    }

    document.getElementById("adForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const newAd = {
        id: Date.now(),
        title: document.getElementById("title").value.trim(),
        price: document.getElementById("price").value,
        city: document.getElementById("city").value.trim(),
        category: document.getElementById("category").value,
        desc: document.getElementById("desc").value.trim()
      };
      ads.unshift(newAd);
      saveAds(ads);
      renderAds();
      e.target.reset();
    });

    document.getElementById("search").addEventListener("input", renderAds);
    renderAds();
  </script>
</body>
</html>`;

    return new Response(html, {
      headers: { "content-type": "text/html; charset=utf-8" }
    });
  }
};
