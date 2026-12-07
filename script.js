/* Moon Coffee & Restaurant: concept redesign
   Plain JavaScript, no build step. Renders the menu, gallery, hours, order tray
   and contact form from the data below. */
(() => {
  "use strict";

  const PHONE_DISPLAY = "020 3015 9278";
  const EMAIL = "info@mooncoffee.co.uk";
  const UPLOADS = "img/";

  // Opening hours, 24h format. Same every day for now: confirm with the owner.
  const HOURS = { open: "09:00", close: "23:00" };
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  // Menu, taken from the restaurant's own menu (March 2022 PDF). Prices to be confirmed.
  // diet: veg | fish | meat
  const MENU = [
    { id: "breakfast", label: "Breakfast", bn: "নাস্তা", accent: "var(--gold)", items: [
      { name: "Espresso & croissant", price: 2.4, diet: "veg", desc: "The quick morning deal." },
      { name: "2 parathas with egg or mixed veg", bn: "পরোটা", price: 3.5, diet: "veg", desc: "Flaky parathas, made to order.", star: true },
      { name: "2 parathas with chicken curry", bn: "পরোটা", price: 6, diet: "meat" },
      { name: "2 parathas with beef", bn: "পরোটা", price: 6.5, diet: "meat" },
    ]},
    { id: "chai", label: "Chai & coffee", bn: "চা ও কফি", accent: "var(--pink)", items: [
      { name: "Moon Special crack tea", bn: "চা", price: 1.9, large: 2.4, diet: "veg", desc: "Our house chai. Strong, creamy, a little sweet.", star: true },
      { name: "Lemon tea", bn: "লেবু চা", price: 1.4, diet: "veg", desc: "Extra flavour +30p." },
      { name: "Ginger tea", bn: "আদা চা", price: 1.4, diet: "veg", desc: "Extra flavour +30p." },
      { name: "Espresso", price: 1.2, diet: "veg" },
      { name: "Latte", price: 1.9, large: 2.2, diet: "veg" },
      { name: "Cappuccino", price: 1.9, large: 2.2, diet: "veg" },
      { name: "Americano", price: 1.9, large: 2.2, diet: "veg" },
      { name: "Flat white", price: 1.9, large: 2.2, diet: "veg" },
      { name: "Mocha", price: 2.0, large: 2.4, diet: "veg" },
      { name: "Hot chocolate", price: 2.0, large: 2.4, diet: "veg" },
    ]},
    { id: "snacks", label: "Street snacks", bn: "জলখাবার", accent: "var(--teal)", items: [
      { name: "Jhal muri mix", bn: "ঝালমুড়ি", price: 3, large: 5, diet: "veg", desc: "Puffed rice tossed with onion, chilli and mustard oil.", star: true },
      { name: "Haleem", bn: "হালিম", price: 5, diet: "meat", desc: "Slow-cooked lentils, grains and meat.", star: true },
      { name: "Singara (samosa)", bn: "সিঙ্গারা", price: 1.2, diet: "veg" },
      { name: "Veg or chicken roll", price: 1.5, diet: "meat" },
      { name: "Chicken patties", price: 1.5, diet: "meat" },
      { name: "Egg chop", bn: "ডিম চপ", price: 1.5, diet: "veg" },
      { name: "Dal piyaju (portion)", bn: "পিঁয়াজু", price: 2, diet: "veg", desc: "Crispy lentil and onion fritters." },
      { name: "Chana & piyaju (portion)", price: 3, diet: "veg" },
      { name: "Bhapa pitha", bn: "ভাপা পিঠা", price: 2, diet: "veg", desc: "Steamed rice cake, a winter favourite." },
    ]},
    { id: "curry", label: "Curry & rice", bn: "ভাত ও তরকারি", accent: "var(--green)", items: [
      { name: "Kala bhuna", bn: "কালা ভুনা", price: 8, diet: "meat", desc: "Chattogram-style dark, slow-fried beef.", star: true },
      { name: "Beef curry", price: 7, diet: "meat" },
      { name: "Chicken curry", price: 7, diet: "meat" },
      { name: "Lamb or duck curry", price: 7.5, diet: "meat" },
      { name: "Ilish fish", bn: "ইলিশ", price: 8, diet: "fish", desc: "Hilsa, the national fish of Bangladesh.", star: true },
      { name: "Rupchanda fish", bn: "রূপচাঁদা", price: 7, diet: "fish" },
      { name: "Rui fish", bn: "রুই", price: 7, diet: "fish" },
      { name: "Koi fish", bn: "কই", price: 7, diet: "fish" },
      { name: "Boal fish", bn: "বোয়াল", price: 8, diet: "fish" },
      { name: "Koral fish", bn: "কোরাল", price: 7, diet: "fish" },
      { name: "Baim fish", bn: "বাইম", price: 7, diet: "fish" },
    ]},
    { id: "bhorta", label: "Bhorta", bn: "ভর্তা", accent: "var(--red)", items: [
      { name: "Shutki bhorta", bn: "শুঁটকি ভর্তা", price: 2, diet: "fish", desc: "Dried fish mash, fiery and bold." },
      { name: "Begun bhorta", bn: "বেগুন ভর্তা", price: 1.5, diet: "veg", desc: "Smoky mashed aubergine." },
      { name: "Shim bhorta", bn: "শিম ভর্তা", price: 1.5, diet: "veg", desc: "Mashed flat beans." },
      { name: "Aloo bhorta", bn: "আলু ভর্তা", price: 1, diet: "veg", desc: "Mashed potato with mustard oil and chilli." },
    ]},
    { id: "biryani", label: "Biryani", bn: "বিরিয়ানি", accent: "var(--gold)", items: [
      { name: "Beef biryani", price: 7, diet: "meat" },
      { name: "Lamb biryani", price: 7.5, diet: "meat" },
      { name: "Chicken roast with pilau", price: 7, diet: "meat", star: true },
    ]},
    { id: "drinks", label: "Sweets & drinks", bn: "মিষ্টি ও পানীয়", accent: "var(--pink)", items: [
      { name: "Lassi, plain or mango", bn: "লাচ্ছি", price: 3.5, diet: "veg" },
      { name: "Fresh orange juice", price: 3, diet: "veg" },
      { name: "Soft drink (330 ml)", price: 1.5, diet: "veg" },
      { name: "Pudding", price: 1.5, diet: "veg" },
      { name: "Yoghurt", bn: "দই", price: 1.5, diet: "veg" },
    ]},
  ];

  // Photos the restaurant already has on its current site.
  const GALLERY = [
    { src: "storefront.webp", w: 768, h: 576, caption: "Our shop on Crescent Road" },
    { src: "chotpoti.webp", w: 400, h: 400, caption: "Chai and something crispy" },
    { src: "fuchka.webp", w: 400, h: 300, caption: "Fuchka" },
    { src: "rui-fish-curry.webp", w: 800, h: 800, caption: "Rui fish curry" },
    { src: "paratha.webp", w: 400, h: 606, caption: "Paratha" },
    { src: "bhaji.webp", w: 768, h: 576, caption: "Fresh from the fryer" },
    { src: "pabda-fish.webp", w: 400, h: 400, caption: "Pabda fish" },
    { src: "haleem.webp", w: 800, h: 394, caption: "Haleem" },
    { src: "chicken-roast-pilau.webp", w: 400, h: 400, caption: "Chicken roast with pilau" },
    { src: "rupchanda-curry.webp", w: 800, h: 394, caption: "Rupchanda curry" },
    { src: "piyaju.webp", w: 400, h: 300, caption: "Piyaju" },
    { src: "beef-khichuri.webp", w: 400, h: 400, caption: "Beef khichuri" },
  ];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const money = (n) => `£${n.toFixed(2)}`;
  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Broken image fallback ---------- */
  function attachFallback(img) {
    const swap = () => {
      const box = document.createElement("div");
      box.className = "img-fallback";
      box.setAttribute("role", "img");
      box.setAttribute("aria-label", img.alt || "Photo");
      box.textContent = img.alt || "Moon Coffee";
      img.replaceWith(box);
    };
    // The image may have failed before this script ran.
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) swap();
    else img.addEventListener("error", swap, { once: true });
  }
  $$("img").forEach(attachFallback);

  /* ---------- Open / closed status + hours table ---------- */
  const toMinutes = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const fmt12 = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    const suffix = h >= 12 ? "pm" : "am";
    const h12 = h % 12 || 12;
    return m ? `${h12}:${String(m).padStart(2, "0")}${suffix}` : `${h12}${suffix}`;
  };

  function londonNow() {
    // Use London time so the badge is right for visitors anywhere.
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    return { day: get("weekday"), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
  }

  function renderHours() {
    const now = londonNow();
    const open = toMinutes(HOURS.open);
    const close = toMinutes(HOURS.close);
    const isOpen = now.minutes >= open && now.minutes < close;

    const badge = $("[data-open-status]");
    if (badge) {
      badge.classList.toggle("is-open", isOpen);
      badge.classList.toggle("is-closed", !isOpen);
      badge.textContent = isOpen ? `Open now · until ${fmt12(HOURS.close)}` : `Closed · opens ${fmt12(HOURS.open)}`;
    }

    const tbody = $("[data-hours] tbody");
    if (tbody) {
      const order = [1, 2, 3, 4, 5, 6, 0];
      tbody.innerHTML = order.map((i) => {
        const day = DAYS[i];
        const today = day === now.day;
        return `<tr class="${today ? "is-today" : ""}"><td>${day}${today ? " (today)" : ""}</td><td>${fmt12(HOURS.open)} – ${fmt12(HOURS.close)}</td></tr>`;
      }).join("");
    }
  }
  renderHours();
  setInterval(renderHours, 60_000);

  /* ---------- Menu ---------- */
  // On phones, open the menu on one section instead of all 46 dishes.
  const isPhone = window.matchMedia("(max-width: 700px)").matches;
  const state = { section: isPhone ? MENU[0].id : "all", diet: "all", query: "" };
  const tray = new Map(); // key -> { name, price, qty }

  const tabs = $("[data-tabs]");
  const grid = $("[data-menu]");

  const allTabs = [{ id: "all", label: "Everything" }, ...MENU.map(({ id, label }) => ({ id, label }))];
  tabs.innerHTML = allTabs.map((t, i) =>
    `<button class="tab" role="tab" type="button" data-tab="${t.id}" aria-selected="${t.id === state.section}">${t.label}</button>`
  ).join("");

  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tab]");
    if (!btn) return;
    state.section = btn.dataset.tab;
    $$("[data-tab]", tabs).forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
    renderMenu();
    btn.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  });

  $("[data-chips]").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-diet]");
    if (!chip) return;
    state.diet = chip.dataset.diet;
    $$("[data-diet]").forEach((c) => {
      const on = c === chip;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", String(on));
    });
    renderMenu();
  });

  $("[data-search]").addEventListener("input", (e) => {
    state.query = e.target.value.trim().toLowerCase();
    // A search looks through the whole menu, not just the open section.
    if (state.query && state.section !== "all") {
      state.section = "all";
      $$("[data-tab]", tabs).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === "all")));
    }
    renderMenu();
  });

  const dietLabel = { veg: "Veg", fish: "Fish", meat: "Meat" };

  function dishCard(item, section) {
    const key = `${section.id}:${item.name}`;
    const added = tray.has(key);
    const priceHtml = item.large
      ? `${money(item.price)}<small>Large ${money(item.large)}</small>`
      : money(item.price);
    return `
      <button type="button" class="dish ${added ? "is-added" : ""}" style="--accent:${section.accent}" data-key="${escapeHtml(key)}" data-name="${escapeHtml(item.name)}" data-price="${item.price}" aria-label="Add ${escapeHtml(item.name)}, ${money(item.price)}, to your tray">
        <span>
          <span class="dish__name">${escapeHtml(item.name)}</span>
          ${item.bn ? `<span class="dish__bn" lang="bn"> · ${item.bn}</span>` : ""}
        </span>
        <span class="dish__price">${priceHtml}</span>
        ${item.desc ? `<p class="dish__desc">${escapeHtml(item.desc)}</p>` : ""}
        <span class="dish__tag">
          <span class="tag tag--${item.diet}">${dietLabel[item.diet]}</span>
          ${item.star ? `<span class="tag tag--star">Favourite</span>` : ""}
          <span class="dish__add">${added ? "In your tray ✓" : "+ Add"}</span>
        </span>
      </button>`;
  }

  function renderMenu() {
    const q = state.query;
    let html = "";
    let count = 0;
    MENU.forEach((section) => {
      if (state.section !== "all" && state.section !== section.id) return;
      const items = section.items.filter((it) =>
        (state.diet === "all" || it.diet === state.diet) &&
        (!q || `${it.name} ${it.desc || ""} ${section.label}`.toLowerCase().includes(q))
      );
      if (!items.length) return;
      count += items.length;
      html += `<div class="menu-group"><h3>${section.label}</h3><span lang="bn">${section.bn}</span></div>`;
      html += items.map((it) => dishCard(it, section)).join("");
    });
    grid.innerHTML = count ? html : `<p class="menu__empty">Nothing matches that search. Try “fish”, “chai” or “biryani”.</p>`;
  }
  renderMenu();

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".dish");
    if (!card) return;
    const { key, name, price } = card.dataset;
    const line = tray.get(key) || { name, price: Number(price), qty: 0 };
    line.qty += 1;
    tray.set(key, line);
    renderTray();
    renderMenu();
  });

  /* ---------- Tray ---------- */
  const trayEl = $("[data-tray]");
  const trayBody = $("[data-tray-body]");
  const trayToggle = $("[data-tray-toggle]");

  function trayText() {
    const lines = [...tray.values()].map((l) => `${l.qty} x ${l.name} (${money(l.price * l.qty)})`);
    const total = [...tray.values()].reduce((s, l) => s + l.price * l.qty, 0);
    return `${lines.join("\n")}\nTotal: ${money(total)}`;
  }

  function renderTray() {
    const lines = [...tray.entries()];
    const count = lines.reduce((s, [, l]) => s + l.qty, 0);
    const total = lines.reduce((s, [, l]) => s + l.price * l.qty, 0);
    trayEl.hidden = count === 0;
    $("[data-tray-count]").textContent = count;
    $("[data-tray-total]").textContent = money(total);
    $("[data-tray-list]").innerHTML = lines.map(([key, l]) => `
      <li>
        <button type="button" data-dec="${escapeHtml(key)}" aria-label="Remove one ${escapeHtml(l.name)}">−</button>
        <span>${l.qty} × ${escapeHtml(l.name)}</span>
        <strong>${money(l.price * l.qty)}</strong>
      </li>`).join("");
    if (count === 0) { trayBody.hidden = true; trayToggle.setAttribute("aria-expanded", "false"); }
  }

  trayToggle.addEventListener("click", () => {
    const open = trayBody.hidden;
    trayBody.hidden = !open;
    trayToggle.setAttribute("aria-expanded", String(open));
  });

  $("[data-tray-list]").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-dec]");
    if (!btn) return;
    const line = tray.get(btn.dataset.dec);
    if (!line) return;
    line.qty -= 1;
    if (line.qty <= 0) tray.delete(btn.dataset.dec);
    renderTray();
    renderMenu();
  });

  $("[data-tray-clear]").addEventListener("click", () => { tray.clear(); renderTray(); renderMenu(); });

  $("[data-tray-copy]").addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(trayText());
      e.target.textContent = "Copied ✓";
    } catch {
      e.target.textContent = "Copy failed";
    }
    setTimeout(() => { e.target.textContent = "Copy list"; }, 2000);
  });

  /* ---------- Gallery + lightbox ---------- */
  const gallery = $("[data-gallery]");
  gallery.innerHTML = GALLERY.map((g, i) => `
    <button type="button" data-index="${i}" aria-label="Open photo: ${escapeHtml(g.caption)}">
      <img src="${UPLOADS}${g.src}" alt="${escapeHtml(g.caption)}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async">
      <span>${escapeHtml(g.caption)}</span>
    </button>`).join("");
  $$("img", gallery).forEach(attachFallback);

  const lb = $("[data-lightbox]");
  const lbImg = $("[data-lb-img]");
  const lbCap = $("[data-lb-caption]");
  let current = 0;

  function showPhoto(i) {
    current = (i + GALLERY.length) % GALLERY.length;
    const g = GALLERY[current];
    lbImg.src = UPLOADS + g.src;
    lbImg.alt = g.caption;
    lbCap.textContent = `${g.caption} · ${current + 1} / ${GALLERY.length}`;
  }

  gallery.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-index]");
    if (!btn || typeof lb.showModal !== "function") return;
    showPhoto(Number(btn.dataset.index));
    lb.showModal();
  });
  $("[data-lb-close]").addEventListener("click", () => lb.close());
  $("[data-lb-prev]").addEventListener("click", () => showPhoto(current - 1));
  $("[data-lb-next]").addEventListener("click", () => showPhoto(current + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.open) return;
    if (e.key === "ArrowLeft") showPhoto(current - 1);
    if (e.key === "ArrowRight") showPhoto(current + 1);
  });

  /* ---------- Contact form (opens the visitor's email app, no backend needed) ---------- */
  const form = $("[data-contact]");
  const formMsg = $("[data-form-msg]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    let valid = true;
    ["name", "message"].forEach((field) => {
      const input = form.elements[field];
      const bad = !data[field] || !data[field].trim();
      input.setAttribute("aria-invalid", String(bad));
      if (bad) valid = false;
    });
    if (!valid) { formMsg.textContent = "Please add your name and a short message."; return; }

    const subject = `Booking / enquiry from ${data.name}`;
    const body = [
      `Name: ${data.name}`,
      data.phone && `Phone: ${data.phone}`,
      data.date && `Date: ${data.date}`,
      data.people && `People: ${data.people}`,
      "",
      data.message,
    ].filter((l) => l !== undefined && l !== "").join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formMsg.textContent = `Opening your email app… If nothing happens, call us on ${PHONE_DISPLAY}.`;
  });

  /* ---------- Moon phase on scroll ---------- */
  const shadow = $("[data-moon-shadow]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (shadow && !reduceMotion) {
    let ticking = false;
    const update = () => {
      // From crescent (38%) to almost full (105%) across the first screen of scroll.
      const progress = Math.min(window.scrollY / window.innerHeight, 1);
      shadow.style.setProperty("--phase", `${38 + progress * 67}%`);
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  }

  $("[data-year]").textContent = new Date().getFullYear();
})();
