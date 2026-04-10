function ejecutarReto1() {
	const productos = [];
	let continuar = true;

	while (continuar) {
		// Solicitamos el ID del producto
		let idProducto = prompt(
			"Ingresa el ID del producto (Escribe '0000' para terminar):",
		);

		// Verificamos la condición de salida
		if (idProducto === "0000") {
			continuar = false;
			break;
		}

		// Solicitamos el nombre del producto
		let nombreProducto = prompt("Ingresa el nombre del producto:");

		// Agregamos el producto a nuestra lista como un objeto
		productos.push({
			id: idProducto,
			nombre: nombreProducto,
		});
	}

	// Mostramos la lista final en la consola
	console.log("--- Lista de Productos Registrados ---");
	if (productos.length === 0) {
		console.log("No se registraron productos.");
	} else {
		productos.forEach(producto => {
			console.log(`ID: ${producto.id} | Nombre: ${producto.nombre}`);
		});
	}
}

ejecutarReto1();

function ejecutarReto2() {
	const estudiantes = [];
	let activo = true;

	while (activo) {
		let opcion = prompt(
			"🎓 Gestión de Estudiantes\n" +
				"1. Agregar estudiante\n" +
				"2. Modificar estudiante\n" +
				"3. Eliminar estudiante\n" +
				"4. Mostrar lista de estudiantes\n" +
				"5. Salir\n\n" +
				"Elige una opción (1-5):",
		);

		switch (opcion) {
			case "1": // Agregar
				let nuevoEstudiante = prompt(
					"Ingresa el nombre completo del estudiante:",
				);
				if (nuevoEstudiante && nuevoEstudiante.trim() !== "") {
					estudiantes.push(nuevoEstudiante.trim());
					alert(`Estudiante "${nuevoEstudiante}" agregado con éxito.`);
				}
				break;

			case "2": // Modificar
				let estudianteAModificar = prompt(
					"Ingresa el nombre exacto del estudiante a modificar:",
				);
				let indiceModificar = estudiantes.indexOf(estudianteAModificar);

				if (indiceModificar !== -1) {
					let nombreCorregido = prompt("Ingresa el nuevo nombre:");
					estudiantes[indiceModificar] = nombreCorregido.trim();
					alert("El registro ha sido actualizado.");
				} else {
					alert("Error: El estudiante no fue encontrado en la base de datos.");
				}
				break;

			case "3": // Eliminar (Verificando existencia previa)
				let estudianteAEliminar = prompt(
					"Ingresa el nombre del estudiante que deseas dar de baja:",
				);
				let indiceEliminar = estudiantes.indexOf(estudianteAEliminar);

				if (indiceEliminar !== -1) {
					// splice elimina elementos del arreglo (índice inicial, cantidad de elementos)
					estudiantes.splice(indiceEliminar, 1);
					alert(`El estudiante "${estudianteAEliminar}" ha sido eliminado.`);
				} else {
					alert("Error: El estudiante no existe. No se puede eliminar.");
				}
				break;

			case "4": // Mostrar lista
				let listaTexto = "--- Lista de Estudiantes Matriculados ---\n";
				if (estudiantes.length === 0) {
					listaTexto += "La lista está vacía.";
				} else {
					estudiantes.forEach((estudiante, index) => {
						listaTexto += `${index + 1}. ${estudiante}\n`;
					});
				}
				alert(listaTexto);
				console.log(listaTexto);
				break;

			case "5": // Salir
				activo = false;
				alert("Saliendo del sistema...");
				break;

			default:
				alert("Opción no válida. Por favor, elige un número del 1 al 5.");
		}
	}
}

ejecutarReto2();
