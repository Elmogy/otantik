(function () {
  var S = window.SITE, CFG = S.SHEET;
  var ICONS = {
    delivery: "M19 7c0-1.1-.9-2-2-2h-3v2h3v2.65L13.52 14H10V9H6c-2.21 0-4 1.79-4 4v3h2c0 1.66 1.34 3 3 3s3-1.34 3-3h4.48L19 10.35V7zM7 17c-.55 0-1-.45-1-1h2c0 .55-.45 1-1 1zm13-3c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z",
    menu: "M18 2H8C6.9 2 6 2.9 6 4v12c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 10H9v-2h8v2zm0-4H9V6h8v2zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6z",
    pin: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z",
    whatsapp: "M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.900.9c.3.1.5.2.5.3.1.2.1.8-.1 1.400z",
    instagram: "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.500 5.500a1 1 0 110 2 1 1 0 010-2z",
    facebook: "M13.500 22v-8.500h2.900l.5-3.400h-3.400V8c0-1 .3-1.700 1.700-1.700H17V3.300C16.700 3.200 15.700 3 14.500 3c-2.600 0-4.400 1.600-4.400 4.500v2.600H7.200v3.400h2.900V22h3.400z",
    star: "M12 17.270L18.180 21l-1.640-7.030L22 9.240l-7.190-.61L12 2 9.190 8.630 2 9.240l5.460 4.730L5.820 21z",
    link: "M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"
  };
  var KEYS = [["whatsapp","whatsapp"],["wa.me","whatsapp"],["instagram","instagram"],["facebook","facebook"],["fb.com","facebook"],
    ["deliver","delivery"],["دليفري","delivery"],["توصيل","delivery"],["اطلب","delivery"],["order","delivery"],
    ["map","pin"],["خريطة","pin"],["موقع","pin"],["location","pin"],["منيو","menu"],["menu","menu"],
    ["star","star"],["rate","star"],["review","star"],["قيم","star"],["تقييم","star"]];
  function iconFor(label, url) {
    var t = (label + " " + url).toLowerCase();
    for (var i = 0; i < KEYS.length; i++) if (t.indexOf(KEYS[i][0]) > -1) return KEYS[i][1];
    return "link";
  }
  var lang = "ar";
  try { lang = localStorage.getItem("lang") || "ar"; } catch (e) {}

  // ---- CSV parser (quotes, commas and line breaks inside cells) ----
  function parseCSV(text) {
    var rows = [], row = [], cell = "", q = false, i, c;
    text = text.replace(/^\uFEFF/, "");
    for (i = 0; i < text.length; i++) {
      c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else cell += c;
    }
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }
  function toObjects(rows) {
    if (!rows.length) return [];
    var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
    return rows.slice(1).map(function (r) {
      var o = {}; head.forEach(function (h, i) { if (h) o[h] = (r[i] || "").trim(); }); return o;
    });
  }
  function isOn(v) { return /^(نعم|yes|true|y|1|ايوه|أيوه)$/i.test((v || "").trim()); }
  function okUrl(u) { return /^https:\/\/[^\s]+$/i.test(u || ""); }
  function driveId(u) {
    var m = (u || "").match(/\/d\/([\w-]{10,})/) || (u || "").match(/[?&]id=([\w-]{10,})/);
    return m ? m[1] : null;
  }
  function imgUrl(u) {
    if (!u) return null;
    var id = driveId(u);
    if (id) return "https://drive.google.com/thumbnail?id=" + id + "&sz=w1000";
    return okUrl(u) ? u : null;
  }
  function expired(d) {
    if (!d) return false;
    d = d.trim();
    var m = d.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})$/), end;
    if (m) end = new Date(+m[1], +m[2] - 1, +m[3], 23, 59, 59);
    else if (/^\d{5}$/.test(d)) { var b = new Date(1899, 11, 30 + (+d)); end = new Date(b.getFullYear(), b.getMonth(), b.getDate(), 23, 59, 59); }
    else return true; // unreadable date: hide the offer
    return new Date() > end;
  }

  // ---- data ----
  function fallbackData() {
    return {
      links: S.links.map(function (l, i) { return { label_ar: l.label.ar, label_en: l.label.en, url: l.url, primary: i === 0 }; }),
      offers: S.offers.map(function (o) { return { image: o.image, title_ar: o.title.ar, title_en: o.title.en, last_day: o.endDate }; })
    };
  }
  function cleanLinks(objs) {
    var out = [];
    objs.forEach(function (o) {
      if (!isOn(o.show) || !okUrl(o.url)) return;
      var a = o.label_ar || o.label_en, e = o.label_en || o.label_ar;
      if (!a) return;
      out.push({ label_ar: a, label_en: e, url: o.url });
    });
    return out;
  }
  function cleanOffers(objs) {
    var out = [];
    objs.forEach(function (o) {
      if (!isOn(o.show)) return;
      var im = imgUrl(o.image_link);
      if (!im || expired(o.last_day)) return;
      out.push({ image: im, title_ar: o.title_ar || o.title_en || "", title_en: o.title_en || o.title_ar || "", last_day: o.last_day });
    });
    return out.slice(0, CFG.maxOffers);
  }
  function csvUrl(gid) {
    return "https://docs.google.com/spreadsheets/d/" + CFG.id + "/export?format=csv&gid=" + gid + "&_=" + Date.now();
  }
  function fetchCSV(gid) {
    var ctl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
    return fetch(csvUrl(gid), { cache: "no-store", signal: ctl ? ctl.signal : undefined }).then(function (r) {
      clearTimeout(t);
      if (!r.ok) throw new Error("http " + r.status);
      return r.text();
    }).then(function (txt) {
      if (/^\s*<(!doctype|html)/i.test(txt)) throw new Error("not csv");
      return toObjects(parseCSV(txt));
    });
  }
  function loadSaved() {
    try { var d = JSON.parse(localStorage.getItem("otantik-data") || "null"); if (d && d.links && d.links.length) return d; } catch (e) {}
    return null;
  }
  var data = loadSaved() || fallbackData();

  // ---- render ----
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function renderOffers() {
    var box = document.getElementById("offers"); box.innerHTML = "";
    var list = data.offers.filter(function (o) { return !expired(o.last_day); });
    if (!list.length) { box.hidden = true; return; }
    box.hidden = false;
    var row = el("div", "offers-row");
    list.forEach(function (o) {
      var title = lang === "ar" ? o.title_ar : o.title_en;
      var b = el("button", "ocard"); b.type = "button";
      var im = el("img"); im.alt = title; im.loading = "lazy"; im.src = o.image;
      im.onerror = function () { b.remove(); if (!row.children.length) box.hidden = true; };
      var sp = el("span"); sp.textContent = title;
      b.appendChild(im); b.appendChild(sp);
      b.addEventListener("click", function () { openBox(o, title); });
      row.appendChild(b);
    });
    box.appendChild(row);
  }
  function openBox(o, title) {
    var im = document.getElementById("boxImg");
    im.src = o.image.replace("sz=w1000", "sz=w1600"); im.alt = title;
    document.getElementById("boxTitle").textContent = title;
    document.getElementById("box").hidden = false;
    document.getElementById("boxClose").focus();
  }
  function closeBox() { document.getElementById("box").hidden = true; }
  function renderLinks() {
    var nav = document.getElementById("links"); nav.innerHTML = "";
    data.links.forEach(function (l, i) {
      var label = lang === "ar" ? l.label_ar : l.label_en;
      var a = el("a", "btn" + (i === 0 && iconFor(l.label_ar + " " + l.label_en, l.url) === "delivery" ? " primary" : ""));
      a.href = l.url; a.target = "_blank"; a.rel = "noopener";
      a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS[iconFor(l.label_ar + " " + l.label_en, l.url)] + '"/></svg>';
      var s = el("span"); s.textContent = label; a.appendChild(s);
      nav.appendChild(a);
    });
  }
  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("name").textContent = S.name[lang];
    document.getElementById("tagline").textContent = S.tagline[lang];
    document.getElementById("lang").textContent = lang === "ar" ? "English" : "عربي";
    renderOffers(); renderLinks();
  }
  document.getElementById("lang").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    render();
  });
  document.getElementById("boxClose").addEventListener("click", closeBox);
  document.getElementById("box").addEventListener("click", function (e) { if (e.target.id === "box") closeBox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeBox(); });
  render();

  // ---- refresh from the Sheet ----
  Promise.all([fetchCSV(CFG.linksGid), fetchCSV(CFG.offersGid)]).then(function (res) {
    var links = cleanLinks(res[0]);
    if (!links.length) throw new Error("no links");
    data = { links: links, offers: cleanOffers(res[1]) };
    try { localStorage.setItem("otantik-data", JSON.stringify(data)); } catch (e) {}
    render();
  }).catch(function () { /* keep saved or built-in data */ });
})();
