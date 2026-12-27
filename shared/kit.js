/* Family Game Night: shared tools for every game. Load it right after shared/tv.js:
     <script src="../shared/kit.js"></script>
   Everything sits on window.FGN, next to what tv.js puts there (device, onClose, qr, joinQR).

   FGN.$(id)                          the element with this id
   FGN.shuffle(list)                  mixes a list in place and returns it
   FGN.store.get(key, fallback)       reads saved data (JSON); store.set(key, value) saves it
   FGN.choices(id, items, value, fn)  a row of setting buttons. items: [[value, label], ...]. The chosen one is lit.
   FGN.langChoices(id, value, fn)     the standard "English only / English + 中文" buttons (values "en" and "zh")
   FGN.soundOn()                      call on a tap before the first sound (phones need a tap first)
   FGN.beep(freq, ms, delay, type)    one short tone (type: "sine" by default). FGN.buzzer() is the time's-up sound.
   FGN.wake.on() / FGN.wake.off()     keeps the screen on, where the browser allows it
   FGN.timer({...})                   a countdown that pauses by itself when the screen closes (see below)
   FGN.scoreList(box, rows, opts)     the standard score list
   FGN.backOrNew(text, backLabel, newLabel, onBack, onNew)
                                      two big buttons under #start: go back to the last game, or start a new one
   FGN.room                           phone rooms over PeerJS (see below)
*/
(function () {
  const F = window.FGN = window.FGN || {};

  // ---------- small helpers ----------
  F.$ = id => document.getElementById(id);
  F.shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  F.store = {
    get: (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  F.choices = (id, items, value, onPick) => {
    const box = typeof id === "string" ? F.$(id) : id; if (!box) return;
    box.innerHTML = "";
    items.forEach(([v, label]) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = label;
      b.className = String(v) === String(value) ? "on" : "";
      b.setAttribute("aria-pressed", String(v) === String(value));
      b.onclick = () => onPick(v);
      box.appendChild(b);
    });
  };
  F.langChoices = (id, value, onPick) => F.choices(id, [["en", "English only"], ["zh", "English + 中文"]], value, onPick);

  // ---------- sound and screen ----------
  let ac = null;
  F.soundOn = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); } catch (e) {} };
  F.beep = (freq, ms, delay, type) => {   // type: "sine" (default), "square", "sawtooth" or "triangle"
    if (!ac) return;
    try {
      const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + (delay || 0) / 1000;
      o.type = type || "sine"; o.frequency.value = freq; g.gain.value = 0.4; o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + ms / 1000);
    } catch (e) {}
  };
  F.buzzer = () => { F.beep(880, 300); F.beep(880, 300, 400); F.beep(660, 700, 800); if (navigator.vibrate) navigator.vibrate([400, 200, 400]); };
  let lock = null, wantLock = false;
  F.wake = {
    on() { wantLock = true; try { if (navigator.wakeLock && !lock) navigator.wakeLock.request("screen").then(l => { lock = l; l.addEventListener("release", () => { lock = null; }); }).catch(() => {}); } catch (e) {} },
    off() { wantLock = false; try { if (lock) lock.release(); } catch (e) {} lock = null; }
  };
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && wantLock) F.wake.on(); });

  // ---------- timer ----------
  // const t = FGN.timer({ onTick(left, paused), onEnd(), beepLast: 5, autoPause: true })
  //   t.start(seconds)  t.pause()  t.resume()  t.stop()  t.left()  t.running()  t.paused()
  //   t.restore(seconds) shows a saved time as paused (use it after a reload).
  // It counts real time, so a slow or locked phone does not make the turn longer.
  // With autoPause (on by default), closing or hiding the screen pauses it.
  F.timer = opts => {
    opts = opts || {};
    const beepLast = opts.beepLast == null ? 5 : opts.beepLast;
    let endAt = 0, leftSec = 0, iv = null, isPaused = false, shown = null;
    const tick = () => {
      const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      if (left !== shown) {
        if (shown !== null && left > 0 && left <= beepLast) F.beep(600, 120);
        shown = left; leftSec = left;
        opts.onTick && opts.onTick(left, false);
      }
      if (left <= 0) { clearInterval(iv); iv = null; F.wake.off(); opts.onEnd && opts.onEnd(); }
    };
    const t = {
      start(seconds) { clearInterval(iv); isPaused = false; leftSec = seconds; shown = null; endAt = Date.now() + seconds * 1000; F.wake.on(); iv = setInterval(tick, 250); tick(); },
      pause() { if (!iv) return; leftSec = Math.max(1, Math.ceil((endAt - Date.now()) / 1000)); clearInterval(iv); iv = null; isPaused = true; F.wake.off(); opts.onTick && opts.onTick(leftSec, true); opts.onPause && opts.onPause(leftSec); },
      resume() { if (!isPaused) return; t.start(leftSec); opts.onResume && opts.onResume(leftSec); },
      stop() { clearInterval(iv); iv = null; isPaused = false; F.wake.off(); },
      restore(seconds) { t.stop(); leftSec = seconds; isPaused = true; opts.onTick && opts.onTick(leftSec, true); },
      left() { return iv ? Math.max(0, Math.ceil((endAt - Date.now()) / 1000)) : leftSec; },
      running() { return !!iv; },
      paused() { return isPaused; }
    };
    if (opts.autoPause !== false && F.onClose) F.onClose(() => { if (iv) t.pause(); });
    return t;
  };
  F.fmtTime = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");

  // ---------- score list ----------
  // rows: [{ name, score, add, color, now }]. add shows "(+3)". opts.sort: highest first. opts.goal shows "12 / 30".
  F.scoreList = (box, rows, opts) => {
    opts = opts || {}; box = typeof box === "string" ? F.$(box) : box; if (!box) return;
    box.innerHTML = "";
    rows = rows.slice(); if (opts.sort) rows.sort((a, b) => (b.score || 0) - (a.score || 0));
    rows.forEach(r => {
      const d = document.createElement("div"); d.className = "fgn-score" + (r.now ? " now" : "");
      if (r.color) d.style.borderLeftColor = r.color;
      const n = document.createElement("span"); n.textContent = r.name;
      const s = document.createElement("b"); s.textContent = (r.score || 0) + (opts.goal ? " / " + opts.goal : "") + (r.add ? "  (+" + r.add + ")" : "");
      d.append(n, s); box.appendChild(d);
    });
    if (!rows.length) box.textContent = opts.empty || "No players yet.";
  };

  // ---------- go back to the last game, or start a new one (no pop-up) ----------
  F.backOrNew = (text, backLabel, newLabel, onBack, onNew) => {
    const s = document.getElementById("start");
    let box = document.getElementById("backOrNew");
    if (!box) { box = document.createElement("div"); box.id = "backOrNew"; box.className = "box"; s.appendChild(box); }
    box.innerHTML = "<div class='prompt'></div><button class='big' type='button'></button><button type='button' style='width:100%;margin-top:8px;min-height:60px'></button>";
    box.querySelector(".prompt").textContent = text;
    const [a, b] = box.querySelectorAll("button");
    a.textContent = backLabel; b.textContent = newLabel;
    a.onclick = () => { box.remove(); onBack(); };
    b.onclick = () => { box.remove(); onNew(); };
    a.focus();
  };

  // ---------- phone rooms (PeerJS) ----------
  // Board:  const room = FGN.room.host({ prefix, code, status: el, qrBox: el, onJoin(name, conn), onData(name, data), onLeave(name) })
  //         room.send(name, msg)  room.sendAll(name => msg)  room.online(name)
  // Phone:  const me = FGN.room.join({ prefix, code, name, onState(data), onStatus(text), onFail(text) })
  //         me.send(msg)
  F.room = {
    newCode() { let s = ""; const L = "ABCDEFGHJKLMNPQRSTUVWXYZ"; for (let i = 0; i < 4; i++) s += L[Math.floor(Math.random() * L.length)]; return s; },
    host(o) {
      const conns = {}, say = t => { if (o.status) o.status.textContent = t; };
      if (o.qrBox && F.joinQR) F.joinQR(o.qrBox, o.code);   // phones scan this to join
      say("Connecting…");
      if (typeof Peer === "undefined") { say("Could not load the connection tool. Check the internet and reload."); return { send() {}, sendAll() {}, online: () => false, conns }; }
      const peer = new Peer(o.prefix + o.code);
      peer.on("open", () => say("Ready. Players can join now."));
      setTimeout(() => { if (!peer.open) say("Still connecting… The free connection server may be slow. Wait a minute, then reload."); }, 12000);
      peer.on("error", err => say(err.type === "unavailable-id" ? "That room code is busy. Wait a few seconds, then reload." : "Connection problem (" + err.type + "). Check the internet, then reload."));
      peer.on("disconnected", () => { say("Reconnecting…"); peer.reconnect(); });
      peer.on("connection", conn => {
        conn.on("data", d => {
          if (!d) return;
          if (d.t === "join") {
            let name = String(d.name || "Player").trim().slice(0, 20) || "Player";
            if (o.rename) name = o.rename(name);
            conn.pname = name; conns[name] = conn;
            o.onJoin && o.onJoin(name, conn);
          } else if (conn.pname) o.onData && o.onData(conn.pname, d);
        });
        conn.on("close", () => { if (conns[conn.pname] === conn) delete conns[conn.pname]; o.onLeave && o.onLeave(conn.pname); });
      });
      return {
        conns, peer,
        send(name, msg) { const c = conns[name]; try { if (c && c.open) c.send(msg); } catch (e) {} },
        sendAll(make) { Object.keys(conns).forEach(n => this.send(n, make(n))); },
        online(name) { return !!(conns[name] && conns[name].open); }
      };
    },
    join(o) {
      const say = t => o.onStatus && o.onStatus(t);
      say("Connecting…");
      if (typeof Peer === "undefined") { o.onFail && o.onFail("Could not load the connection tool. Check the internet and reload."); return { send() {} }; }
      const peer = new Peer(); let conn = null;
      setTimeout(() => { if (!conn || !conn.open) say("Still connecting… Check the code. If it is right, wait a minute and tap Join again."); }, 12000);
      peer.on("open", () => {
        conn = peer.connect(o.prefix + o.code, { reliable: true });
        conn.on("open", () => { conn.send({ t: "join", name: o.name }); say(""); });
        conn.on("data", d => { if (d && d.t === "state") o.onState && o.onState(d); else o.onData && o.onData(d); });
        conn.on("close", () => say("Disconnected. Reload the page and join again with the same name."));
      });
      peer.on("error", err => (o.onFail || say)(err.type === "peer-unavailable" ? "No room with that code. Check the code on the big screen." : "Connection problem (" + err.type + "). Try again."));
      return { peer, send(msg) { try { if (conn && conn.open) conn.send(msg); } catch (e) {} }, open: () => !!(conn && conn.open) };
    }
  };
})();
