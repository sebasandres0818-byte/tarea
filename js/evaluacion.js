/* ==========================================================
   evaluacion.js - Autoevaluación de 12 preguntas
   Una pregunta por pantalla, avanzar/retroceder, barra de
   progreso, corrección automática y recomendaciones por tema.
   ========================================================== */
const PREGUNTAS = [
  { tema: "Conceptos", tipo: "Opción múltiple", t: "¿Qué es un delito informático?", o: ["Cualquier error al usar un computador", "Una conducta sancionada por la ley que usa o ataca sistemas, datos o medios digitales", "Usar internet muchas horas"], c: 1, e: "Es una conducta que la ley penal sanciona y que se comete con medios digitales o contra sistemas y datos." },
  { tema: "Conceptos", tipo: "Verdadero o falso", t: "Un delito informático solo lo cometen expertos en computación.", o: ["Verdadero", "Falso"], c: 1, e: "Falso. Muchos se cometen con acciones simples: usar una clave ajena, reenviar contenido íntimo o engañar con mensajes." },
  { tema: "Phishing", tipo: "Opción múltiple", t: "¿Cuál es una señal típica de phishing?", o: ["Un mensaje que genera urgencia y pide tus claves", "Un correo de tu profesor desde su cuenta institucional con la tarea", "Una notificación de tu app favorita ya instalada"], c: 0, e: "La urgencia y el pedido de claves o datos son señales clásicas." },
  { tema: "Phishing", tipo: "Situación real", t: "Recibes un SMS: «Ganaste $500, ingresa a este enlace para cobrar». Nunca participaste en un sorteo. ¿Qué haces?", o: ["Entro rápido para no perder el premio", "No abro el enlace, lo elimino y aviso a mi familia", "Reenvío el SMS a mis amigos"], c: 1, e: "No participaste en nada: es una estafa. Abrir el enlace o reenviarlo te pone a ti y a otros en riesgo." },
  { tema: "Cuentas y accesos", tipo: "Opción múltiple", t: "Entrar a la cuenta de otra persona sin su permiso, aunque sepas la clave, se relaciona con…", o: ["Acceso no consentido a un sistema informático (art. 234 COIP)", "Una simple broma sin importancia legal", "Un derecho si eres su amigo"], c: 0, e: "El art. 234 sanciona acceder sin autorización a un sistema informático, con pena de tres a cinco años en el texto citado en el sitio." },
  { tema: "Cuentas y accesos", tipo: "Verdadero o falso", t: "La verificación en dos pasos ayuda a proteger una cuenta aunque se filtre la contraseña.", o: ["Verdadero", "Falso"], c: 0, e: "Verdadero: requiere un segundo factor que el atacante normalmente no tiene." },
  { tema: "Contenido íntimo y acoso", tipo: "Situación real", t: "Un compañero te envía una foto íntima de otra persona «para reírse». ¿Qué corresponde?", o: ["Reenviarla a pocos amigos", "No difundirla, no comentarla y avisar a un adulto de confianza", "Publicarla en una historia anónima"], c: 1, e: "Difundir contenido íntimo sin consentimiento puede constituir violación a la intimidad (art. 178 COIP) y causa daño grave." },
  { tema: "Contenido íntimo y acoso", tipo: "Opción múltiple", t: "Si recibes amenazas o una extorsión en línea, lo más recomendable es…", o: ["Borrar el chat y no contarle a nadie", "Guardar evidencias, bloquear, no ceder y pedir ayuda a un adulto y a las instituciones oficiales", "Pagar lo que piden para que termine"], c: 1, e: "Las pruebas sirven para denunciar y ceder suele aumentar las exigencias." },
  { tema: "Marco legal", tipo: "Opción múltiple", t: "¿En qué norma ecuatoriana se tipifican los principales delitos informáticos?", o: ["En el Código Orgánico Integral Penal (COIP)", "Solo en el reglamento del colegio", "En ninguna norma"], c: 0, e: "El COIP contiene, entre otros, los artículos 229 al 234 sobre delitos contra la seguridad de los sistemas de información y comunicación." },
  { tema: "Marco legal", tipo: "Verdadero o falso", t: "Un adolescente de 15 años que comete un delito informático es juzgado igual que un adulto.", o: ["Verdadero", "Falso"], c: 1, e: "Falso. Los adolescentes (12 a 18 años) se rigen por el Código de la Niñez y Adolescencia, con medidas socioeducativas; los adultos, por el COIP." },
  { tema: "Prevención", tipo: "Situación real", t: "Necesitas pagar una compra urgente y solo hay Wi-Fi público en el local. ¿Qué es lo más prudente?", o: ["Usar el Wi-Fi público para entrar al banco", "Usar tus datos móviles o esperar a una red segura", "Compartir tu clave con el dueño del local"], c: 1, e: "Las redes públicas pueden ser observadas; para operaciones sensibles usa datos móviles o una red confiable." },
  { tema: "Prevención", tipo: "Opción múltiple", t: "¿Cuál es una contraseña más segura?", o: ["12345678", "tu nombre y año de nacimiento", "Una frase larga con mayúsculas, números y símbolos, distinta en cada cuenta"], c: 2, e: "La longitud y que sea única por cuenta son lo más importante." }
];
const respuestas = new Array(PREGUNTAS.length).fill(null);
let actual = 0;
const el = id => document.getElementById(id);

