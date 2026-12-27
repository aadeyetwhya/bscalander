/* Panchanga layer: per-day info for Kathmandu, lunar month lookup, festivals, Hijri, Nepal Sambat. */
(function (G) {
  var A = G.Astro, BS = G.BS, KTM = { lat: 27.7172, lon: 85.324, tz: 5.75 };
  var MIN = 6e4, HR = 36e5, DAY = 864e5;

  // ---- lunar month at an instant (amanta) ----
  var lunCache = {};
  function lunarAt(ms) {
    var nm = A.findPhase(0, ms - A.elong(ms) / 12.19 * DAY);
    if (nm > ms) nm = A.findPhase(0, nm - 29.53 * DAY);
    var key = Math.round(nm / MIN);
    if (lunCache[key]) return lunCache[key];
    var nx = A.findPhase(0, nm + 29.53 * DAY);
    var s0 = Math.floor(A.sidSun(nm) / 30), s1 = Math.floor(A.sidSun(nx) / 30);
    return (lunCache[key] = { start: nm, end: nx, month: (s0 + 1) % 12, adhik: s0 === s1 });
  }

  function tithiAt(ms) { return Math.floor(A.F.tithi(ms)); }
  function karanaName(k, NAMES, lang) { // k: 0..59
    var n = NAMES;
    if (k === 0) return n.karanaFix[lang][3];
    if (k >= 57) return n.karanaFix[lang][k - 57];
    return n.karanaMov[lang][(k - 1) % 7];
  }

  // ---- full panchanga at a moment ----
  function panchangaAt(ms) {
    var t = A.F.tithi(ms), nk = A.F.nakshatra(ms), y = A.F.yoga(ms), k = A.F.karana(ms);
    return {
      ms: ms, tithi: Math.floor(t), tithiEnd: A.nextChange(A.F.tithi, ms, 40),
      nak: Math.floor(nk), nakEnd: A.nextChange(A.F.nakshatra, ms, 40),
      yoga: Math.floor(y), yogaEnd: A.nextChange(A.F.yoga, ms, 40),
      karana: Math.floor(k), karanaEnd: A.nextChange(A.F.karana, ms, 20),
      rashi: Math.floor(A.sidMoon(ms) / 30), sunRashi: Math.floor(A.sidSun(ms) / 30),
      lunar: lunarAt(ms)
    };
  }

  // ---- Hijri via Intl (Umm al-Qura) with manual day correction ----
  var hf = null;
  function hijriOf(y, m, d, adj) {
    if (!hf) hf = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC" });
    var parts = hf.formatToParts(new Date(Date.UTC(y, m - 1, d + (adj || 0)))), o = {};
    parts.forEach(function (p) { if (p.type === "year" || p.type === "relatedYear") o.y = +p.value; if (p.type === "month") o.m = +p.value; if (p.type === "day") o.d = +p.value; });
    return o;
  }
  function hijriToAd(hy, hm, hd, adj) {
    var guess = Date.UTC(622, 6, 16) + Math.round(((hy - 1) * 354.367 + (hm - 1) * 29.53 + hd - 1) * DAY);
    var g = new Date(guess);
    var base = Date.UTC(g.getUTCFullYear(), g.getUTCMonth(), g.getUTCDate());
    for (var i = 0; i < 60; i++) {
      var dt = new Date(base), h = hijriOf(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate(), adj);
      var diff = (hy - h.y) * 354 + (hm - h.m) * 29.5 + (hd - h.d);
      if (h.y === hy && h.m === hm && h.d === hd) return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
      base += (Math.abs(diff) < 1 ? Math.sign(diff) : Math.round(diff)) * DAY;
    }
    return null;
  }

  // ---- per-day info (Kathmandu sunrise) ----
  var dayCache = {};
  function day(n) {
    if (dayCache[n]) return dayCache[n];
    var bs = BS.fromDays(n), ad = BS.daysToAd(n), st = A.sunTimes(ad.y, ad.m, ad.d, KTM.lat, KTM.lon);
    var rise = st.rise, lun = lunarAt(rise), tI = tithiAt(rise);
    var info = { n: n, bs: bs, ad: ad, wd: BS.weekday(ad.y, ad.m, ad.d), rise: rise, set: st.set, tithi: tI, nak: Math.floor(A.F.nakshatra(rise)), lunar: lun, events: [] };
    info.events = eventsFor(info).filter(function (e) {
      // a tithi-based festival that also matched the previous day belongs to the earlier day
      if (!e.tithiBased) return true;
      var p = BS.fromDays(n - 1);
      if (!p) return true;
      var pd = rawDay(n - 1);
      return !eventsFor(pd).some(function (x) { return x.en === e.en; });
    });
    info.holiday = info.events.some(function (e) { return e.h; });
    return (dayCache[n] = info);
  }
  function rawDay(n) {
    var bs = BS.fromDays(n), ad = BS.daysToAd(n), st = A.sunTimes(ad.y, ad.m, ad.d, KTM.lat, KTM.lon);
    return { n: n, bs: bs, ad: ad, rise: st.rise, lunar: lunarAt(st.rise) };
  }

  function eventsFor(info) {
    var out = [], b = info.bs, a = info.ad;
    G.BS_FIXED.forEach(function (e) { if (e[0] === b.m && e[1] === b.d) out.push({ ne: e[2], en: e[3], h: e[4] }); });
    G.AD_FIXED.forEach(function (e) { if (e[0] === a.m && e[1] === a.d) out.push({ ne: e[2], en: e[3], h: e[4] }); });
    var offs = { ni: 15 * HR, md: 17 * HR, ev: 11.5 * HR };
    G.FEST.forEach(function (f) {
      var ref = f.r === "sr" ? info.rise : info.rise + offs[f.r], lun = f.r === "sr" ? info.lunar : lunarAt(ref);
      if (lun.month !== f.m || lun.adhik) return;
      var hit = tithiAt(ref) === f.t;
      // fallback (Janmashtami): tithi at sunrise when no neighbouring midnight carries it
      if (!hit && f.fb && tithiAt(info.rise) === f.t && tithiAt(info.rise - 7 * HR) !== f.t) hit = true;
      if (hit) out.push({ ne: f.ne, en: f.en, h: f.h, tithiBased: 1 });
    });
    return out;
  }

  // ---- Nepal Sambat (lunar, year turns on Kartika Shukla 1) ----
  function nsOf(info) {
    var L = info.lunar.month, y = info.ad.y, mo = info.ad.m;
    var year = (L >= 7 && mo >= 9) ? y - 879 : y - 880;
    return { year: year, month: (L - 7 + 12) % 12, adhik: info.lunar.adhik, tithi: info.tithi };
  }

  G.P = { KTM: KTM, lunarAt: lunarAt, tithiAt: tithiAt, panchangaAt: panchangaAt, karanaName: karanaName, hijriOf: hijriOf, hijriToAd: hijriToAd, day: day, nsOf: nsOf };
})(typeof window !== "undefined" ? window : globalThis);
