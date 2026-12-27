/* BS Calendar UI. No network, no storage except settings in localStorage. */
(function () {
  var BS = window.BS, A = window.Astro, P = window.P, N = window.NAMES;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  // ---------- settings ----------
  var S = { lang: "ne", second: "none", hadj: 0, tithi: true };
  try { Object.assign(S, JSON.parse(localStorage.getItem("bscalendar") || "{}")); } catch (e) {}
  function save() { try { localStorage.setItem("bscalendar", JSON.stringify(S)); } catch (e) {} }
  var ne = function () { return S.lang === "ne"; };

  // ---------- strings ----------
  var T = {
    ne: { calendar: "पात्रो", convert: "मिति रूपान्तरण", panchanga: "पञ्चाङ्ग", age: "उमेर / अन्तर", adhik: "अधिकमास", eclipse: "चन्द्र ग्रहण", gotra: "गोत्र", settings: "सेटिङ", today: "आज", year: "साल", month: "महिना", day: "गते",
      tithi: "तिथि", nakshatra: "नक्षत्र", yoga: "योग", karana: "करण", moonRashi: "चन्द्र राशि", sunRashi: "सूर्य राशि", sunrise: "सूर्योदय", sunset: "सूर्यास्त", ends: "सम्म", events: "कार्यक्रम / बिदा", noEvents: "यो महिनामा विशेष कार्यक्रम छैन।", daysLeft: "दिन बाँकी", dayAfter: "भोलि", todayL: "आज", daysAgo: "दिन अघि",
      shukla: "शुक्ल", krishna: "कृष्ण", adhikL: "अधिक", lunar: "चन्द्र मास", hijri: "हिजरी", ns: "नेपाल सम्वत", holiday: "बिदा", sat: "शनिबार (साप्ताहिक बिदा)",
      adToBs: "ई.सं. → वि.सं.", bsToAd: "वि.सं. → ई.सं.", gToH: "ग्रेगोरियन → हिजरी", hToG: "हिजरी → ग्रेगोरियन", result: "नतिजा", outRange: "यो मिति समर्थित दायरा बाहिर छ।", invalid: "मान्य मिति होइन।", supported: "समर्थित दायरा",
      show: "देखाउनुहोस्", mode: "स्थान", nowHere: "अहिले, मेरो स्थान", district: "नेपालको जिल्ला", anywhere: "कुनै पनि स्थान / समय", useLoc: "मेरो स्थान प्रयोग गर्नुहोस्", lat: "अक्षांश", lon: "देशान्तर", tz: "समय क्षेत्र (UTC +)", when: "मिति र समय", dist: "जिल्ला", locDenied: "स्थान पहुँच पाइएन।", datetime: "मिति / समय",
      from: "देखि", to: "सम्म", calc: "गणना गर्नुहोस्", years: "वर्ष", months: "महिना", days: "दिन", totalDays: "जम्मा दिन", weeks: "हप्ता", nextBday: "अर्को जन्मदिन", inCal: "क्यालेन्डर",
      adhikHead: "अधिकमास सूची", lunarMonths: "यस वर्षका चन्द्र मास", start: "सुरु", end: "अन्त्य", kshayaL: "क्षय", none: "यस वर्ष अधिकमास छैन।", selYear: "विक्रम सम्वत् वर्ष",
      eclType: { total: "पूर्ण", partial: "खण्डग्रास", penumbral: "छायाकल्प" }, eclMax: "अधिकतम (नेपाल समय)", noEcl: "यस वर्ष चन्द्र ग्रहण छैन।", search: "खोज्नुहोस्", gotraNote: "सामान्य गोत्र / ऋषि नाम। पूर्ण सूची होइन।",
      script: "लिपि", second: "दोस्रो पात्रो", secNone: "छैन", secHijri: "हिजरी (इस्लामिक)", secNs: "नेपाल सम्वत", hadj: "हिजरी सच्याइ", showTithi: "पात्रोमा तिथि देखाउने", daySuffix: "", approxNote: "गणना गरिएको (अनुमानित)",
      foot: "सबै गणना तपाईंको ब्राउजरमै हुन्छ — कुनै डेटा पठाइँदैन। वि.सं. १९७०–२१०० को महिना-लम्बाइ खुला स्रोतहरूसँग मिलान गरिएको हो। तिथि खगोलीय गणनाबाट निकालिएको हो र नेपाल सरकारले प्रकाशित गर्ने राष्ट्रिय पञ्चाङ्गसँग केही घण्टा फरक पर्न सक्छ; चाडपर्व र बिदा आधिकारिक सूचीसँग पुष्टि गर्नुहोस्।" },
    en: { calendar: "Calendar", convert: "Date conversion", panchanga: "Panchanga", age: "Age / difference", adhik: "Adhik masa", eclipse: "Lunar eclipse", gotra: "Gotra", settings: "Settings", today: "Today", year: "Year", month: "Month", day: "Day",
      tithi: "Tithi", nakshatra: "Nakshatra", yoga: "Yoga", karana: "Karana", moonRashi: "Moon sign", sunRashi: "Sun sign", sunrise: "Sunrise", sunset: "Sunset", ends: "until", events: "Events & holidays", noEvents: "No special events this month.", daysLeft: "days left", dayAfter: "tomorrow", todayL: "today", daysAgo: "days ago",
      shukla: "Shukla", krishna: "Krishna", adhikL: "Adhik", lunar: "Lunar month", hijri: "Hijri", ns: "Nepal Sambat", holiday: "Holiday", sat: "Saturday (weekly holiday)",
      adToBs: "AD → BS", bsToAd: "BS → AD", gToH: "Gregorian → Hijri", hToG: "Hijri → Gregorian", result: "Result", outRange: "This date is outside the supported range.", invalid: "Not a valid date.", supported: "Supported range",
      show: "Show", mode: "Place", nowHere: "Now, my location", district: "District of Nepal", anywhere: "Any place / time", useLoc: "Use my location", lat: "Latitude", lon: "Longitude", tz: "Time zone (UTC +)", when: "Date & time", dist: "District", locDenied: "Location access was not granted.", datetime: "Date / time",
      from: "From", to: "To", calc: "Calculate", years: "years", months: "months", days: "days", totalDays: "Total days", weeks: "Weeks", nextBday: "Next birthday", inCal: "Calendar",
      adhikHead: "All adhik masa", lunarMonths: "Lunar months in this year", start: "Start", end: "End", kshayaL: "Kshaya", none: "No adhik masa this year.", selYear: "Bikram Sambat year",
      eclType: { total: "Total", partial: "Partial", penumbral: "Penumbral" }, eclMax: "Maximum (Nepal time)", noEcl: "No lunar eclipse this year.", search: "Search", gotraNote: "Common gotra / rishi names. Not an exhaustive list.",
      script: "Script", second: "Second calendar", secNone: "None", secHijri: "Hijri (Islamic)", secNs: "Nepal Sambat", hadj: "Hijri correction", showTithi: "Show tithi in calendar", approxNote: "Computed (approximate)",
      foot: "Everything is calculated in your browser — nothing is sent anywhere. BS 1970–2100 month lengths are cross-checked against open sources. Tithi is an astronomical calculation and can differ by a few hours from the national panchang published in Nepal; confirm festivals and holidays against the official list." }
  };
  var t = function (k) { return T[S.lang][k]; };

  // ---------- helpers ----------
  var ND = "०१२३४५६७८९";
  function num(n, pad) { var s = String(n); if (pad && s.length < pad) s = new Array(pad - s.length + 1).join("0") + s; return ne() ? s.replace(/\d/g, function (d) { return ND[d]; }) : s; }
  var nm = function (key, i) { return N[key][S.lang][i]; };
  var pad2 = function (n) { return (n < 10 ? "0" : "") + n; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function tithiName(i) { return i === 29 ? (ne() ? "औँसी" : "Aunsi") : nm("tithi", i % 15); }
  function paksha(i) { return i < 15 ? t("shukla") : t("krishna"); }
  function tithiShort(i) { return i === 14 ? (ne() ? "पू" : "Pu") : i === 29 ? (ne() ? "औं" : "Au") : num(i % 15 + 1); }
  function fmtT(ms, tz, refDay) { // "HH:MM" local, with date if not refDay (UTC-day key of local date)
    if (ms == null) return "—";
    var d = new Date(ms + tz * 36e5), key = Math.floor((ms + tz * 36e5) / 864e5);
    var s = num(pad2(d.getUTCHours()) + ":" + pad2(d.getUTCMinutes()));
    if (refDay != null && key !== refDay) s = nm("adMonth", d.getUTCMonth()).slice(0, 3) + " " + num(d.getUTCDate()) + ", " + s;
    return s;
  }
  function dayKey(ms, tz) { return Math.floor((ms + tz * 36e5) / 864e5); }
  var todayN = (function () { var d = new Date(); return BS.adToDays(d.getFullYear(), d.getMonth() + 1, d.getDate()); })();
  var NPT = 5.75;
  function bsStr(b, withWd, wd) { return num(b.d) + " " + nm("bsMonth", b.m - 1) + " " + num(b.y) + (withWd ? ", " + nm("day", wd) : ""); }
  function adStr(a) { return num(a.d) + " " + nm("adMonth", a.m - 1) + " " + num(a.y); }
  function lunarLabel(info) {
    var i = info.tithi, base = info.lunar.month, shown = i >= 15 ? (base + 1) % 12 : base; // purnimanta naming, as used in Nepal
    return (info.lunar.adhik ? t("adhikL") + " " : "") + nm("lunar", shown) + " " + paksha(i) + " " + tithiName(i);
  }
  function opts(from, to, sel, fn) { var s = ""; for (var i = from; i <= to; i++) s += '<option value="' + i + '"' + (i === sel ? " selected" : "") + ">" + fn(i) + "</option>"; return s; }

  // ---------- routing ----------
  var TABS = ["calendar", "convert", "age"];
  var view = "calendar";
  function route() { var h = (location.hash || "#calendar").slice(1); view = TABS.indexOf(h) >= 0 ? h : "calendar"; render(); window.scrollTo(0, 0); }
  window.addEventListener("hashchange", route);

  function render() {
    document.documentElement.lang = S.lang === "ne" ? "ne" : "en";
    $("#tabs").innerHTML = TABS.map(function (k) { return '<a href="#' + k + '"' + (k === view ? ' class="on"' : "") + ">" + t(k) + "</a>"; }).join("");
    $("#brand").textContent = ne() ? "बीएस पात्रो" : "BS Calendar";
    $("#foot").textContent = t("foot");
    renderSettings();
    ({ calendar: vCalendar, convert: vConvert, age: vAge })[view]();
  }

  // ---------- settings panel ----------
  function renderSettings() {
    var el = $("#settings");
    el.innerHTML = '<h3>' + t("settings") + '</h3>' +
      '<label>' + t("script") + '<select id="s-lang"><option value="ne"' + (ne() ? " selected" : "") + '>नेपाली</option><option value="en"' + (!ne() ? " selected" : "") + '>English</option></select></label>' +
      '<label class="chk"><input type="checkbox" id="s-tithi"' + (S.tithi ? " checked" : "") + '> ' + t("showTithi") + '</label>';
    $("#s-lang").onchange = function () { S.lang = this.value; save(); render(); };
    $("#s-tithi").onchange = function () { S.tithi = this.checked; save(); render(); };
  }
  $("#gear").onclick = function () { var s = $("#settings"); s.hidden = !s.hidden; this.setAttribute("aria-expanded", String(!s.hidden)); };

  // ---------- calendar view ----------
  var cur = null, sel = null;
  function vCalendar() {
    if (!cur) { var tb = BS.fromDays(todayN); cur = { y: tb.y, m: tb.m }; sel = todayN; }
    var y = cur.y, m = cur.m, dim = BS.daysInMonth(y, m), first = BS.firstWeekday(y, m), base = BS.toDays(y, m, 1);
    var a1 = BS.daysToAd(base), a2 = BS.daysToAd(base + dim - 1);
    var adSpan = nm("adMonth", a1.m - 1).slice(0, 3) + (a1.m !== a2.m ? " / " + nm("adMonth", a2.m - 1).slice(0, 3) : "") + " " + num(a2.y);
    var h = '<section class="bar">' +
      '<button class="nav" id="prev" aria-label="Previous month">‹</button>' +
      '<select id="c-y" aria-label="' + t("year") + '">' + opts(BS.minYear, BS.maxYear, y, num) + '</select>' +
      '<select id="c-m" aria-label="' + t("month") + '">' + opts(1, 12, m, function (i) { return nm("bsMonth", i - 1); }) + '</select>' +
      '<button class="nav" id="next" aria-label="Next month">›</button>' +
      '<button class="pill" id="goto-today">' + t("today") + '</button>' +
      '<span class="adspan">' + adSpan + '</span></section>';
    h += '<section class="grid" role="grid">';
    for (var w = 0; w < 7; w++) h += '<div class="wd' + (w === 6 ? " sat" : "") + '">' + nm("dayS", w) + "</div>";
    for (var e = 0; e < first; e++) h += '<div class="cell empty"></div>';
    for (var d = 1; d <= dim; d++) {
      var n = base + d - 1, info = P.day(n);
      var cls = "cell" + (info.wd === 6 ? " sat" : "") + (info.holiday ? " hol" : "") + (n === todayN ? " today" : "") + (n === sel ? " sel" : "");
      h += '<button class="' + cls + '" data-n="' + n + '"><b>' + num(d) + '</b>' + (S.tithi ? '<i>' + tithiShort(info.tithi) + '</i>' : "") + '<u>' + num(info.ad.d) + '</u>' + (info.events.length ? '<em></em>' : "") + '</button>';
    }
    h += "</section>";
    h += '<section id="detail" class="detail"></section><section id="mevents" class="mevents"></section>';
    $("#view").innerHTML = h;

    function go(yy, mm) { cur = { y: yy, m: mm }; sel = BS.toDays(yy, mm, 1); if (todayN >= sel && todayN < sel + BS.daysInMonth(yy, mm)) sel = todayN; vCalendar(); }
    $("#prev").onclick = function () { var yy = y, mm = m - 1; if (mm < 1) { mm = 12; yy--; } if (yy >= BS.minYear) go(yy, mm); };
    $("#next").onclick = function () { var yy = y, mm = m + 1; if (mm > 12) { mm = 1; yy++; } if (yy <= BS.maxYear) go(yy, mm); };
    $("#c-y").onchange = function () { go(+this.value, m); };
    $("#c-m").onchange = function () { go(y, +this.value); };
    $("#goto-today").onclick = function () { var tb = BS.fromDays(todayN); cur = { y: tb.y, m: tb.m }; sel = todayN; vCalendar(); };
    $$(".cell[data-n]").forEach(function (c) { c.onclick = function () { sel = +c.dataset.n; $$(".cell.sel").forEach(function (x) { x.classList.remove("sel"); }); c.classList.add("sel"); detail(); }; });
    detail(); monthEvents(base, dim);
  }

  function row(k, v) { return "<tr><th>" + k + "</th><td>" + v + "</td></tr>"; }
  function detail() {
    var info = P.day(sel);
    var h = '<div class="dhead"><div class="dbig">' + num(info.bs.d) + '</div><div><h2>' + nm("bsMonth", info.bs.m - 1) + " " + num(info.bs.y) + ", " + nm("day", info.wd) + '</h2><p>' + adStr(info.ad) + '</p><p class="lun">' + lunarLabel(info) + '</p></div></div>';
    var ev = info.events.slice();
    if (info.wd === 6) ev.push({ ne: T.ne.sat, en: T.en.sat, h: 1, plain: 1 });
    if (ev.length) h += '<ul class="evl">' + ev.map(function (x) { return "<li" + (x.h ? ' class="h"' : "") + ">" + esc(ne() ? x.ne : x.en) + (x.tithiBased ? ' <small>' + t("approxNote") + "</small>" : "") + "</li>"; }).join("") + "</ul>";
    h += '<table class="kv">' + row(t("tithi"), tithiName(info.tithi) + " (" + paksha(info.tithi) + ")") + "</table>";
    $("#detail").innerHTML = h;
  }
  function monthEvents(base, dim) {
    var rows = [];
    for (var d = 0; d < dim; d++) {
      var info = P.day(base + d), list = info.events.map(function (x) { return { s: ne() ? x.ne : x.en, h: x.h }; });
      if (info.tithi === 10 || info.tithi === 25) list.push({ s: tithiName(info.tithi) + " (" + paksha(info.tithi) + ")" });
      else if (info.tithi === 14 || info.tithi === 29) list.push({ s: tithiName(info.tithi) });
      if (list.length) rows.push({ info: info, list: list });
    }
    var h = "<h3>" + t("events") + "</h3>";
    if (!rows.length) h += "<p class=\"mute\">" + t("noEvents") + "</p>";
    else h += '<ul class="elist">' + rows.map(function (r) {
      var diff = r.info.n - todayN, left = diff > 1 ? num(diff) + " " + t("daysLeft") : diff === 1 ? t("dayAfter") : diff === 0 ? t("todayL") : "";
      return '<li data-n="' + r.info.n + '"><span class="ed' + (r.list.some(function (x) { return x.h; }) ? " h" : "") + '">' + num(r.info.bs.d) + '</span><span class="en">' + r.list.map(function (x) { return esc(x.s); }).join(" · ") + '</span><span class="el">' + left + "</span></li>";
    }).join("") + "</ul>";
    $("#mevents").innerHTML = h;
    $$("#mevents li").forEach(function (li) { li.onclick = function () { sel = +li.dataset.n; vCalendar(); }; });
  }

  // ---------- pickers ----------
  function bsPickerHTML(id, n) {
    var b = BS.fromDays(Math.max(0, Math.min(BS.totalDays - 1, n)));
    return '<span class="pk" id="' + id + '"><select class="py">' + opts(BS.minYear, BS.maxYear, b.y, num) + '</select><select class="pm">' + opts(1, 12, b.m, function (i) { return nm("bsMonth", i - 1); }) + '</select><select class="pd">' + opts(1, BS.daysInMonth(b.y, b.m), b.d, num) + "</select></span>";
  }
  function bindBsPicker(id, onchange) {
    var el = $("#" + id), py = $(".py", el), pm = $(".pm", el), pd = $(".pd", el);
    function fixDays() { var dim = BS.daysInMonth(+py.value, +pm.value), cd = +pd.value; pd.innerHTML = opts(1, dim, Math.min(cd, dim), num); }
    py.onchange = pm.onchange = function () { fixDays(); onchange && onchange(); };
    pd.onchange = function () { onchange && onchange(); };
  }
  function readBs(id) { var el = $("#" + id); return { y: +$(".py", el).value, m: +$(".pm", el).value, d: +$(".pd", el).value }; }
  function isoOf(a) { return a.y + "-" + pad2(a.m) + "-" + pad2(a.d); }
  function parseIso(s) { var p = s.split("-"); return p.length === 3 && p[0] ? { y: +p[0], m: +p[1], d: +p[2] } : null; }

  // ---------- conversion view ----------
  function vConvert() {
    var r = BS.adRange(), td = BS.daysToAd(todayN), tb = BS.fromDays(todayN);
    var h = '<h2 class="vt">' + t("convert") + '</h2><p class="mute">' + t("supported") + ': ' + adStr(r.from) + " – " + adStr(r.to) + " · " + num(BS.minYear) + "–" + num(BS.maxYear) + ' BS</p><div class="cards">';
    h += '<div class="card"><h3>' + t("adToBs") + '</h3><input type="date" id="x-ad" min="' + isoOf(r.from) + '" max="' + isoOf(r.to) + '" value="' + isoOf(td) + '"><output id="o-ad"></output></div>';
    h += '<div class="card"><h3>' + t("bsToAd") + '</h3>' + bsPickerHTML("x-bs", todayN) + '<output id="o-bs"></output></div>';
    h += "</div>";
    $("#view").innerHTML = h;
    function f1() { var a = parseIso($("#x-ad").value), o = $("#o-ad"); if (!a) { o.textContent = ""; return; } var b = BS.adToBs(a.y, a.m, a.d); o.textContent = b ? bsStr(b, true, BS.weekday(a.y, a.m, a.d)) : t("outRange"); }
    function f2() { var b = readBs("x-bs"), a = BS.bsToAd(b.y, b.m, b.d); $("#o-bs").textContent = a ? adStr(a) + ", " + nm("day", BS.weekday(a.y, a.m, a.d)) : t("invalid"); }
    $("#x-ad").oninput = f1; bindBsPicker("x-bs", f2);
    f1(); f2();
  }

  // ---------- age / difference ----------
  var age = { cal: "ad", a: null, b: null };
  function vAge() {
    var td = BS.daysToAd(todayN);
    if (!age.b) age.b = todayN;
    if (age.a == null) age.a = BS.adToDays(2000, 1, 1);
    var r = BS.adRange();
    var h = '<h2 class="vt">' + t("age") + '</h2><div class="card wide"><div class="frm"><label>' + t("inCal") + '<select id="a-cal"><option value="ad"' + (age.cal === "ad" ? " selected" : "") + '>AD</option><option value="bs"' + (age.cal === "bs" ? " selected" : "") + '>BS</option></select></label></div>' +
      '<div class="frm" id="a-in"></div><button class="pill" id="a-go">' + t("calc") + '</button><div id="a-out"></div></div>';
    $("#view").innerHTML = h;
    function inputs() {
      if (age.cal === "ad") {
        var A1 = BS.daysToAd(age.a), B1 = BS.daysToAd(age.b);
        $("#a-in").innerHTML = '<label>' + t("from") + '<input type="date" id="a-a" min="' + isoOf(r.from) + '" max="' + isoOf(r.to) + '" value="' + isoOf(A1) + '"></label><label>' + t("to") + '<input type="date" id="a-b" min="' + isoOf(r.from) + '" max="' + isoOf(r.to) + '" value="' + isoOf(B1) + '"></label>';
        $("#a-a").oninput = $("#a-b").oninput = calc;
      } else {
        $("#a-in").innerHTML = '<label>' + t("from") + bsPickerHTML("a-a", age.a) + '</label><label>' + t("to") + bsPickerHTML("a-b", age.b) + "</label>";
        bindBsPicker("a-a", calc); bindBsPicker("a-b", calc);
      }
    }
    function readN(id) {
      if (age.cal === "ad") { var a = parseIso($(("#") + id).value); return a ? BS.adToDays(a.y, a.m, a.d) : null; }
      var b = readBs(id); return BS.toDays(b.y, b.m, b.d);
    }
    function calc() {
      var n1 = readN("a-a"), n2 = readN("a-b"); if (n1 == null || n2 == null) return;
      age.a = n1; age.b = n2; if (n1 > n2) { var x = n1; n1 = n2; n2 = x; }
      var d1, d2, y, m, d;
      if (age.cal === "ad") {
        d1 = BS.daysToAd(n1); d2 = BS.daysToAd(n2);
        y = d2.y - d1.y; m = d2.m - d1.m; d = d2.d - d1.d;
        if (d < 0) { m--; d += new Date(Date.UTC(d2.y, d2.m - 1, 0)).getUTCDate(); }
        if (m < 0) { y--; m += 12; }
      } else {
        d1 = BS.fromDays(n1); d2 = BS.fromDays(n2);
        y = d2.y - d1.y; m = d2.m - d1.m; d = d2.d - d1.d;
        if (d < 0) { m--; var pm = d2.m - 1, py = d2.y; if (pm < 1) { pm = 12; py--; } d += BS.daysInMonth(py, pm); }
        if (m < 0) { y--; m += 12; }
      }
      var total = n2 - n1, o = '<div class="big">' + num(y) + " " + t("years") + ", " + num(m) + " " + t("months") + ", " + num(d) + " " + t("days") + '</div><table class="kv">' + row(t("totalDays"), num(total)) + row(t("weeks"), num(Math.floor(total / 7)) + " + " + num(total % 7));
      // next birthday: next anniversary of the earlier date on/after the later date
      var nb = null;
      if (age.cal === "ad") { var cy = d2.y; for (var k = 0; k < 3; k++) { var c = BS.adToDays(cy + k, d1.m, Math.min(d1.d, new Date(Date.UTC(cy + k, d1.m, 0)).getUTCDate())); if (c >= n2) { nb = c; break; } } }
      else { for (var yy = d2.y; yy <= Math.min(d2.y + 2, BS.maxYear); yy++) { var dd = Math.min(d1.d, BS.daysInMonth(yy, d1.m)), c2 = BS.toDays(yy, d1.m, dd); if (c2 >= n2) { nb = c2; break; } } }
      if (nb != null) { var bb = BS.fromDays(nb); o += row(t("nextBday"), (age.cal === "ad" ? adStr(BS.daysToAd(nb)) : bsStr(bb, true, BS.weekday(BS.daysToAd(nb).y, BS.daysToAd(nb).m, BS.daysToAd(nb).d))) + " · " + num(nb - n2) + " " + t("days")); }
      $("#a-out").innerHTML = o + "</table>";
    }
    $("#a-cal").onchange = function () { age.cal = this.value; inputs(); calc(); };
    $("#a-go").onclick = calc; inputs(); calc();
  }

  route();
})();
