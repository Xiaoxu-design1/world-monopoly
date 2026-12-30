/* 方向控制：真横屏直接用；竖屏时点 ⟳ 强制旋转 90° */
(function () {
  "use strict";
  var forced = false;
  try { forced = localStorage.getItem("mw_force_land") === "1"; } catch (e) {}
  var btn = document.getElementById("btnRotate");

  function apply() {
    var portrait = window.innerHeight > window.innerWidth;
    var land = !portrait || forced;
    document.body.classList.toggle("land", land);
    document.body.classList.toggle("force", forced && portrait);
    if (btn) btn.textContent = forced ? "↺" : "⟳";
  }

  if (btn) {
    btn.onclick = function () {
      forced = !forced;
      try { localStorage.setItem("mw_force_land", forced ? "1" : "0"); } catch (e) {}
      apply();
    };
  }
  window.addEventListener("resize", apply);
  window.addEventListener("orientationchange", function () { setTimeout(apply, 250); });
  apply();
})();
