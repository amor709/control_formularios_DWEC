const { createElement } = require("react");

function ejercicio1(){
    const generos = document.getElementById("genres");
    //alert(generos.value)

    const nuevaOpcion = new Option("Classic", "classic")
    generos.add(nuevaOpcion)

    generos.value = "classic"
}

ejercicio1()

function ejercicio2() {
    const etiqueta = document.getElementById("textoEj2")
    etiqueta.addEventListener("click", function() {
        const etiqueta_nueva = document.createElement("textarea")
        etiqueta_nueva.value = etiqueta.textContent

        etiqueta.replaceWith(etiqueta_nueva)
        textarea.focus()

        function volverADiv() {
            const nuevoDiv = document.createElement("div")
            nuevoDiv.id = "textoEj2"
            nuevoDiv.textContent = etiqueta_nueva.value
            
            etiqueta_nueva.replaceWith(nuevoDiv)
            ejercicio2() //Recordatorio: Llamando a la funcion, puedo hacer que esto se pueda repetir las veces que yo quiera.
        }

        etiqueta_nueva.addEventListener("blur", volverADiv())
        etiqueta_nueva.addEventListener("keydown", function (enter) {
            if (enter.key = "Enter") {
                enter.preventDefault();
                volverADiv()
            }
        })
        etiqueta_nueva.addEventListener("")
    } )


}

ejercicio2()