# Implementación de operaciones CRUD de ordenes en DynamoDB

El sistema debe permitir la gestión de órdenes a través de una interfaz de usuario construida en React, persistiendo los datos en DynamoDB. Las operaciones CRUD (Crear, Leer, Actualizar, Eliminar) deben ser implementadas y la infraestructura debe ser versionada utilizando Terraform.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Persistir ordenes en DynamoDB desde la interfaz |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 10 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm · Terraform 1.5+.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y persistencia de órdenes

**Objetivo:** Establecer la conexión con DynamoDB y permitir la creación de nuevas órdenes.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Configura la conexión a DynamoDB desde tu aplicación React.
- Implementa la funcionalidad para crear una nueva orden y persistirla en DynamoDB.
- Verifica que la orden creada se almacene correctamente en la base de datos.

**Entregable:** Aplicación React con funcionalidad para crear y persistir órdenes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda utilizar Terraform para versionar la infraestructura.
- Considera los posibles errores de conexión y persistencia.

</details>

### Fase 2: Lectura y actualización de órdenes

**Objetivo:** Implementar la funcionalidad para leer y actualizar órdenes existentes en DynamoDB.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Desarrolla la funcionalidad para leer una orden específica de DynamoDB y mostrarla en la interfaz.
- Implementa la funcionalidad para actualizar una orden existente en DynamoDB.
- Asegura que las actualizaciones se reflejen correctamente en la base de datos y en la interfaz.

**Entregable:** Aplicación React actualizada con funcionalidades para leer y actualizar órdenes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Considera la gestión de estados en React para mostrar y actualizar órdenes.
- Piensa en cómo manejarías conflictos de actualización concurrente.

</details>

### Fase 3: Eliminación de órdenes y versionado de infraestructura

**Objetivo:** Implementar la funcionalidad para eliminar órdenes y versionar la infraestructura utilizando Terraform.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Implementa la funcionalidad para eliminar una orden de DynamoDB.
- Asegura que la eliminación se refleje correctamente en la base de datos y en la interfaz.
- Versiona la infraestructura utilizando Terraform para asegurar la reproducibilidad y el control de versiones.

**Entregable:** Aplicación React con funcionalidad completa para CRUD de órdenes en DynamoDB y infraestructura versionada con Terraform.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda considerar la confirmación del usuario antes de eliminar una orden.
- Utiliza Terraform para versionar y desplegar tu infraestructura de manera reproducible.

</details>

### Fase 4: Optimización y pruebas

**Objetivo:** Optimizar el rendimiento de las operaciones CRUD y realizar pruebas exhaustivas.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Materializa la optimización en OrderPageService y DynamoOrderPageRepository, dentro del componente api, sin cambiar el orden ni la cantidad de fases.
- Sustituye cualquier lectura ilimitada por Query sobre GSI1 con tamaño de página acotado, proyección y cursores opacos; no uses Scan.
- Convierte los casos de aceptación de f1 a f4 en pruebas automatizadas, incluyendo entradas inválidas, órdenes inexistentes, conflictos y fallos de DynamoDB.
- Documenta los comandos reproducibles para ejecutar las pruebas y los resultados obtenidos, sin convertir la documentación o las pruebas en piezas de infraestructura.

**Entregable:** Lectura paginada de órdenes con acceso DynamoDB acotado y una suite reproducible de pruebas unitarias y de integración para el CRUD.

<details>
<summary>Pistas de conocimiento</summary>

- Considera el uso de índices en DynamoDB para mejorar el rendimiento de las consultas.
- Utiliza herramientas de testing en React para realizar pruebas unitarias y de integración.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y cómo se implementan en DynamoDB?
- **paraQueSirve**: ¿Para qué sirve versionar la infraestructura con Terraform en este contexto?
- **comoSeUsa**: ¿Cómo se utiliza React para implementar la interfaz de usuario en este reto?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar operaciones CRUD en DynamoDB y cómo se pueden evitar?
- **queDecisionesImplica**: ¿Qué decisiones implica el versionado de la infraestructura con Terraform y cómo afectan al proyecto?

## Criterios de Evaluacion

