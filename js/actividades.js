/* ==========================================================
   actividades.js - 5 actividades interactivas
   Motor general: mostrarPreguntas() dibuja una pregunta por vez,
   da respuesta inmediata, explica y lleva puntaje + progreso.
   La actividad 3 (phishing) tiene su propia lógica.
   ========================================================== */

// ---------- DATOS ----------
const ACT1 = [
  { t: "Camila recibe un mensaje: «Tu cuenta bancaria será bloqueada. Ingresa aquí para verificar tus datos», con un enlace raro. Ingresa su clave.", o: ["Phishing", "Ciberacoso", "Distribución de malware"], c: 0, e: "Es phishing: un mensaje falso que imita a una institución para que entregues datos. Si luego usan tus datos para sacar dinero, puede relacionarse con apropiación fraudulenta por medios electrónicos (art. 186 y 231 del COIP)." },
  { t: "Un compañero adivina la contraseña del correo de otro estudiante y entra a leer sus mensajes sin permiso.", o: ["Acceso no autorizado a cuentas", "Fraude en plataformas", "Extorsión digital"], c: 0, e: "Entrar a una cuenta ajena sin autorización es acceso no consentido a un sistema informático (art. 234 del COIP), aunque no se dañe ni se robe nada." },
  { t: "Alguien crea un perfil falso con las fotos de Mateo y escribe a sus amigos haciéndose pasar por él.", o: ["Suplantación de identidad", "Ataque informático", "Robo de información personal"], c: 0, e: "Se hace pasar por otra persona: suplantación de identidad (art. 212 del COIP)." },
  { t: "Un desconocido amenaza a Valeria con publicar una foto íntima suya si no le paga $50.", o: ["Extorsión digital", "Phishing", "Fraude en plataformas"], c: 0, e: "Es extorsión digital: exigir algo bajo amenaza. Si además difunde la foto, hay violación a la intimidad (art. 178). No pagues, guarda pruebas y pide ayuda." },
  { t: "Un grupo de compañeros crea un chat para burlarse todos los días de Daniel y le mandan memes humillantes.", o: ["Ciberacoso", "Suplantación de identidad", "Acceso no autorizado"], c: 0, e: "Es ciberacoso: hostigamiento repetido por medios digitales. Dependiendo de los hechos (amenazas, difusión de datos), puede encajar en delitos del COIP y siempre en faltas de convivencia escolar." },
  { t: "Un archivo «gratis» de un videojuego instala un programa que bloquea el computador y pide dinero para liberarlo.", o: ["Distribución de malware", "Ciberacoso", "Suplantación de identidad"], c: 0, e: "Es malware (en este caso ransomware). Crear o distribuir programas maliciosos puede sancionarse según el art. 232 del COIP." }
];
const ACT2 = [
  { t: "Un amigo te pasa la contraseña de la plataforma de un profesor «para ver el examen antes». ¿Qué haces?", o: ["La uso, nadie se entera", "La rechazo y aviso a un docente o adulto de confianza", "La guardo por si acaso"], c: 1, e: "Usarla sería acceso no consentido (art. 234). Lo responsable es no usarla y avisar: así proteges a todos, incluido tu amigo." },
  { t: "Te llega una foto íntima de una compañera que alguien reenvió por un grupo.", o: ["La reenvío, ya está circulando", "La borro, no la reenvío y aviso a un adulto o al DECE", "La guardo como evidencia en mi galería sin avisar a nadie"], c: 1, e: "Difundirla puede configurar violación a la intimidad (art. 178) y daña mucho a la víctima. Corta la cadena y avisa a un adulto para que se pida ayuda oficial." },
  { t: "Un perfil desconocido te ofrece «ganar $200 al día» si le prestas tu cuenta bancaria para recibir transferencias.", o: ["Acepto, es fácil", "Rechazo: puedo terminar involucrado en un fraude", "Acepto solo una vez"], c: 1, e: "Facilitar datos de tu cuenta para recibir dinero obtenido ilegítimamente puede ser sancionado (art. 231 del COIP, segundo inciso). Son las llamadas «mulas»." },
  { t: "Alguien te escribe: «Si no me das más fotos, le cuento a todos tu secreto».", o: ["Envío lo que pide para que se calle", "No respondo, guardo capturas, bloqueo y se lo cuento a un adulto", "Borro todo el chat para olvidarlo"], c: 1, e: "Ceder alimenta la extorsión. Guarda evidencias (no borres), bloquea y pide ayuda. Luego se puede denunciar en la Fiscalía." }
];
const ACT4 = [
  { t: "Si el banco me pide mi clave por WhatsApp, es seguro dársela.", c: false, e: "Falso. Un banco real nunca pide tu clave por mensajes." },
  { t: "Entrar a la cuenta de otra persona sin permiso puede ser delito aunque no cambie nada.", c: true, e: "Verdadero. El art. 234 sanciona acceder sin autorización." },
  { t: "Lo mejor ante una amenaza en línea es borrar el chat.", c: false, e: "Falso. Los mensajes son evidencia: guárdalos y pide ayuda." },
  { t: "Un adolescente de 17 años que comete un delito informático no tiene ninguna consecuencia.", c: false, e: "Falso. Los adolescentes (12 a 18 años) no se juzgan como adultos, pero responden mediante medidas socioeducativas según el Código de la Niñez y Adolescencia." },
  { t: "Difundir contenido íntimo de otra persona sin su consentimiento puede tener consecuencias penales.", c: true, e: "Verdadero. El art. 178 del COIP sanciona difundir o publicar contenido privado sin consentimiento." },
  { t: "Usar la misma contraseña en todas mis cuentas es una buena práctica.", c: false, e: "Falso. Si una cuenta se filtra, todas quedan en riesgo." },
  { t: "La verificación en dos pasos añade una capa extra aunque alguien conozca mi contraseña.", c: true, e: "Verdadero. Pide un segundo dato (código, app) que el atacante no tiene." },
  { t: "En una red Wi-Fi pública conviene evitar entrar a la banca en línea.", c: true, e: "Verdadero. Redes abiertas pueden ser observadas; usa datos móviles para operaciones sensibles." }
];
const ACT5 = [
  { t: "Caso: A Lucía le hackearon el Instagram. El atacante escribe a sus contactos pidiendo «un préstamo urgente» y varios le depositan dinero.", p: "¿Cuál es la mejor acción inmediata de Lucía?", o: ["Esperar a ver si el atacante se aburre", "Recuperar la cuenta desde el correo/teléfono, avisar a sus contactos y denunciar", "Crear otra cuenta y olvidarse"], c: 1, e: "Problema: acceso no consentido + suplantación + fraude. Solución: recuperar la cuenta, cambiar claves, activar verificación en dos pasos, avisar a contactos y guardar capturas para la denuncia." },
  { t: "Caso: En el colegio circula un «reto» que consiste en abrir un archivo de un grupo que promete «hackear» notas. El archivo daña los equipos de la sala de cómputo.", p: "¿Qué responsabilidad puede tener quien lo distribuyó a propósito?", o: ["Ninguna, fue una broma", "Puede responder por distribuir malware o dañar sistemas (art. 232 COIP), según su edad con medidas socioeducativas", "Solo debe pedir disculpas"], c: 1, e: "El art. 232 sanciona dañar sistemas y distribuir programas maliciosos. Si es adolescente, se aplica el sistema de medidas socioeducativas; si es adulto, penas del COIP." },
  { t: "Caso: Una tienda falsa en Facebook vende zapatos baratos. Andrés paga por transferencia y nunca recibe el producto; la página desaparece.", p: "¿Qué debió hacer Andrés antes de pagar?", o: ["Pagar rápido porque la oferta termina", "Verificar reputación, pedir pago contra entrega o usar métodos con protección, y desconfiar de precios irreales", "Confiar si tiene muchos «me gusta»"], c: 1, e: "Es una posible estafa (art. 186 COIP). Los «me gusta» se compran. Después: guardar comprobantes, avisar al banco y denunciar en la Fiscalía." }
];

