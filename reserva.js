// Reserva con calendario: la alumna elige un día libre (con 2 semanas de aviso y hasta un mes antes) y después paga el depósito.
// La función de cobro dice qué días no se pueden: semana ya tomada, día cerrado por Lilly o mes con 4 alumnas.
(function(){
  // Reglas de Lilly. dias: 1 = lunes, 2 = martes. La función de cobro repite estas mismas reglas: la web solo las enseña.
  var REGLAS = { dias: [1, 2], zona: "America/New_York", minDias: 14, maxMeses: 1, hora: "10:00 a. m." };
  var API = window.RESERVA_API || "";
  // Sin función publicada, en el ordenador de pruebas se enseña un ejemplo (una semana ocupada) y no se cobra nada.
  var DEMO = !API && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

  // Las fechas viajan como "2027-01-11" y se calculan en UTC: así ningún cambio de hora mueve un día.
  function d(f){ var p = f.split("-"); return new Date(Date.UTC(+p[0], p[1] - 1, +p[2])); }
  function iso(x){ return x.toISOString().slice(0, 10); }
  function suma(f, n){ var x = d(f); x.setUTCDate(x.getUTCDate() + n); return iso(x); }
  function dia(f){ return d(f).getUTCDay(); }
  function lunes(f){ return suma(f, -((dia(f) + 6) % 7)); }
  function hoy(){
    return new Intl.DateTimeFormat("en-CA", { timeZone: REGLAS.zona, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  }
  function masMeses(f, m){
    var x = d(f), n = x.getUTCDate();
    x.setUTCDate(1); x.setUTCMonth(x.getUTCMonth() + m);
    var fin = new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 0)).getUTCDate();
    x.setUTCDate(Math.min(n, fin));
    return iso(x);
  }
  function ventana(){ var h = hoy(); return { hoy: h, desde: suma(h, REGLAS.minDias), hasta: masMeses(h, REGLAS.maxMeses) }; }
  function conjunto(ocupadas){ var s = {}; ocupadas.forEach(function(f){ s[f] = 1; }); return s; }
  function estado(f, v, no){
    if (f < v.desde || f > v.hasta || REGLAS.dias.indexOf(dia(f)) < 0) return "no";
    return no[f] ? "ocupado" : "libre";
  }
  function texto(f, anio){
    var x = d(f);
    return DIAS[x.getUTCDay()] + " " + x.getUTCDate() + " de " + MESES[x.getUTCMonth()] + (anio ? " de " + x.getUTCFullYear() : "");
  }
  function proxima(ocupadas){
    var v = ventana(), no = conjunto(ocupadas);
    for (var f = v.desde; f <= v.hasta; f = suma(f, 1)) if (estado(f, v, no) === "libre") return f;
    return null;
  }

  var pedido = null;
  function carga(nueva){
    if (pedido && !nueva) return pedido;
    if (DEMO) { var l = lunes(suma(ventana().desde, 7)); return pedido = Promise.resolve([l, suma(l, 1)]); }
    return pedido = fetch(API + "?desde=" + ventana().desde)
      .then(function(r){ if (!r.ok) throw 0; return r.json(); })
      .then(function(j){ if (!Array.isArray(j.ocupadas)) throw 0; return j.ocupadas; })
      .catch(function(e){ pedido = null; throw e; });
  }

  // Pinta las semanas del próximo mes, de lunes a domingo. alElegir(fecha, otroDiaDeEsaSemana)
  function calendario(el, ocupadas, alElegir){
    var v = ventana(), no = conjunto(ocupadas), sel = null;
    var ini = lunes(v.desde), fin = suma(lunes(v.hasta), 6);
    function pinta(){
      var h = "<p class='cal-rango'>Del " + d(v.desde).getUTCDate() + " de " + MESES[d(v.desde).getUTCMonth()] + " al " + d(v.hasta).getUTCDate() + " de " + MESES[d(v.hasta).getUTCMonth()] + "</p>" +
        "<div class='cal-sem' aria-hidden='true'>" + ["L", "M", "X", "J", "V", "S", "D"].map(function(l, i){ return "<span" + (REGLAS.dias.indexOf((i + 1) % 7) >= 0 ? " class='si'" : "") + ">" + l + "</span>"; }).join("") + "</div><div class='cal-grid'>";
      for (var f = ini; f <= fin; f = suma(f, 1)) {
        var x = d(f), n = x.getUTCDate(), e = estado(f, v, no);
        var mes = (n === 1 || f === ini) ? "<i>" + MESES[x.getUTCMonth()].slice(0, 3) + "</i>" : "";
        var par = sel && e === "libre" && f !== sel && lunes(f) === lunes(sel);
        if (e === "libre")
          h += "<button type='button' class='cal-d libre" + (f === sel ? " sel" : "") + (par ? " par" : "") + "' data-f='" + f + "' aria-pressed='" + (f === sel) + "' aria-label='" + texto(f) + (par ? ", se cierra con tu reserva" : ", disponible") + "'>" + mes + n + "</button>";
        else
          h += "<span class='cal-d " + e + (f === v.hoy ? " hoy" : "") + "'" + (e === "ocupado" ? " role='img' aria-label='" + texto(f) + ", ocupado'" : " aria-hidden='true'") + ">" + mes + n + "</span>";
      }
      el.innerHTML = h + "</div><ul class='cal-ley'><li><i class='l1'></i>Disponible</li><li><i class='l2'></i>Ocupado</li><li><i class='l3'></i>Tu fecha</li></ul>";
    }
    el.onclick = function(ev){
      var b = ev.target.closest("[data-f]");
      if (!b) return;
      sel = b.dataset.f;
      pinta();
      el.querySelector(".sel").focus();
      var otro = REGLAS.dias.map(function(n){ return suma(lunes(sel), (n + 6) % 7); }).filter(function(f){ return f !== sel && estado(f, v, no) === "libre"; })[0];
      alElegir(sel, otro || null);
    };
    pinta();
  }

  window.Reserva = { activa: !!API || DEMO, demo: DEMO, hora: REGLAS.hora, carga: carga, calendario: calendario, proxima: proxima, texto: texto };
})();
