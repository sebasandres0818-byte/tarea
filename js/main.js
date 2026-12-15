/* ==========================================================
   main.js - Funciones comunes a todas las páginas
   1. Cabecera y pie compartidos   2. Menú móvil
   3. Botón volver arriba          4. Aparición al desplazar
   5. Pestañas  6. Acordeones      7. Ventanas emergentes
   8. Catálogo de delitos          9. Buscador del glosario
   10. Checklist de prevención
   ========================================================== */

// ---------- 1. Cabecera y pie (se escriben una sola vez aquí) ----------
const PAGINAS = [
  ["index.html", "Inicio"], ["informacion.html", "Información"],
  ["delitos.html", "Delitos"], ["actividades.html", "Actividades"],
  ["autoevaluacion.html", "Autoevaluación"], ["marco-legal.html", "Marco legal"],
  ["prevencion.html", "Prevención"], ["casos.html", "Casos"],
  ["glosario.html", "Glosario"], ["ayuda.html", "Contacto"]
];

function construirCabeceraYPie() {
  const actual = location.pathname.split("/").pop() || "index.html";
  const items = PAGINAS.map(([url, nombre]) =>
    `<li><a href="${url}" ${url === actual ? 'aria-current="page"' : ""}>${nombre}</a></li>`).join("");
  const logo = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2 28 7v9c0 7-5 12-12 14C9 28 4 23 4 16V7z" fill="#2563EB"/><rect x="11" y="14" width="10" height="8" rx="2" fill="#fff"/><path d="M13 14v-2a3 3 0 0 1 6 0v2" fill="none" stroke="#fff" stroke-width="2"/></svg>`;
  document.getElementById("cabecera").innerHTML = `
    <a class="skip" href="#contenido">Saltar al contenido</a>
    <header class="sitio"><div class="wrap barra">
      <a class="marca" href="index.html">${logo}Navega Seguro</a>
      <button class="burger" aria-expanded="false" aria-controls="menu">Menú</button>
      <nav id="menu" aria-label="Navegación principal"><ul>${items}</ul></nav>
    </div></header>`;
  document.getElementById("pie").innerHTML = `
    <footer class="sitio"><div class="wrap cols">
      <div><strong style="color:#fff">Navega Seguro</strong>
        <p>Proyecto de Grado: sitio educativo para estudiantes de 3ro de Bachillerato sobre delitos informáticos y sus consecuencias penales en Ecuador.</p>
        <p>Contenido con fines educativos. No sustituye asesoramiento jurídico.</p></div>
      <div><strong style="color:#fff">Páginas</strong><ul>${PAGINAS.map(([u, n]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ul></div>
    </div></footer>
    <button id="subir" aria-label="Volver al inicio de la página">↑</button>`;
}
construirCabeceraYPie();

// ---------- 2. Menú móvil ----------
const burger = document.querySelector(".burger"), menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  burger.setAttribute("aria-expanded", abierto);
});

// ---------- 3. Botón volver arriba ----------
const subir = document.getElementById("subir");
window.addEventListener("scroll", () => subir.classList.toggle("visible", window.scrollY > 500));
subir.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ---------- 4. Aparición al desplazar (IntersectionObserver) ----------
const obs = new IntersectionObserver(entradas => {
  entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
}, { threshold: .12 });
document.querySelectorAll(".aparece").forEach(el => obs.observe(el));

// ---------- 5. Pestañas ----------
// HTML: <div data-pestanas> con botones [role=tab][data-panel] y paneles .panel#id
document.querySelectorAll("[data-pestanas]").forEach(grupo => {
  const botones = grupo.querySelectorAll('[role="tab"]');
  botones.forEach(b => b.addEventListener("click", () => {
    botones.forEach(x => x.setAttribute("aria-selected", x === b));
    grupo.querySelectorAll(".panel").forEach(p => p.hidden = p.id !== b.dataset.panel);
  }));
});

// ---------- 6. Acordeones ----------
document.querySelectorAll(".acordeon > button").forEach(b => b.addEventListener("click", () => {
  const abierto = b.getAttribute("aria-expanded") === "true";
  b.setAttribute("aria-expanded", !abierto);
  b.nextElementSibling.hidden = abierto;
}));

// ---------- 7. Ventanas emergentes ----------
document.querySelectorAll("[data-modal]").forEach(b => b.addEventListener("click", () => {
  document.getElementById(b.dataset.modal).showModal();
}));
document.querySelectorAll("dialog [data-cerrar]").forEach(b => b.addEventListener("click", () => b.closest("dialog").close()));
document.querySelectorAll("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

// ---------- 8. Catálogo de delitos: filtros + fichas desplegables ----------
const filtros = document.querySelectorAll(".filtros [data-cat]");
const fichas = document.querySelectorAll(".ficha-delito");
filtros.forEach(f => f.addEventListener("click", () => {
  filtros.forEach(x => x.classList.toggle("activo", x === f));
  fichas.forEach(c => c.hidden = f.dataset.cat !== "todos" && c.dataset.cat !== f.dataset.cat);
}));
fichas.forEach(c => c.querySelector(":scope > button").addEventListener("click", e => {
  const cuerpo = c.querySelector(".cuerpo"), btn = e.currentTarget;
  const abierto = btn.getAttribute("aria-expanded") === "true";
  btn.setAttribute("aria-expanded", !abierto); cuerpo.hidden = abierto;
}));

// ---------- 9. Buscador del glosario ----------
const buscador = document.getElementById("buscar-termino");
if (buscador) buscador.addEventListener("input", () => {
  const q = buscador.value.trim().toLowerCase();
  let visibles = 0;
  document.querySelectorAll(".glosario .item").forEach(it => {
    const coincide = it.textContent.toLowerCase().includes(q);
    it.hidden = !coincide; if (coincide) visibles++;
  });
  document.getElementById("sin-resultados").hidden = visibles > 0;
});

// ---------- 10. Checklist de prevención ----------
const checks = document.querySelectorAll(".check input");
if (checks.length) {
  const barra = document.getElementById("barra-check"), txt = document.getElementById("texto-check"), msg = document.getElementById("mensaje-check");
  const actualizar = () => {
    const n = [...checks].filter(c => c.checked).length, p = Math.round(n / checks.length * 100);
    barra.style.width = p + "%"; txt.textContent = `${n} de ${checks.length} medidas aplicadas (${p}%)`;
    msg.textContent = p === 100 ? "¡Excelente! Aplicas todas las medidas. Revísalas cada cierto tiempo."
      : p >= 50 ? "Vas bien. Activa las que te faltan, empezando por la verificación en dos pasos."
      : "Tu seguridad tiene huecos importantes. Empieza hoy con una medida.";
  };
  checks.forEach(c => c.addEventListener("change", actualizar)); actualizar();
}

// ---------- Formulario de contacto (validación sin servidor) ----------
const form = document.getElementById("form-contacto");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const nombre = form.nombre.value.trim(), mail = form.correo.value.trim(), msg = form.mensaje.value.trim();
  const out = document.getElementById("resp-form");
  if (nombre.length < 2 || !/^\S+@\S+\.\S+$/.test(mail) || msg.length < 10) {
    out.className = "retro mal"; out.textContent = "Revisa los datos: nombre, un correo válido y un mensaje de al menos 10 caracteres."; return;
  }
  out.className = "retro ok"; out.textContent = "Gracias, " + nombre + ". Tu comentario fue validado (este formulario es una demostración académica y no envía datos a ningún servidor).";
  form.reset();
});
