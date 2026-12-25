/* Family Game Night: device support for phones, laptops and TVs.
   - Works out the device: phone, desktop (laptop) or tv. Games read window.FGN_DEVICE.
   - "Playing on: ... Change" line at the bottom of every page, in case the guess is wrong.
   - Phone-best games (<body data-best="phone">) show a QR code on laptops and TVs.
   - Room games call FGN.joinQR(box, code) to show a "Scan to join" QR code.
   - Secret words (data-secret) stay hidden on laptops and TVs until "Show word" is pressed.
   - Arrow keys and the TV remote move between buttons. OK / Enter presses the button.
   Load this in <head>, right after shared/style.css. */
(function () {
  const ua = navigator.userAgent;
  const NAMES = { phone: "Phone", desktop: "Laptop", tv: "TV" };

  // ---------- which device ----------
  // Fire TV models start with "AFT" in the browser's name tag.
  // ?tv=1 on a link switches to TV, ?tv=0 switches back. The Change button does the same.
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  };
  const q = new URLSearchParams(location.search).get("tv");
  if (q === "1") store.set("fgn-device", "tv");
  if (q === "0") store.set("fgn-device", null);
  if (store.get("fgn-tv") === "1") store.set("fgn-device", "tv");   // older setting
  store.set("fgn-tv", null);
  const guessTV = /\bAFT|SMART-TV|SmartTV|Tizen|Web0S|BRAVIA|GoogleTV|Android TV|CrKey/i.test(ua);
  const guessPhone = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 600;
  const guessed = guessTV ? "tv" : guessPhone ? "phone" : "desktop";
  const chosen = store.get("fgn-device");
  const device = NAMES[chosen] ? chosen : guessed;
  document.documentElement.dataset.device = device;
  window.FGN_DEVICE = device;
  const shared = (document.currentScript && document.currentScript.src || "").replace(/tv\.js(\?.*)?$/, "");

  // ---------- QR codes ----------
  // FGN.qr(box, text) draws a QR code in box. FGN.joinQR(box, code) adds "Scan to join" for a room.
  let qrLoad = null;
  function loadQR() {
    if (window.qrcode) return Promise.resolve();
    return qrLoad = qrLoad || new Promise((ok, fail) => {
      const s = document.createElement("script"); s.src = shared + "qrcode.js"; s.onload = ok; s.onerror = fail; document.head.appendChild(s);
    });
  }
  function qr(box, text) {
    return loadQR().then(() => { const q = qrcode(0, "M"); q.addData(text); q.make(); box.innerHTML = q.createSvgTag({ cellSize: 8, margin: 2, scalable: true }); })
                   .catch(() => { box.remove(); });
  }
  function joinQR(box, code) {
    let wrap = box.querySelector(".joinqr");
    if (!wrap) {
      wrap = document.createElement("div"); wrap.className = "joinqr";
      wrap.innerHTML = '<div class="qrbox"></div><div class="qrtext">Scan with your phone camera to join</div>' +
                       '<button type="button" class="qrToggle"></button>';
      // Laptop and TV: the QR code can be hidden once everyone has joined, so the game fits on the screen.
      const offKey = "fgn-qroff-" + location.pathname, tog = wrap.querySelector(".qrToggle");
      // Remembered per room code, so a new room shows the QR code again.
      wrap.setOff = off => { wrap.classList.toggle("qr-off", off); tog.textContent = off ? "Show QR code to join" : "Hide QR code"; store.set(offKey, off ? wrap.dataset.code : null); };
      tog.onclick = () => wrap.setOff(!wrap.classList.contains("qr-off"));
      box.appendChild(wrap);
    }
    if (wrap.dataset.code !== String(code)) {
      wrap.dataset.code = String(code);
      wrap.setOff(store.get("fgn-qroff-" + location.pathname) === String(code));
    }
    const url = location.href.split("#")[0].split("?")[0] + "?join=" + encodeURIComponent(code);
    if (wrap.dataset.url === url) return;
    wrap.dataset.url = url;
    qr(wrap.querySelector(".qrbox"), url);
  }
  // ---------- coming back later ----------
  // If nobody used this game for 6 hours, the last game is over. The game starts fresh
  // but keeps names and settings. FGN.stale tells room games to skip "go back to your last room".
  const seenKey = "fgn-seen-" + location.pathname;
  const lastSeen = +store.get(seenKey) || 0;
  const stale = lastSeen > 0 && Date.now() - lastSeen > 6 * 3600 * 1000;
  let touched = Date.now();
  store.set(seenKey, String(touched));
  const touch = () => { if (Date.now() - touched > 60000) { touched = Date.now(); store.set(seenKey, String(touched)); } };
  addEventListener("pointerdown", touch, true);
  addEventListener("keydown", touch, true);
  addEventListener("pagehide", () => store.set(seenKey, String(Date.now())));

  window.FGN = { device, qr, joinQR, stale };

  // ---------- page extras, once the page is built ----------
  function ready(fn) { document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fn) : fn(); }
  ready(() => {
    const main = document.querySelector("main") || document.body;

    // Back after 6 hours or more: start a new game. A game can set window.fgnFresh to do it its own way
    // (for example to keep the list of words already played). Otherwise press its New game button.
    if (stale) {
      let done = false;
      if (typeof window.fgnFresh === "function") done = window.fgnFresh() !== false;
      else {
        const b = document.getElementById("newgame");
        if (b) { const ask = window.confirm; window.confirm = () => true; try { b.click(); done = true; } finally { window.confirm = ask; } }
      }
      if (done) {
        const note = document.createElement("div");
        note.id = "freshNote"; note.setAttribute("role", "status");
        note.textContent = "Welcome back! New game started. Names and settings are kept.";
        document.body.appendChild(note);
        setTimeout(() => note.remove(), 5000);
      }
    }

    // "Playing on" line. Change goes Phone -> Laptop -> TV -> Phone.
    const line = document.createElement("div");
    line.id = "deviceLine";
    line.innerHTML = '<span></span> <button type="button">Change</button>';
    line.querySelector("span").textContent = "Playing on: " + NAMES[device];
    line.querySelector("button").onclick = () => {
      const order = ["phone", "desktop", "tv"];
      const next = order[(order.indexOf(device) + 1) % 3];
      store.set("fgn-device", next === guessed ? null : next);
      location.reload();
    };
    main.appendChild(line);

    if (device === "phone") return;

    // Phone-best games: show a QR code to open this game on a phone.
    if (document.body.dataset.best === "phone" && !store.get("fgn-here-" + location.pathname)) {
      const box = document.createElement("section");
      box.id = "phoneCard";
      box.innerHTML = '<h2>Best on a phone</h2><p>Point your phone camera at this square to play there.</p>' +
                      '<div id="qr"></div><p class="url"></p><button type="button">Play here anyway</button>';
      const url = location.href.split("#")[0].split("?")[0];
      box.querySelector(".url").textContent = url.replace(/^https?:\/\//, "");
      box.querySelector("button").onclick = () => { store.set("fgn-here-" + location.pathname, "1"); box.remove(); };
      const after = main.querySelector(".banner, h1, header");
      after ? after.after(box) : main.prepend(box);
      qr(box.querySelector("#qr"), url);
    }

    // Secret words: hidden until someone presses Show word. Hidden again on each new word.
    document.querySelectorAll("[data-secret]").forEach(card => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "peek-keep peekBtn";
      card.prepend(btn);
      let timer = null;
      const hide = () => { clearTimeout(timer); card.classList.add("peek-hidden"); btn.innerHTML = "Show word<small>Everyone else, close your eyes</small>"; };
      // data-secret="hold" keeps the word showing until "Hide word" or the next word. Otherwise it hides after 6 seconds.
      const show = () => { card.classList.remove("peek-hidden"); btn.textContent = "Hide word"; clearTimeout(timer); if (card.dataset.secret !== "hold") timer = setTimeout(hide, 6000); };
      btn.onclick = () => card.classList.contains("peek-hidden") ? show() : hide();
      hide();
      new MutationObserver(list => {
        if (list.some(m => !btn.contains(m.target) && m.target !== btn)) hide();
      }).observe(card, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["src"] });
    });
  });

  // ---------- arrow keys and TV remote ----------
  const SEL = 'button:not([disabled]), a[href], summary, input, [tabindex]:not([tabindex="-1"])';
  const inClosed = el => {
    for (let p = el.parentElement; p; p = p.parentElement) {
      if (p.tagName === "DETAILS" && !p.open && !(el.tagName === "SUMMARY" && el.parentElement === p)) return true;
    }
    return false;
  };
  const seen = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden" && !inClosed(el); };
  // On window, so a game's own key handler on the page always runs first and can claim a key.
  window.addEventListener("keydown", e => {
    const dir = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
    if (!dir || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const cur = document.activeElement;
    // Text boxes keep left and right for the cursor. Up and down leave the box. Sliders keep all arrows.
    if (cur && cur.tagName === "TEXTAREA") return;
    if (cur && cur.tagName === "INPUT" && cur.type === "range") return;
    if (cur && cur.tagName === "INPUT" && cur.type !== "button" && dir[0] !== 0) return;
    const all = [...document.querySelectorAll(SEL)].filter(seen);
    if (!cur || cur === document.body || !all.includes(cur)) { if (all[0]) { all[0].focus(); e.preventDefault(); } return; }
    const a = cur.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    let best = null, bestScore = Infinity;
    for (const el of all) {
      if (el === cur) continue;
      const b = el.getBoundingClientRect(), dx = b.left + b.width / 2 - ax, dy = b.top + b.height / 2 - ay;
      const along = dx * dir[0] + dy * dir[1];
      if (along <= 4) continue;
      const score = along + Math.abs(dx * dir[1] + dy * dir[0]) * 2;
      if (score < bestScore) { bestScore = score; best = el; }
    }
    if (best) { best.focus(); best.scrollIntoView({ block: "nearest", behavior: "smooth" }); e.preventDefault(); }
  });
})();
