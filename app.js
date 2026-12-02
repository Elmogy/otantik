(function () {
  var S = window.SITE;
  var ICONS = {
    delivery: "M19 7c0-1.1-.9-2-2-2h-3v2h3v2.65L13.52 14H10V9H6c-2.21 0-4 1.79-4 4v3h2c0 1.66 1.34 3 3 3s3-1.34 3-3h4.48L19 10.35V7zM7 17c-.55 0-1-.45-1-1h2c0 .55-.45 1-1 1zm13-3c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z",
    menu: "M18 2H8C6.9 2 6 2.9 6 4v12c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 10H9v-2h8v2zm0-4H9V6h8v2zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6z",
    pin: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z",
    whatsapp: "M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.900.9c.3.1.5.2.5.3.1.2.1.8-.1 1.400z",
    instagram: "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.500 5.500a1 1 0 110 2 1 1 0 010-2z",
    facebook: "M13.500 22v-8.500h2.900l.5-3.400h-3.400V8c0-1 .3-1.700 1.700-1.700H17V3.300C16.700 3.200 15.700 3 14.500 3c-2.600 0-4.400 1.600-4.400 4.500v2.600H7.200v3.400h2.900V22h3.400z",
    star: "M12 17.270L18.180 21l-1.640-7.030L22 9.240l-7.190-.61L12 2 9.190 8.630 2 9.240l5.460 4.730L5.820 21z"
  };
  var lang = "ar";
  try { lang = localStorage.getItem("lang") || (/^ar/i.test(navigator.language) ? "ar" : "ar"); } catch (e) {}
  function offerActive() {
    var o = S.offer; if (!o) return false;
    if (!o.endDate) return true;
    var end = new Date(o.endDate + "T23:59:59");
    return new Date() <= end;
  }
  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("name").textContent = S.name[lang];
    document.getElementById("tagline").textContent = S.tagline[lang];
    document.getElementById("lang").textContent = lang === "ar" ? "English" : "عربي";
    var off = document.getElementById("offer");
    if (offerActive()) {
      off.hidden = false; off.href = S.offer.link || "#";
      var img = document.getElementById("offerImg"); img.src = S.offer.image; img.alt = S.offer.alt[lang];
      document.getElementById("offerTitle").textContent = S.offer.title[lang];
      document.getElementById("offerUntil").textContent = S.offer.until[lang];
    } else { off.hidden = true; }
    var nav = document.getElementById("links"); nav.innerHTML = "";
    S.links.forEach(function (l) {
      var a = document.createElement("a");
      a.className = "btn" + (l.primary ? " primary" : "");
      a.href = l.url; a.target = "_blank"; a.rel = "noopener";
      a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS[l.icon] + '"/></svg>';
      var s = document.createElement("span"); s.textContent = l.label[lang]; a.appendChild(s);
      nav.appendChild(a);
    });
  }
  document.getElementById("lang").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    render();
  });
  render();
})();
