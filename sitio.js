/* Funciones compartidas por index.html y charla.html. No hace falta editar este archivo. */
(function () {
  var CONFIG = window.CONFIG || {};
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  function pad(x) { return String(x).padStart(2, '0'); }

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) {
      if (c == null) return;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return n;
  }

  function talks() {
    var list = (window.CHARLAS || []).map(function (t) {
      var p = t.fecha.split('-').map(Number), h = (t.hora || '12:30').split(':').map(Number);
      var d = new Date(p[0], p[1] - 1, p[2], h[0], h[1]);
      return Object.assign({}, t, { date: d, tags: t.tags || [], links: t.links || {} });
    }).sort(function (a, b) { return a.date - b.date; });
    list.forEach(function (t, i) { t.n = pad(i + 1); if (!t.id) t.id = 'charla-' + t.n; });
    return list;
  }

  // Una charla sigue siendo "próxima" hasta que termina.
  function isUpcoming(t) {
    return t.date.getTime() + (t.duracion || 60) * 60e3 >= Date.now();
  }

  function shortDate(t) { return pad(t.date.getDate()) + '.' + pad(t.date.getMonth() + 1) + '.' + t.date.getFullYear(); }
  function longDate(t) {
    var d = t.date;
    return DIAS[d.getDay()] + ' ' + d.getDate() + ' de ' + MESES[d.getMonth()] + ' de ' + d.getFullYear();
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function pageUrl(t) { return 'charla.html?id=' + encodeURIComponent(t.id); }

  // Enlace para agregar una sola charla a Google Calendar (hora de Santiago).
  function eventUrl(t) {
    var s = t.date, e = new Date(s.getTime() + (t.duracion || 60) * 60e3);
    function f(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00'; }
    var details = t.nombre + ' (' + t.afiliacion + ')\n\n' + (t.abstract && t.abstract[0] ? t.abstract[0] + '\n\n' : '') +
      'Más información: ' + new URL(pageUrl(t), location.href).href;
    var q = new URLSearchParams({
      action: 'TEMPLATE',
      text: '¡IA Estamos! — ' + t.titulo,
      dates: f(s) + '/' + f(e),
      ctz: 'America/Santiago',
      location: (t.sala ? t.sala + ', ' : '') + 'FCFM, Universidad de Chile, Beauchef 851, Santiago',
      details: details
    });
    return 'https://calendar.google.com/calendar/render?' + q.toString();
  }

  function wireLinks() {
    document.querySelectorAll('.js-cal').forEach(function (a) { a.href = CONFIG.calendario; });
    document.querySelectorAll('.js-group').forEach(function (a) { a.href = CONFIG.grupo; });
  }

  window.SITIO = { el: el, talks: talks, isUpcoming: isUpcoming, shortDate: shortDate, longDate: longDate, cap: cap,
    pageUrl: pageUrl, eventUrl: eventUrl, wireLinks: wireLinks, config: CONFIG };
})();
