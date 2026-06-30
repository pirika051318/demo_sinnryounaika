/**
 * data.js の定数をもとに、各セクションの動的な部分を描画します。
 * 表示内容を変えたいときは原則 data.js を編集してください。
 */
(function () {
  "use strict";

  var D = window.CLINIC_DATA;
  if (!D) return;

  // ---- 共通：要素取得ヘルパー ----
  function $(id) {
    return document.getElementById(id);
  }

  // ---- 電話番号・住所などの差し込み（href / テキスト） ----
  function applyBasicInfo() {
    // tel: リンクをすべて実データに更新
    var telLinks = document.querySelectorAll('a[href^="tel:"]');
    telLinks.forEach(function (a) {
      a.setAttribute("href", "tel:" + D.phone.replace(/[^0-9+]/g, ""));
    });
    // 画面に表示している電話番号テキスト（087-XXX-XXXX）を置換
    document.querySelectorAll("[data-phone-text], .info-list__tel, .final-cta__num, .site-header__tel-num")
      .forEach(function (el) {
        el.textContent = D.phone;
      });

    // Googleマップのリンク
    ["hero-map-btn", "final-map-btn", "mobile-map-btn"].forEach(function (id) {
      var el = $(id);
      if (el) el.setAttribute("href", D.mapUrl);
    });

    // 地図埋め込み
    var iframe = $("map-embed");
    if (iframe) iframe.setAttribute("src", D.mapEmbedUrl);

    // テキスト各種
    setText("today-phone", "本日の電話受付：" + D.todayPhoneUntil + "まで");
    setText("parking-text", D.parking);
    setText("parking-text-2", D.parking);
    setText("address-text", D.address);
    setText("closed-text", D.closedDays);
    setText("footer-addr", D.address);
  }

  function setText(id, text) {
    var el = $(id);
    if (el) el.textContent = text;
  }

  // ---- 初診のご案内状況 ----
  var STATUS_LABEL = {
    available: "空きあり",
    few: "残りわずか",
    full: "満席",
  };

  function renderAvailability() {
    var list = $("availability-list");
    if (!list) return;
    list.innerHTML = D.availability
      .map(function (item) {
        return (
          '<li class="status-row">' +
          '<span class="status-row__date">' +
          item.date +
          " " +
          item.period +
          "</span>" +
          '<span class="status-badge status-badge--' +
          item.status +
          '">' +
          (STATUS_LABEL[item.status] || "") +
          "</span>" +
          "</li>"
        );
      })
      .join("");
  }

  // ---- 相談できる症状 ----
  function renderSymptoms() {
    var list = $("symptom-list");
    if (!list) return;
    list.innerHTML = D.symptoms
      .map(function (s) {
        return "<li>" + s + "</li>";
      })
      .join("");
  }

  // ---- 初診の流れ ----
  function renderFlow() {
    var list = $("flow-list");
    if (!list) return;
    list.innerHTML = D.firstVisitSteps
      .map(function (step) {
        return (
          "<li>" +
          '<p class="flow__step-title">' +
          step.title +
          "</p>" +
          '<p class="flow__step-body">' +
          step.body +
          "</p>" +
          "</li>"
        );
      })
      .join("");
  }

  // ---- 診療時間テーブル ----
  function renderHours() {
    var table = $("hours-table");
    if (!table) return;
    var head =
      "<thead><tr><th></th>" +
      D.consultationHours
        .map(function (d) {
          return "<th>" + d.day + "</th>";
        })
        .join("") +
      "</tr></thead>";

    function row(label, key) {
      return (
        "<tr><th>" +
        label +
        "</th>" +
        D.consultationHours
          .map(function (d) {
            var v = d[key];
            var cls = v === "休診" ? ' class="is-closed"' : "";
            return "<td" + cls + ">" + v + "</td>";
          })
          .join("") +
        "</tr>"
      );
    }

    table.innerHTML =
      head + "<tbody>" + row("午前", "am") + row("午後", "pm") + "</tbody>";
  }

  // ---- 初期化 ----
  applyBasicInfo();
  renderAvailability();
  renderSymptoms();
  renderFlow();
  renderHours();
})();
