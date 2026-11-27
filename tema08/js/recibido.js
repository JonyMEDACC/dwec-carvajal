/*
  Tarea 8 · DWEC · Jonatan Carvajal Reynaga
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
// El modelo: un dato suelto, por su name
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));

// escribe location.search en #consulta (o «(nada)» si está vacío).
// recorre los parámetros con for (const [campo, valor] of parametros) y añade a #datos una fila <tr>
//       por par: un <th> con el campo y un <td> con el valor (textContent: son datos de fuera, nada de innerHTML).
// si no ha llegado ningún dato, muestra un aviso en la página.

document.querySelector("#consulta").textContent = location.search || "(nada)";
const datos = document.querySelector("#datos");
for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");
  const nombre = document.createElement("th");
  const contenido = document.createElement("td");
  nombre.textContent = campo;
  contenido.textContent = valor;
  fila.append(nombre, contenido);
  datos.append(fila);
}
if (location.search === "") {
  document.querySelector("#consulta").textContent = "(nada). No han llegado datos.";
}
