let cantidadCarrito = 0
let totalCarrito = 0
const contenedorProductos = document.getElementById("productos")
const contador = document.getElementById("contador")
const listaCarrito = document.getElementById("lista-carrito")
const total = document.getElementById("total")
const botonVaciar = document.getElementById("vaciar")

function agregarAlCarrito(producto) {
    cantidadCarrito ++
    contador.textContent = cantidadCarrito

    totalCarrito += producto.precio
    const item = document.createElement("li")
    item.textContent = `${producto.nombre} - $${producto.precio}`
    listaCarrito.appendChild(item)

    total.textContent = `$${totalCarrito}`
}

function vaciarCarrito() {
    cantidadCarrito = 0
    totalCarrito = 0
    listaCarrito.textContent = ""
    contador.textContent = 0
    total.textContent = "$0"
}

function crearTarjeta(producto) {
    const tarjeta = document.createElement("section")
    tarjeta.classList.add("tarjeta")

    const nombre = document.createElement("h3")
    nombre.classList.add("nombre-producto")
    nombre.textContent = producto.nombre

    const precio = document.createElement("p")
    precio.classList.add("precio-producto")
    precio.textContent = producto.precio

    const descripcion = document.createElement("p")
    descripcion.classList.add("descripcion-producto")
    descripcion.textContent = producto.descripcion

    const imagen = document.createElement("img")
    imagen.classList.add("img")
    imagen.src = producto.imagen
    imagen.alt = producto.nombre

    const boton = document.createElement("button")
    boton.classList.add("btn")
    boton.textContent = "Agregar al carrito"
    boton.addEventListener("click", function() {
        agregarAlCarrito(producto)
    })

    tarjeta.append(nombre, precio, descripcion, imagen, boton)

    return tarjeta
}

function mostrarProductos() {
    for (const claveProducto in productos) {

        const producto = productos[claveProducto]

        const tarjeta = crearTarjeta(producto)

        contenedorProductos.appendChild(tarjeta)
    }
}

document.addEventListener("DOMContentLoaded", mostrarProductos)
botonVaciar.addEventListener("click", vaciarCarrito)