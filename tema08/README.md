# Tarea 8 · Formulario de inscripción

**Autor:** Jonatan Carvajal Reynaga · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta está la práctica del Tema 8. Se abre index.html con Live Server desde VS Code para probar el formulario, sus validaciones, los eventos y el envío por GET.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

Se ve mi nombre en la navbar y el formulario con sus dos fieldset: Tus datos y Tu inscripción.

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

En el ejercicio 2, al enviar el formulario vacío, el navegador muestra «Completa este campo» sobre el nombre. Si se elimina el atributo `required` del nombre desde F12, ese campo deja de ser obligatorio y el navegador continúa comprobando los demás. Esto demuestra que las restricciones del cliente se pueden modificar y que también es necesario validar en el servidor.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

En la página de confirmación se muestran los nueve datos enviados por GET, tanto en la cadena de consulta como en una tabla generada con `URLSearchParams`. El campo «Repite el correo» no llega porque no tiene el atributo `name`. No enviaría contraseñas por GET porque podrían quedar visibles en la URL y en el historial del navegador.

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](capturas/d-ej4-errores.png)

Se muestran mensajes de error debajo del nombre vacío, los correos con formato incorrecto, el teléfono con menos de nueve cifras, la fecha de nacimiento vacía y la modalidad sin seleccionar. Los mensajes se eligen según `validity` y se muestran con `mostrarError()`.

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">

Al escribir «aprender html y java», el contador muestra 20/200 caracteres y el nivel de JavaScript se actualiza a 8. Los correos son diferentes y se muestra el aviso mediante `setCustomValidity()`. Al pulsar «Ver resumen», `FormData` muestra los nueve datos del formulario.

## Reflexión

Con JavaScript puedo personalizar los mensajes de error y mostrarlos debajo de cada campo.
También puedo comparar dos campos, como los correos, y actualizar los avisos mientras se escribe.
La validación HTML es sencilla y el navegador la realiza automáticamente.
Ninguna de las dos basta porque el usuario puede modificar el código desde el navegador.
Por eso hay que comprobar también los datos en el servidor.
En una función flecha, `this` conserva el valor de su contexto exterior y no se vincula al formulario; por eso uso `e.target` o la constante `form`.

## Fuentes

- Apuntes del Tema 8 de Desarrollo Web en Entorno Cliente: Interacción con el usuario.
- Plantilla de la tarea 8 facilitada por el profesor.

## Uso de IA

He utilizado ChatGPT para completar el código de la plantilla y preparar el README a partir de los apuntes. Después he probado el formulario en mi equipo con Live Server, he comprobado los resultados de los ejercicios y he realizado y sustituido las cinco capturas. Este readme fue generado con la IA entero para ayudarme 
