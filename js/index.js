
function multi() {
    let num = document.getElementById( "num" ).value;
    let salida = document.getElementById( "resultado" );
    salida.innerHTML = ""; // Limpiar resultados anteriores

    if ( num === "" || isNaN( num ) ) {
        salida.innerHTML = "<p style='color:red;'>Por favor introduce un número válido.</p>";
        return;
    }

    num = parseInt( num );
    let tabla = "<h3>Tabla del " + num + "</h3><ul>";
    for (let i = 1; i <= 10; i++) {
        tabla += "<li>" + num + " × " + i + " = <strong>" + (num * i) + "</strong></li>";
    }
    tabla += "</ul>";
    salida.innerHTML = tabla;
}

function limpiar() {
    document.getElementById("num").value = "";
    document.getElementById("resultado").innerHTML = "";
}
