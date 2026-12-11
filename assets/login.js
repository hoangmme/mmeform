/* MME Form – Đăng nhập bằng Zalo (MMeAuth). Nút: [data-mme-login] (đăng nhập), [data-mme-link] (liên kết Zalo cho tài khoản đang đăng nhập).
   API: window.MMEFormLogin.start({ purpose, redirect, link }). */
(function () {
  "use strict";
  var cfg = window.MMEFormLogin || {};
  var PERSIST = "mme-login";
  var busy = false;

  function sdk() {
    return window.MMeAuth && typeof window.MMeAuth.prompt === "function" ? window.MMeAuth : null;
  }

  function showError(btn, msg) {
    var box = null;
    if (btn) {
      var next = btn.nextElementSibling || (btn.parentElement && btn.parentElement.nextElementSibling);
      if (next && next.classList.contains("mme-login-error")) box = next;
    }
    if (box) {
      box.textContent = msg;
      box.hidden = false;
    } else if (msg) {
      window.alert(msg);
    }
  }

  function exchange(token, redirect, link) {
    var headers = { "Content-Type": "application/json" };
    if (link && cfg.nonce) headers["X-WP-Nonce"] = cfg.nonce;
    return fetch(link ? cfg.linkEndpoint : cfg.endpoint, {
      method: "POST",
      credentials: "same-origin",
      headers: headers,
      body: JSON.stringify({ token: token, redirect: redirect || window.location.href }),
    }).then(function (res) {
      return res.json().then(function (data) {
        if (!res.ok || !data.ok) throw new Error((data && data.message) || cfg.i18n.error);
        return data;
      });
    });
  }

  function remember(redirect) {
    try { window.sessionStorage.setItem(PERSIST + ":redirect", redirect || ""); } catch (e) {}
  }

  function recall() {
    try { return window.sessionStorage.getItem(PERSIST + ":redirect") || ""; } catch (e) { return ""; }
  }

  /** Màn chờ sau khi khách đã xác nhận trong Zalo: không để trang đứng im trong lúc đăng nhập và tải lại. */
  function overlay(text) {
    var el = document.querySelector(".mme-login-busy");
    if (!el) {
      el = document.createElement("div");
      el.className = "mme-login-busy";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      el.innerHTML = '<div class="mme-login-busy-card"><span class="mme-login-spinner" aria-hidden="true"></span><p></p></div>';
      document.body.appendChild(el);
    }
    el.querySelector("p").textContent = text;
    el.hidden = false;
    return el;
  }
  function hideOverlay() {
    var el = document.querySelector(".mme-login-busy");
    if (el) el.hidden = true;
  }

  /** Sau khi tải lại trang: lời chào ngắn. */
  function greet() {
    var name = "";
    try { name = window.sessionStorage.getItem(PERSIST + ":hello") || ""; window.sessionStorage.removeItem(PERSIST + ":hello"); } catch (e) {}
    if (!name) return;
    var t = document.createElement("div");
    t.className = "mme-login-toast";
    t.setAttribute("role", "status");
    t.textContent = (cfg.i18n && cfg.i18n.hello ? cfg.i18n.hello : "Xin chào %s, bạn đã đăng nhập.").replace("%s", name);
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("is-in"); });
    setTimeout(function () { t.classList.remove("is-in"); setTimeout(function () { t.remove(); }, 400); }, 4000);
  }

  /** Mở popup xác minh rồi đăng nhập. Trả về Promise dữ liệu đăng nhập (đã chuyển trang nếu có redirect). */
  function start(opts) {
    opts = opts || {};
    var auth = sdk();
    if (!auth || !cfg.site) return Promise.reject(new Error(cfg.i18n ? cfg.i18n.error : "MMeAuth chưa sẵn sàng"));
    if (busy) return Promise.reject(new Error("busy"));
    busy = true;
    var redirect = opts.redirect || window.location.href;
    if (!opts.link) remember(redirect);
    var promptOpts = { site: cfg.site, purpose: opts.purpose === "register" ? "register" : "login", persist: opts.link ? PERSIST + "-link" : PERSIST };
    if (!opts.link) {
      // Đăng nhập và đăng ký là một luồng: SĐT chưa có tài khoản thì tự tạo. Đừng để modal ghi "Liên kết tài khoản Zalo".
      promptOpts.title = cfg.i18n && cfg.i18n.promptTitle ? cfg.i18n.promptTitle : "Đăng nhập / Đăng ký bằng Zalo";
      promptOpts.subtitle = cfg.i18n && cfg.i18n.promptSubtitle ? cfg.i18n.promptSubtitle : "Xác nhận một chạm trong Zalo, không cần mật khẩu hay mã OTP. Lần đầu xác nhận sẽ tự tạo tài khoản.";
    }
    if (opts.resume) promptOpts.resume = opts.resume;
    return auth.prompt(promptOpts)
      .then(function (r) {
        overlay(cfg.i18n && cfg.i18n.verified ? cfg.i18n.verified : "Đã xác nhận qua Zalo, đang đăng nhập…");
        return exchange(r.token, redirect, !!opts.link);
      })
      .then(function (data) {
        try {
          window.sessionStorage.removeItem(PERSIST + ":redirect");
          if (!opts.link && data.name) window.sessionStorage.setItem(PERSIST + ":hello", data.name);
        } catch (e) {}
        if (opts.link) {
          if (data.moved_from && data.moved_from.length) window.alert("Đã chuyển liên kết Zalo từ tài khoản: " + data.moved_from.join(", "));
          window.location.reload();
        } else if (opts.navigate !== false) window.location.assign(data.redirect || redirect);
        return data;
      })
      .catch(function (err) { hideOverlay(); throw err; })
      .finally(function () { busy = false; });
  }

  function onClick(e) {
    var btn = e.target.closest("[data-mme-login],[data-mme-link]");
    if (!btn) return;
    e.preventDefault();
    var label = btn.querySelector(".mme-login-label");
    var original = label ? label.textContent : "";
    showError(btn, "");
    start({ purpose: btn.getAttribute("data-purpose"), redirect: btn.getAttribute("data-redirect"), link: btn.hasAttribute("data-mme-link") })
      .then(function () {
        if (label) label.textContent = cfg.i18n.working;
        btn.disabled = true;
      })
      .catch(function (err) {
        if (label) label.textContent = original;
        if (err && (err.code === "cancelled" || err.message === "busy")) return;
        showError(btn, (err && err.message) || cfg.i18n.error);
      });
  }

  document.addEventListener("click", onClick);

  // Điện thoại: trang tải lại khi khách chuyển sang Zalo → chờ tiếp phiên đang dở.
  function resume() {
    var auth = sdk();
    if (!auth || typeof auth.pending !== "function") return;
    var pending = auth.pending(PERSIST);
    if (pending) {
      start({ resume: pending, redirect: recall() }).catch(function () {});
    }
  }
  function ready() { resume(); greet(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();
  // Quay lại trang bằng nút Back (bfcache): bỏ màn chờ còn sót.
  window.addEventListener("pageshow", function (e) { if (e.persisted) hideOverlay(); });

  cfg.start = start;
  window.MMEFormLogin = cfg;
})();