- Implementación correcta de las operaciones CRUD en DynamoDB.
- Uso adecuado de React para la interfaz de usuario.
- Versionado correcto de la infraestructura con Terraform.
- Optimización del rendimiento de las operaciones CRUD.
- Realización de pruebas unitarias y de integración.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y persistencia de órdenes | Validación y caso de uso de creación de órdenes | `api/src/orders/core/OrderCreator.ts:OrderCreator` | Desde React se crea una orden válida y queda persistida en DynamoDB con identificador, estado PENDING y versión 1.; Una entrada inválida o un fallo de persistencia no presenta la operación como exitosa y expone un error de dominio.; Las pruebas aíslan el núcleo y el hook mediante puertos, y el adaptador DynamoDB mediante un doble del cliente. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y persistencia de órdenes | Persistencia condicional y mapeo de errores de DynamoDB | `api/src/orders/adapters/dynamodb/DynamoOrderCreator.ts:DynamoOrderCreator` | Desde React se crea una orden válida y queda persistida en DynamoDB con identificador, estado PENDING y versión 1.; Una entrada inválida o un fallo de persistencia no presenta la operación como exitosa y expone un error de dominio.; Las pruebas aíslan el núcleo y el hook mediante puertos, y el adaptador DynamoDB mediante un doble del cliente. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y persistencia de órdenes | Estado React para creación y manejo de errores de interfaz | `client/src/features/orders/hooks/useCreateOrder.ts:useCreateOrder` | Desde React se crea una orden válida y queda persistida en DynamoDB con identificador, estado PENDING y versión 1.; Una entrada inválida o un fallo de persistencia no presenta la operación como exitosa y expone un error de dominio.; Las pruebas aíslan el núcleo y el hook mediante puertos, y el adaptador DynamoDB mediante un doble del cliente. | — | — |
| f2 — Lectura y actualización de órdenes | Lectura, validación de transiciones y actualización de órdenes | `api/src/orders/core/OrderEditor.ts:OrderEditor` | La interfaz carga una orden existente por identificador y permite actualizar sus datos y estado.; La actualización persiste version y updatedAt, y rechaza transiciones de estado inválidas o escrituras con una versión obsoleta.; Los errores de orden inexistente, conflicto de concurrencia y fallo del SDK se comunican sin perder el estado previo de la interfaz. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de órdenes | Lectura y actualización DynamoDB con control optimista de concurrencia | `api/src/orders/adapters/dynamodb/DynamoOrderEditorRepository.ts:DynamoOrderEditorRepository` | La interfaz carga una orden existente por identificador y permite actualizar sus datos y estado.; La actualización persiste version y updatedAt, y rechaza transiciones de estado inválidas o escrituras con una versión obsoleta.; Los errores de orden inexistente, conflicto de concurrencia y fallo del SDK se comunican sin perder el estado previo de la interfaz. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de órdenes | Estado React para lectura y actualización conservando consistencia visual | `client/src/features/orders/hooks/useOrderEditor.ts:useOrderEditor` | La interfaz carga una orden existente por identificador y permite actualizar sus datos y estado.; La actualización persiste version y updatedAt, y rechaza transiciones de estado inválidas o escrituras con una versión obsoleta.; Los errores de orden inexistente, conflicto de concurrencia y fallo del SDK se comunican sin perder el estado previo de la interfaz. | — | — |
| f3 — Eliminación de órdenes y versionado de infraestructura | Caso de uso de eliminación con validación y propagación de errores | `api/src/orders/core/OrderDeleter.ts:OrderDeleter` | La interfaz elimina una orden existente y una consulta posterior confirma que ya no está disponible.; Un identificador inválido, una orden inexistente o un fallo de DynamoDB produce un error visible y nunca un borrado falso.; La configuración de Terraform, versionada junto con el código, fija el proveedor AWS y declara la tabla orders con claves PK/SK e índice GSI1, superando las comprobaciones de formato y validación. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Eliminación de órdenes y versionado de infraestructura | Eliminación condicional en DynamoDB y mapeo de errores | — | La interfaz elimina una orden existente y una consulta posterior confirma que ya no está disponible.; Un identificador inválido, una orden inexistente o un fallo de DynamoDB produce un error visible y nunca un borrado falso.; La configuración de Terraform, versionada junto con el código, fija el proveedor AWS y declara la tabla orders con claves PK/SK e índice GSI1, superando las comprobaciones de formato y validación. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Eliminación de órdenes y versionado de infraestructura | Estado React para eliminación y confirmación de operaciones | `client/src/features/orders/hooks/useDeleteOrder.ts:useDeleteOrder` | La interfaz elimina una orden existente y una consulta posterior confirma que ya no está disponible.; Un identificador inválido, una orden inexistente o un fallo de DynamoDB produce un error visible y nunca un borrado falso.; La configuración de Terraform, versionada junto con el código, fija el proveedor AWS y declara la tabla orders con claves PK/SK e índice GSI1, superando las comprobaciones de formato y validación. | — | — |
| f4 — Optimización y pruebas | Optimización de lecturas mediante paginación acotada y validación de consultas | `api/src/orders/core/OrderPageService.ts:OrderPageService` | El listado utiliza Query sobre GSI1 con tamaño de página acotado, proyección y cursores, sin Scan ni lecturas ilimitadas.; Los cursores inválidos, los tamaños fuera de rango y los fallos del cliente producen errores de dominio comprobados.; La suite unitaria y de integración cubre el CRUD y sus rutas de fallo, y queda documentada con comandos reproducibles y resultados. | `api/src/acceptance/f4.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f4.test.ts` |
| f4 — Optimización y pruebas | Consultas DynamoDB paginadas, proyectadas y ordenadas sobre un índice | — | El listado utiliza Query sobre GSI1 con tamaño de página acotado, proyección y cursores, sin Scan ni lecturas ilimitadas.; Los cursores inválidos, los tamaños fuera de rango y los fallos del cliente producen errores de dominio comprobados.; La suite unitaria y de integración cubre el CRUD y sus rutas de fallo, y queda documentada con comandos reproducibles y resultados. | `api/src/acceptance/f4.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f4.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `api` | `api/` | practice | server | Node | DynamoDB |
| `client` | `client/` | chapter, support | client | React | React |
| `infra` | `infra/` | support | infra | Terraform (AWS) | Terraform |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate` — componente `infra` (support).
3. `cd api && npm install --no-audit --no-fund && npm run build` — componente `api` (practice).
4. `cd client && npm install --no-audit --no-fund && npm run build` — componente `client` (chapter, support).

### Contratos entre componentes

- `api` expone http (api: http://localhost:3000):
  - `POST /orders`
  - `GET /orders/{id}`
  - `GET /orders?limit={limit}&cursor={cursor}`
  - `PUT /orders/{id}`
  - `DELETE /orders/{id}`
  - `GET /health`
- `client` expone http (api: http://localhost:3000):
  - `POST /orders`
  - `GET /orders/{id}`
  - `GET /orders?limit={limit}&cursor={cursor}`
  - `PUT /orders/{id}`
  - `DELETE /orders/{id}`
  - `GET /health`

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
