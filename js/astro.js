/* Astronomy for panchanga: sun/moon longitudes (Meeus, truncated), Lahiri ayanamsa,
   sunrise/sunset (NOAA), tithi/nakshatra/yoga/karana with end times, lunar months, eclipses. */
(function (G) {
  var D2R = Math.PI / 180;
  function norm(x) { x = x % 360; return x < 0 ? x + 360 : x; }
  function sin(d) { return Math.sin(d * D2R); }
  function cos(d) { return Math.cos(d * D2R); }
  function jd(ms) { return ms / 864e5 + 2440587.5; }

  function sunLon(ms) {
    var T = (jd(ms) - 2451545) / 36525;
    var L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    var M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
    var C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
    var om = 125.04 - 1934.136 * T;
    return norm(L0 + C - 0.00569 - 0.00478 * sin(om));
  }

  // [D, M, M', F, sumL (1e-6 deg)]
  var LT = [[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048]];
  var BT = [[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359]];

  function moonArgs(ms) {
    var T = (jd(ms) - 2451545) / 36525;
    return {
      T: T,
      Lp: 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T,
      D: 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T,
      M: 357.5291092 + 35999.0502909 * T - 0.0001536 * T * T,
      Mp: 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T,
      F: 93.2720950 + 483202.0175233 * T - 0.0036539 * T * T
    };
  }
  function moonLon(ms) {
    var a = moonArgs(ms), E = 1 - 0.002516 * a.T - 0.0000074 * a.T * a.T, s = 0;
    for (var i = 0; i < LT.length; i++) {
      var t = LT[i], e = t[1] === 0 ? 1 : (Math.abs(t[1]) === 1 ? E : E * E);
      s += t[4] * e * sin(t[0] * a.D + t[1] * a.M + t[2] * a.Mp + t[3] * a.F);
    }
    var A1 = 119.75 + 131.849 * a.T, A2 = 53.09 + 479264.290 * a.T;
    s += 3958 * sin(A1) + 1962 * sin(a.Lp - a.F) + 318 * sin(A2);
    return norm(a.Lp + s / 1e6);
  }
  function moonLat(ms) {
    var a = moonArgs(ms), E = 1 - 0.002516 * a.T - 0.0000074 * a.T * a.T, s = 0;
    for (var i = 0; i < BT.length; i++) {
      var t = BT[i], e = t[1] === 0 ? 1 : (Math.abs(t[1]) === 1 ? E : E * E);
      s += t[4] * e * sin(t[0] * a.D + t[1] * a.M + t[2] * a.Mp + t[3] * a.F);
    }
    var A1 = 119.75 + 131.849 * a.T, A3 = 313.45 + 481266.484 * a.T;
    s += -2235 * sin(a.Lp) + 382 * sin(A3) + 175 * sin(A1 - a.F) + 175 * sin(A1 + a.F) + 127 * sin(a.Lp - a.Mp) - 115 * sin(a.Lp + a.Mp);
    return s / 1e6;
  }
  var RT = [[0,0,1,0,-20905355],[2,0,-1,0,-3699111],[2,0,0,0,-2955968],[0,0,2,0,-569925],[0,1,0,0,48888],[0,0,0,2,-3149],[2,0,-2,0,246158],[2,-1,-1,0,-152138],[2,0,1,0,-170733],[2,-1,0,0,-204586],[0,1,-1,0,-129620],[1,0,0,0,108743],[0,1,1,0,104755],[4,0,-1,0,-34782],[0,0,3,0,-23210],[4,0,-2,0,-21636],[2,1,-1,0,24208],[2,1,0,0,30824]];
  function moonDist(ms) { // km
    var a = moonArgs(ms), E = 1 - 0.002516 * a.T, s = 0;
    for (var i = 0; i < RT.length; i++) {
      var t = RT[i], e = t[1] === 0 ? 1 : E;
      s += t[4] * e * cos(t[0] * a.D + t[1] * a.M + t[2] * a.Mp + t[3] * a.F);
    }
    return 385000.56 + s / 1000;
  }
  // Lahiri (Chitrapaksha) ayanamsa
  function ayanamsa(ms) { return 23.853 + (jd(ms) - 2451545) / 365.25 * 0.0139694; }
  function sidSun(ms) { return norm(sunLon(ms) - ayanamsa(ms)); }
  function sidMoon(ms) { return norm(moonLon(ms) - ayanamsa(ms)); }
  function elong(ms) { return norm(moonLon(ms) - sunLon(ms)); }

  // Continuous "index" functions: floor() gives the current element.
  var F = {
    tithi: function (ms) { return elong(ms) / 12; },                    // 0..30
    karana: function (ms) { return elong(ms) / 6; },                    // 0..60
    nakshatra: function (ms) { return sidMoon(ms) / (360 / 27); },      // 0..27
    yoga: function (ms) { return norm(sidSun(ms) + sidMoon(ms)) / (360 / 27); }
  };
  // Find the next time (ms) the integer part of fn changes after t0.
  function nextChange(fn, t0, maxHours) {
    var step = 20 * 60000, cur = Math.floor(fn(t0)), a = t0, t = t0, lim = t0 + (maxHours || 40) * 3600000;
    while (t < lim) {
      t += step;
      if (Math.floor(fn(t)) !== cur) {
        var lo = t - step, hi = t;
        for (var i = 0; i < 18; i++) { var mid = (lo + hi) / 2; if (Math.floor(fn(mid)) === cur) lo = mid; else hi = mid; }
        return hi;
      }
    }
    return null;
  }

  // Sunrise / sunset for civil date (y,m,d) at lat/lon, returns ms (UTC) or null.
  function sunTimes(y, m, d, lat, lon) {
    var doy = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 864e5);
    var g = 2 * Math.PI / 365 * (doy - 1);
    var eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    var dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    var c = (cos(90.833) / (cos(lat) * Math.cos(dec))) - Math.tan(lat * D2R) * Math.tan(dec);
    if (c > 1 || c < -1) return null;
    var ha = Math.acos(c) / D2R, base = Date.UTC(y, m - 1, d);
    return { rise: base + (720 - 4 * (lon + ha) - eq) * 60000, set: base + (720 - 4 * (lon - ha) - eq) * 60000 };
  }

  // Refine a phase: time near guess when (moon - sun) == target (0 new, 180 full).
  function findPhase(target, guess) {
    var t = guess;
    for (var i = 0; i < 8; i++) {
      var diff = ((elong(t) - target + 540) % 360) - 180;
      t -= diff / 12.19 * 864e5;
    }
    return t;
  }
  // Consecutive new moons covering [fromMs, toMs] (one before, one after).
  function newMoons(fromMs, toMs) {
    var out = [], e = elong(fromMs);
    var t = findPhase(0, fromMs - e / 12.19 * 864e5);
    while (t > fromMs) t = findPhase(0, t - 29.53 * 864e5);
    while (t < toMs + 31 * 864e5) { out.push(t); t = findPhase(0, t + 29.53 * 864e5); }
    return out;
  }

  var LUNAR_NAMES = ["Chaitra", "Vaishakha", "Jyeshtha", "Ashadha", "Shravana", "Bhadrapada", "Ashvina", "Kartika", "Margashirsha", "Pausha", "Magha", "Phalguna"];
  function lunarMonthOf(nmStart) { return (Math.floor(sidSun(nmStart) / 30) + 1) % 12; }

  // Lunar months (amanta) overlapping [fromMs,toMs].
  function lunarMonths(fromMs, toMs) {
    var nm = newMoons(fromMs, toMs), out = [];
    for (var i = 0; i + 1 < nm.length; i++) {
      var s0 = Math.floor(sidSun(nm[i]) / 30), s1 = Math.floor(sidSun(nm[i + 1]) / 30);
      out.push({ start: nm[i], end: nm[i + 1], name: (s0 + 1) % 12, adhik: s0 === s1, kshaya: ((s1 - s0 + 12) % 12) === 2 });
    }
    return out;
  }

  // Lunar eclipses with a full moon in [fromMs,toMs]. Thresholds from average shadow geometry.
  function lunarEclipses(fromMs, toMs) {
    var out = [], t = findPhase(180, fromMs + (180 - elong(fromMs) + 360) % 360 / 12.19 * 864e5);
    if (t < fromMs) t = findPhase(180, t + 29.53 * 864e5);
    for (; t < toMs; t = findPhase(180, t + 29.53 * 864e5)) {
      var b = Math.abs(moonLat(t));
      var pm = Math.asin(6378.14 / moonDist(t)) / D2R, ss = 0.2666, ps = 0.00244, sm = 0.2725 * pm;
      var ru = 1.02 * (pm + ps - ss), rp = 1.02 * (pm + ps + ss);
      var type = b < ru - sm ? "total" : b < ru + sm ? "partial" : b < rp + sm ? "penumbral" : null;
      if (type) out.push({ time: t, type: type, lat: b, umbral: type === "penumbral" ? 0 : Math.min(1.2, (ru + sm - b) / (2 * sm)), dist: moonDist(t) });
    }
    return out;
  }

  G.Astro = { norm: norm, sunLon: sunLon, moonLon: moonLon, moonLat: moonLat, ayanamsa: ayanamsa, sidSun: sidSun, sidMoon: sidMoon, elong: elong, F: F, nextChange: nextChange, sunTimes: sunTimes, findPhase: findPhase, newMoons: newMoons, lunarMonths: lunarMonths, lunarEclipses: lunarEclipses, LUNAR_NAMES: LUNAR_NAMES, lunarMonthOf: lunarMonthOf };
})(typeof window !== "undefined" ? window : globalThis);
