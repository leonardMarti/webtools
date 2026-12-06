var form = document.getElementById('formulario');
document.getElementById("nombre").addEventListener("blur", validar_nombre);
document.getElementById("email").addEventListener("blur", validar_email);

var mensaje1 = '';
var mensaje2 = '';
var mensaje3 = '';
var mensaje4 = '';
var mensaje5 = '';
var mensaje6 = '';
var mensaje7 = '';

function validar_nombre() {
    let entrada = document.getElementById("nombre").value;
    if (entrada.trim() === "" || entrada.length > 100) {
        mensaje1 = "El campo de nombre no puede estar vacío y debe tener máximo 100 caracteres.";
        return false;
    }
    return true;
}

function validar_email() {
    let entrada = document.getElementById("email").value;
    if (entrada.trim() === "" || entrada.length > 50) {
        mensaje2 = "El correo no puede estar vacío y debe tener máximo 50 caracteres.";
        return false;
    }
    return true;
}

function validar_telefono() {
    let entrada = document.getElementById("telefono").value;
    let regexTel = /^[0-9]{10}$/;
    if (entrada.trim() === "" || !regexTel.test(entrada)) {
        mensaje3 = "El teléfono no puede estar vacío y debe tener exactamente 10 dígitos.";
        return false;
    }
    return true;
}

function validar_razon() {
    let entrada = document.getElementById("razon").value;
    if (entrada.length > 250) {
        mensaje4 = "La historia no puede tener más de 250 caracteres.";
        return false;
    }
    return true;
}

function validar_color() {
    let seleccionado = document.querySelector('input[name="color"]:checked');
    if (!seleccionado) {
        mensaje5 = "Debes seleccionar un color.";
        return false;
    }
    return true;
}

function validar_caracteristicas() {
    let seleccionados = document.querySelectorAll('input[name="features[]"]:checked');
    if (seleccionados.length === 0) {
        mensaje6 = "Debes seleccionar al menos una característica.";
        return false;
    }
    return true;
}

function validar_talla() {
    let entrada = document.getElementById("talla").value;
    if (entrada === "") {
        mensaje7 = "Debes seleccionar una talla.";
        return false;
    }
    return true;
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    let hayErrores = false;

    let divErrores = document.getElementById("errores");
    if (!divErrores) {
        divErrores = document.createElement("div");
        divErrores.id = "errores";
        divErrores.style.color = "red";
        divErrores.style.fontWeight = "bold";
        form.prepend(divErrores);
    }
    divErrores.innerHTML = "";

    if (!validar_nombre()) {
        divErrores.innerHTML += '<p>' + mensaje1 + '</p>';
        hayErrores = true;
    }
    if (!validar_email()) {
        divErrores.innerHTML += '<p>' + mensaje2 + '</p>';
        hayErrores = true;
    }
    if (!validar_telefono()) {
        divErrores.innerHTML += '<p>' + mensaje3 + '</p>';
        hayErrores = true;
    }
    if (!validar_razon()) {
        divErrores.innerHTML += '<p>' + mensaje4 + '</p>';
        hayErrores = true;
    }
    if (!validar_color()) {
        divErrores.innerHTML += '<p>' + mensaje5 + '</p>';
        hayErrores = true;
    }
    if (!validar_caracteristicas()) {
        divErrores.innerHTML += '<p>' + mensaje6 + '</p>';
        hayErrores = true;
    }
    if (!validar_talla()) {
        divErrores.innerHTML += '<p>' + mensaje7 + '</p>';
        hayErrores = true;
    }

     if (hayErrores) {
        divErrores.style.display = "block";
        divErrores.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    
    if (!hayErrores) {
        this.submit();
    }
});