// ---------- MOTOR GENÉRICO ----------
const puntajes = {};      // { actN: aciertos }
const completadas = new Set();

function mostrarPreguntas(idContenedor, items, claveAct, etiquetaOpcionesVF) {
  const cont = document.getElementById(idContenedor);
  let i = 0, aciertos = 0;
  function dibujar() {
    if (i >= items.length) return final();
    const it = items[i];
    const opciones = etiquetaOpcionesVF ? ["Verdadero", "Falso"] : it.o;
    cont.innerHTML = `
      <div class="progreso" aria-hidden="true"><div style="width:${i / items.length * 100}%"></div></div>
      <p class="fuente">Pregunta ${i + 1} de ${items.length} · Aciertos: ${aciertos}</p>
      <p><strong>${it.t}</strong></p>${it.p ? `<p>${it.p}</p>` : ""}
      <div class="opciones">${opciones.map((x, k) => `<button class="opcion" data-k="${k}">${x}</button>`).join("")}</div>
      <div id="${idContenedor}-retro"></div>`;
    cont.querySelectorAll(".opcion").forEach(b => b.addEventListener("click", () => responder(+b.dataset.k)));
  }
  function responder(k) {
    const it = items[i];
    const correcta = etiquetaOpcionesVF ? (it.c ? 0 : 1) : it.c;
    const ok = k === correcta; if (ok) aciertos++;
    cont.querySelectorAll(".opcion").forEach((b, n) => {
      b.disabled = true;
      if (n === correcta) b.classList.add("ok"); else if (n === k) b.classList.add("mal");
    });
    document.getElementById(idContenedor + "-retro").innerHTML = `
      <div class="retro ${ok ? "ok" : "mal"}"><strong>${ok ? "¡Correcto!" : "No es esa."}</strong> ${it.e}</div>
      <button class="btn peq" id="${idContenedor}-sig">${i + 1 < items.length ? "Siguiente" : "Ver resultado"}</button>`;
    document.getElementById(idContenedor + "-sig").addEventListener("click", () => { i++; dibujar(); });
  }
  function final() {
    puntajes[claveAct] = aciertos; completadas.add(claveAct); actualizarGlobal();
    cont.innerHTML = `<div class="progreso"><div style="width:100%"></div></div>
      <h3>Resultado: ${aciertos} de ${items.length}</h3>
      <p>${aciertos === items.length ? "¡Perfecto! Dominas este tema." : aciertos >= items.length / 2 ? "Buen trabajo. Repasa las explicaciones de lo que fallaste." : "Vale la pena repasar la sección de Información y volver a intentarlo."}</p>
      <button class="btn sec peq" id="${idContenedor}-rep">Repetir actividad</button>`;
    document.getElementById(idContenedor + "-rep").addEventListener("click", () => { i = 0; aciertos = 0; dibujar(); });
  }
  dibujar();
}

