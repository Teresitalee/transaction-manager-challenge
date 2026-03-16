# Dashboard de Transacciones Bancarias

¡Hola! Este es mi proyecto para el desafío técnico de Frontend. La idea fue construir una interfaz de administración de movimientos bancarios que no solo sea funcional, sino que se sienta robusta y sea fácil de mantener.

## Decisiones que tomé (y por qué)

A la hora de programar, me enfoqué en tres pilares: **Experiencia de Usuario (UX)**, **Arquitectura Limpia** y **Sincronización de Datos**.

### 1. El estado vive en la URL 🔗
En lugar de usar solo `useState`, decidí que los filtros y la paginación se sincronicen con la URL (`searchParams`). 
* **¿Por qué?** Porque como operador, si encuentras un error en una transacción específica y quieres mandarle ese link a un colega, él debería ver exactamente lo mismo que tú, sin tener que volver a filtrar todo. Además, si refrescas la página, no pierdes tu trabajo.

### 2. Simulación de API
No me limité a un simple archivo JSON. Creé un cliente que:
* Tiene un **retraso de red** (600ms) para probar cómo se ven los estados de carga.
* Tiene un **10% de probabilidad de error** para demostrar cómo la UI maneja los fallos (puedes probar el botón de "Reintentar").
* Genera **200 registros dinámicos** para que la paginación sea real.

### 3. UI con Bootstrap (Limpio y Rápido) 
Usé Bootstrap porque me permitió enfocarme en la lógica de React sin pelearme con el CSS básico. La tabla es responsiva, tiene *skeleton loaders* para que no haya saltos visuales al cargar y los colores ayudan a identificar rápido si un movimiento es crédito o débito.

## Stack Tecnológico
* **React + TypeScript:** Para tener un código tipado que no me dé sorpresas en producción.
* **React Router Dom:** Crucial para el manejo de la URL que mencioné antes.
* **Bootstrap 5:** Para el sistema de grillas y componentes visuales.

## Cómo correrlo
1. Clona el repo.
2. `npm install` (instalar dependencias).
3. `npm run dev` (lanzar el proyecto).

---
Espero que disfruten revisando el código tanto como yo disfruté armándolo. ¡Cualquier feedback es más que bienvenido!