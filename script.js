document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    document.getElementById("respuesta").innerText =
        "Gracias " + nombre + ", pronto nos pondremos en contacto contigo.";
});
