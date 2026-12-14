/* Q-1239: per-page source tag for Eye of Eden sign-ups. The page's sign-up section carries data-source="eden-<page>".
   1) Once the form has loaded, fill a field named/labelled "source" if the list has one (EmailOctopus custom field).
   2) If analytics was accepted (gtag exists), send eden_signup_view / eden_signup_nudge_click / eden_signup_submit with page_source.
   Nothing else is sent. No personal data is read. */
(function () {
  var sec = document.getElementById("signup"); if (!sec) return;
  var tag = sec.getAttribute("data-source"); if (!tag) return;
  function ev(name, extra) { if (window.gtag) { var o = { page_source: tag }; for (var k in extra) o[k] = extra[k]; window.gtag("event", name, o); } }
  function fill() {
    var els = sec.querySelectorAll("input,select,textarea"), done = false;
    for (var i = 0; i < els.length; i++) {
      var n = (els[i].name || "") + " " + (els[i].id || "") + " " + (els[i].getAttribute("aria-label") || "") + " " + (els[i].placeholder || "");
      if (/source/i.test(n) && els[i].type !== "submit") { els[i].value = tag; done = true; var r = els[i].closest(".emailoctopus-form-row") || els[i].parentNode; r.style.display = "none"; }
    }
    return done;
  }
  var tries = 0, t = setInterval(function () { tries++; if (fill() || tries > 40) clearInterval(t); }, 500);
  sec.addEventListener("submit", function () { fill(); ev("eden_signup_submit"); }, true);
  var links = document.querySelectorAll("a[data-source]");
  for (var i = 0; i < links.length; i++) links[i].addEventListener("click", function () { ev("eden_signup_nudge_click", { link_source: this.getAttribute("data-source") }); });
  if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { ev("eden_signup_view"); io.disconnect(); } }); io.observe(sec); }
})();
