
// CASO 1: LÓGICA DE LA FACTURA DE VENTAS



let productos = [];
let cantidades = [];
let precios = [];


function agregarProducto() {
    
   
    let nombre = document.getElementById("opcionProducto").value;
    let cantidad = parseFloat(document.getElementById("cantidadProducto").value);
    
   
    let precio = 0;
    if (nombre == "Leche") {
        precio = 1.00;
    } else if (nombre == "Arroz") {
        precio = 1.80;
    } else if (nombre == "Aceite") {
        precio = 3.50;
    } else if (nombre == "Huevos") {
        precio = 3.00;
    }


    productos.push(nombre);
    cantidades.push(cantidad);
    precios.push(precio);

   
    let subtotal = 0;
    let textoPantalla = "Lista de compras:<br>";

  
    for (let i = 0; i < productos.length; i = i + 1) {
        let totalPorProducto = cantidades[i] * precios[i];
        subtotal = subtotal + totalPorProducto;
        textoPantalla = textoPantalla + "- " + productos[i] + " (x" + cantidades[i] + "): $" + totalPorProducto + "<br>";
    }

    let descuento = 0;
    let iva = 0;
    let totalPagar = 0;

    
    if (subtotal > 20) {
        descuento = subtotal * 0.05; 
    } else {
        descuento = 0; 
    }

   
    iva = subtotal * 0.15;
    

    totalPagar = subtotal + iva - descuento;

   
    textoPantalla = textoPantalla + "<br>Subtotal: $" + subtotal;
    textoPantalla = textoPantalla + "<br>Descuento: $" + descuento;
    textoPantalla = textoPantalla + "<br>IVA (15%): $" + iva;
    textoPantalla = textoPantalla + "<br><strong>Total a Pagar: $" + totalPagar + "</strong>";


    document.getElementById("resultadoFactura").innerHTML = textoPantalla;
}


// CASO 2: LÓGICA DEL CAJERO BANCARIO

let saldo = 0;
let movimientos = [];

function depositar() {
    let monto = parseFloat(document.getElementById("montoOperacion").value);

    saldo = saldo + monto;

    movimientos.push("Depósito: +$" + monto);

    actualizarPantalla();
}

function retirar() {
    let monto = parseFloat(document.getElementById("montoOperacion").value);

    
    if (monto > saldo) {
        alert("Operación denegada. No tienes suficiente saldo disponible.");
    } else {
        saldo = saldo - monto;
        
        movimientos.push("Retiro: -$" + monto);
        
        actualizarPantalla();
    }
}

function actualizarPantalla() {
    let textoCajero = "<strong>Saldo Actual: $" + saldo + "</strong><br><br>Historial de Movimientos:<br>";

   
    for (let i = 0; i < movimientos.length; i = i + 1) {
        textoCajero = textoCajero + movimientos[i] + "<br>";
    }

    document.getElementById("resultadoCajero").innerHTML = textoCajero;
}