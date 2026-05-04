
// ================= LOGIN =================
function entrar() {
    const u = document.getElementById("usuario").value;
    const p = document.getElementById("password").value;

    if (u === "willy" && p === "123") {
        window.location.href = "home.html";
    } else {
        alert("Usuario o contraseña incorrectos");
    }
}

// ================= LOGOUT =================
function logout() {
    window.location.href = "index.html";
}

// ================= NAVEGACIÓN =================
function abrir(m) {

    ocultarTodo();

    const titulo = document.getElementById("titulo");
    const texto = document.getElementById("texto");

    if (m === "HOME") {
        titulo.innerText = "Dashboard ERP";
        texto.innerText = "Resumen general del sistema";
    }

    if (m === "MM") {
        document.getElementById("inventarioPanel").style.display = "block";
        titulo.innerText = "Inventario";
    }

    if (m === "MAT") {
        document.getElementById("materialesPanel").style.display = "block";
        titulo.innerText = "Materiales";
    }

    if (m === "PROD") {
        document.getElementById("produccionPanel").style.display = "block";
        titulo.innerText = "Producción de Tortas";
    }

    if (m === "CLI") {
        document.getElementById("clientesPanel").style.display = "block";
        titulo.innerText = "Clientes (Metro / Wong)";
    }

    if (m === "VENTAS") {
        document.getElementById("ventasPanel").style.display = "block";
        titulo.innerText = "Ventas";
    }

    if (m === "RUTA") {
        document.getElementById("rutaPanel").style.display = "block";
        titulo.innerText = "Hoja de Ruta";
    }
}

// ================= OCULTAR TODO =================
function ocultarTodo() {

    const ids = [
        "inventarioPanel",
        "materialesPanel",
        "produccionPanel",
        "clientesPanel",
        "ventasPanel",
        "rutaPanel"
    ];

    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = "none";
    });
}

// ================= INVENTARIO =================
function agregarProducto() {
    const n = document.getElementById("nombre").value;
    const c = document.getElementById("cantidad").value;

    if (!n || !c) return;

    document.getElementById("tabla").innerHTML +=
        `<tr><td>${n}</td><td>${c}</td></tr>`;
}

// ================= MATERIALES =================
function agregarMaterial() {
    const tipo = document.getElementById("tipoMaterial").value;
    const cantidad = document.getElementById("cantidadMat").value;

    if (!cantidad) return;

    document.getElementById("listaMateriales").innerHTML +=
        `<li>${tipo} - ${cantidad}</li>`;
}

// ================= PRODUCCIÓN =================
function crearProduccion() {
    const torta = document.getElementById("torta").value;
    const cantidad = document.getElementById("cantidadTorta").value;

    if (!torta || !cantidad) return;

    document.getElementById("listaProduccion").innerHTML +=
        `<li>🍰 ${torta} - ${cantidad} unidades</li>`;
}

// ================= CLIENTES =================
function agregarPedidoCliente() {
    const cliente = document.getElementById("cliente").value;
    const pedido = document.getElementById("pedidoCliente").value;

    if (!cliente || !pedido) return;

    document.getElementById("listaClientes").innerHTML +=
        `<li>🏪 ${cliente} - ${pedido}</li>`;
}

// ================= VENTAS =================
let ventas = 0;

function simularVenta() {
    ventas += Math.floor(Math.random() * 500);
    document.getElementById("totalVentas").innerText = ventas;
}

// ================= RUTA =================
function agregarRuta(){

    let placa = document.getElementById("placa").value;
    let tienda = document.getElementById("tiendaRuta").value;
    let distrito = document.getElementById("distritoRuta").value;

    if(!placa || !tienda || !distrito){
        alert("Completa todos los campos");
        return;
    }

    let tabla = document.getElementById("tablaRuta");

    let fila = tabla.insertRow();

    fila.insertCell(0).innerText = placa;
    fila.insertCell(1).innerText = tienda;
    fila.insertCell(2).innerText = distrito;

    let accion = fila.insertCell(3);
    accion.innerHTML = `<button onclick="eliminarFila(this)" style="background:red;">🗑️</button>`;

    document.getElementById("placa").value = "";
    document.getElementById("tiendaRuta").value = "";
    document.getElementById("distritoRuta").value = "";
}

// ================= ELIMINAR =================
function eliminarFila(btn){
    btn.parentElement.parentElement.remove();
}

// ================= PDF RUTA (CORREGIDO) =================
function generarPDFRuta(){

    if (!window.jspdf) {
        alert("No cargó la librería PDF");
        return;
    }

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF();

    pdf.setFontSize(16);
    pdf.text("HOJA DE RUTA", 60, 15);

    pdf.setFontSize(10);
    pdf.text("Empresa: Will Logic Tec", 10, 25);
    pdf.text("Fecha: " + new Date().toLocaleDateString(), 10, 30);

    let filas = document.querySelectorAll("#tablaRuta tr");

    if (filas.length <= 1) {
        alert("No hay datos para exportar");
        return;
    }

    let y = 40;

    filas.forEach((fila, index) => {

        if (index === 0) return;

        let celdas = fila.querySelectorAll("td");

        pdf.text("Placa: " + celdas[0].innerText, 10, y);
        pdf.text("Tienda: " + celdas[1].innerText, 70, y);
        pdf.text("Distrito: " + celdas[2].innerText, 130, y);

        y += 10;
    });

    pdf.save("Hoja_Ruta.pdf");
}


// ================= PDF RUTA =================
function generarPDFRuta(){

    const { jsPDF } = window.jspdf;
    let pdf = new jsPDF();

    pdf.setFontSize(16);
    pdf.text("HOJA DE RUTA", 70, 15);

    pdf.setFontSize(10);
    pdf.text("Empresa: Will Logic Tec", 10, 25);
    pdf.text("Fecha: " + new Date().toLocaleDateString(), 10, 30);

    let filas = document.querySelectorAll("#tablaRuta tr");

    let y = 40;

    filas.forEach((fila, index) => {

        if(index === 0) return;

        let celdas = fila.querySelectorAll("td");

        let texto =
            celdas[0].innerText + " | " +
            celdas[1].innerText + " | " +
            celdas[2].innerText;

        pdf.text(texto, 10, y);
        y += 10;
    });

    pdf.save("Hoja_Ruta.pdf");
}

// ================= PDF GUIA =================
function generarPDF(cliente, direccion, descripcion){

    const contenedor = document.getElementById("pdfGuia");

    contenedor.style.display = "block";

    contenedor.innerHTML = `
        <h2 style="text-align:center;">GUÍA DE REMISIÓN</h2>
        <p><strong>Empresa:</strong> Will Logic Tec</p>
        <p><strong>Fecha:</strong> ${new Date().toLocaleDateString()}</p>

        <hr>

        <p><strong>Cliente:</strong> ${cliente}</p>
        <p><strong>Dirección:</strong> ${direccion}</p>
        <p><strong>Descripción:</strong> ${descripcion}</p>

        <br><br>

        <p>Firma Cliente: ____________</p>
        <p>Firma Transportista: ____________</p>
    `;

    html2canvas(contenedor).then(canvas => {

        const imgData = canvas.toDataURL("image/png");

        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF();

        pdf.addImage(imgData, 'PNG', 10, 10, 180, 0);
        pdf.save("Guia.pdf");

        contenedor.style.display = "none";
    });
}

