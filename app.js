// =============================================
// PARTE A: DOM Básico
// =============================================

// 1) Selección de elementos (herramientas DOM)
const titulo = document.querySelector("#titulo");
const nota = document.querySelector("#nota");
const texto = document.querySelector(".nota__texto");
const idInterno = document.querySelector("#idInterno");
const imgNota = document.querySelector("#imgNota");

const btnCambiarTitulo = document.querySelector("#btnCambiarTitulo");
const btnToggleDestacado = document.querySelector("#btnToggleDestacado");
const btnCambiarImagen = document.querySelector("#btnCambiarImagen");

// 2) Leer contenido y atributos
idInterno.textContent = nota.dataset.id; // lee data-id
console.log("Título actual:", titulo.textContent);
console.log("Clase actual nota:", nota.className);

// 3) Actualizar contenido
btnCambiarTitulo.addEventListener("click", () => {
    titulo.textContent = "Panel de Noticias (Actualizado)";
});

// 4) Actualizar características (clases/atributos/estilos)
btnToggleDestacado.addEventListener("click", () => {
    nota.classList.toggle("destacada");
});

// 5) Cambiar atributo src (ejemplo real)
btnCambiarImagen.addEventListener("click", () => {
    const nueva = "https://upload.wikimedia.org/wikipedia/commons/4/43/The_Earth_seen_from_Apollo_17_with_transparent_background.png";
    imgNota.setAttribute("src", nueva);
    texto.textContent = "La imagen y el texto fueron actualizados desde el DOM.";
});


// =============================================
// PARTE B: Agregar y eliminar elementos del DOM
// =============================================

const formAdd = document.querySelector("#formAdd");
const inpTitulo = document.querySelector("#inpTitulo");
const inpTag = document.querySelector("#inpTag");
const lista = document.querySelector("#lista");

// Crear elemento de lista (agregar nodos)
function crearItem(titulo, tag) {
    const li = document.createElement("li");
    li.className = "item";

    // Usamos innerHTML para la estructura interna del LI tal como lo exige el lab
    li.innerHTML = `
    <div>
      <strong class="item__title"></strong>
      <div class="item__meta">
        <span class="pill"></span>
        <span class="muted"></span>
      </div>
    </div>
    <div class="actions">
      <button data-action="toggle">Destacar</button>
      <button data-action="delete">Eliminar</button>
    </div>
  `;

    // Asignamos el contenido seguro usando textContent (previene XSS)
    li.querySelector(".item__title").textContent = titulo;
    li.querySelector(".pill").textContent = tag;
    li.querySelector(".muted").textContent = `Creado: ${new Date().toLocaleString()}`;

    return li;
}

// Evento submit (agregar)
formAdd.addEventListener("submit", (e) => {
    e.preventDefault();

    const tituloVal = inpTitulo.value.trim();
    const tagVal = inpTag.value.trim();

    if (!tituloVal || !tagVal) return;

    const item = crearItem(tituloVal, tagVal);
    lista.prepend(item); // agrega al inicio

    formAdd.reset();
    inpTitulo.focus();

    // Si había una búsqueda activa, volver a filtrar
    const inpBuscar = document.querySelector("#inpBuscar");
    if (inpBuscar) {
        filtrarItems(inpBuscar.value.trim().toLowerCase());
    }
});

// Delegación de eventos (eliminar y toggle sin agregar listeners por item)
lista.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const li = e.target.closest(".item");
    const action = btn.dataset.action;

    if (action === "delete") {
        li.remove(); // eliminar nodo
    }

    if (action === "toggle") {
        li.classList.toggle("destacada");
    }
});


// =============================================
// PARTE C: Búsqueda local (Filtrado del DOM)
// =============================================

const inpBuscar = document.querySelector("#inpBuscar");

// Función que filtra los items de la lista
function filtrarItems(textoBusqueda) {
    const items = lista.querySelectorAll(".item");

    items.forEach(item => {
        // Obtenemos los textos en minúsculas para hacer una búsqueda case-insensitive
        const tituloItem = item.querySelector(".item__title").textContent.toLowerCase();
        const tagItem = item.querySelector(".pill").textContent.toLowerCase();

        // Si el texto de búsqueda está en el título o en el tag, mostramos el item
        if (tituloItem.includes(textoBusqueda) || tagItem.includes(textoBusqueda)) {
            item.classList.remove("hidden");
        } else {
            item.classList.add("hidden");
        }
    });
}

// Escuchamos el evento de entrada en el input de búsqueda
inpBuscar.addEventListener("input", (e) => {
    const textoBusqueda = e.target.value.trim().toLowerCase();
    filtrarItems(textoBusqueda);
});
