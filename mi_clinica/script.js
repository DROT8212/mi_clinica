let pacientes = [];

const medicosPorEspecialidad = {
    "Medicina General": ["Dr. Pérez", "Dr. Gómez"],
    "Pediatría": ["Dra. López", "Dra. Ruiz"],
    "Cardiología": ["Dr. Torres", "Dr. Díaz"]
};
// Define los datos del sistema
document.getElementById("especialidad")?.addEventListener("change", function () {
    let especialidad = this.value;
    let selectMedico = document.getElementById("medico");

    selectMedico.innerHTML = "";

    medicosPorEspecialidad[especialidad]?.forEach(medico => {
        let option = document.createElement("option");
        option.text = medico;
        selectMedico.add(option);
    });
});
//Detecta cuando el usuario cambia la especialidad
function registrarPaciente() {
    let nombre = document.getElementById("nombre").value;
    let medico = document.getElementById("medico").value;

    let paciente = { nombre, medico };
    pacientes.push(paciente);

    localStorage.setItem("pacientes", JSON.stringify(pacientes));

    alert("Paciente registrado correctamente");
}
// Guarda los datos del paciente.
function cargarPacientes() {
    let lista = document.getElementById("listaPacientes");
    let datos = JSON.parse(localStorage.getItem("pacientes")) || [];

    datos.forEach(p => {
        let li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = p.nombre + " - " + p.medico;
        lista.appendChild(li);
    });
}
// Muestra los pacientes guardados
function guardarReceta() {
    let receta = document.getElementById("receta").value;
    alert("Receta guardada: " + receta);
}
// Procesa la receta médica
if (document.getElementById("listaPacientes")) {
    cargarPacientes();
}
//Detecta en qué página está el usuario