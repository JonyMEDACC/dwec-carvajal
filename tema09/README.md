# Tarea 9 · Laboratorio de eventos

**Autor:** Jonatan Carvajal Reynaga · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta está la práctica del Tema 9, con seis ejercicios de eventos, expresiones regulares y cookies. Para probarla, se abre la carpeta en VS Code, se pulsa **Go Live** y se puede consultar la consola con F12.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

La página inicial contiene mi nombre en la navbar y seis tarjetas de ejercicios. Al empezar, no hay preferencias guardadas.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

Con `.onclick` el segundo manejador sustituye al primero, mientras que `addEventListener` permite ejecutar los dos. El botón «Solo una vez» responde únicamente al primer clic. Al pulsar Mayús + A, `e.key` muestra A y `e.code` muestra KeyA, que identifica la tecla física. Con `preventDefault()` se impide escribir letras en el código postal.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

La captura va de exterior a medio e interior. Después, el burbujeo vuelve desde interior hasta medio, donde `stopPropagation()` impide que llegue a exterior. `target` identifica el elemento pulsado y `currentTarget` el elemento que tiene el manejador. Las ideas nuevas responden porque el evento está en la lista. Se ve una idea añadida y tachada, con el contador en 1 de 3.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

El DNI, el teléfono y el correo tienen un formato aceptado por las expresiones. El código postal 99999 está fuera del rango permitido y la matrícula 1234 AAA contiene vocales. `^` y `$` delimitan el inicio y el final del texto. La bandera `g` permite sustituir los tres teléfonos; sin ella solo se ocultaría el primero. El número 2026 no cambia.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

Se muestra el saludo con mi nombre y el tema oscuro guardados en `document.cookie`. `max-age` establece una duración de 30 días, `path=/` permite usar las cookies en todo el sitio y `SameSite=Lax` limita su envío entre sitios. `encodeURIComponent()` codifica los caracteres del valor. Para borrarlas se utiliza `max-age=0` con el mismo nombre y ruta.

## Reflexión

El burbujeo permite que un evento llegue a los elementos superiores.  
Con la delegación se puede utilizar un único manejador para varios elementos, incluso los añadidos después.  
Las expresiones regulares ayudan a comprobar el formato de los datos.  
La validación del navegador no basta porque puede modificarse y debe repetirse en el servidor.  
Las cookies sirven para guardar preferencias como el nombre mostrado o el tema de la página.  
No guardaría contraseñas ni datos sensibles en cookies accesibles desde JavaScript.

## Fuentes

- Plantilla de la tarea 9 de Desarrollo Web en Entorno Cliente.
- [MDN Web Docs - Eventos](https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Events)
- [MDN Web Docs - Expresiones regulares](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions)
- [MDN Web Docs - Document.cookie](https://developer.mozilla.org/es/docs/Web/API/Document/cookie)
- [Bootstrap](https://getbootstrap.com/)

## Uso de IA

He utilizado ChatGPT para ayudarme a realizar el README, redactar las explicaciones y completar el código con dudas de los ejercicioss. Después he probado los ejercicios en mi navegador y he realizado mis propias capturas en mi equipo.
