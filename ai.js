/* DeepSeek 接口封装。API Key 只存在浏览器 localStorage，绝不写进代码。 */
var DSAPI = (function () {
  "use strict";
  var KEYNAME = "mw_ds_key", MODELNAME = "mw_ds_model";
  var conf = { key: "", model: "deepseek-chat" };
  try {
    conf.key = localStorage.getItem(KEYNAME) || "";
    conf.model = localStorage.getItem(MODELNAME) || "deepseek-chat";
  } catch (e) {}

  function setKey(k) {
    conf.key = String(k || "").trim();
    try { localStorage.setItem(KEYNAME, conf.key); } catch (e) {}
  }
  function setModel(m) {
    conf.model = m || "deepseek-chat";
    try { localStorage.setItem(MODELNAME, conf.model); } catch (e) {}
  }

  async function chat(system, user) {
    if (!conf.key) throw new Error("NO_KEY");
    var res = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + conf.key
      },
      body: JSON.stringify({
        model: conf.model,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user }
        ],
        temperature: 0.9,
        max_tokens: 160,
        response_format: { type: "json_object" }
      })
    });
    if (!res.ok) {
      var t = "";
      try { t = await res.text(); } catch (e) {}
      throw new Error("HTTP " + res.status + " " + t.slice(0, 100));
    }
    var data = await res.json();
    var c = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (!c) throw new Error("EMPTY");
    var s = String(c).trim();
    s = s.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
    return JSON.parse(s);
  }

  return { conf: conf, setKey: setKey, setModel: setModel, chat: chat };
})();
