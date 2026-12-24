/* STEM APP prototip: katalog i stranice komponenti iz zajedničkog šablona. Sadržaj je u data.js. */
(function () {
  var COMPS = window.COMPS;
  var app = document.getElementById("app");
  var crumbs = document.getElementById("crumbs");

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function f1(n) { return n.toFixed(1).replace(".", ","); }
  function f2(n) { return n.toFixed(2).replace(".", ","); }

  /* ---- isticanje koda ---- */
  function hl(code) {
    return esc(code).replace(
      /(\/\/.*)|("[^"\n]*")|(#include\s*&lt;[^&]*&gt;)|\b(const|int|float|void|if|else|long)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\()/g,
      function (m, cm, str, inc, kw, num, fn) {
        if (cm) return '<span class="c">' + cm + "</span>";
        if (str) return '<span class="s">' + str + "</span>";
        if (inc || kw) return '<span class="k">' + m + "</span>";
        if (num) return '<span class="n2">' + m + "</span>";
        return '<span class="f">' + m + "</span>";
      });
  }

  /* ---- ikone ---- */
  function icon(name) {
    var o = {
      led: '<path d="M20 44V26a12 12 0 0 1 24 0V44z" fill="#FF6B5E" stroke="#C9443A" stroke-width="3"/><line x1="26" y1="44" x2="26" y2="58" stroke="#9aa3a9" stroke-width="3" stroke-linecap="round"/><line x1="38" y1="44" x2="38" y2="52" stroke="#9aa3a9" stroke-width="3" stroke-linecap="round"/>',
      button: '<rect x="10" y="14" width="44" height="40" rx="8" fill="#3a4248"/><circle cx="32" cy="34" r="13" fill="#3DA5F4" stroke="#1d6fb0" stroke-width="3"/>',
      pot: '<rect x="8" y="12" width="48" height="42" rx="8" fill="#2f6fb5"/><circle cx="32" cy="33" r="15" fill="#e3e8ec" stroke="#9aa3a9" stroke-width="3"/><line x1="32" y1="33" x2="42" y2="23" stroke="#2f6fb5" stroke-width="4" stroke-linecap="round"/>',
      servo: '<rect x="6" y="26" width="42" height="26" rx="4" fill="#3a6ea5"/><circle cx="48" cy="26" r="8" fill="#e3e8ec" stroke="#9aa3a9" stroke-width="3"/><rect x="46" y="8" width="5" height="22" rx="2" fill="#F5F7F8" stroke="#9aa3a9"/>',
      lcd: '<rect x="4" y="14" width="56" height="36" rx="6" fill="#2F6B3F" stroke="#1c2a20" stroke-width="3"/><rect x="10" y="22" width="9" height="8" fill="#CFF5C0"/><rect x="22" y="22" width="9" height="8" fill="#CFF5C0"/><rect x="34" y="22" width="9" height="8" fill="#CFF5C0"/><rect x="10" y="34" width="9" height="8" fill="#CFF5C0"/>'
    };
    return '<svg viewBox="0 0 64 64" role="img" aria-hidden="true">' + (o[name] || "") + "</svg>";
  }

  /* ---- scena: breadboard ---- */
  function bbScene(d, name) {
    var above = d.layout === "above", oy = above ? 30 : 220, Ay = above ? 396 : 20, Ah = 140;
    var cx = function (c) { return 230 + (c - 1) * 30; };
    var ry = function (r) { var i = "abcdefghij".indexOf(r); return oy + 40 + (i < 5 ? i * 24 : 96 + 48 + (i - 5) * 24); };
    var dl = [["GND", 296, "GND"], ["D13", 318, "13"], ["D12", 340, "12"], ["D11", 362, "~11"], ["D10", 384, "~10"], ["D9", 406, "~9"], ["D8", 428, "8"], ["D7", 470, "7"], ["D6", 492, "~6"], ["D5", 514, "~5"], ["D4", 536, "4"], ["D3", 558, "~3"], ["D2", 580, "2"]];
    var pl = [["IOREF", 308, "IOR"], ["RESET", 330, "RST"], ["V3", 352, "3V3"], ["V5", 374, "5V"], ["GNDp", 396, "GND"], ["GNDq", 418, "GND"], ["VIN", 440, "VIN"], ["A0", 496, "A0"], ["A1", 518, "A1"], ["A2", 540, "A2"], ["A3", 562, "A3"], ["A4", 584, "A4"], ["A5", 606, "A5"]];
    var pos = {};
    dl.forEach(function (p) { pos[p[0]] = [p[1], Ay + 3]; });
    pl.forEach(function (p) { pos[p[0]] = [p[1], Ay + Ah - 3]; });
    var hot = {};
    d.wires.forEach(function (w) { hot[w.from] = 1; });
    var s = "";
    // breadboard
    s += '<rect x="196" y="' + oy + '" width="338" height="306" rx="12" fill="var(--bb)" stroke="var(--line)" stroke-width="2"/>';
    var halves = [["a", "e"], ["f", "j"]];
    for (var c = 1; c <= 10; c++) {
      halves.forEach(function (h) {
        s += '<rect x="' + (cx(c) - 10) + '" y="' + (ry(h[0]) - 12) + '" width="20" height="' + (ry(h[1]) - ry(h[0]) + 24) + '" rx="8" fill="var(--bb-col)"/>';
      });
    }
    s += '<rect x="206" y="' + (ry("e") + 14) + '" width="318" height="' + (ry("f") - ry("e") - 28) + '" rx="4" fill="var(--line)" opacity=".6"/>';
    "abcdefghij".split("").forEach(function (r) {
      s += '<text x="210" y="' + (ry(r) + 4) + '" font-size="11" fill="var(--muted)" text-anchor="middle">' + r + "</text>";
      for (var k = 1; k <= 10; k++) s += '<circle cx="' + cx(k) + '" cy="' + ry(r) + '" r="3.2" fill="var(--hole)"/>';
    });
    for (var n = 1; n <= 10; n++) s += '<text x="' + cx(n) + '" y="' + ((ry("e") + ry("f")) / 2 + 4) + '" font-size="11" fill="var(--muted)" text-anchor="middle">' + n + "</text>";
    // arduino
    s += '<rect x="20" y="' + (Ay + 44) + '" width="56" height="52" rx="4" fill="#9aa3a9"/>';
    s += '<rect x="40" y="' + Ay + '" width="680" height="' + Ah + '" rx="14" fill="var(--ard)"/>';
    [[284, 164], [458, 134]].forEach(function (r) { s += '<rect x="' + r[0] + '" y="' + (Ay - 10) + '" width="' + r[1] + '" height="26" rx="3" fill="#20262a"/>'; });
    [[296, 156], [484, 134]].forEach(function (r) { s += '<rect x="' + r[0] + '" y="' + (Ay + Ah - 16) + '" width="' + r[1] + '" height="26" rx="3" fill="#20262a"/>'; });
    dl.forEach(function (p) {
      var h = hot[p[0]];
      s += '<circle cx="' + p[1] + '" cy="' + (Ay + 3) + '" r="' + (h ? 7 : 4.5) + '" fill="' + (h ? "#FFC93C" : "#B8C0C6") + '"' + (h ? ' stroke="#fff" stroke-width="2"' : "") + "/>";
      s += '<text x="' + p[1] + '" y="' + (Ay + 36) + '" font-size="11" font-weight="700" text-anchor="middle" fill="' + (h ? "#FFC93C" : "#fff") + '">' + p[2] + "</text>";
    });
    pl.forEach(function (p) {
      var h = hot[p[0]];
      s += '<circle cx="' + p[1] + '" cy="' + (Ay + Ah - 3) + '" r="' + (h ? 7 : 4.5) + '" fill="' + (h ? "#FFC93C" : "#B8C0C6") + '"' + (h ? ' stroke="#fff" stroke-width="2"' : "") + "/>";
      s += '<text x="' + p[1] + '" y="' + (Ay + Ah - 24) + '" font-size="' + (p[2].length >= 3 ? 9 : 11) + '" font-weight="700" text-anchor="middle" fill="' + (h ? "#FFC93C" : "#fff") + '">' + p[2] + "</text>";
    });
    s += '<text x="380" y="' + (Ay + 82) + '" fill="#fff" font-size="13" text-anchor="middle" opacity=".85">Arduino Uno R3 (pojednostavljeno, USB je lijevo)</text>';

    // dijelovi i žice po koracima
    var groups = {};
    function add(step, str) { groups[step] = (groups[step] || "") + str; }
    d.parts.forEach(function (p) { add(p.step, drawPart(p)); });
    d.wires.forEach(function (w) { add(w.step, drawWire(w)); });
    Object.keys(groups).forEach(function (k) { s += '<g class="g" data-step="' + k + '">' + groups[k] + "</g>"; });

    function drawPart(p) {
      var t = "", x1, x2, y, xm, by, dd;
      if (p.kind === "led") {
        x1 = cx(p.cathode[0]); x2 = cx(p.anode[0]); y = ry(p.cathode[1]); dd = p.dir; xm = (x1 + x2) / 2; by = y + dd * 34;
        t += '<line x1="' + x1 + '" y1="' + y + '" x2="' + (xm - 7) + '" y2="' + (by - dd * 14) + '" stroke="#B8C0C6" stroke-width="3" stroke-linecap="round"/>';
        t += '<line x1="' + x2 + '" y1="' + y + '" x2="' + (xm + 7) + '" y2="' + (by - dd * 14) + '" stroke="#B8C0C6" stroke-width="3" stroke-linecap="round"/>';
        t += '<circle cx="' + xm + '" cy="' + by + '" r="16" fill="#FF6B5E" stroke="#B73A30" stroke-width="2"/>';
        t += '<line x1="' + (xm - 16) + '" y1="' + (by - 11) + '" x2="' + (xm - 16) + '" y2="' + (by + 11) + '" stroke="#B73A30" stroke-width="3"/>';
        t += '<circle cx="' + x1 + '" cy="' + y + '" r="5" fill="#3DA5F4" stroke="#fff" stroke-width="1.5"/><circle cx="' + x2 + '" cy="' + y + '" r="5" fill="#FF6B5E" stroke="#fff" stroke-width="1.5"/>';
        t += '<text x="' + (x1 - 16) + '" y="' + (y + 6) + '" font-size="17" font-weight="800" fill="#3DA5F4" text-anchor="middle">−</text>';
        t += '<text x="' + (x2 + 14) + '" y="' + (y + 6) + '" font-size="16" font-weight="800" fill="#FF6B5E" text-anchor="middle">+</text>';
      } else if (p.kind === "resistor") {
        x1 = cx(p.a[0]); x2 = cx(p.b[0]); y = ry(p.a[1]); xm = (x1 + x2) / 2;
        t += '<line x1="' + x1 + '" y1="' + y + '" x2="' + (xm - 26) + '" y2="' + y + '" stroke="#B8C0C6" stroke-width="3" stroke-linecap="round"/>';
        t += '<line x1="' + (xm + 26) + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#B8C0C6" stroke-width="3" stroke-linecap="round"/>';
        t += '<rect x="' + (xm - 26) + '" y="' + (y - 9) + '" width="52" height="18" rx="8" fill="#D9B38C" stroke="#9a7650" stroke-width="1.5"/>';
        [[-18, "#D0342C"], [-8, "#D0342C"], [2, "#7a4a21"], [15, "#D4AF37"]].forEach(function (b) { t += '<rect x="' + (xm + b[0]) + '" y="' + (y - 9) + '" width="5" height="18" fill="' + b[1] + '"/>'; });
        t += '<text x="' + xm + '" y="' + (y - 14) + '" font-size="12" font-weight="800" text-anchor="middle" fill="var(--ink)">220 Ω</text>';
        t += '<circle cx="' + x1 + '" cy="' + y + '" r="4" fill="#B8C0C6" stroke="#fff" stroke-width="1.5"/><circle cx="' + x2 + '" cy="' + y + '" r="4" fill="#B8C0C6" stroke="#fff" stroke-width="1.5"/>';
      } else if (p.kind === "button") {
        x1 = cx(p.cols[0]); x2 = cx(p.cols[1]); var yE = ry("e"), yF = ry("f");
        t += '<rect x="' + (x1 - 16) + '" y="' + (yE - 6) + '" width="' + (x2 - x1 + 32) + '" height="' + (yF - yE + 12) + '" rx="9" fill="#3a4248" stroke="#20262a" stroke-width="2"/>';
        t += '<circle cx="' + ((x1 + x2) / 2) + '" cy="' + ((yE + yF) / 2) + '" r="15" fill="#3DA5F4" stroke="#1d6fb0" stroke-width="3"/>';
        [[x1, yE], [x2, yE], [x1, yF], [x2, yF]].forEach(function (q) { t += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="5" fill="#B8C0C6" stroke="#fff" stroke-width="1.5"/>'; });
      } else if (p.kind === "pot") {
        y = ry(p.row); dd = above ? -1 : 1; var xs = p.cols.map(cx); xm = xs[1]; by = y + dd * 44;
        xs.forEach(function (x) { t += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + dd * 18) + '" stroke="#B8C0C6" stroke-width="3" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="4.5" fill="#B8C0C6" stroke="#fff" stroke-width="1.5"/>'; });
        t += '<rect x="' + (xm - 46) + '" y="' + (by - 28 + dd * 0) + '" width="92" height="56" rx="10" fill="#2f6fb5" stroke="#1f4e82" stroke-width="2"/>';
        t += '<circle cx="' + xm + '" cy="' + by + '" r="20" fill="#e3e8ec" stroke="#9aa3a9" stroke-width="3"/>';
        t += '<line x1="' + xm + '" y1="' + by + '" x2="' + (xm + 13) + '" y2="' + (by - 13) + '" stroke="#2f6fb5" stroke-width="5" stroke-linecap="round"/>';
      }
      return t;
    }
    function drawWire(w) {
      var pp = pos[w.from], px = pp[0], py = pp[1], hx = cx(w.to[0]), hy = ry(w.to[1]), path;
      if (w.route === "right") {
        path = "M" + px + " " + py + " L" + px + " " + (py - 26) + " L556 " + (py - 50) + " L556 " + hy + " L" + hx + " " + hy;
      } else {
        var lvl = above ? oy + 306 + 14 + (w.level || 0) * 9 : Ay + Ah + 12 + (w.level || 0) * 9;
        path = "M" + px + " " + py + " L" + px + " " + lvl + " L" + hx + " " + lvl + " L" + hx + " " + hy;
      }
      return '<path d="' + path + '" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>' +
        '<path d="' + path + '" fill="none" stroke="' + w.color + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="' + hx + '" cy="' + hy + '" r="5" fill="' + w.color + '" stroke="#fff" stroke-width="1.5"/>';
    }
    return '<svg viewBox="0 0 760 560" role="img" aria-label="' + esc(name) + ' i Arduino Uno gledani odozgo, s breadboardom i žicama">' + s + "</svg>";
  }

  /* ---- scena: mapa žica (servo, LCD) ---- */
  function mapScene(d) {
    var n = d.items.length, rh = 34, top = 56, H = top + n * rh + (d.extra ? 44 : 20);
    var s = '<rect x="20" y="14" width="250" height="' + (n * rh + top - 20) + '" rx="14" fill="var(--ard)"/>';
    s += '<text x="36" y="40" font-size="16" font-weight="800" fill="#fff" font-family="Baloo 2, sans-serif">' + esc(d.title) + "</text>";
    d.items.forEach(function (it, i) {
      var y = top + 10 + i * rh;
      var line = '<line x1="270" y1="' + y + '" x2="470" y2="' + y + '" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9"' + (it.dashed ? ' stroke-dasharray="2 12"' : "") + "/>" +
        '<line x1="270" y1="' + y + '" x2="470" y2="' + y + '" stroke="' + it.color + '" stroke-width="5" stroke-linecap="round"' + (it.dashed ? ' stroke-dasharray="2 12"' : "") + "/>";
      var g = '<text x="36" y="' + (y + 4) + '" font-size="13" font-weight="700" fill="#fff">' + esc(it.label) + "</text>" +
        '<circle cx="270" cy="' + y + '" r="6" fill="#FFC93C" stroke="#fff" stroke-width="2"/>' + line +
        '<rect x="474" y="' + (y - 14) + '" width="266" height="28" rx="10" fill="var(--surface)" stroke="' + it.color + '" stroke-width="3"' + (it.dashed ? ' stroke-dasharray="5 4"' : "") + "/>" +
        '<text x="486" y="' + (y + 5) + '" font-size="13" font-weight="800" fill="var(--ink)">' + esc(it.dest) + "</text>";
      s += '<g class="g' + (it.step === 0 ? " dim" : "") + '" data-step="' + it.step + '">' + g + "</g>";
    });
    if (d.extra) s += '<text x="36" y="' + (H - 12) + '" font-size="13" font-weight="700" fill="var(--ink)">' + esc(d.extra) + "</text>";
    return '<svg viewBox="0 0 760 ' + H + '" role="img" aria-label="' + esc(d.title) + ': koja žica ide kuda">' + s + "</svg>";
  }

  function setStep(root, step) {
    root.querySelectorAll(".g[data-step]").forEach(function (g) {
      var st = +g.getAttribute("data-step");
      var cls = "g" + (st > step ? " off" : "") + (st === step ? " now" : "") + (g.classList.contains("dim") ? " dim" : "");
      g.setAttribute("class", cls);
    });
  }

  /* ---- widgeti ---- */
  var widgets = {
    ledcalc: {
      html: function () {
        return '<div class="calc"><div><div class="formula" aria-label="Ohmov zakon: struja jednaka naponu podijeljenom otporom">I = U ÷ R</div>' +
          '<label for="col">Boja tvog LED-a</label><select id="col"><option value="2.0">Crvena</option><option value="2.1">Žuta</option><option value="2.2">Zelena</option><option value="3.0">Plava</option><option value="3.0">Bijela</option></select>' +
          '<p style="color:var(--muted);font-size:.88rem;margin:8px 0 0">Vrijednosti su tipične; LED-ovi se malo razlikuju.</p></div>' +
          '<div><dl class="rows" aria-live="polite"><dt>Napon pina</dt><dd>5,0 V</dd><dt>Napon koji uzme LED</dt><dd id="vf"></dd><dt>Ostaje za otpornik</dt><dd id="vr"></dd><dt>Otpornik u setu</dt><dd>220 Ω</dd><dt>Struja kroz LED</dt><dd id="ic"></dd></dl>' +
          '<div class="meter" aria-hidden="true"><i id="bar"></i><b style="left:100%;transform:translateX(-3px)"></b></div><div class="mlab"><span>0 mA</span><span>20 mA (preporučeni najviše)</span></div><p id="verdict" style="margin:10px 0 0;font-weight:800"></p></div></div>';
      },
      init: function (r) {
        var sel = r.querySelector("#col");
        function calc() {
          var vf = parseFloat(sel.value), vr = 5 - vf, i = vr / 220 * 1000;
          r.querySelector("#vf").textContent = f1(vf) + " V";
          r.querySelector("#vr").textContent = f1(vr) + " V";
          r.querySelector("#ic").textContent = f1(i) + " mA";
          r.querySelector("#bar").style.width = Math.min(100, i / 20 * 100) + "%";
          r.querySelector("#verdict").textContent = i <= 20 ? "Sigurno: struja je ispod 20 mA. LED svijetli." : "Previše struje, uzmi veći otpornik.";
        }
        sel.addEventListener("change", calc); calc();
      }
    },
    tasterdemo: {
      html: function () {
        return '<div class="calc"><div><button type="button" class="press" id="press">Drži za pritisak</button><p style="color:var(--muted);font-size:.88rem;margin:8px 0 0">Radi mišem, dodirom i tipkama Razmak i Enter.</p></div>' +
          '<div><dl class="rows" aria-live="polite"><dt>Taster</dt><dd id="ts"></dd><dt>Pin 2 čita</dt><dd id="tp"></dd><dt>LED L na ploči (pin 13)</dt><dd id="tl"></dd></dl></div></div>';
      },
      init: function (r) {
        var b = r.querySelector("#press");
        function show(down) {
          b.classList.toggle("down", down);
          r.querySelector("#ts").textContent = down ? "pritisnut" : "pušten";
          r.querySelector("#tp").textContent = down ? "LOW (0)" : "HIGH (1)";
          r.querySelector("#tl").textContent = down ? "svijetli" : "ugašen";
        }
        b.addEventListener("pointerdown", function (e) { e.preventDefault(); show(true); });
        ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { b.addEventListener(ev, function () { show(false); }); });
        b.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); show(true); } });
        b.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") show(false); });
        show(false);
      }
    },
    potdemo: {
      html: function () {
        return '<div class="calc"><div><label for="pp">Položaj klizača</label><input type="range" id="pp" min="0" max="100" value="50"></div>' +
          '<div><dl class="rows" aria-live="polite"><dt>Položaj</dt><dd id="pa"></dd><dt>Napon na A0</dt><dd id="pb"></dd><dt>analogRead(A0)</dt><dd id="pc"></dd></dl><div class="meter" aria-hidden="true"><i id="pbar"></i></div><div class="mlab"><span>0</span><span>1023</span></div></div></div>';
      },
      init: function (r) {
        var s = r.querySelector("#pp");
        function calc() {
          var p = +s.value, v = Math.round(p / 100 * 1023);
          r.querySelector("#pa").textContent = p + " %";
          r.querySelector("#pb").textContent = f2(v * 5 / 1023) + " V";
          r.querySelector("#pc").textContent = v;
          r.querySelector("#pbar").style.width = p + "%";
        }
        s.addEventListener("input", calc); calc();
      }
    },
    servodemo: {
      html: function () {
        return '<div class="calc"><div><label for="sa">Ugao</label><input type="range" id="sa" min="0" max="180" value="90"><div class="codeline" id="sc"></div></div>' +
          '<div><svg viewBox="0 0 240 150" role="img" aria-label="Servo i njegov krak na izabranom uglu" style="width:100%;max-width:340px"><rect x="60" y="86" width="120" height="50" rx="8" fill="#3a6ea5"/><path d="M40 86a80 80 0 0 1 160 0" fill="none" stroke="var(--line)" stroke-width="3" stroke-dasharray="4 6"/><g id="horn"><rect x="120" y="80" width="78" height="12" rx="6" fill="#F5F7F8" stroke="#9aa3a9" stroke-width="2"/></g><circle cx="120" cy="86" r="12" fill="#e3e8ec" stroke="#9aa3a9" stroke-width="3"/><text x="36" y="108" font-size="11" fill="var(--muted)" text-anchor="middle">0°</text><text x="204" y="108" font-size="11" fill="var(--muted)" text-anchor="middle">180°</text></svg></div></div>';
      },
      init: function (r) {
        var s = r.querySelector("#sa");
        function calc() {
          var a = +s.value;
          r.querySelector("#horn").setAttribute("transform", "rotate(" + (a - 180) + " 120 86)");
          r.querySelector("#sc").textContent = "servo.write(" + a + ");";
        }
        s.addEventListener("input", calc); calc();
      }
    },
    lcddemo: {
      html: function () {
        return '<div class="calc"><div><label for="l1">Gornji red</label><input type="text" id="l1" maxlength="16" value="Zdravo, STEM!"><label for="l2" style="margin-top:10px">Donji red</label><input type="text" id="l2" maxlength="16" value="Uno R3">' +
          '<p id="lw" style="color:var(--muted);font-size:.88rem;margin:8px 0 0">Ekran ne zna slova č, ć, š, ž i đ. Piši c, s, z i dj.</p></div>' +
          '<div><div class="lcdp" aria-live="polite"><div id="r1"></div><div id="r2"></div></div><div class="codeline" id="lc"></div></div></div>';
      },
      init: function (r) {
        var a = r.querySelector("#l1"), b = r.querySelector("#l2");
        var bad = /[čćšžđČĆŠŽĐ]/;
        function row(t) { var o = t.replace(/[čćšžđČĆŠŽĐ]/g, "?"); while (o.length < 16) o += " "; return o; }
        function calc() {
          r.querySelector("#r1").textContent = row(a.value);
          r.querySelector("#r2").textContent = row(b.value);
          r.querySelector("#lw").style.color = (bad.test(a.value) || bad.test(b.value)) ? "var(--coral)" : "var(--muted)";
          r.querySelector("#lc").textContent = 'lcd.setCursor(0, 0);\nlcd.print("' + a.value + '");\nlcd.setCursor(0, 1);\nlcd.print("' + b.value + '");';
        }
        a.addEventListener("input", calc); b.addEventListener("input", calc); calc();
      }
    }
  };

  /* ---- stranice ---- */
  function renderHome() {
    document.title = "STEM APP prototip";
    crumbs.innerHTML = "<strong>Komponente</strong>";
    var tiles = COMPS.map(function (c) {
      return '<a class="tile" href="#' + c.id + '">' + icon(c.icon) + "<h3>" + esc(c.name) + "</h3><p>" + esc(c.tagline) + '</p><div class="meta"><span class="badge">' + esc(c.time) + '</span><span class="badge">' + esc(c.pins) + "</span></div></a>";
    }).join("");
    app.innerHTML = '<section class="hero"><div><h1>Komponente</h1><p>Izaberi dio iz Arduino Starter Kita. Svaka stranica ima isti redoslijed: šta ti treba, spajanje korak po korak, kod, česte greške i objašnjenje kako radi.</p>' +
      '<div class="badges"><span class="badge ok">Ploča: Uno R3</span><span class="badge">5 komponenti u prototipu</span><span class="badge warn">Kod čeka provjeru na pravoj ploči</span></div></div></section>' +
      '<section class="grid" aria-label="Lista komponenti">' + tiles + "</section>" +
      '<section class="card"><h2>Kako se uči</h2><p class="sub">Preporučeni redoslijed je kao na listi: od najjednostavnije do najsloženije.</p><div class="parts"><div class="part"><b>1. Spoji</b><span>Prati korake i sliku odozgo.</span></div><div class="part"><b>2. Pokreni</b><span>Kopiraj kod i pošalji ga na ploču.</span></div><div class="part"><b>3. Razumi</b><span>Isprobaj interaktivni primjer na dnu stranice.</span></div></div></section>';
  }

  function renderComp(c, idx) {
    document.title = c.name + ", STEM APP";
    crumbs.innerHTML = '<a href="#">Komponente</a> &rsaquo; <strong>' + esc(c.name) + "</strong>";
    var d = c.diagram, stepsN = c.steps.length, w = widgets[c.basics.widget];
    var scene = d.type === "bb" ? bbScene(d, c.name) : mapScene(d);
    var h = '<section class="hero"><div><h1>' + esc(c.name) + "</h1><p>" + esc(c.intro) + '</p><div class="badges"><span class="badge ok">Ploča: Uno R3</span><span class="badge">Težina: za početnike</span><span class="badge">Vrijeme: ' + esc(c.time) + '</span><span class="badge warn" title="Kod je napisan prema standardnom primjeru, ali još nije pokrenut na pravoj ploči.">Kod čeka provjeru na pravoj ploči</span></div></div><div class="art">' + icon(c.icon) + "</div></section>";
    // 1
    h += '<section class="card" aria-labelledby="h1"><h2 id="h1"><span class="num">1</span>Šta ti treba</h2><p class="sub">Sve je iz Arduino Starter Kita.</p><div class="parts">' +
      c.parts.map(function (p) { return '<div class="part"><b>' + esc(p[0]) + "</b><span>" + esc(p[1]) + "</span></div>"; }).join("") + '</div><div class="legs">' +
      c.legs.map(function (l) { return '<div class="leg ' + l.cls + '"><b>' + esc(l.title) + "</b><br>" + esc(l.text) + "</div>"; }).join("") + "</div></section>";
    // 2
    h += '<section class="card" aria-labelledby="h2"><h2 id="h2"><span class="num">2</span>Spajanje' + (d.type === "bb" ? ", pogled odozgo" : "") + '</h2><p class="sub">' +
      (d.type === "bb" ? "Radi korak po korak. Rupice u istoj koloni su međusobno spojene, posebno u gornjoj i donjoj polovini." : "Radi korak po korak. Sliku čitaj s lijeva na desno: nožica ili žica, pa kuda ide.") +
      '</p><div class="wire-grid"><div class="stage" id="stage">' + scene + '</div><div><ol class="steps" id="steps">' +
      c.steps.map(function (s, i) { return '<li><button type="button" data-go="' + (i + 1) + '"><span class="n">' + (i + 1) + "</span><span><b>" + esc(s[0]) + "</b><small>" + esc(s[1]) + "</small></span></button></li>"; }).join("") +
      '</ol><div class="nav"><button type="button" class="btn ghost" id="prev">Nazad</button><button type="button" class="btn" id="next">Dalje</button></div></div></div>' +
      '<p class="note"><b>Prije spajanja:</b> Arduino ne smije biti priključen na računar. USB kabl priključi tek kad provjeriš sve stavke.</p>' +
      '<details class="list"><summary>Popis spojeva u tabeli</summary><table class="tbl"><thead><tr><th>Od</th><th>Do</th></tr></thead><tbody>' +
      c.table.map(function (r) { return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</tbody></table></details></section>";
    // 3
    h += '<section class="card" aria-labelledby="h3"><h2 id="h3"><span class="num">3</span>' + esc(c.codeTitle) + '</h2><p class="sub">' + esc(c.codeSub) + '</p><div class="code-head"><span class="badge warn">Za ploču Uno R3, još nije pokrenut na pravoj ploči</span><button type="button" class="btn" id="copy">Kopiraj kod</button></div>' +
      '<pre class="code" id="codebox"><code>' + hl(c.code) + '</code></pre><div class="explain">' +
      c.explain.map(function (e) { return "<div><code>" + esc(e[0]) + "</code> " + esc(e[1]) + "</div>"; }).join("") + '</div><p id="copymsg" role="status" style="margin:10px 0 0;color:var(--muted);min-height:1.5em"></p></section>';
    // 4
    h += '<section class="card" aria-labelledby="h4"><h2 id="h4"><span class="num">4</span>' + esc(c.mistakesTitle) + '</h2><p class="sub">Najčešći razlozi, od najvjerovatnijeg. Ovo je nacrt liste i treba ga dopuniti iskustvom s radionica.</p><div class="mist">' +
      c.mistakes.map(function (m) { return '<article class="m"><span class="tag ' + m[0] + '">' + esc(m[1]) + "</span><h3>" + esc(m[2]) + "</h3><dl><dt>Znak</dt><dd>" + esc(m[3]) + "</dd><dt>Popravak</dt><dd>" + esc(m[4]) + "</dd></dl></article>"; }).join("") + "</div></section>";
    // 5
    var cards = c.basics.cards === true ?
      [["v1", "Napon (V)", "Koliko jako nešto „gura“ struju, kao pritisak vode. Pin Uno-a daje 5 V."], ["v2", "Struja (mA)", "Koliko struje teče, kao količina vode u cijevi. mA je hiljaditi dio ampera."], ["v3", "Otpor (Ω)", "Koliko nešto koči struju, kao uska cijev. Veći otpor znači manju struju."]] : c.basics.cards;
    h += '<section class="card" aria-labelledby="h5"><h2 id="h5"><span class="num">5</span>' + esc(c.basics.title) + '</h2><p class="sub">' + esc(c.basics.sub) + '</p><div class="vi">' +
      cards.map(function (x) { return '<div class="' + x[0] + '"><b>' + esc(x[1]) + "</b>" + esc(x[2]) + "</div>"; }).join("") + "</div>" + w.html() + "</section>";
    // pager
    var prev = COMPS[idx - 1], next = COMPS[idx + 1];
    h += '<nav class="pager" aria-label="Druge komponente">' + (prev ? '<a href="#' + prev.id + '">&larr; ' + esc(prev.name) + "</a>" : '<a href="#">&larr; Sve komponente</a>') + (next ? '<a href="#' + next.id + '">' + esc(next.name) + " &rarr;</a>" : '<a href="#">Sve komponente</a>') + "</nav>";
    app.innerHTML = h;

    // interakcije
    var step = stepsN, stage = document.getElementById("stage");
    var btns = [].slice.call(document.querySelectorAll("#steps button")), pv = document.getElementById("prev"), nx = document.getElementById("next");
    function render() {
      setStep(stage, step);
      btns.forEach(function (b) { if (+b.getAttribute("data-go") === step) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      pv.disabled = step <= 1; nx.disabled = step >= stepsN;
    }
    btns.forEach(function (b) { b.addEventListener("click", function () { step = +b.getAttribute("data-go"); render(); }); });
    pv.addEventListener("click", function () { if (step > 1) { step--; render(); } });
    nx.addEventListener("click", function () { if (step < stepsN) { step++; render(); } });
    render();
    var msg = document.getElementById("copymsg");
    document.getElementById("copy").addEventListener("click", function () {
      function selectIt() { var r = document.createRange(); r.selectNodeContents(document.getElementById("codebox")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); msg.textContent = "Kod je označen. Pritisni Ctrl+C (ili drži prst na kodu) da ga kopiraš."; }
      try { navigator.clipboard.writeText(c.code).then(function () { msg.textContent = "Kod je kopiran."; }, selectIt); } catch (e) { selectIt(); }
    });
    w.init(app);
  }

  function route() {
    var id = (location.hash || "").slice(1), idx = -1;
    COMPS.forEach(function (c, i) { if (c.id === id) idx = i; });
    if (idx >= 0) renderComp(COMPS[idx], idx); else renderHome();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