// ---------- ACTIVIDAD 3: DETECTA EL PHISHING (mensajes ficticios) ----------
const MENSAJES = [
  { de: "soporte@banco-seguridad-ec.top", asunto: "URGENTE: cuenta suspendida",
    partes: [["Estimado cliente, ", 0], ["su cuenta será suspendida en 2 horas", 1], [" si no confirma sus datos en ", 0], ["http://banco-verifica-ahora.top/login", 1], [". Responda con su ", 0], ["clave y código de seguridad", 1], [".", 0]],
    expl: ["Presión de tiempo (urgencia falsa).", "Enlace con dominio raro que no es del banco.", "Ninguna institución pide claves por mensaje."] },
  { de: "premios@sorteo-gratis.xyz", asunto: "¡Ganaste un celular!",
    partes: [["¡Felicidades! ", 0], ["Ganaste un iPhone sin participar en ningún sorteo", 1], [". Para recibirlo, ", 0], ["paga $15 de envío", 1], [" y escribe tu ", 0], ["número de cédula y tarjeta", 1], [".", 0]],
    expl: ["Nadie gana premios sin haber participado.", "Piden dinero por adelantado.", "Piden datos personales y financieros sin motivo."] },
  { de: "tu-amigo.carlos@correo.com (cuenta hackeada)", asunto: "Mira este video tuyo 😱",
    partes: [["Hola, ", 0], ["mira este video donde sales tú", 1], [": ", 0], ["bit.ly/3xYzVideo", 1], [". Ábrelo ", 0], ["rápido antes de que lo borren", 1], [".", 0]],
    expl: ["Curiosidad o miedo como anzuelo.", "Enlace acortado: no sabes a dónde lleva.", "Urgencia artificial para que no pienses."] }
];
let idxMsg = 0, aciertosMsg = 0, totalMsg = 0;
function dibujarPhishing() {
  const cont = document.getElementById("act3");
  if (idxMsg >= MENSAJES.length) {
    puntajes.act3 = aciertosMsg; completadas.add("act3"); actualizarGlobal();
    cont.innerHTML = `<div class="progreso"><div style="width:100%"></div></div><h3>Señales detectadas: ${aciertosMsg} de ${totalMsg}</h3>
      <p>Recuerda: urgencia, premios inesperados, enlaces extraños y petición de datos son las banderas rojas más comunes.</p>
      <button class="btn sec peq" id="rep3">Repetir actividad</button>`;
    document.getElementById("rep3").addEventListener("click", () => { idxMsg = 0; aciertosMsg = 0; totalMsg = 0; dibujarPhishing(); });
    return;
  }
  const m = MENSAJES[idxMsg];
  cont.innerHTML = `<div class="progreso"><div style="width:${idxMsg / MENSAJES.length * 100}%"></div></div>
    <p class="fuente">Mensaje ${idxMsg + 1} de ${MENSAJES.length} (ficticio, creado para enseñar)</p>
    <p>Toca las partes que te parezcan <strong>sospechosas</strong> y luego pulsa «Revisar».</p>
    <div class="mensaje-sim"><div class="de">De: ${m.de}<br>Asunto: ${m.asunto}</div>
    <p>${m.partes.map(([txt, s]) => s ? `<button class="sospecha" data-s="1">${txt}</button>` : txt).join("")}</p></div>
    <button class="btn peq" id="rev3">Revisar</button><div id="retro3"></div>`;
  cont.querySelectorAll(".sospecha").forEach(b => b.addEventListener("click", () => b.classList.toggle("marcada")));
  document.getElementById("rev3").addEventListener("click", e => {
    const marcadas = cont.querySelectorAll(".sospecha.marcada").length;
    aciertosMsg += marcadas; totalMsg += m.partes.filter(p => p[1]).length;
    cont.querySelectorAll(".sospecha").forEach(b => b.disabled = true); e.target.disabled = true;
    document.getElementById("retro3").innerHTML = `<div class="retro ${marcadas === 3 ? "ok" : "mal"}">
      <strong>Marcaste ${marcadas} de 3 señales de peligro.</strong> Las tres partes resaltadas eran sospechosas:<ul>${m.expl.map(x => `<li>${x}</li>`).join("")}</ul></div>
      <button class="btn peq" id="sig3">${idxMsg + 1 < MENSAJES.length ? "Siguiente mensaje" : "Ver resultado"}</button>`;
    document.getElementById("sig3").addEventListener("click", () => { idxMsg++; dibujarPhishing(); });
  });
}

// ---------- NAVEGACIÓN ENTRE ACTIVIDADES + PROGRESO GLOBAL ----------
function actualizarGlobal() {
  const n = completadas.size;
  document.getElementById("prog-global").style.width = (n / 5 * 100) + "%";
  const total = Object.values(puntajes).reduce((a, b) => a + b, 0);
  document.getElementById("txt-global").textContent = `Actividades completadas: ${n} de 5 · Puntos acumulados: ${total}`;
}
document.querySelectorAll(".tabs-act button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".tabs-act button").forEach(x => x.setAttribute("aria-selected", x === b));
  document.querySelectorAll(".panel-act").forEach(p => p.hidden = p.id !== b.dataset.panel);
}));

mostrarPreguntas("act1", ACT1, "act1");
mostrarPreguntas("act2", ACT2, "act2");
dibujarPhishing();
mostrarPreguntas("act4", ACT4, "act4", true);
mostrarPreguntas("act5", ACT5, "act5");
actualizarGlobal();
