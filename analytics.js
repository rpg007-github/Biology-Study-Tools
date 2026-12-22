/* Google Analytics for the study tools. Put your measurement ID below (it starts with G). */
var GA_ID = "G-3QRN991MZ7";
(function () {
  if (!GA_ID || GA_ID.indexOf("XXXX") > 0) return; /* not set up yet: send nothing */
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", GA_ID);
  function course() { var m = document.querySelector('meta[name="course"]'); return m ? m.content : "home"; }
  function q() { var x = /^#q(\d+)$/.exec(location.hash); return x ? +x[1] : null; }
  var last = null;
  function opened() { var n = q(); if (n && n !== last) { last = n; gtag("event", "question_open", { course: course(), question: n }); } }
  var rs = history.replaceState;
  history.replaceState = function () { var r = rs.apply(history, arguments); opened(); return r; };
  window.addEventListener("hashchange", opened);
  window.addEventListener("load", opened);
  /* counts finished questions; never sends anything a student typed */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-finish]");
    if (b) gtag("event", "question_finished", { course: course(), question: q() });
  });
})();
