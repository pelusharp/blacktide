/* Lógica de la web. Los textos se editan en la carpeta content/, no aquí. */
(function () {
  "use strict";

  var NOTICIAS_VISIBLES = 3;
  var $ = function (id) { return document.getElementById(id); };

  // Crea un elemento. El contenido se inserta siempre como texto, nunca como HTML.
  function crear(etiqueta, clase, texto) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto !== undefined && texto !== null) el.textContent = texto;
    return el;
  }

  // Solo admite enlaces web, correo o rutas de la propia web.
  function urlSegura(url) {
    url = String(url || "").trim();
    if (!url) return "";
    if (/^(https?:|mailto:)/i.test(url) || !/^[a-z][a-z0-9+.-]*:/i.test(url)) return url;
    return "";
  }

  function imagen(ruta, clase) {
    var img = crear("img", clase);
    img.src = urlSegura(ruta);
    img.alt = "";
    img.loading = "lazy";
    img.onerror = function () { img.remove(); };
    return img;
  }

  // Ignora mayúsculas y tildes al buscar.
  function normalizar(t) {
    return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function avisar(mensaje) {
    var caja = $("aviso-carga");
    caja.textContent += (caja.textContent ? "\n" : "") + mensaje;
    caja.hidden = false;
  }

  function cargar(nombre) {
    var ruta = "content/" + nombre + ".json";
    return fetch(ruta, { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("no se encuentra el archivo");
        return r.json();
      })
      .catch(function (e) {
        if (location.protocol === "file:") {
          if (!$("aviso-carga").textContent) avisar("Estás abriendo la web con doble clic y el navegador no deja leer el contenido. Súbela a internet o usa un servidor local (mira GUIA.md).");
        } else {
          avisar("Error en " + ruta + ": " + e.message);
        }
        return null;
      });
  }

  /* ---------- Textos generales ---------- */
  function pintarConfig(c) {
    document.querySelectorAll("[data-texto]").forEach(function (el) {
      var valor = el.dataset.texto.split(".").reduce(function (o, k) { return o && o[k]; }, c);
      if (typeof valor === "string") el.textContent = valor;
    });
    if (c.tituloPestana) document.title = c.tituloPestana;

    var img = c.imagenes || {};
    if (img.banner) { $("banner").src = urlSegura(img.banner); $("banner").alt = img.bannerTexto || ""; }
    if (img.logo) {
      $("logo").onerror = function () { this.hidden = true; };
      $("logo").src = urlSegura(img.logo);
      $("logo").hidden = false;
    }

    var roblox = urlSegura(c.enlaceRoblox);
    if (roblox) $("boton-jugar").href = roblox; else $("boton-jugar").hidden = true;
    $("buscador").placeholder = (c.textos || {}).buscador || "";
    $("buscador").setAttribute("aria-label", (c.textos || {}).buscador || "Buscar");

    (c.redes || []).forEach(function (red) {
      var url = urlSegura(red.url);
      if (!url) return;
      var a = crear("a", "tarjeta");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.append(crear("h3", "", red.nombre), crear("p", "", red.descripcion));
      $("lista-redes").append(a);
    });
  }

  /* ---------- Noticias ---------- */
  function fechaBonita(iso) {
    var f = new Date(iso + "T12:00:00");
    return isNaN(f) ? iso : f.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  }

  function pintarNoticias(datos, textos) {
    var lista = (datos.noticias || []).slice().sort(function (a, b) {
      return String(b.fecha).localeCompare(String(a.fecha)) ||
             String(b.version).localeCompare(String(a.version), undefined, { numeric: true });
    });

    lista.forEach(function (n, i) {
      var art = crear("article", "tarjeta");
      art.hidden = i >= NOTICIAS_VISIBLES;
      if (n.imagen) art.append(imagen(n.imagen, "tarjeta-imagen"));

      var meta = crear("div", "meta");
      meta.append(crear("span", "", fechaBonita(n.fecha)));
      if (n.version) meta.append(crear("span", "", (textos.version || "Versión") + " " + n.version));
      (n.etiquetas || []).forEach(function (e) { meta.append(crear("span", "etiqueta", e)); });

      art.append(meta, crear("h3", "", n.titulo));
      if (n.resumen) art.append(crear("p", "", n.resumen));
      if (n.cambios && n.cambios.length) {
        var ul = crear("ul");
        n.cambios.forEach(function (c) { ul.append(crear("li", "", c)); });
        art.append(ul);
      }
      $("lista-noticias").append(art);
    });

    var boton = $("ver-anteriores");
    boton.hidden = lista.length <= NOTICIAS_VISIBLES;
    boton.onclick = function () {
      Array.from($("lista-noticias").children).forEach(function (el) { el.hidden = false; });
      boton.hidden = true;
    };
  }

  /* ---------- Wiki ---------- */
  function copiar(texto, boton, textos) {
    var listo = function () {
      boton.textContent = textos.copiado || "¡Copiado!";
      setTimeout(function () { boton.textContent = textos.copiar || "Copiar"; }, 1500);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(texto).then(listo, function () {});
  }

  function tarjetaWiki(e, colores, textos) {
    var art = crear("article", "tarjeta entrada");
    if (colores[e.rareza]) art.style.setProperty("--rareza", colores[e.rareza]);
    if (e.imagen) art.append(imagen(e.imagen, "tarjeta-imagen"));

    var meta = crear("div", "meta");
    meta.append(crear("span", "etiqueta", e.categoria));
    if (e.rareza) meta.append(crear("span", "rareza", e.rareza));
    art.append(meta, crear("h3", "", e.nombre), crear("p", "", e.descripcion));

    if (e.estadisticas && e.estadisticas.length) {
      var dl = crear("dl", "estadisticas");
      e.estadisticas.forEach(function (s) { dl.append(crear("dt", "", s.nombre), crear("dd", "", s.valor)); });
      art.append(dl);
    }
    if (e.codigo) {
      var caja = crear("div", "codigo");
      var boton = crear("button", "boton", textos.copiar || "Copiar");
      boton.type = "button";
      boton.setAttribute("aria-label", (textos.copiar || "Copiar") + " " + (textos.codigo || "código") + " " + e.codigo);
      boton.onclick = function () { copiar(e.codigo, boton, textos); };
      caja.append(crear("code", "", e.codigo), boton);
      art.append(caja);
    }
    return art;
  }

  function pintarWiki(datos, textos) {
    var entradas = datos.entradas || [];
    var colores = {};
    (datos.rarezas || []).forEach(function (r) { colores[r.nombre] = r.color; });

    // Categorías declaradas + cualquiera nueva usada en una entrada
    var categorias = (datos.categorias || []).slice();
    entradas.forEach(function (e) {
      if (e.categoria && categorias.indexOf(e.categoria) === -1) categorias.push(e.categoria);
    });

    var fichas = entradas.map(function (e) {
      var texto = [e.nombre, e.categoria, e.rareza, e.descripcion, e.codigo]
        .concat((e.estadisticas || []).map(function (s) { return s.nombre + " " + s.valor; }));
      var el = tarjetaWiki(e, colores, textos);
      $("lista-wiki").append(el);
      return { el: el, categoria: e.categoria, texto: normalizar(texto.join(" ")) };
    });

    var activa = "";
    function filtrar() {
      var palabras = normalizar($("buscador").value).split(/\s+/).filter(Boolean);
      var total = 0;
      fichas.forEach(function (f) {
        var visible = (!activa || f.categoria === activa) &&
          palabras.every(function (p) { return f.texto.indexOf(p) !== -1; });
        f.el.hidden = !visible;
        if (visible) total++;
      });
      $("contador").textContent = total
        ? total + " " + (textos.resultados || "entradas")
        : (textos.sinResultados || "Sin resultados");
    }

    [""].concat(categorias).forEach(function (cat) {
      var b = crear("button", "filtro", cat || textos.todas || "Todas");
      b.type = "button";
      b.setAttribute("aria-pressed", cat === activa);
      b.onclick = function () {
        activa = cat;
        Array.from($("filtros").children).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        filtrar();
      };
      $("filtros").append(b);
    });

    $("buscador").addEventListener("input", filtrar);
    filtrar();
  }

  /* ---------- FAQ ---------- */
  function pintarFaq(datos) {
    (datos.preguntas || []).forEach(function (p) {
      var d = crear("details");
      d.append(crear("summary", "", p.pregunta), crear("p", "", p.respuesta));
      $("lista-faq").append(d);
    });
  }

  /* ---------- Menú móvil ---------- */
  var botonMenu = document.querySelector(".menu-boton");
  var menu = $("menu");
  function abrirMenu(abrir) {
    menu.classList.toggle("abierto", abrir);
    botonMenu.setAttribute("aria-expanded", abrir);
  }
  botonMenu.onclick = function () { abrirMenu(!menu.classList.contains("abierto")); };
  menu.addEventListener("click", function (e) { if (e.target.tagName === "A") abrirMenu(false); });

  /* ---------- Arranque ---------- */
  Promise.all(["config", "noticias", "wiki", "faq"].map(cargar)).then(function (r) {
    var textos = (r[0] && r[0].textos) || {};
    if (r[0]) pintarConfig(r[0]);
    if (r[1]) pintarNoticias(r[1], textos);
    if (r[2]) pintarWiki(r[2], textos);
    if (r[3]) pintarFaq(r[3]);
    // Si se entró con un enlace tipo web.com/#wiki, volver a situarse tras cargar
    if (location.hash) {
      var destino = document.getElementById(location.hash.slice(1));
      if (destino) destino.scrollIntoView();
    }
  });
})();
