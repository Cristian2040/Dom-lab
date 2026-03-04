# 📄 Entregable de Práctica: Manipulación del DOM con JavaScript

## 0) Micro-entregable: ¿Qué es el DOM y por qué se manipula con JavaScript?
El DOM (Document Object Model) es una representación estructurada en forma de árbol del documento HTML, creada por el navegador. Se manipula con JavaScript para crear páginas web dinámicas, permitiendo leer, agregar, modificar o eliminar contenido, atributos y estilos en tiempo real, interactuando con las acciones del usuario sin necesidad de recargar la página por completo.

---

## 1) Parte A — Investigación guiada
**1. Diferencia entre `textContent` e `innerHTML`:**
- `textContent`: Obtiene o establece únicamente el contenido de texto puro de un nodo y todos sus descendientes, ignorando el formato HTML y siendo seguro contra inyecciones de código.
- `innerHTML`: Obtiene o establece el contenido de un elemento incluyendo las etiquetas HTML. Al asignar un valor, el navegador lo renderiza interactuando como HTML real, lo que lo vuelve susceptible a ataques de inyección (XSS) si se usa con texto introducido directamente por un usuario sin ser sanitizado.

**2. ¿Qué hace `classList.toggle()`?**
Este método analiza si un elemento tiene asignada una clase CSS específica. Si la clase existe, la elimina; si no existe, la añade. Es ideal para alternar estados visuales (como modo oscuro, destacar un panel, abrir o cerrar un menú) sin tener que escribir instrucciones condicionales `if/else` complejas.

**3. ¿Qué es `dataset` y para qué sirve?**
La propiedad `dataset` proporciona acceso de lectura y escritura a todos los atributos de datos personalizados (los atributos en HTML que empiezan con el prefijo `data-*`) de un elemento particular. Sirve como mecanismo nativo para almacenar información o metadatos extra que no tienen una representación visual directa, pero que resultan de mucha utilidad desde la lógica con JavaScript, facilitando identificar registros usando identificadores como `data-id`.

---

## 2) Parte B — Investigación guiada
**1. Diferencia entre `append`, `prepend` y `appendChild`:**
- `append`: Inserta una serie de objetos de tipo `Node` o directactemente cadenas de texto como los **últimos** hijos de un elemento padre de forma simultánea. No retorna ningún valor.
- `prepend`: Funciona igual que `append` pero en sentido opuesto: inserta una serie de objetos de tipo `Node` o cadenas de texto como los **primeros** hijos del elemento padre.
- `appendChild`: Es el estándar histórico, inserta **un único** nodo DOM (objetos `Node`, excluyendo directas cadenas de texto) al **final** de la lista de elementos hijos del elemento padre y su método sí devuelve el elemento que ha sido agregado.

**2. ¿Qué es "delegación de eventos" y por qué mejora el rendimiento?**
La delegación de eventos consiste en asignar un único receptor de eventos o manejador (event listener) a un elemento padre "envoltorio" del DOM, en lugar de asignar y registrar múltiples listeners a cada uno de sus elementos hijos. Aprovecha la fase de propagación de los eventos o "event bubbling". Mejora enormemente el rendimiento y reduce significativamente el consumo de memoria en el navegador porque evita crear miles de escuchadores concurrentes.

---

## 3) Parte C — Investigación Aplicada ("Mini Reto Real")

**Opción aplicada elegida:** Opción 1: Búsqueda local (filtrar lista por texto).

**Explicación técnica de su aplicación:**
Se implementó dentro del contenedor `app.js` un campo de texto extra en el HTML (`#inpBuscar`) al que le vinculé un event listener capturando el nuevo evento nativo `input` (para reaccionar en tiempo real). Cada vez que el usuario ingresa caracteres, se recibe el evento y extraemos el valor tecleado convirtiéndolo a minúsculas, recorriendo después de forma dinámica todas las tarjetas creadas `.item` mediante `querySelectorAll().forEach()`. Luego, usando el método de manipulación básico `includes()`, el sistema compara y valida que dicho texto buscado esté incrustado tanto en el texto estático principal `.item__title` o en la pequeña subcategoría (`.pill`). De ser correcto, removemos la clase de bloqueo; caso contrario, agregamos temporalmente la etiqueta `.hidden` dotada de reglas CSS simples (`display: none !important`) para esconderlo al instante.

---

## Evidencias (Capturas o enlaces)

> *[Nota: Inserta aquí las capturas de pantalla de la interfaz o el enlace al video de demostración]*

---

## Referencias de Investigación

- **DOM Standard (WHATWG):** [https://dom.spec.whatwg.org/](https://dom.spec.whatwg.org/)
- **MDN DOM (guía):** [https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model](https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model)
- **Chrome DevTools:** [https://developer.chrome.com/docs/devtools/](https://developer.chrome.com/docs/devtools/)
- **Node textContent (MDN):** [https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)
- **Element innerHTML (MDN):** [https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)
- **Element classList (MDN):** [https://developer.mozilla.org/en-US/docs/Web/API/Element/classList](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList)
- **HTMLElement dataset (MDN):** [https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset)
- **Element append (MDN):** [https://developer.mozilla.org/en-US/docs/Web/API/Element/append](https://developer.mozilla.org/en-US/docs/Web/API/Element/append)
- **Node appendChild (MDN):** [https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild](https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild)
- **Event bubbling/capturing (MDN):** [https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events)
- **HTMLElement input event (MDN):** [https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/input_event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/input_event)
