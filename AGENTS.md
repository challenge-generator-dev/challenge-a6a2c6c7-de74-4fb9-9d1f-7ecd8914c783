# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de operaciones CRUD de ordenes en DynamoDB**.

| | |
|---|---|
| Tema | Persistir ordenes en DynamoDB desde la interfaz |
| Nivel | advanced-l2 |
| Chapter | Frontend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / Express 4.21 |
| Patron arquitectonico | hexagonal por casos de uso, con núcleo de dominio sin SDK de AWS, puertos explícitos, adaptadores DynamoDB y borde HTTP |
| Tiempo estimado | 10 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `modulo raiz de Nest`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1190.0
- @aws-sdk/lib-dynamodb 3.1190.0
- @types/cors 2.8.19
- @types/supertest 7.2.1
- cors 2.8.6
- express 4.22.3
- tsx 4.23.16
- vitest 5.1.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial y persistencia de órdenes**: Aplicación React con funcionalidad para crear y persistir órdenes en DynamoDB.
- **Fase 2 — Lectura y actualización de órdenes**: Aplicación React actualizada con funcionalidades para leer y actualizar órdenes en DynamoDB.
- **Fase 3 — Eliminación de órdenes y versionado de infraestructura**: Aplicación React con funcionalidad completa para CRUD de órdenes en DynamoDB y infraestructura versionada con Terraform.
- **Fase 4 — Optimización y pruebas**: Lectura paginada de órdenes con acceso DynamoDB acotado y una suite reproducible de pruebas unitarias y de integración para el CRUD.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `api/src/orders/core/OrderCreator.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/adapters/dynamodb/DynamoOrderCreator.ts` — La pieza p2 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/core/OrderEditor.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/adapters/dynamodb/DynamoOrderEditorRepository.ts` — La pieza p5 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/core/OrderDeleter.ts` — La pieza p7 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/core/OrderPageService.ts` — La pieza p10 (fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/hooks/useCreateOrder.ts` — La pieza p3 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/hooks/useOrderEditor.ts` — La pieza p6 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/hooks/useDeleteOrder.ts` — La pieza p9 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Referencias colgando (1)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `api/src/orders/domain/models/PageQuery.ts` — `PageCursor.trim`
      Se invoca `trim` sobre `PageCursor`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (75)

