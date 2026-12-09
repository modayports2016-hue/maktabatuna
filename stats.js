/* عدّاد زيارات موقع علم العالمين — Supabase (مجاني) — أرقام فقط */
(function () {
  var SB = "https://jwemlbfcyzlqcqetznib.supabase.co";
  var KEY = "sb_publishable_hu9vY9bjDDvxvK9ygzSBXw_MAe9IXI8";
  var H = { "Content-Type": "application/json", apikey: KEY, Authorization: "Bearer " + KEY };

  function isOwner() {
    try { return localStorage.getItem("mk-owner") === "1"; } catch (e) { return false; }
  }

  function post() {
    if (isOwner() || location.search.indexOf("nocount") > -1) return Promise.resolve();
    return fetch(SB + "/rest/v1/visits", {
      method: "POST",
      headers: H,
      body: "{}",
      keepalive: true
    });
  }

  function stats() {
    return fetch(SB + "/rest/v1/rpc/visit_stats", {
      method: "POST",
      headers: H,
      body: "{}"
    }).then(function (r) { return r.ok ? r.json() : null; });
  }

  function ar(n) { return (n || 0).toLocaleString("ar-EG"); }

  function badge(s) {
    if (!s || typeof s !== "object" || s.total === undefined) return;
    var d = document.createElement("div");
    d.id = "mk-visits";
    d.setAttribute("dir", "rtl");
    d.style.cssText = "position:fixed;bottom:14px;left:14px;z-index:9998;background:rgba(21,15,11,.88);color:#f0e2cc;border:1px solid rgba(200,125,67,.45);border-radius:10px;padding:7px 11px;font:12px/1.7 system-ui,Tahoma,sans-serif;backdrop-filter:blur(6px);box-shadow:0 6px 18px rgba(0,0,0,.35);text-align:right";
    d.innerHTML = '<span style="color:#c87d43">&#128065;</span> زيارات النهاردة: <b>' + ar(s.today) +
      '</b> &nbsp;&middot;&nbsp; الأسبوع: <b>' + ar(s.week) +
      '</b> &nbsp;&middot;&nbsp; الإجمالي: <b>' + ar(s.total) + '</b>';
    document.body.appendChild(d);
  }

  function run() {
    post()
      .then(function () { return stats(); })
      .then(badge)
      .catch(function (e) { console.warn("visits:", e && e.message); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