function dibujar() {
  const p = PREGUNTAS[actual];
  el("barra-eval").style.width = (actual / PREGUNTAS.length * 100) + "%";
  el("cont-eval").textContent = `Pregunta ${actual + 1} de ${PREGUNTAS.length}`;
  el("pregunta").innerHTML = `<span class="etiqueta">${p.tipo}</span><h2 style="margin-top:.6rem">${p.t}</h2>
    <div class="opciones">${p.o.map((x, k) => `<label class="opcion" style="display:block"><input type="radio" name="r" value="${k}" ${respuestas[actual] === k ? "checked" : ""}> ${x}</label>`).join("")}</div>`;
  document.querySelectorAll('input[name="r"]').forEach(r => r.addEventListener("change", () => {
    respuestas[actual] = +r.value; el("sig").disabled = false;
  }));
  el("ant").disabled = actual === 0;
  el("sig").disabled = respuestas[actual] === null;
  el("sig").textContent = actual === PREGUNTAS.length - 1 ? "Finalizar" : "Siguiente";
}
el("ant").addEventListener("click", () => { actual--; dibujar(); });
el("sig").addEventListener("click", () => { if (actual === PREGUNTAS.length - 1) resultado(); else { actual++; dibujar(); } });

function resultado() {
  let ok = 0; const fallos = {};
  PREGUNTAS.forEach((p, i) => { if (respuestas[i] === p.c) ok++; else fallos[p.tema] = (fallos[p.tema] || 0) + 1; });
  const mal = PREGUNTAS.length - ok, pct = Math.round(ok / PREGUNTAS.length * 100);
  const nota = (ok / PREGUNTAS.length * 10).toFixed(1);
  const mensaje = pct >= 90 ? "Excelente: tienes muy buenos hábitos de seguridad y conocimiento legal básico."
    : pct >= 70 ? "Muy bien: sabes lo esencial. Refuerza los temas marcados abajo."
    : pct >= 50 ? "Vas por buen camino, pero hay conceptos importantes por repasar."
    : "Necesitas reforzar varios temas. Revisa Información, Delitos y Prevención y vuelve a intentarlo.";
  const refuerzo = Object.keys(fallos).length
    ? `<h3>Temas que debes reforzar</h3><ul class="lista-check">${Object.entries(fallos).map(([t, n]) => `<li>${t} (${n} ${n === 1 ? "error" : "errores"})</li>`).join("")}</ul>` : "<p>No tuviste errores: no hay temas pendientes.</p>";
  const revision = PREGUNTAS.map((p, i) => `<div class="retro ${respuestas[i] === p.c ? "ok" : "mal"}"><strong>${i + 1}. ${p.t}</strong><br>Tu respuesta: ${p.o[respuestas[i]]}${respuestas[i] === p.c ? "" : `<br>Correcta: ${p.o[p.c]}`}<br><em>${p.e}</em></div>`).join("");
  el("zona-eval").hidden = true; el("zona-resultado").hidden = false;
  el("zona-resultado").innerHTML = `<div class="caja"><p>Tu calificación</p><div class="nota-final">${nota} / 10</div>
    <div class="barra-nota"><span><strong>${pct}%</strong> de aciertos</span><span><strong>${ok}</strong> correctas</span><span><strong>${mal}</strong> incorrectas</span></div>
    <div class="aviso bien"><strong>Retroalimentación</strong>${mensaje}</div>${refuerzo}
    <button class="btn" id="reintentar">Volver a realizar la evaluación</button>
    <h3 style="margin-top:1.5rem">Revisión de tus respuestas</h3>${revision}</div>`;
  el("reintentar").addEventListener("click", () => {
    respuestas.fill(null); actual = 0; el("zona-resultado").hidden = true; el("zona-eval").hidden = false; dibujar(); window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}
dibujar();
