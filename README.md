# ⏳ Glassmorphism Timer

Un temporizador web elegante, minimalista y funcional construido con **JavaScript Vanilla**, **CSS3** y **HTML5**

## 🚀 Funcionalidades

* **Cuenta regresiva dinámica**: Permite definir cualquier cantidad de segundos para iniciar la cuenta atrás.
* **Gestión de Estado Final**: Al concluir el tiempo, la interfaz cambia automáticamente (`.is-finished`), activando un efecto de brillo neón y una animación de pulso.
* **Control de Intervalos Eficiente**: El sistema limpia cualquier temporizador activo (`clearInterval`) antes de iniciar uno nuevo, evitando que los conteos se solapen.
* **Estética Moderna**: Implementación de `backdrop-filter` para el desenfoque de cristal y degradados dinámicos.

## 🛠️ Tecnologías Utilizadas

* **HTML5**: Estructura semántica del contenedor y controles.
* **CSS3**: 
    * **Flexbox**: Para el centrado y distribución de elementos.
    * **Animaciones (`@keyframes`)**: Para el efecto de pulso final.
    * **Filtros (`drop-shadow`)**: Para crear bordes neón exteriores sin afectar el degradado del texto.
* **JavaScript (ES6+)**: Manipulación del DOM y lógica de temporización asíncrona.
