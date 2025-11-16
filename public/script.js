function guardar() {
    const alumno = {
        nombre: document.getElementById("nombre").value,
        edad: document.getElementById("edad").value,
        curso: document.getElementById("curso").value
    };

    fetch("/api/alumnos", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(alumno)
    })
    .then(res => res.json())
    .then(data => alert(data.mensaje));
}

function cargar() {
    fetch("/api/alumnos")
    .then(res => res.json())
    .then(data => {
        document.getElementById("lista").innerHTML =
            data.map(a => `<p>${a.id} - ${a.nombre} (${a.curso})</p>`).join("");
    });
}
