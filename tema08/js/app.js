/*
  Tarea 8 · DWEC · Jonatan Carvajal Reynaga
  Formulario de inscripción.

  Cómo usar esta plantilla:
  · Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los ejercicios 1 a 3 son HTML: el formulario se valida y se envía solo, sin JavaScript.
  · Desde el ejercicio 4, la validación la haces tú: añade novalidate al <form>.
  · Los errores se escriben debajo de cada campo con mostrarError(); nada de alert().
  · Como en el tema 7: flechas en los callbacks. Dentro de ellos, this NO es el formulario:
    usa e.target o la constante form.
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Ya está hecha: es el modelo
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  // lo contrario de mostrarError(): quita "is-invalid" al campo, vacía su .invalid-feedback
  //       y quítale "d-block".
  //       Ojo con los radio: el error es de todo el grupo. Si campo.type es "radio", quita "is-invalid"
  //       a todos los de su grupo: form.querySelectorAll(`[name="${campo.name}"]`).
  if (campo.type === "radio") {
    form.querySelectorAll(`[name="${campo.name}"]`).forEach((radio) => radio.classList.remove("is-invalid"));
  } else {
    campo.classList.remove("is-invalid");
  }
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  // email, email2, nacimiento, modalidad, taller y condiciones
  email: "Introduce tu correo electrónico.",
  email2: "Repite el correo electrónico.",
  nacimiento: "Introduce tu fecha de nacimiento.",
  modalidad: "Selecciona una modalidad.",
  taller: "Selecciona un taller.",
  condiciones: "Debes aceptar las condiciones."
};

function mensajeDe(campo) {
  // mira campo.validity y devuelve el texto que toque:
  //       · valueMissing → OBLIGATORIOS[campo.name || campo.id]
  //       · typeMismatch → el de un correo mal escrito
  //       · tooShort → «Escribe al menos N caracteres.» (campo.minLength)
  //       · patternMismatch, rangeUnderflow o rangeOverflow → campo.title
  //       · customError → campo.validationMessage (el de setCustomValidity)
  const estado = campo.validity;
  if (estado.valueMissing) return OBLIGATORIOS[campo.name || campo.id];
  if (estado.typeMismatch) return "Introduce un correo electrónico válido.";
  if (estado.tooShort) return `Escribe al menos ${campo.minLength} caracteres.`;
  if (estado.patternMismatch || estado.rangeUnderflow || estado.rangeOverflow) return campo.title;
  if (estado.customError) return campo.validationMessage;
  return campo.validationMessage;
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// Hasta que llegues a este ejercicio, deja la función vacía: el formulario se enviará solo
// ============================================================

form.addEventListener("submit", (e) => {
  // e.preventDefault(), para que no se envíe todavía.
  // coge todos los campos: e.target.querySelectorAll("input, select, textarea").
  // recórrelos con forEach. Si campo.checkValidity() es true, quitarError(campo);
  //         si no, mostrarError(campo, mensajeDe(campo)) y apúntate el primero que falla.
  // si alguno ha fallado, pon el foco en el primero (focus()) y no sigas (return).
  // si todo está bien, envíalo de verdad: e.target.submit().
  if (!form.noValidate) return;
  e.preventDefault();
  comprobarCorreos();
  let primero = null;
  e.target.querySelectorAll("input, select, textarea").forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      if (primero === null) primero = campo;
    }
  });
  if (primero !== null) {
    primero.focus();
    return;
  }
  e.target.submit();
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

// el contador de la textarea: con el evento "input" de #comentarios, escribe en #contador
//       cuántos caracteres lleva (value.length).
document.querySelector("#comentarios").addEventListener("input", (e) => {
  document.querySelector("#contador").textContent = e.target.value.length;
});

// el nivel: con el evento "input" de #nivel, escribe su valor en #valorNivel.
document.querySelector("#nivel").addEventListener("input", (e) => {
  document.querySelector("#valorNivel").value = e.target.value;
});

// comprobarCorreos(): si #email2 no está vacío y no coincide con #email, ponle un error propio con
//       setCustomValidity("Los dos correos no coinciden."); si coincide, quítaselo con setCustomValidity("").
//       Llámala en el evento "input" de los dos correos y también al empezar la validación del submit.
const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");

function comprobarCorreos() {
  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
    if (form.noValidate) mostrarError(email2, mensajeDe(email2));
  } else {
    email2.setCustomValidity("");
    if (email2.checkValidity()) quitarError(email2);
  }
}

email.addEventListener("input", () => comprobarCorreos());
email2.addEventListener("input", () => comprobarCorreos());

// que el error desaparezca en cuanto se corrige: a cada campo, un "input" que llame a quitarError()
//       si campo.checkValidity() ya es true.
form.querySelectorAll("input, select, textarea").forEach((campo) => {
  campo.addEventListener("input", (e) => {
    if (e.target.checkValidity()) quitarError(e.target);
  });
});

// con el evento "reset" del formulario, quita los errores y vuelve a poner el contador a 0 y el nivel a 5.
form.addEventListener("reset", () => {
  email2.setCustomValidity("");
  form.querySelectorAll("input, select, textarea").forEach((campo) => quitarError(campo));
  document.querySelector("#contador").textContent = "0";
  document.querySelector("#valorNivel").value = "5";
});


// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

// con el evento "click" de #verResumen:
//       · const datos = new FormData(form);
//       · recórrelo con for (const [campo, valor] of datos) y pinta un <li class="list-group-item"> por par
//         en #resumen (createElement y textContent; si el valor está vacío, «(vacío)»);
//       · escribe en #avisoResumen cuántos datos hay y por qué falta «Repite el correo».

document.querySelector("#verResumen").addEventListener("click", () => {
  const datos = new FormData(form);
  const resumen = document.querySelector("#resumen");
  resumen.textContent = "";
  let cantidad = 0;
  for (const [campo, valor] of datos) {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = campo + ": " + (valor === "" ? "(vacío)" : valor);
    resumen.append(li);
    cantidad++;
  }
  document.querySelector("#avisoResumen").textContent = cantidad + " datos. Repite el correo no aparece porque no tiene name.";
});
