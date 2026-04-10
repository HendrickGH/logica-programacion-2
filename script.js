function convertirTemperatura() {
	let celsius;
	let esValido = false;

	// Bucle para solicitar datos hasta que la entrada sea un número
	while (!esValido) {
		let entrada = prompt("Introduce la temperatura en grados Celsius:");

		// Intentamos convertir la entrada a un número
		celsius = parseFloat(entrada);

		// Verificamos si es un número válido (no es NaN) y si el campo no está vacío
		if (!isNaN(celsius) && entrada.trim() !== "") {
			esValido = true;
		} else {
			alert("Error: Por favor, ingresa un valor numérico válido."); // Mensaje de error
		}
	}

	// Realizar las conversiones
	const fahrenheit = (celsius * 9) / 5 + 32;
	const kelvin = celsius + 273.15;

	// Imprimir resultados en la consola
	console.log(`Grados Kelvin: ${kelvin.toFixed(2)}`);
	console.log(`Grados Fahrenheit: ${fahrenheit.toFixed(1)}`);

	// Opcional: Mostrar resultados en el DOM (en la página)
	document.body.innerHTML += `
        <h3>Resultados para ${celsius}°C:</h3>
        <p>Grados Kelvin: ${kelvin.toFixed(2)}</p>
        <p>Grados Fahrenheit: ${fahrenheit.toFixed(1)}</p>
    `;
}

// Ejecutar la función
convertirTemperatura();
