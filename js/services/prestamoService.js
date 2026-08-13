const API_URL = "https://retoolapi.dev/1Ne5J7/prestamoApi2"; 

// [READ - Leer todos los datos]
export async function getPrestamos() {
    try {
        const answer = await fetch(API_URL); // Por defecto fetch hace un GET
        if (!answer.ok) throw new Error("Error al obtener prestamos");
        
        const prestamos = await answer.json(); 
        return prestamos; 
    } catch (error) {
        console.error("Error en getPrestamos:", error);
        throw error;
    }
}

// [CREATE - Crear un nuevo registro]
export async function createPrestamo(prestamo) {
    try {
        // Para crear, usamos el método POST y enviamos los datos en el 'body'
        const answer = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json" // Indicamos que enviamos un JSON
            },
            body: JSON.stringify(prestamo) // Convertimos el objeto JS a cadena JSON
        });

        if (!answer.ok) throw new Error("Error al crear realizar el prestamo");
        
        const newPrestamo = await answer.json();
        return newPrestamo;
    } catch (error) {
        console.error("Error en createPrestamo:", error);
        throw error;
    }
}

// [DELETE - Eliminar un registro por su ID]
export async function deletePrestamo(id) {
    try {
        // Se añade el ID a la URL (ej. .../productos/5)
        const answer = await fetch(`${API_URL}/${id}`, {
            method: "DELETE" // Método para borrar
        });

        if (!answer.ok) throw new Error("Error al eliminar el prestamo");
        return true; 
    } catch (error) {
        console.error('Error en deletePrestamo:', error);
        throw error;
    }
}

// [READ SINGLE - Obtener un solo producto para editarlo]
export async function getPrestamo(id) {
    try {
        const answer = await fetch(`${API_URL}/${id}`);
        if (!answer.ok) throw new Error("Error al obtener el prestamo");
        
        const prestamo = await answer.json();
        return prestamo;
    } catch (error) {
        console.error("Error en getPrestamo:", error);
        throw error;
    }
}

// [UPDATE - Actualizar un registro existente]
export async function updatePrestamo(id, prestamo) {
    try {
        // Se usa PUT para actualizar. Requiere el ID en la URL y los nuevos datos en el body
        const answer = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(prestamo)
        });

        if (!answer.ok) throw new Error("Error al actualizar el prestamo");
        
        const updatedPrestamo = await answer.json();
        return updatedPrestamo;
    } catch (error) {
        console.error("Error en updatedPrestamo:", error);
        throw error;
    }
}