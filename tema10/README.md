# Tarea 10 · Cafetería con patrones

**Autor:** Jonatan Carvajal Reynaga · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta está la práctica del Tema 10, una cafetería que utiliza los patrones Factoría, Decorador, Singleton y Observador, organizados como MVC. Para probarla hay que abrir `index.html` con Live Server desde Visual Studio Code.

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

Al escribir `crearBebida("cafe")` en la consola aparece el error `Uncaught ReferenceError: crearBebida is not defined`. Esto ocurre porque la función pertenece al ámbito de un módulo y, aunque se importa en `app.js`, no está disponible globalmente.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

Mi bebida Especial Jonatan cuesta 1,70 €, porque mi nombre tiene siete letras y se suman 0,10 € por cada letra al precio base de 1 €. El extra de caramelo cuesta 0,30 €, por lo que la bebida con caramelo cuesta 2,00 €. El pedido de las dos bebidas suma 3,70 €. En esta fase utilicé la consola para llamar a `pintarPedido()`, ya que todavía no estaba implementado el Observador.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

Después de añadir un café y quitarlo con la ×, el pedido pasa de tres bebidas y 4,90 € a dos bebidas y 3,70 €. `pintarPedido()` actualiza la lista y el total, `pintarContador()` actualiza el número de bebidas, `anotar()` añade un aviso al registro y `firmar()` actualiza la firma con mi nombre y la cantidad de bebidas.

## Uso de IA

He utilizado ChatGPT para ayudarme a redactar el README, consultar dudas sobre los ejercicios y completar el código de la práctica a partir de la plantilla del profesor. Después he probado los ejercicios en mi navegador y he realizado mis propias capturas en mi equipo.
