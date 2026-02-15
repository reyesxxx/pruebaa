let ubicacionTexto = "";

window.addEventListener("load", ()=>{
    const postres = document.querySelectorAll(".postre");
    postres.forEach((el,i)=>{
        setTimeout(()=>{
            el.classList.add("mostrar");
        }, i*150);
    });
});

function cambiarCantidad(btn, valor){
    const span = btn.parentElement.querySelector("span");
    let cantidad = parseInt(span.innerText);
    cantidad += valor;
    if(cantidad < 0) cantidad = 0;
    span.innerText = cantidad;
}

function obtenerUbicacion(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(pos=>{
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            ubicacionTexto = `https://www.google.com/maps?q=${lat},${lon}`;
            alert("Ubicación agregada ✔");
        });
    }
}

function enviarPedido(){

    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const tipoEntrega = document.getElementById("tipoEntrega").value;
    const direccion = document.getElementById("direccion").value;
    const metodoPago = document.getElementById("metodoPago").value;

    let mensaje = `🍰 *Nuevo Pedido - Postres Italo Martinez* %0A`;
    mensaje += `👤 Nombre: ${nombre} %0A`;
    mensaje += `📱 Teléfono: ${telefono} %0A`;
    mensaje += `🚚 Tipo: ${tipoEntrega} %0A`;
    mensaje += `📍 Dirección: ${direccion} %0A`;
    mensaje += `💳 Pago: ${metodoPago} %0A%0A`;

    document.querySelectorAll(".postre").forEach(postre=>{
        const nombrePostre = postre.querySelector("h3").innerText;
        const precio = postre.querySelector("p").innerText;
        const cantidad = postre.querySelector("span").innerText;

        if(parseInt(cantidad) > 0){
            mensaje += `🧁 ${nombrePostre} x${cantidad} (${precio}) %0A`;
        }
    });

    if(ubicacionTexto){
        mensaje += `%0A📌 Ubicación: ${ubicacionTexto}`;
    }

    const numero = "51922152131"
    window.open(`https://wa.me/${numero}?text=${mensaje}`, "_blank");
}