- `api/package.json`
- `api/tsconfig.json`
- `api/src/config/env.ts`
- `api/src/orders/domain/models/OrderItem.ts`
- `api/src/orders/domain/models/Order.ts`
- `api/src/orders/domain/models/CreateOrderInput.ts`
- `api/src/orders/domain/models/UpdateOrderInput.ts`
- `api/src/orders/domain/models/PageQuery.ts`
- `api/src/orders/core/OrderCreator.ts`
- `api/src/orders/adapters/dynamodb/DynamoOrderCreator.ts`
- `api/src/orders/core/OrderEditor.ts`
- `api/src/orders/adapters/dynamodb/DynamoOrderEditorRepository.ts`
- `api/src/orders/core/OrderDeleter.ts`
- `api/src/orders/core/OrderPageService.ts`
- `api/src/acceptance/f1.test.ts`
- `api/src/acceptance/f2.test.ts`
- `api/src/acceptance/f3.test.ts`
- `api/src/acceptance/f4.test.ts`
- `api/src/orders/domain/models/OrderPage.ts`
- `api/src/orders/domain/errors/ValidationError.ts`
- `api/src/orders/domain/errors/OrderAlreadyExists.ts`
- `api/src/orders/domain/errors/PersistenceUnavailable.ts`
- `api/src/orders/domain/errors/OrderNotFound.ts`
- `api/src/orders/domain/errors/InvalidOrderTransition.ts`
- `api/src/orders/domain/errors/OrderWriteConflict.ts`
- `api/src/orders/domain/errors/InvalidPageQuery.ts`
- `api/src/orders/ports/IdGenerator.ts`
- `api/src/orders/ports/Clock.ts`
- `api/src/orders/ports/OrderCreationRepository.ts`
- `api/src/orders/ports/OrderEditRepository.ts`
- `api/src/orders/ports/OrderDeletionRepository.ts`
- `api/src/orders/ports/OrderPageRepository.ts`
- `api/src/orders/adapters/dynamodb/DynamoDbDocumentClient.ts`
- `api/src/orders/adapters/identity/UuidIdGenerator.ts`
- `api/src/orders/adapters/time/SystemClock.ts`
- `api/src/orders/adapters/dynamodb/DynamoOrderDeleter.ts`
- `api/src/orders/adapters/dynamodb/DynamoOrderPageRepository.ts`
- `api/src/orders/http/OrdersController.ts`
- `api/src/orders/http/errorHandler.ts`
- `api/src/orders/http/orderRoutes.ts`
- `api/src/orders/composition/ordersComposition.ts`
- `api/src/app.module.ts`
- `api/src/app.ts`
- `api/src/main.ts`
- `client/src/main.tsx`
- `client/package.json`
- `client/tsconfig.json`
- `client/vite.config.ts`
- `client/index.html`
- `client/src/vite-env.d.ts`
- `client/src/features/orders/model/OrderItem.ts`
- `client/src/features/orders/model/Order.ts`
- `client/src/features/orders/model/CreateOrderInput.ts`
- `client/src/features/orders/model/UpdateOrderInput.ts`
- `client/src/features/orders/model/PageQuery.ts`
- `client/src/features/orders/model/OrderPage.ts`
- `client/src/features/orders/hooks/useCreateOrder.ts`
- `client/src/features/orders/hooks/useOrderEditor.ts`
- `client/src/features/orders/hooks/useDeleteOrder.ts`
- `client/src/features/orders/api/OrderApi.ts`
- `infra/versions.tf`
- `infra/providers.tf`
- `infra/variables.tf`
- `infra/modules/orders-table/main.tf`
- `infra/modules/orders-table/variables.tf`
- `infra/modules/orders-table/outputs.tf`
- `infra/modules/orders-table/iam.tf`
- `infra/environments/dev/terraform.tfvars`
- `infra/terraform.tfvars`
- `infra/README.md`
- `infra/main.tf`
- `infra/outputs.tf`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `api` (presente)
- `api/src` (presente)
- `api/src/config` (presente)
- `api/src/orders` (presente)
- `api/src/orders/domain` (presente)
- `api/src/orders/domain/models` (presente)
- `api/src/orders/domain/errors` (presente)
- `api/src/orders/ports` (presente)
- `api/src/orders/core` (presente)
- `api/src/orders/adapters` (presente)
- `api/src/orders/adapters/dynamodb` (presente)
- `api/src/orders/adapters/identity` (presente)
- `api/src/orders/adapters/time` (presente)
- `api/src/orders/http` (presente)
- `api/src/orders/composition` (presente)
- `client` (presente)
- `client/src` (presente)
- `client/src/config` (ausente)
- `client/src/shared` (ausente)
- `client/src/shared/http` (ausente)
- `client/src/features` (presente)
- `client/src/features/orders` (presente)
- `client/src/features/orders/api` (presente)
- `client/src/features/orders/context` (ausente)
- `client/src/features/orders/hooks` (presente)
- `client/src/features/orders/model` (presente)
- `client/src/features/orders/components` (ausente)
- `infra` (presente)
- `infra/.` (ausente)
- `infra/modules` (presente)
- `infra/modules/orders-table` (presente)

## Verificacion

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **hexagonal por casos de uso, con núcleo de dominio sin SDK de AWS, puertos explícitos, adaptadores DynamoDB y borde HTTP**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2
- Brecha que el reto ataca: CRUD de ordenes en DynamoDB desde la interfaz (corrida e2e c2-3)
- Mision: Gestionar ordenes

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
