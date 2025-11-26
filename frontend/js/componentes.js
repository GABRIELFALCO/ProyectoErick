import { updateTarea, deleteTarea } from './api.js';

/** Genera el HTML para una sola tarea (Componente de Ítem) */
export const TareaItem = (tarea, renderListCallback) => {
    const li = document.createElement('li');
    li.className = `list-group-item d-flex justify-content-between align-items-center ${tarea.completada ? 'list-group-item-success' : ''}`;
    li.dataset.id = tarea._id;

    // --- Texto de la tarea ---
    const tituloSpan = document.createElement('span');
    tituloSpan.textContent = tarea.titulo;
    if (tarea.completada) tituloSpan.style.textDecoration = 'line-through';

    // --- Input para editar (oculto) ---
    const inputEditar = document.createElement('input');
    inputEditar.type = "text";
    inputEditar.className = "form-control d-none me-2";
    inputEditar.value = tarea.titulo;
    inputEditar.style.maxWidth = "250px";

    // --- Contenedor de botones ---
    const accionesDiv = document.createElement('div');
    accionesDiv.className = "d-flex align-items-center gap-2";

    // ------------------------
    // BOTÓN COMPLETAR / DESHACER
    // ------------------------
    const btnCompletar = document.createElement('button');
    btnCompletar.className = `btn btn-sm ${tarea.completada ? 'btn-warning' : 'btn-success'}`;
    btnCompletar.textContent = tarea.completada ? 'Deshacer' : 'Completar';

    btnCompletar.addEventListener('click', async () => {
        try {
            await updateTarea(tarea._id, { completada: !tarea.completada });
            renderListCallback();
        } catch (error) {
            alert('Error al actualizar la tarea: ' + error.message);
        }
    });

    // ------------------------
    // BOTÓN EDITAR
    // ------------------------
    const btnEditar = document.createElement('button');
    btnEditar.className = "btn btn-sm btn-primary";
    btnEditar.textContent = "Editar";

    btnEditar.addEventListener('click', () => {
        tituloSpan.classList.add("d-none");
        inputEditar.classList.remove("d-none");

        btnEditar.classList.add("d-none");
        btnGuardar.classList.remove("d-none");
    });

    // ------------------------
    // BOTÓN GUARDAR
    // ------------------------
    const btnGuardar = document.createElement('button');
    btnGuardar.className = "btn btn-sm btn-success d-none";
    btnGuardar.textContent = "Guardar";

    btnGuardar.addEventListener('click', async () => {
        const nuevoTitulo = inputEditar.value.trim();
        if (!nuevoTitulo) {
            alert("El título no puede estar vacío");
            return;
        }

        try {
            await updateTarea(tarea._id, { titulo: nuevoTitulo });
            renderListCallback();
        } catch (error) {
            alert("Error al guardar los cambios: " + error.message);
        }
    });

    // ------------------------
    // BOTÓN ELIMINAR
    // ------------------------
    const btnEliminar = document.createElement('button');
    btnEliminar.className = 'btn btn-danger btn-sm';
    btnEliminar.textContent = 'Eliminar';

    btnEliminar.addEventListener('click', async () => {
        if (confirm(`¿Estás seguro de eliminar "${tarea.titulo}"?`)) {
            try {
                await deleteTarea(tarea._id);
                renderListCallback();
            } catch (error) {
                alert('Error al eliminar la tarea: ' + error.message);
            }
        }
    });

    // --- Agregar botones ---
    accionesDiv.append(btnCompletar, btnEditar, btnGuardar, btnEliminar);

    // --- Agregar todo al LI ---
    li.append(tituloSpan, inputEditar, accionesDiv);
    return li;
};
