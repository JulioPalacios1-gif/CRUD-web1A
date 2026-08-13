// Importamos las funciones desde nuestro archivo de servicios
import { getPrestamos, createPrestamo, deletePrestamo, getPrestamo, updatePrestamo } from "../services/prestamoService.js";
// Capturamos los elementos del DOM (HTML)
const tblPrestamos = document.getElementById("tblPrestamos"); 
const idPrestamo = document.getElementById("idPrestamo"); 
const txtNombre = document.getElementById("txtNombre"); 
const selEquipo = document.getElementById("selEquipo"); 
const txtFechaPrestamo = document.getElementById("txtFechaPrestamo"); 
const txtEstado = document.getElementById("txtEstado"); 

const btnAggPrestamo = document.getElementById("btnAggPrestamo"); 
const btnCancelar = document.getElementById("btnCancelar"); 
const frmAggPrestamo = document.getElementById("frmAggPrestamo"); 

// Función principal para cargar la tabla
async function loadPrestamos() {
    try {
        const prestamos = await getPrestamos(); 
        tblPrestamos.innerHTML = ""; // Limpiamos la tabla antes de llenarla

        // Recorremos el arreglo de productos y creamos una fila por cada uno
        prestamos.forEach((prestamo) => {
            tblPrestamos.innerHTML += `
            <tr>
                <td>${prestamo.id}</td>
                <td>${prestamo.solicitante}</td>       
                <td>${prestamo.equipo}</td>      
                <td>${prestamo.fechaPrestamo}</td>        
                <td>${prestamo.estado}</td>   
                <td>
                    <button class="btn btn-warning btn-sm" onclick="AddPrestamoData(${prestamo.id})">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="removePrestamo(${prestamo.id})">Eliminar</button>
                </td>
            </tr>
            `;
        });
    } catch (error) {
        alert("No se pudo cargar los prestamos: " + error);        
    }
}

// Evento que se dispara al cargar la página completa
document.addEventListener("DOMContentLoaded", async function() {
    await loadPrestamos(); // Cargamos los datos al iniciar
});

// Evento para el envío del formulario (Crear o Actualizar)
frmAggPrestamo.addEventListener("submit", async function (event) {
    event.preventDefault(); // Evita que la página se recargue

    // Capturamos los valores y quitamos espacios en blanco con trim()
    const id = idPrestamo.value.trim();
    const solicitante = txtNombre.value.trim();
    const equipo = selEquipo.value.trim();
    const fechaPrestamo = txtFechaPrestamo.value.trim();
    const estado = txtEstado.value.trim();

    // Validación básica
    if (solicitante === '' || equipo === '' || fechaPrestamo === '' || estado === '') {
        alert('Todos los campos son obligatorios');
        return; 
    }

    // Creamos el objeto. IMPORTANTE: Las propiedades (nombre, precio, etc.) 
    // deben coincidir EXACTAMENTE con las columnas que configuraste en Retool.
        const prestamo = {
            solicitante: solicitante,
            equipo: equipo,
            fechaPrestamo: fechaPrestamo,
            estado: estado
        };

    try {
        if (id !== "") {
            // Si el input oculto tiene un ID, significa que estamos EDITANDO
            await updatePrestamo(id, prestamo);
            alert("Se ha actualizado el prestamo correctamente");
        } else {
            // Si el input oculto está vacío, significa que estamos CREANDO
            await createPrestamo(prestamo);
            alert('Prestamo guardado correctamente');
        }

        resetForm(); // Limpiamos el formulario
        await loadPrestamos(); // Recargamos la tabla para ver los cambios

    } catch (error) {
        alert('Ocurrió un error: ' + error);
    }
});

// Función para reiniciar el formulario a su estado original
function resetForm() {
    frmAggPrestamo.reset(); 
    idPrestamo.value = "";    
    btnAggPrestamo.textContent = "Guardar Prestamo"; 
    btnCancelar.classList.add("d-none"); // Volvemos a ocultar el botón de cancelar
}

// Evento para el botón Cancelar
btnCancelar.addEventListener("click", function(event) {
    event.preventDefault();
    resetForm();
});

// Función para eliminar (requiere confirmación)
async function removePrestamo(id) {
    const confirmDelete = confirm('¿Deseas eliminar este prestamo?');

    if (!confirmDelete) return; // Si cancela, no hacemos nada

    try {
        await deletePrestamo(id);
        alert('Prestamo eliminado correctamente');
        resetForm(); 
        await loadPrestamos(); 
    } catch (error) {
        alert('No se pudo eliminar el prestamo');
    }
}

// Función para cargar los datos en el formulario cuando se hace clic en "Editar"
async function AddPrestamoData(id) {
    try {
        // Buscamos los datos específicos de este ID
        const prestamo = await getPrestamo(id);

        // Llenamos los inputs con la información que vino de la API
        idPrestamo.value = prestamo.id;
        txtNombre.value = prestamo.solicitante;
        selEquipo.value = prestamo.equipo;
        txtFechaPrestamo.value = prestamo.fechaPrestamo;
        txtEstado.value = prestamo.estado;

        // Cambiamos la interfaz para indicar que estamos editando
        btnAggPrestamo.textContent = "Actualizar Prestamo";
        btnCancelar.classList.remove("d-none"); 
    } catch (error) {
        alert("No se pudo cargar los datos del prestamo: " + error);
    }
}    

// Como estamos usando "type='module'", las funciones no son globales.
// Para que los botones en el HTML (onclick="...") puedan ver estas funciones,
// necesitamos anclarlas al objeto global 'window'.
window.removePrestamo = removePrestamo;
window.AddPrestamoData = AddPrestamoData;