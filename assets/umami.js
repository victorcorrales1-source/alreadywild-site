/* Umami visit counts (cookieless). Loads only on our own domains, and never for a visitor who tapped "No thanks"
   on the analytics notice or whose browser sends Do Not Track. Website ID is set by tools/umami/apply_umami.py. */
(function () {
  var ID = "3da6e47c-deeb-4958-afef-9adfa4407d9b";
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(ID)) return;
  try { if (localStorage.getItem("analytics-choice") === "no") return; } catch (e) {}
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://cloud.umami.is/script.js";
  s.setAttribute("data-website-id", ID);
  s.setAttribute("data-domains", "hellowiggleworm.com,www.hellowiggleworm.com,alreadywild.com,www.alreadywild.com,warehousemembers.shop,www.warehousemembers.shop");
  s.setAttribute("data-do-not-track", "true");
  s.setAttribute("data-exclude-hash", "true");
  document.head.appendChild(s);
})();
