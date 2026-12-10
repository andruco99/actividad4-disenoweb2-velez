$(document).ready(function () {

    // Clave para guardar las tareas en el navegador
    const STORAGE_KEY = "miListaDeTareas";

    // Recuperar las tareas guardadas
    let tasks = [];

    try {
        const savedTasks = localStorage.getItem(STORAGE_KEY);
        tasks = savedTasks ? JSON.parse(savedTasks) : [];

        if (!Array.isArray(tasks)) {
            tasks = [];
        }
    } catch (error) {
        tasks = [];
        mostrarMensaje("No se pudieron recuperar las tareas guardadas.", "error");
    }

    // Crear el contador de tareas
    $(".list-header").append(
        '<span id="task-counter" class="task-counter"></span>'
    );

    // Guardar las tareas en localStorage
    function guardarTareas() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }

    // Mostrar mensajes al usuario
    function mostrarMensaje(texto, tipo) {
        $("#message")
            .removeClass("error success")
            .addClass(tipo)
            .text(texto)
            .stop(true, true)
            .show();
    }

    // Actualizar el contador
    function actualizarContador() {
        const total = tasks.length;
        const pendientes = tasks.filter(task => !task.completed).length;

        $("#task-counter").text(
            total + (total === 1 ? " tarea registrada" : " tareas registradas") +
            " · " + pendientes + (pendientes === 1 ? " pendiente" : " pendientes")
        );

        // Mostrar u ocultar el botón de eliminar todas
        if (total > 0) {
            $("#removeAll").show();
        } else {
            $("#removeAll").hide();
        }

        // Mostrar el mensaje cuando la lista está vacía
        if (total === 0) {
            $("#empty-state").show();
        } else {
            $("#empty-state").hide();
        }
    }

    // Dibujar las tareas en la lista
    function mostrarTareas() {
        $("#mylist").empty();

        tasks.forEach(function (task) {

            const item = $("<li>").addClass("task-item");

            if (task.completed) {
                item.addClass("completed");
            }

            const contenido = $("<span>")
                .addClass("task-text")
                .text(task.text);

            const acciones = $("<div>").addClass("task-actions");

            const botonCompletar = $("<button>")
                .attr("type", "button")
                .addClass("btn-complete")
                .attr("aria-label", task.completed ? "Marcar como pendiente" : "Completar tarea")
                .text(task.completed ? "Deshacer" : "Completar");

            const botonEliminar = $("<button>")
                .attr("type", "button")
                .addClass("btn-delete")
                .attr("aria-label", "Eliminar tarea")
                .text("Eliminar");

            // Agregar botones y contenido
            acciones.append(botonCompletar, botonEliminar);
            item.append(contenido, acciones);

            // Identificar la tarea correspondiente
            item.attr("data-id", task.id);

            $("#mylist").append(item);
        });

        actualizarContador();
    }

    // Agregar una nueva tarea
    $("#task-form").on("submit", function (event) {
        event.preventDefault();

        const input = $("#new-item");
        const texto = input.val().trim();

        // Validar que el campo no esté vacío
        if (texto === "") {
            mostrarMensaje("Por favor, escribe una tarea antes de agregarla.", "error");
            input.trigger("focus");
            return;
        }

        // Crear la nueva tarea
        const nuevaTarea = {
            id: Date.now().toString() + Math.random().toString(16).slice(2),
            text: texto,
            completed: false
        };

        tasks.push(nuevaTarea);

        guardarTareas();
        mostrarTareas();

        input.val("").trigger("focus");

        mostrarMensaje("¡Tarea agregada correctamente!", "success");
    });

    // Completar o deshacer una tarea
    $("#mylist").on("click", ".btn-complete", function () {

        const id = $(this).closest("li").attr("data-id");

        tasks = tasks.map(function (task) {
            if (task.id === id) {
                task.completed = !task.completed;
            }
            return task;
        });

        guardarTareas();
        mostrarTareas();
    });

    // Eliminar una tarea individual
    $("#mylist").on("click", ".btn-delete", function () {

        const id = $(this).closest("li").attr("data-id");

        tasks = tasks.filter(function (task) {
            return task.id !== id;
        });

        guardarTareas();
        mostrarTareas();

        mostrarMensaje("La tarea se eliminó correctamente.", "success");
    });

    // Eliminar todas las tareas con confirmación
    $("#removeAll").on("click", function () {

        if (tasks.length === 0) {
            return;
        }

        const confirmar = window.confirm(
            "¿Estás seguro de que deseas eliminar todas las tareas?"
        );

        if (confirmar) {
            tasks = [];

            guardarTareas();
            mostrarTareas();

            mostrarMensaje("Todas las tareas fueron eliminadas.", "success");
        }
    });

    // Mostrar las tareas guardadas al iniciar
    mostrarTareas();

});
