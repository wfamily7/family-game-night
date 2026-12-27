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
  // Silk on a Fire TV can send a "desktop" name tag with no AFT in it. Silk that is not on a Fire tablet (KF...) is a TV.
  const guessTV = /\bAFT|SMART-TV|SmartTV|Tizen|Web0S|BRAVIA|GoogleTV|Android TV|CrKey/i.test(ua) || (/Silk/.test(ua) && !/\bKF[A-Z]{2,6}\b|Mobile/.test(ua));
  // Phones are under 500 wide on their short side. (A Fire TV page can be 960 x 540, so 600 would call it a phone.)
  const guessPhone = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 500;
  const guessed = guessTV ? "tv" : guessPhone ? "phone" : "desktop";
  const chosen = store.get("fgn-device");
  const device = NAMES[chosen] ? chosen : guessed;
  document.documentElement.dataset.device = device;
  window.FGN_DEVICE = device;

  // ---------- TV: same picture on every TV ----------
  // Fire TV's browser (Silk) often lays a 1080p TV out as about 960 x 540 page pixels, with its own bar on top.
  // The TV layouts were made and tested at 1920 x 1080, so on a smaller page we zoom out to fit that size.
  // The text then looks the same size on the TV, and nothing falls off the bottom of the screen.
  if (device === "tv") {
    // First choice: ask the browser to lay the page out 1920 wide (Silk is a phone-style browser and
    // follows the viewport tag). If it does not, zoom the page out instead.
    const vp = document.querySelector('meta[name="viewport"]');
    if (vp) vp.setAttribute("content", "width=1920");
    const fit = () => {
      const de = document.documentElement; de.style.zoom = ""; de.classList.remove("fgn-fit"); de.style.removeProperty("--vh100");
      const w = innerWidth, h = innerHeight;
      if (w >= 1700) return;   // already a full-size page
      const z = Math.max(0.4, Math.min(w / 1920, h / 1000));
      de.style.zoom = z.toFixed(3);
      de.classList.add("fgn-fit");   // style.css then uses the full-size TV sizes (as at 1400 px and up)
      // Zoom does not change "100vh", so pages that size things by screen height use --vh100 instead.
      de.style.setProperty("--vh100", Math.round(h / z) + "px");
    };
    fit(); addEventListener("resize", fit);
  }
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

  // ---------- prompts used tonight ----------
  // FGN.used(lib) returns a list of prompts already shown tonight, shared by every game that uses the
  // same library and kept through "New game". It is forgotten after 2 hours with no new prompt.
  // It works like a Set: has(x), add(x), delete(x), size. Use the English text as x.
  // Libraries: "words" for every word you act, draw, describe or guess (Charades, Pictionary, Heads Up,
  // Three Rounds, Just One, Don't Say It, Cross Clues). Question games use their own name, e.g. "trivia".
  const GAP = 2 * 3600 * 1000;
  const usedLists = {};
  function used(lib) {
    if (usedLists[lib]) return usedLists[lib];
    const key = "fgn-used-" + lib;
    let set = new Set(), t = 0;
    const load = () => {
      let o = null; try { o = JSON.parse(store.get(key) || "null"); } catch (e) {}
      if (o && Date.now() - o.t < GAP) { set = new Set(o.items); t = o.t; } else { set = new Set(); t = 0; }
    };
    const keep = () => { t = Date.now(); store.set(key, JSON.stringify({ t, items: [...set] })); };
    load();
    // Another game or tab may have added prompts, so read again before each change and when coming back.
    addEventListener("storage", e => { if (e.key === key) load(); });
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") load(); });
    // All-time count: how many nights each prompt has been used on this device. It never resets,
    // so games can pick the least-used prompts first (see FGN.leastUsedFirst).
    const ckey = "fgn-count-" + lib;
    const counts = () => { try { return JSON.parse(store.get(ckey) || "{}") || {}; } catch (e) { return {}; } };
    const api = {
      has: x => { if (t && Date.now() - t >= GAP) load(); return set.has(x); },
      add: x => { load(); if (!set.has(x)) { const c = counts(); c[x] = (c[x] || 0) + 1; store.set(ckey, JSON.stringify(c)); } set.add(x); keep(); return api; },
      count: x => counts()[x] || 0,
      delete: x => { load(); const r = set.delete(x); keep(); return r; },
      get size() { return set.size; },
      [Symbol.iterator]: () => set.values()
    };
    return usedLists[lib] = api;
  }

  // ---------- pause when the screen closes ----------
  // A timer game calls FGN.onClose(fn). When this screen is hidden (phone locked, app switched,
  // tab closed), fn runs so the game can pause its timer. Same rule in every timer game.
  const closeFns = [];
  const runClose = () => closeFns.forEach(f => { try { f(); } catch (e) {} });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") runClose(); });
  addEventListener("pagehide", runClose);
  const onClose = fn => { if (typeof fn === "function") closeFns.push(fn); };

  // FGN.leastUsedFirst(lib, items, keyOf): the items in the order to use them. Not used tonight first,
  // then the fewest uses ever, in random order among equals. keyOf(item) gives the English text.
  function leastUsedFirst(lib, items, keyOf) {
    const u = used(lib), c = (() => { try { return JSON.parse(store.get("fgn-count-" + lib) || "{}") || {}; } catch (e) { return {}; } })();
    return items.map(x => { const k = keyOf ? keyOf(x) : x; return { x, a: u.has(k) ? 1 : 0, b: c[k] || 0, r: Math.random() }; })
      .sort((p, q) => p.a - q.a || p.b - q.b || p.r - q.r).map(o => o.x);
  }

  // ---------- keep score or not ----------
  // Every game can be played just for fun. FGN.keepScore() is false when "No score" is picked for this game.
  // Games hide anything marked data-score and skip the winner screen. The choice is saved per game.
  // A game puts <div class="row" data-score-toggle></div> in its settings; the two buttons are drawn here.
  // When the choice changes, window.fgnScoreChanged() runs if the game has one.
  const scoreKey = "fgn-noscore-" + location.pathname;
  const keepScore = () => store.get(scoreKey) !== "1";
  const applyScore = () => document.documentElement.classList.toggle("fgn-noscore", !keepScore());
  applyScore();
  function drawScoreToggles() {
    document.querySelectorAll("[data-score-toggle]").forEach(box => {
      box.innerHTML = "";
      [[true, "Keep score"], [false, "No score, just for fun"]].forEach(([v, label]) => {
        const b = document.createElement("button"); b.type = "button"; b.textContent = label;
        b.className = keepScore() === v ? "on" : "";
        b.onclick = () => { store.set(scoreKey, v ? null : "1"); applyScore(); drawScoreToggles(); if (typeof window.fgnScoreChanged === "function") window.fgnScoreChanged(); };
        box.appendChild(b);
      });
    });
  }
  const setNoScore = on => { store.set(scoreKey, on ? "1" : null); applyScore(); };   // room games: phones follow the host

  window.FGN = { device, qr, joinQR, stale, used, onClose, leastUsedFirst, keepScore, setNoScore, drawScoreToggles };

  // ---------- page extras, once the page is built ----------
  function ready(fn) { document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fn) : fn(); }
  ready(() => {
    drawScoreToggles();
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

    // "Playing on" line: one tap on Phone, Laptop or TV picks it directly.
    const line = document.createElement("div");
    line.id = "deviceLine";
    line.innerHTML = '<span>Playing on:</span> ';
    ["phone", "desktop", "tv"].forEach(d => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = NAMES[d];
      b.setAttribute("aria-pressed", d === device); if (d === device) b.className = "on";
      b.onclick = () => { if (d === device) return; store.set("fgn-device", d === guessed ? null : d); location.reload(); };
      line.appendChild(b);
    });
    main.appendChild(line);

    // New game: one button in the same place on every game, top right next to "All games".
    // It presses the game's own New game button (so the game's own "are you sure?" still runs),
    // and that button is hidden from Game settings or the host screen so there is only one.
    const src = ["newgame", "hNew", "newGame"].map(id => document.getElementById(id)).find(Boolean);
    const back = main.querySelector('a[href="../"]');
    if (src && back) {
      const top = document.createElement("button");
      top.type = "button"; top.id = "topNew"; top.textContent = "↻ New game";
      top.onclick = () => src.click();
      back.parentElement.classList.add("topbar");
      back.after(top);
      // Hide the old button. If it sat alone in its row, hide the row too.
      const p = src.parentElement;
      const alone = p && p.classList.contains("row") && p.children.length === 1;
      (alone ? p : src).classList.add("fgn-moved");
      // Room games: show it only when the old button's screen is showing (the host screen, not the join screen).
      const from = alone ? p.parentElement : p;
      // Game settings may be hidden during play (Trivia), but New game should still show, so skip it.
      const live = () => { for (let e = from; e && e !== document.body; e = e.parentElement) { if (e.tagName !== "DETAILS" && getComputedStyle(e).display === "none") return false; } return true; };
      const sync = () => { top.style.display = live() ? "" : "none"; };
      sync(); setInterval(sync, 700);
    }

    // Phone, during play: the game marks <body> with "playing", "inturn" or "writing".
    // style.css then hides the top bar, title, panels and "Playing on" line, so only the game shows.
    // A small Menu button brings them back (and a game's own Pause brings them back too).
    if (device === "phone" && document.body.dataset.game) {
      const menu = document.createElement("button");
      menu.type = "button"; menu.id = "fgnMenu"; menu.textContent = "☰ Menu";
      // Opening the menu pauses the clock first (same as closing the screen), so settings and How to play can be used.
      menu.onclick = () => { const opening = !document.body.classList.contains("menu-open"); if (opening) runClose(); document.body.classList.toggle("menu-open", opening); menu.textContent = document.body.classList.contains("menu-open") ? "✕ Close menu" : "☰ Menu"; };
      document.body.appendChild(menu);
      // Games with a clock (#time): while it is counting down, mark the page "fgn-play".
      // When it stops (pause, time up, end of turn), the mark comes off and everything shows again.
      const clock = document.getElementById("time");
      if (clock) {
        let last = clock.textContent, changed = 0;
        setInterval(() => {
          const now = clock.textContent;
          if (now !== last) { last = now; changed = Date.now(); }
          document.body.classList.toggle("fgn-play", Date.now() - changed < 1600 && clock.offsetParent !== null);
        }, 400);
      }
      // When play stops (pause, end of turn), close the menu so the next turn starts clean.
      new MutationObserver(() => {
        const playing = /\b(playing|inturn|writing|fgn-play)\b/.test(document.body.className);
        if (!playing && document.body.classList.contains("menu-open")) { document.body.classList.remove("menu-open"); menu.textContent = "☰ Menu"; }
      }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }

    if (device === "phone") return;

    if (device === "tv") {
      const bar = main.querySelector("p.topbar") || (back && back.parentElement);
      // Full screen hides Silk's own bar at the top, so more of the game fits. Not every TV browser allows it.
      const de = document.documentElement;
      if (bar && de.requestFullscreen) {
        const fs = document.createElement("button");
        fs.type = "button"; fs.id = "topFull";
        const label = () => { fs.textContent = document.fullscreenElement ? "Exit full screen" : "⛶ Full screen"; };
        fs.onclick = () => { (document.fullscreenElement ? document.exitFullscreen() : de.requestFullscreen()).catch(() => {}); };
        document.addEventListener("fullscreenchange", label); label();
        (bar.querySelector("#topNew") || bar.lastElementChild).before(fs);
      }
      // The remote's Back button leaves the page. On a game, the first Back only warns, so a game is not lost by mistake.
      if (document.body.dataset.game && history.pushState) {
        let warned = 0;
        history.pushState({ fgnStay: 1 }, "");
        addEventListener("popstate", () => {
          if (Date.now() - warned < 4000) { history.back(); return; }
          warned = Date.now();
          history.pushState({ fgnStay: 1 }, "");
          const note = document.createElement("div");
          note.id = "freshNote"; note.setAttribute("role", "status");
          note.textContent = "Press Back again to leave this game.";
          document.body.appendChild(note); setTimeout(() => note.remove(), 4000);
        });
      }
    }

    // Phone-best games: show a QR code to open this game on a phone.
    if (document.body.dataset.best === "phone" && !store.get("fgn-here-" + location.pathname)) {
      const box = document.createElement("section");
      box.id = "phoneCard";
      if (device === "tv") box.dataset.tv = "side";   // on a TV it sits in the right column, so the game's start button stays on screen
      box.innerHTML = '<h2>Best on a phone</h2><p>Point your phone camera at this square to play there.</p>' +
                      '<div id="qr"></div><p class="url"></p><button type="button">Play here anyway</button>';
      const url = location.href.split("#")[0].split("?")[0];
      box.querySelector(".url").textContent = url.replace(/^https?:\/\//, "");
      box.querySelector("button").onclick = () => { store.set("fgn-here-" + location.pathname, "1"); box.remove(); };
      const after = main.querySelector(".banner, h1, header");
      after ? after.after(box) : main.prepend(box);
      qr(box.querySelector("#qr"), url);
    }

    // TV: two columns, so the game uses the whole width of the TV instead of a narrow phone column.
    // The game goes on the left. Anything a game marks data-tv="side" (scores, small buttons, How to play,
    // Game settings) goes in a column on the right, in page order. Works on <main> and on any box with class
    // "tv-grid" (room games use it on their host screen). Elements keep their ids, so the game code still works.
    if (device === "tv") {
      const cols = box => {
        const kids = [...box.children];
        if (!kids.some(k => k.dataset.tv === "side")) return;
        const isMain = box === main;
        const play = document.createElement("div"); play.className = "tv-play";
        const side = document.createElement("aside"); side.className = "tv-side";
        const wrap = document.createElement("div"); wrap.className = "tv-cols";
        wrap.append(play, side);
        // On <main>: the top bar and title stay above both columns; the "Playing on" line and small print stay below.
        const head = isMain ? kids.filter(k => k.matches("p.topbar, h1, p:first-child")) : [];
        const foot = isMain ? kids.filter(k => k.matches("#deviceLine, small, footer, script")) : [];
        for (const k of kids) {
          if (head.includes(k) || foot.includes(k) || k.tagName === "SCRIPT") continue;
          (k.dataset.tv === "side" ? side : play).appendChild(k);
        }
        const firstFoot = foot.find(f => f.parentElement === box);
        firstFoot ? box.insertBefore(wrap, firstFoot) : box.appendChild(wrap);
        box.classList.add("tv-has-cols");
      };
      cols(main);
      document.querySelectorAll(".tv-grid").forEach(cols);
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
