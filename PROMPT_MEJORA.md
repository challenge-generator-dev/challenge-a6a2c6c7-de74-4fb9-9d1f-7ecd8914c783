# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `api/src/orders/core/OrderCreator.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/adapters/dynamodb/DynamoOrderCreator.ts` — La pieza p2 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/core/OrderEditor.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/adapters/dynamodb/DynamoOrderEditorRepository.ts` — La pieza p5 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/core/OrderDeleter.ts` — La pieza p7 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/core/OrderPageService.ts` — La pieza p10 (fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/hooks/useCreateOrder.ts` — La pieza p3 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/hooks/useOrderEditor.ts` — La pieza p6 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/hooks/useDeleteOrder.ts` — La pieza p9 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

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

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `api/src/orders/domain/models/PageQuery.ts` — `PageCursor.trim`: Se invoca `trim` sobre `PageCursor`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2

### Brecha de conocimiento
CRUD de ordenes en DynamoDB desde la interfaz (corrida e2e c2-3)

### Misión / candidato
Gestionar ordenes

### Reto
- Tema: Persistir ordenes en DynamoDB desde la interfaz
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de operaciones CRUD de ordenes en DynamoDB
- Tiempo estimado: 10 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y persistencia de órdenes — objetivo: Establecer la conexión con DynamoDB y permitir la creación de nuevas órdenes. — entregable (NO resolver): Aplicación React con funcionalidad para crear y persistir órdenes en DynamoDB.
- Fase 2: Lectura y actualización de órdenes — objetivo: Implementar la funcionalidad para leer y actualizar órdenes existentes en DynamoDB. — entregable (NO resolver): Aplicación React actualizada con funcionalidades para leer y actualizar órdenes en DynamoDB.
- Fase 3: Eliminación de órdenes y versionado de infraestructura — objetivo: Implementar la funcionalidad para eliminar órdenes y versionar la infraestructura utilizando Terraform. — entregable (NO resolver): Aplicación React con funcionalidad completa para CRUD de órdenes en DynamoDB y infraestructura versionada con Terraform.
- Fase 4: Optimización y pruebas — objetivo: Optimizar el rendimiento de las operaciones CRUD y realizar pruebas exhaustivas. — entregable (NO resolver): Lectura paginada de órdenes con acceso DynamoDB acotado y una suite reproducible de pruebas unitarias y de integración para el CRUD.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: api/package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "vitest run"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1190.0",
    "@aws-sdk/lib-dynamodb": "3.1190.0",
    "@types/cors": "2.8.19",
    "@types/supertest": "7.2.1",
    "cors": "2.8.6",
    "express": "4.22.3",
    "tsx": "4.23.16",
    "vitest": "5.1.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: api/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: api/src/config/env.ts ===
// src/config/env.ts
/**
 * Configuracion del entorno de ejecucion del servicio de ordenes.
 *
 * Este modulo nunca lanza al importarse: el servicio debe poder arrancar en
 * local aunque falten variables. Los valores no secretos tienen un valor por
 * defecto y la validacion estricta se ejecuta bajo demanda, en el primer uso
 * real de la dependencia que los necesita.
 */

export interface AppEnv {
  readonly nodeEnv: string;
  readonly port: number;
  readonly awsRegion: string;
  readonly ordersTableName: string;
  readonly dynamoDbEndpoint?: string;
  readonly defaultPageSize: number;
  readonly maxPageSize: number;
}

export interface EnvIssue {
  readonly variable: string;
  readonly message: string;
}

export const ENV_DEFAULTS = {
  nodeEnv: 'development',
  port: 3000,
  awsRegion: 'us-east-1',
  ordersTableName: 'orders',
  defaultPageSize: 20,
  maxPageSize: 100,
} as const;

const TABLE_NAME_PATTERN = /^[a-zA-Z0-9_.-]{3,255}$/;
const REGION_PATTERN = /^[a-z]{2}(-gov)?-[a-z]+-\d$/;

let cachedEnv: AppEnv | undefined;

function readRaw(name: string): string | undefined {
  const value = process.env[name];
  if (value === undefined) {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length === 0 ? undefined : trimmed;
}

function parsePort(raw: string | undefined): number {
  if (raw === undefined) {
    return ENV_DEFAULTS.port;
  }
  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65_535) {
    return ENV_DEFAULTS.port;
  }
  return parsed;
}

/**
 * Devuelve la configuracion resolviendo valores por defecto locales.
 * El resultado se memoriza para que todos los adaptadores compartan la misma
 * vista del entorno durante el ciclo de vida del proceso.
 */
export function getEnv(): AppEnv {
  if (cachedEnv !== undefined) {
    return cachedEnv;
  }

  const endpoint = readRaw('DYNAMODB_ENDPOINT');
  cachedEnv = {
    nodeEnv: readRaw('NODE_ENV') ?? ENV_DEFAULTS.nodeEnv,
    port: parsePort(readRaw('PORT')),
    awsRegion: readRaw('AWS_REGION') ?? ENV_DEFAULTS.awsRegion,
    ordersTableName: readRaw('ORDERS_TABLE_NAME') ?? ENV_DEFAULTS.ordersTableName,
    ...(endpoint === undefined ? {} : { dynamoDbEndpoint: endpoint }),
    defaultPageSize: ENV_DEFAULTS.defaultPageSize,
    maxPageSize: ENV_DEFAULTS.maxPageSize,
  };
  return cachedEnv;
}

/** Alias semantico para las composiciones que prefieren un verbo de carga. */
export function loadEnv(): AppEnv {
  return getEnv();
}

/**
 * Valida la configuracion sin efectos secundarios. El adaptador de DynamoDB
 * puede invocarla antes de crear su cliente y decidir si degrada a 503.
 */
export function validateEnv(env: AppEnv = getEnv()): EnvIssue[] {
  const issues: EnvIssue[] = [];

  if (!Number.isInteger(env.port) || env.port < 1 || env.port > 65_535) {
    issues.push({ variable: 'PORT', message: 'must be an integer between 1 and 65535' });
  }

  if (!REGION_PATTERN.test(env.awsRegion)) {
    issues.push({ variable: 'AWS_REGION', message: 'must look like a valid AWS region, for example us-east-1' });
  }

  if (!TABLE_NAME_PATTERN.test(env.ordersTableName)) {
    issues.push({
      variable: 'ORDERS_TABLE_NAME',
      message: 'must contain 3 to 255 characters using letters, digits, dots, dashes or underscores',
    });
  }

  if (env.dynamoDbEndpoint !== undefined) {
    try {
      const parsed = new URL(env.dynamoDbEndpoint);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        issues.push({ variable: 'DYNAMODB_ENDPOINT', message: 'must use http or https' });
      }
    } catch {
      issues.push({ variable: 'DYNAMODB_ENDPOINT', message: 'must be a valid absolute URL' });
    }
  }

  if (env.defaultPageSize < 1 || env.maxPageSize < env.defaultPageSize) {
    issues.push({ variable: 'PAGE_SIZE', message: 'default page size must be positive and not exceed the maximum' });
  }

  return issues;
}

/**
 * Variante estricta pensada para el primer uso, nunca para el arranque.
 * Permite fallar con un mensaje accionable cuando ya se va a tocar AWS.
 */
export function assertValidEnv(env: AppEnv = getEnv()): AppEnv {
  const issues = validateEnv(env);
  if (issues.length > 0) {
    const detail = issues.map((issue) => `${issue.variable}: ${issue.message}`).join('; ');
    throw new Error(`Invalid environment configuration: ${detail}`);
  }
  return env;
}

/** Util para pruebas que modifican process.env entre casos. */
export function resetEnvCache(): void {
  cachedEnv = undefined;
}

/**
 * Vista materializada del entorno para importaciones directas. Se resuelve una
 * sola vez al cargar el modulo y nunca lanza: los valores faltantes caen en
 * ENV_DEFAULTS y la validacion estricta queda en assertValidEnv.
 */
export const env: AppEnv = getEnv();

// === ARCHIVO: api/src/orders/domain/models/OrderItem.ts ===
/**
 * Linea de una orden: producto, cantidad y precio unitario.
 *
 * El modelo es deliberadamente plano para poder serializarlo tanto hacia el
 * borde HTTP como hacia el adaptador de DynamoDB sin acoplar el dominio a
 * ninguno de los dos formatos.
 */

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export const ORDER_ITEM_CONSTRAINTS = {
  productIdMaxLength: 80,
  productNameMaxLength: 160,
  minQuantity: 1,
  maxQuantity: 1_000,
  minUnitPrice: 0,
  maxUnitPrice: 1_000_000,
} as const;

/** Redondea importes a dos decimales evitando residuos binarios tipicos. */
export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** Subtotal de la linea ya redondeado a la unidad monetaria minima. */
export function calculateItemSubtotal(item: OrderItem): number {
  return roundMoney(item.quantity * item.unitPrice);
}

/**
 * Normaliza una linea valida: recorta textos y fija el precio a dos decimales.
 * Debe ejecutarse despues de validar la entrada cruda.
 */
export function normalizeOrderItem(item: OrderItem): OrderItem {
  return {
    productId: item.productId.trim(),
    productName: item.productName.trim(),
    quantity: item.quantity,
    unitPrice: roundMoney(item.unitPrice),
  };
}

export function isOrderItem(value: unknown): value is OrderItem {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.productId === 'string' &&
    candidate.productId.trim().length > 0 &&
    typeof candidate.productName === 'string' &&
    candidate.productName.trim().length > 0 &&
    typeof candidate.quantity === 'number' &&
    Number.isInteger(candidate.quantity) &&
    candidate.quantity >= ORDER_ITEM_CONSTRAINTS.minQuantity &&
    candidate.quantity <= ORDER_ITEM_CONSTRAINTS.maxQuantity &&
    typeof candidate.unitPrice === 'number' &&
    Number.isFinite(candidate.unitPrice) &&
    candidate.unitPrice >= ORDER_ITEM_CONSTRAINTS.minUnitPrice &&
    candidate.unitPrice <= ORDER_ITEM_CONSTRAINTS.maxUnitPrice
  );
}

// === ARCHIVO: api/src/orders/domain/models/Order.ts ===
import { OrderItem, calculateItemSubtotal, roundMoney, isOrderItem } from './OrderItem';

/**
 * Estados conocidos del ciclo de vida. El contrato HTTP expone status como
 * string para no romper clientes cuando se incorporen nuevos estados.
 */
export const ORDER_STATUS = {
  pending: 'PENDING',
  confirmed: 'CONFIRMED',
  completed: 'COMPLETED',
  cancelled: 'CANCELLED',
} as const;

export type KnownOrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];

/**
 * Modelo de dominio de la orden.
 *
 * No contiene PK, SK, GSI ni AttributeValue: esa representacion pertenece al
 * adaptador de DynamoDB. Las fechas viajan como ISO-8601 para que el borde
 * HTTP y la persistencia compartan un formato estable.
 */
export interface Order {
  id: string;
  customerId: string;
  items: OrderItem[];
  total: number;
  status: string;
  version: number;
  createdAt: string;
  updatedAt: string;
}

const ALLOWED_TRANSITIONS: Readonly<Record<string, readonly string[]>> = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['COMPLETED', 'CANCELLED'],
  COMPLETED: [],
  CANCELLED: [],
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isIsoTimestamp(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0 && !Number.isNaN(Date.parse(value));
}

export function isKnownOrderStatus(status: string): status is KnownOrderStatus {
  return (Object.values(ORDER_STATUS) as readonly string[]).includes(status);
}

/**
 * Indica si una transicion es valida. Mantener el mismo estado se considera
 * valido para que las actualizaciones parciales sean naturalmente idempotentes.
 */
export function canTransitionOrderStatus(from: string, to: string): boolean {
  if (from === to) {
    return true;
  }
  const allowed = ALLOWED_TRANSITIONS[from];
  return allowed !== undefined && allowed.includes(to);
}

/** Suma los subtotales de las lineas y redondea el total final. */
export function computeOrderTotal(items: readonly OrderItem[]): number {
  const total = items.reduce((accumulator, item) => accumulator + calculateItemSubtotal(item), 0);
  return roundMoney(total);
}

/**
 * Devuelve una copia de la orden con el total recalculado desde sus lineas.
 * Nunca muta la instancia recibida, lo que simplifica pruebas y concurrencia.
 */
export function withRecalculatedTotal(order: Order): Order {
  const items = order.items.map((item) => ({ ...item }));
  return {
    ...order,
    items,
    total: computeOrderTotal(items),
  };
}

/** Type guard estricto para datos que cruzan una frontera no confiable. */
export function isOrder(value: unknown): value is Order {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  const candidate = value as Record<string, unknown>;

  if (!isNonEmptyString(candidate.id) || !isNonEmptyString(candidate.customerId)) {
    return false;
  }

  if (!Array.isArray(candidate.items) || candidate.items.length === 0) {
    return false;
  }

  if (!candidate.items.every((item) => isOrderItem(item))) {
    return false;
  }

  if (
    typeof candidate.total !== 'number' ||
    !Number.isFinite(candidate.total) ||
    candidate.total < 0
  ) {
    return false;
  }

  if (!isNonEmptyString(candidate.status)) {
    return false;
  }

  if (
    typeof candidate.version !== 'number' ||
    !Number.isInteger(candidate.version) ||
    candidate.version < 1
  ) {
    return false;
  }

  return isIsoTimestamp(candidate.createdAt) && isIsoTimestamp(candidate.updatedAt);
}

// === ARCHIVO: api/src/orders/domain/models/CreateOrderInput.ts ===
import { OrderItem, normalizeOrderItem, validateOrderItem } from './OrderItem';

/**
 * Entrada para crear una orden.
 *
 * El cliente no controla id, version, total ni marcas de tiempo: esos datos
 * los asigna el caso de uso para preservar los invariantes del agregado.
 */
export interface CreateOrderInput {
  customerId: string;
  items: OrderItem[];
}

export const CREATE_ORDER_CONSTRAINTS = {
  customerIdMaxLength: 80,
  minItems: 1,
  maxItems: 50,
} as const;

export type CreateOrderInputParseResult =
  | { readonly ok: true; readonly value: CreateOrderInput }
  | { readonly ok: false; readonly issues: readonly string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Valida la forma cruda de la entrada sin convertirla todavia en dominio. */
export function validateCreateOrderInput(value: unknown): string[] {
  if (!isRecord(value)) {
    return ['body must be an object'];
  }

  const issues: string[] = [];
  const customerId = value.customerId;
  const items = value.items;

  if (typeof customerId !== 'string' || customerId.trim().length === 0) {
    issues.push('customerId must be a non-empty string');
  } else if (customerId.trim().length > CREATE_ORDER_CONSTRAINTS.customerIdMaxLength) {
    issues.push(
      `customerId must not exceed ${CREATE_ORDER_CONSTRAINTS.customerIdMaxLength} characters`,
    );
  }

  if (!Array.isArray(items)) {
    issues.push('items must be an array');
  } else {
    if (
      items.length < CREATE_ORDER_CONSTRAINTS.minItems ||
      items.length > CREATE_ORDER_CONSTRAINTS.maxItems
    ) {
      issues.push(
        `items must contain between ${CREATE_ORDER_CONSTRAINTS.minItems} and ${CREATE_ORDER_CONSTRAINTS.maxItems} entries`,
      );
    }
    items.forEach((item, index) => {
      issues.push(...validateOrderItem(item, `items[${index}]`));
    });
  }

  return issues;
}

/** Recorta identificadores y textos una vez que la entrada ya fue validada. */
export function normalizeCreateOrderInput(input: CreateOrderInput): CreateOrderInput {
  return {
    customerId: input.customerId.trim(),
    items: input.items.map((item) => normalizeOrderItem(item)),
  };
}

/**
 * Atajo para los bordes HTTP: valida y, solo si no hay problemas, entrega el
 * DTO normalizado listo para el caso de uso.
 */
export function parseCreateOrderInput(value: unknown): CreateOrderInputParseResult {
  const issues = validateCreateOrderInput(value);
  if (issues.length > 0) {
    return { ok: false, issues };
  }
  return { ok: true, value: normalizeCreateOrderInput(value as CreateOrderInput) };
}

export function isCreateOrderInput(value: unknown): value is CreateOrderInput {
  return validateCreateOrderInput(value).length === 0;
}

// === ARCHIVO: api/src/orders/domain/models/UpdateOrderInput.ts ===
import { OrderItem, normalizeOrderItem, validateOrderItem } from './OrderItem';

/**
 * Cambios parciales de una orden junto con la version esperada.
 *
 * expectedVersion viaja obligatoriamente para implementar concurrencia
 * optimista: si otra escritura modifico la orden, el adaptador debe rechazar
 * la operacion en lugar de sobrescribir cambios ajenos.
 */
export interface UpdateOrderInput {
  expectedVersion: number;
  customerId?: string;
  items?: OrderItem[];
  status?: string;
}

export const UPDATE_ORDER_CONSTRAINTS = {
  customerIdMaxLength: 80,
  statusMaxLength: 40,
  minItems: 1,
  maxItems: 50,
} as const;

export type UpdateOrderInputParseResult =
  | { readonly ok: true; readonly value: UpdateOrderInput }
  | { readonly ok: false; readonly issues: readonly string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Valida unicamente los campos presentes, sin exigir cambios artificiales. */
export function validateUpdateOrderInput(value: unknown): string[] {
  if (!isRecord(value)) {
    return ['body must be an object'];
  }

  const issues: string[] = [];
  const expectedVersion = value.expectedVersion;

  if (
    typeof expectedVersion !== 'number' ||
    !Number.isInteger(expectedVersion) ||
    expectedVersion < 1
  ) {
    issues.push('expectedVersion must be a positive integer');
  }

  if (value.customerId !== undefined) {
    if (typeof value.customerId !== 'string' || value.customerId.trim().length === 0) {
      issues.push('customerId must be a non-empty string when provided');
    } else if (value.customerId.trim().length > UPDATE_ORDER_CONSTRAINTS.customerIdMaxLength) {
      issues.push(
        `customerId must not exceed ${UPDATE_ORDER_CONSTRAINTS.customerIdMaxLength} characters`,
      );
    }
  }

  if (value.items !== undefined) {
    if (!Array.isArray(value.items)) {
      issues.push('items must be an array when provided');
    } else {
      if (
        value.items.length < UPDATE_ORDER_CONSTRAINTS.minItems ||
        value.items.length > UPDATE_ORDER_CONSTRAINTS.maxItems
      ) {
        issues.push(
          `items must contain between ${UPDATE_ORDER_CONSTRAINTS.minItems} and ${UPDATE_ORDER_CONSTRAINTS.maxItems} entries`,
        );
      }
      value.items.forEach((item, index) => {
        issues.push(...validateOrderItem(item, `items[${index}]`));
      });
    }
  }

  if (value.status !== undefined) {
    if (typeof value.status !== 'string' || value.status.trim().length === 0) {
      issues.push('status must be a non-empty string when provided');
    } else if (value.status.trim().length > UPDATE_ORDER_CONSTRAINTS.statusMaxLength) {
      issues.push(`status must not exceed ${UPDATE_ORDER_CONSTRAINTS.statusMaxLength} characters`);
    }
  }

  return issues;
}

/** Normaliza sin introducir propiedades undefined en el objeto resultante. */
export function normalizeUpdateOrderInput(input: UpdateOrderInput): UpdateOrderInput {
  const normalized: UpdateOrderInput = { expectedVersion: input.expectedVersion };

  if (input.customerId !== undefined) {
    normalized.customerId = input.customerId.trim();
  }
  if (input.items !== undefined) {
    normalized.items = input.items.map((item) => normalizeOrderItem(item));
  }
  if (input.status !== undefined) {
    normalized.status = input.status.trim();
  }

  return normalized;
}

/** Permite distinguir una actualizacion vacia de una con cambios reales. */
export function hasOrderChanges(input: UpdateOrderInput): boolean {
  return input.customerId !== undefined || input.items !== undefined || input.status !== undefined;
}

export function parseUpdateOrderInput(value: unknown): UpdateOrderInputParseResult {
  const issues = validateUpdateOrderInput(value);
  if (issues.length > 0) {
    return { ok: false, issues };
  }
  return { ok: true, value: normalizeUpdateOrderInput(value as UpdateOrderInput) };
}

export function isUpdateOrderInput(value: unknown): value is UpdateOrderInput {
  return validateUpdateOrderInput(value).length === 0;
}

// === ARCHIVO: api/src/orders/domain/models/PageQuery.ts ===
/**
 * Consulta de paginacion del listado de ordenes.
 *
 * El cursor es opaco para el cliente: viaja como base64url y solo el servidor
 * conoce su contenido. El adaptador puede usarlo para transportar la posicion
 * estable dentro del indice sin exponer detalles de DynamoDB.
 */

export interface PageQuery {
  limit?: number;
  cursor?: string;
}

export interface NormalizedPageQuery {
  readonly limit: number;
  readonly cursor?: string;
}

export interface PageCursor {
  readonly createdAt: string;
  readonly id: string;
}

export const PAGE_QUERY_CONSTRAINTS = {
  minLimit: 1,
  defaultLimit: 20,
  maxLimit: 100,
  maxCursorLength: 2_048,
} as const;

const BASE64URL_PATTERN = /^[A-Za-z0-9_-]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Aplica valores por defecto y limites sin lanzar. Los valores invalidos se
 * corrigen al rango permitido; la validacion estricta vive en la funcion
 * validatePageQuery para que el borde pueda responder 400 si lo prefiere.
 */
export function normalizePageQuery(query: PageQuery = {}): NormalizedPageQuery {
  let limit: number = PAGE_QUERY_CONSTRAINTS.defaultLimit;

  if (typeof query.limit === 'number' && Number.isFinite(query.limit)) {
    limit = Math.min(
      Math.max(Math.trunc(query.limit), PAGE_QUERY_CONSTRAINTS.minLimit),
      PAGE_QUERY_CONSTRAINTS.maxLimit,
    );
  }

  const cursor = typeof query.cursor === 'string' ? query.cursor.trim() : '';
  return cursor.length > 0 ? { limit, cursor } : { limit };
}

/** Valida tipos, rango de pagina y forma base64url del cursor opaco. */
export function validatePageQuery(value: unknown): string[] {
  if (!isRecord(value)) {
    return ['query must be an object'];
  }

  const issues: string[] = [];

  if (value.limit !== undefined) {
    if (
      typeof value.limit !== 'number' ||
      !Number.isInteger(value.limit) ||
      value.limit < PAGE_QUERY_CONSTRAINTS.minLimit ||
      value.limit > PAGE_QUERY_CONSTRAINTS.maxLimit
    ) {
      issues.push(
        `limit must be an integer between ${PAGE_QUERY_CONSTRAINTS.minLimit} and ${PAGE_QUERY_CONSTRAINTS.maxLimit}`,
      );
    }
  }

  if (value.cursor !== undefined) {
    if (typeof value.cursor !== 'string' || value.cursor.trim().length === 0) {
      issues.push('cursor must be a non-empty string when provided');
    } else if (value.cursor.length > PAGE_QUERY_CONSTRAINTS.maxCursorLength) {
      issues.push(`cursor must not exceed ${PAGE_QUERY_CONSTRAINTS.maxCursorLength} characters`);
    } else if (!BASE64URL_PATTERN.test(value.cursor.trim())) {
      issues.push('cursor must be a valid base64url token');
    }
  }

  return issues;
}

/** Codifica una posicion estable como cursor opaco base64url. */
export function encodePageCursor(cursor: PageCursor): string {
  if (cursor.id.trim().length === 0 || cursor.createdAt.trim().length === 0) {
    throw new TypeError('A page cursor requires non-empty createdAt and id values');
  }
  const payload = JSON.stringify({ createdAt: cursor.createdAt, id: cursor.id });
  return Buffer.from(payload, 'utf8').toString('base64url');
}

/**
 * Decodifica un cursor recibido. Devuelve undefined cuando el token es
 * invalido para que la capa de aplicacion lo traduzca a InvalidPageQuery.
 */
export function decodePageCursor(cursor: string): PageCursor | undefined {
  const normalized = cursor.trim();
  if (
    normalized.length === 0 ||
    normalized.length > PAGE_QUERY_CONSTRAINTS.maxCursorLength ||
    !BASE64URL_PATTERN.test(normalized)
  ) {
    return undefined;
  }

  try {
    const payload: unknown = JSON.parse(Buffer.from(normalized, 'base64url').toString('utf8'));
    if (!isRecord(payload)) {
      return undefined;
    }
    if (typeof payload.createdAt !== 'string' || Number.isNaN(Date.parse(payload.createdAt))) {
      return undefined;
    }
    if (typeof payload.id !== 'string' || payload.id.trim().length === 0) {
      return undefined;
    }
    return { createdAt: payload.createdAt, id: payload.id };
  } catch {
    return undefined;
  }
}

export function isPageQuery(value: unknown): value is PageQuery {
  return validatePageQuery(value).length === 0;
}

// === ARCHIVO: api/src/orders/core/OrderCreator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from '../domain/errors/ValidationError';
import {
  CreateOrderInput,
  normalizeCreateOrderInput,
  validateCreateOrderInput,
} from '../domain/models/CreateOrderInput';
import { Order, ORDER_STATUS, computeOrderTotal } from '../domain/models/Order';
import { Clock } from '../ports/Clock';
import { IdGenerator } from '../ports/IdGenerator';
import { OrderCreationRepository } from '../ports/OrderCreationRepository';

/** Vista estructural mínima del generador de identificadores. */
interface IdGeneratorPort {
  generate(): string;
}

/** Vista estructural mínima del reloj: el adaptador puede devolver Date o ISO-8601. */
interface ClockPort {
  now(): unknown;
}

/** Vista estructural mínima del puerto de persistencia de creación. */
interface OrderCreationPort {
  save(order: Order): Promise<void>;
}

function createDomainError<T>(errorType: unknown, ...args: unknown[]): T {
  throw new Error('TODO(reto): createDomainError');
}

function toIsoTimestamp(value: unknown): string {
  throw new Error('TODO(reto): toIsoTimestamp');
}

/**
 * Caso de uso de creación de órdenes.
 *
 * Valida la entrada antes de tocar cualquier colaborador, calcula el total
 * con las reglas del dominio e inicializa los invariantes de una orden nueva
 * (estado PENDING y versión 1). La persistencia se delega exclusivamente al
 * puerto OrderCreationRepository para que el núcleo no conozca DynamoDB.
 */
export class OrderCreator {
  private readonly repository: OrderCreationPort;
  private readonly ids: IdGeneratorPort;
  private readonly clock: ClockPort;

  constructor(repository: OrderCreationRepository, ids: IdGenerator, clock: Clock) {
    this.repository = repository as unknown as OrderCreationPort;
    this.ids = ids as unknown as IdGeneratorPort;
    this.clock = clock as unknown as ClockPort;
  }

  async create(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): create');
  }
}

// === ARCHIVO: api/src/orders/adapters/dynamodb/DynamoOrderCreator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
// src/orders/adapters/dynamodb/DynamoOrderCreator.ts
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { PutCommand } from '@aws-sdk/lib-dynamodb';

import { OrderAlreadyExists } from '../../domain/errors/OrderAlreadyExists';
import { PersistenceUnavailable } from '../../domain/errors/PersistenceUnavailable';
import { Order } from '../../domain/models/Order';
import { OrderCreationRepository } from '../../ports/OrderCreationRepository';

/** Vista estructural mínima del cliente documental que usa el adaptador. */
interface DocumentClientPort {
  send(command: PutCommand): Promise<unknown>;
}

function createDomainError<T>(errorType: unknown, ...args: unknown[]): T {
  throw new Error('TODO(reto): createDomainError');
}

function isConditionalCheckFailed(error: unknown): boolean {
  throw new Error('TODO(reto): isConditionalCheckFailed');
}

/**
 * Adaptador de persistencia para la creación de órdenes.
 *
 * Traduce el agregado a la representación de un solo ítem de DynamoDB:
 * PK/SK identifican la orden y GSI1 soporta el listado cronológico. La
 * condición attribute_not_exists(PK) garantiza que una creación nunca
 * sobrescriba una orden existente.
 */
export class DynamoOrderCreator implements OrderCreationRepository {
  private readonly client: DocumentClientPort;
  private readonly tableName: string;

  constructor(client: DynamoDBDocumentClient, tableName: string) {
    this.client = client as unknown as DocumentClientPort;
    this.tableName = tableName;
  }

  async save(order: Order): Promise<void> {
    throw new Error('TODO(reto): save');
  }
}

// === ARCHIVO: api/src/orders/core/OrderEditor.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { InvalidOrderTransition } from '../domain/errors/InvalidOrderTransition';
import { OrderNotFound } from '../domain/errors/OrderNotFound';
import { ValidationError } from '../domain/errors/ValidationError';
import {
  Order,
  canTransitionOrderStatus,
  computeOrderTotal,
} from '../domain/models/Order';
import {
  UpdateOrderInput,
  hasOrderChanges,
  normalizeUpdateOrderInput,
  validateUpdateOrderInput,
} from '../domain/models/UpdateOrderInput';
import type { Clock } from '../ports/Clock';
import type { OrderEditRepository } from '../ports/OrderEditRepository';

type ErrorConstructor<T> = new (...args: unknown[]) => T;

function createError<T>(errorType: unknown, ...args: unknown[]): T {
  throw new Error('TODO(reto): createError');
}

function toIsoTimestamp(value: unknown): string {
  throw new Error('TODO(reto): toIsoTimestamp');
}

/**
 * Caso de uso de lectura y edición de órdenes.
 *
 * La concurrencia optimista viaja en expectedVersion: la orden resultante
 * incrementa esa versión esperada y el adaptador la usa como condición de
 * escritura. Así una lectura obsoleta no puede sobrescribir cambios ajenos.
 */
export class OrderEditor {
  private readonly repository: OrderEditRepository;
  private readonly clock: Clock;

  constructor(repository: OrderEditRepository, clock: Clock) {
    this.repository = repository;
    this.clock = clock;
  }

  async getById(id: string): Promise<Order> {
    throw new Error('TODO(reto): getById');
  }

  async update(id: string, input: UpdateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): update');
  }
}

// === ARCHIVO: api/src/orders/adapters/dynamodb/DynamoOrderEditorRepository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
// src/orders/adapters/dynamodb/DynamoOrderEditorRepository.ts
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { GetCommand, PutCommand } from '@aws-sdk/lib-dynamodb';
import { OrderNotFound } from '../../domain/errors/OrderNotFound';
import { OrderWriteConflict } from '../../domain/errors/OrderWriteConflict';
import { PersistenceUnavailable } from '../../domain/errors/PersistenceUnavailable';
import { Order, isOrder } from '../../domain/models/Order';
import type { OrderEditRepository } from '../../ports/OrderEditRepository';

type ErrorConstructor<T> = new (...args: unknown[]) => T;

interface DocumentClientPort {
  send(command: GetCommand | PutCommand): Promise<unknown>;
}

function createError<T>(errorType: unknown, ...args: unknown[]): T {
  throw new Error('TODO(reto): createError');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  throw new Error('TODO(reto): isRecord');
}

function isConditionalCheckFailed(error: unknown): boolean {
  throw new Error('TODO(reto): isConditionalCheckFailed');
}

function mapStoredItem(value: unknown): Order {
  throw new Error('TODO(reto): mapStoredItem');
}

/**
 * Adaptador de lectura y actualización con concurrencia optimista.
 *
 * La orden recibida por update ya contiene la nueva versión. La condición de
 * DynamoDB exige que la versión persistida sea exactamente una unidad menor,
 * que corresponde al expectedVersion validado por el caso de uso.
 */
export class DynamoOrderEditorRepository implements OrderEditRepository {
  private readonly client: DocumentClientPort;
  private readonly tableName: string;

  constructor(client: DynamoDBDocumentClient, tableName: string) {
    this.client = client as unknown as DocumentClientPort;
    this.tableName = tableName;
  }

  async findById(id: string): Promise<Order | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(order: Order): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  private orderKey(id: string): string {
    throw new Error('TODO(reto): orderKey');
  }
}

// === ARCHIVO: api/src/orders/core/OrderDeleter.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderNotFound } from '../domain/errors/OrderNotFound';
import { PersistenceUnavailable } from '../domain/errors/PersistenceUnavailable';
import { ValidationError } from '../domain/errors/ValidationError';
import { OrderDeletionRepository } from '../ports/OrderDeletionRepository';

function validateOrderIdentifier(id: string): string[] {
  throw new Error('TODO(reto): validateOrderIdentifier');
}

export class OrderDeleter {
  private readonly repository: OrderDeletionRepository;

  constructor(repository: OrderDeletionRepository) {
    this.repository = repository;
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }
}

// === ARCHIVO: api/src/orders/core/OrderPageService.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { InvalidPageQuery } from '../domain/errors/InvalidPageQuery';
import { OrderPage } from '../domain/models/OrderPage';
import { PAGE_QUERY_CONSTRAINTS, PageQuery } from '../domain/models/PageQuery';
import { OrderPageRepository } from '../ports/OrderPageRepository';

/**
 * Vista minima del puerto que necesita este caso de uso.
 *
 * Declararla localmente mantiene al servicio segregado de cualquier otra
 * operacion que el adaptador de persistencia pueda llegar a exponer.
 */
interface OrderPageReader {
  list(query: PageQuery): Promise<OrderPage>;
}

/**
 * Caso de uso de listado paginado de ordenes.
 *
 * Normaliza el tamano de pagina, valida el cursor opaco antes de tocar la
 * persistencia y delega exactamente una lectura acotada. No existe ninguna
 * ruta de respaldo que lea la coleccion completa: el adaptador debe resolver
 * la pagina mediante una consulta paginada.
 */
export class OrderPageService {
  private static readonly MIN_LIMIT = PAGE_QUERY_CONSTRAINTS.minLimit;
  private static readonly DEFAULT_LIMIT = PAGE_QUERY_CONSTRAINTS.defaultLimit;
  private static readonly MAX_LIMIT = PAGE_QUERY_CONSTRAINTS.maxLimit;
  private static readonly MAX_CURSOR_LENGTH = 1_024;
  private static readonly OPAQUE_CURSOR_PATTERN = /^[A-Za-z0-9_-]+$/;

  private readonly reader: OrderPageReader;

  constructor(repository: OrderPageRepository) {
    this.reader = repository as unknown as OrderPageReader;
  }

  async list(query: PageQuery = {}): Promise<OrderPage> {
    throw new Error('TODO(reto): list');
  }

  private resolveLimit(limit: number | undefined): number {
    throw new Error('TODO(reto): resolveLimit');
  }

  private resolveCursor(cursor: string | undefined): string | undefined {
    throw new Error('TODO(reto): resolveCursor');
  }
}

// === ARCHIVO: api/src/acceptance/f1.test.ts ===
// src/acceptance/f1.test.ts
import { describe, expect, it, vi } from 'vitest';

import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

import { DynamoOrderCreator } from '../orders/adapters/dynamodb/DynamoOrderCreator';
import { OrderCreator } from '../orders/core/OrderCreator';
import { OrderAlreadyExists } from '../orders/domain/errors/OrderAlreadyExists';
import { PersistenceUnavailable } from '../orders/domain/errors/PersistenceUnavailable';
import { ValidationError } from '../orders/domain/errors/ValidationError';
import { CreateOrderInput } from '../orders/domain/models/CreateOrderInput';
import { Order } from '../orders/domain/models/Order';
import { Clock } from '../orders/ports/Clock';
import { IdGenerator } from '../orders/ports/IdGenerator';
import { OrderCreationRepository } from '../orders/ports/OrderCreationRepository';

const FIXED_ID = 'order-123';
const FIXED_NOW = '2024-05-01T10:00:00.000Z';
const TABLE_NAME = 'orders-table';

function validInput(): CreateOrderInput {
  return {
    customerId: '  customer-1  ',
    items: [
      { productId: ' product-1 ', productName: '  Café de origen  ', quantity: 2, unitPrice: 10.5 },
      { productId: 'product-2', productName: 'Té verde', quantity: 1, unitPrice: 5 },
    ],
  };
}

function buildOrder(): Order {
  return {
    id: FIXED_ID,
    customerId: 'customer-1',
    items: [
      { productId: 'product-1', productName: 'Café de origen', quantity: 2, unitPrice: 10.5 },
    ],
    total: 21,
    status: 'PENDING',
    version: 1,
    createdAt: FIXED_NOW,
    updatedAt: FIXED_NOW,
  };
}

function buildOrderCreator() {
  const repository = { save: vi.fn(async (_order: Order) => undefined) };
  const ids = { generate: vi.fn(() => FIXED_ID) };
  const clock = { now: vi.fn(() => FIXED_NOW) };

  const creator = new OrderCreator(
    repository as unknown as OrderCreationRepository,
    ids as unknown as IdGenerator,
    clock as unknown as Clock,
  );

  return { creator, repository };
}

function buildDynamoOrderCreator(send: ReturnType<typeof vi.fn>) {
  const client = { send } as unknown as DynamoDBDocumentClient;
  return new DynamoOrderCreator(client, TABLE_NAME);
}

describe('OrderCreator', () => {
  it('crea-orden-valida: devuelve una orden PENDING versión 1 con total calculado y la persiste una vez', async () => {
    const { creator, repository } = buildOrderCreator();

    const order = await creator.create(validInput());

    expect(order).toEqual({
      id: FIXED_ID,
      customerId: 'customer-1',
      items: [
        { productId: 'product-1', productName: 'Café de origen', quantity: 2, unitPrice: 10.5 },
        { productId: 'product-2', productName: 'Té verde', quantity: 1, unitPrice: 5 },
      ],
      total: 26,
      status: 'PENDING',
      version: 1,
      createdAt: FIXED_NOW,
      updatedAt: FIXED_NOW,
    });
    expect(repository.save).toHaveBeenCalledTimes(1);
    expect(repository.save).toHaveBeenCalledWith(order);
  });

  it('error-entrada-invalida: lanza ValidationError y no invoca el repositorio', async () => {
    const { creator, repository } = buildOrderCreator();

    const withoutItems: CreateOrderInput = { customerId: 'customer-1', items: [] };
    const withInvalidQuantity: CreateOrderInput = {
      customerId: 'customer-1',
      items: [{ productId: 'product-1', productName: 'Café', quantity: 0, unitPrice: 10 }],
    };

    await expect(creator.create(withoutItems)).rejects.toBeInstanceOf(ValidationError);
    await expect(creator.create(withInvalidQuantity)).rejects.toBeInstanceOf(ValidationError);
    expect(repository.save).not.toHaveBeenCalled();
  });
});

describe('DynamoOrderCreator', () => {
  it('persiste-orden-condicionalmente: envía un Put con claves, índice y condición attribute_not_exists(PK)', async () => {
    const send = vi.fn().mockResolvedValue({});
    const creator = buildDynamoOrderCreator(send);

    await creator.save(buildOrder());

    expect(send).toHaveBeenCalledTimes(1);
    const command = send.mock.calls[0]?.[0] as {
      input: {
        TableName: string;
        ConditionExpression: string;
        Item: Record<string, unknown>;
      };
    };

    expect(command.input.TableName).toBe(TABLE_NAME);
    expect(command.input.ConditionExpression).toBe('attribute_not_exists(PK)');
    expect(command.input.Item).toMatchObject({
      PK: `ORDER#${FIXED_ID}`,
      SK: `ORDER#${FIXED_ID}`,
      GSI1PK: 'ORDERS',
      GSI1SK: `${FIXED_NOW}#${FIXED_ID}`,
      id: FIXED_ID,
      customerId: 'customer-1',
      status: 'PENDING',
      version: 1,
      total: 21,
      createdAt: FIXED_NOW,
      updatedAt: FIXED_NOW,
    });
  });

  it('error-orden-duplicada: traduce ConditionalCheckFailedException a OrderAlreadyExists', async () => {
    const sdkError = new Error('The conditional request failed');
    sdkError.name = 'ConditionalCheckFailedException';
    const send = vi.fn().mockRejectedValue(sdkError);
    const creator = buildDynamoOrderCreator(send);

    await expect(creator.save(buildOrder())).rejects.toBeInstanceOf(OrderAlreadyExists);
  });

  it('error-fallo-dynamodb: traduce un fallo del SDK a PersistenceUnavailable', async () => {
    const send = vi.fn().mockRejectedValue(new Error('socket timeout'));
    const creator = buildDynamoOrderCreator(send);

    await expect(creator.save(buildOrder())).rejects.toBeInstanceOf(PersistenceUnavailable);
    expect(send).toHaveBeenCalledTimes(1);
  });
});

// === ARCHIVO: api/src/acceptance/f2.test.ts ===
import { describe, expect, it } from 'vitest';
import { DynamoOrderEditorRepository } from '../orders/adapters/dynamodb/DynamoOrderEditorRepository';
import type { DynamoDBDocumentClient } from '../orders/adapters/dynamodb/DynamoDbDocumentClient';
import { InvalidOrderTransition } from '../orders/domain/errors/InvalidOrderTransition';
import { OrderNotFound } from '../orders/domain/errors/OrderNotFound';
import { OrderWriteConflict } from '../orders/domain/errors/OrderWriteConflict';
import { PersistenceUnavailable } from '../orders/domain/errors/PersistenceUnavailable';
import type { Order } from '../orders/domain/models/Order';
import { OrderEditor } from '../orders/core/OrderEditor';
import type { Clock } from '../orders/ports/Clock';
import type { OrderEditRepository } from '../orders/ports/OrderEditRepository';

const TABLE_NAME = 'orders-test';
const NOW = '2025-02-10T12:00:00.000Z';

function buildOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: 'order-1',
    customerId: 'customer-1',
    items: [
      {
        productId: 'product-1',
        productName: 'Teclado',
        quantity: 2,
        unitPrice: 12.5,
      },
    ],
    total: 25,
    status: 'PENDING',
    version: 3,
    createdAt: '2025-02-01T08:00:00.000Z',
    updatedAt: '2025-02-01T08:00:00.000Z',
    ...overrides,
  };
}

class InMemoryOrderEditRepository implements OrderEditRepository {
  readonly updates: Order[] = [];
  private current: Order | null;

  constructor(initial: Order | null) {
    this.current = initial;
  }

  async findById(id: string): Promise<Order | null> {
    if (this.current === null || this.current.id !== id) {
      return null;
    }
    return this.current;
  }

  async update(order: Order): Promise<void> {
    this.updates.push(order);
    this.current = order;
  }
}

class DocumentClientDouble {
  readonly commands: Array<{ input: Record<string, unknown> }> = [];
  private readonly responder: (command: unknown) => Promise<unknown>;

  constructor(responder: (command: unknown) => Promise<unknown>) {
    this.responder = responder;
  }

  send(command: unknown): Promise<unknown> {
    this.commands.push(command as { input: Record<string, unknown> });
    return this.responder(command);
  }
}

function buildRepository(client: DocumentClientDouble): DynamoOrderEditorRepository {
  return new DynamoOrderEditorRepository(
    client as unknown as DynamoDBDocumentClient,
    TABLE_NAME,
  );
}

describe('fase f2 - lectura y edición de órdenes', () => {
  it('lee-orden-existente', async () => {
    const order = buildOrder();
    const repository = new InMemoryOrderEditRepository(order);
    const editor = new OrderEditor(repository, { now: () => new Date(NOW) } as Clock);

    await expect(editor.getById(order.id)).resolves.toEqual(order);
    expect(repository.updates).toHaveLength(0);
  });

  it('error-orden-inexistente', async () => {
    const repository = new InMemoryOrderEditRepository(null);
    const editor = new OrderEditor(repository, { now: () => new Date(NOW) } as Clock);

    await expect(editor.getById('missing-order')).rejects.toBeInstanceOf(OrderNotFound);
    expect(repository.updates).toHaveLength(0);
  });

  it('actualiza-orden-valida', async () => {
    const order = buildOrder();
    const repository = new InMemoryOrderEditRepository(order);
    const editor = new OrderEditor(repository, { now: () => new Date(NOW) } as Clock);

    const result = await editor.update(order.id, {
      expectedVersion: 3,
      status: 'CONFIRMED',
      items: [
        {
          productId: 'product-2',
          productName: 'Mouse',
          quantity: 2,
          unitPrice: 15,
        },
      ],
    });

    expect(result.id).toBe(order.id);
    expect(result.status).toBe('CONFIRMED');
    expect(result.items).toEqual([
      {
        productId: 'product-2',
        productName: 'Mouse',
        quantity: 2,
        unitPrice: 15,
      },
    ]);
    expect(result.total).toBe(30);
    expect(result.version).toBe(4);
    expect(result.createdAt).toBe(order.createdAt);
    expect(result.updatedAt).toBe(NOW);
    expect(repository.updates).toHaveLength(1);
    expect(repository.updates[0]).toEqual(result);
  });

  it('error-transicion-invalida', async () => {
    const order = buildOrder({ status: 'DELIVERED' });
    const repository = new InMemoryOrderEditRepository(order);
    const editor = new OrderEditor(repository, { now: () => new Date(NOW) } as Clock);

    await expect(
      editor.update(order.id, { expectedVersion: 3, status: 'PENDING' }),
    ).rejects.toBeInstanceOf(InvalidOrderTransition);
    expect(repository.updates).toHaveLength(0);
  });
});

describe('fase f2 - adaptador DynamoDB de edición', () => {
  it('lee-y-mapea-item', async () => {
    const order = buildOrder({ status: 'CONFIRMED' });
    const client = new DocumentClientDouble(async () => ({
      Item: {
        ...order,
        PK: `ORDER#${order.id}`,
        SK: `ORDER#${order.id}`,
        GSI1PK: 'ORDERS',
        GSI1SK: `${order.createdAt}#${order.id}`,
      },
    }));
    const repository = buildRepository(client);

    await expect(repository.findById(order.id)).resolves.toEqual(order);

    expect(client.commands).toHaveLength(1);
    expect(client.commands[0].input.TableName).toBe(TABLE_NAME);
    expect(client.commands[0].input.Key).toEqual({
      PK: `ORDER#${order.id}`,
      SK: `ORDER#${order.id}`,
    });
  });

  it('actualiza-con-version-esperada', async () => {
    const client = new DocumentClientDouble(async () => ({}));
    const repository = buildRepository(client);
    const order = buildOrder({ version: 4 });

    await repository.update(order);

    expect(client.commands).toHaveLength(1);
    const input = client.commands[0].input;
    expect(input.TableName).toBe(TABLE_NAME);
    expect(input.Item).toMatchObject({
      PK: `ORDER#${order.id}`,
      SK: `ORDER#${order.id}`,
      GSI1PK: 'ORDERS',
      GSI1SK: `${order.createdAt}#${order.id}`,
      id: order.id,
      version: 4,
    });
    expect(input.ConditionExpression).toContain('attribute_exists(PK)');
    expect(input.ConditionExpression).toContain('version = :expectedVersion');
    expect(input.ExpressionAttributeNames).toEqual({ '#version': 'version' });
    expect(input.ExpressionAttributeValues).toEqual({ ':expectedVersion': 3 });
  });

  it('error-conflicto-version', async () => {
    const conditionalError = new Error('The conditional request failed');
    conditionalError.name = 'ConditionalCheckFailedException';
    const client = new DocumentClientDouble(async () => {
      throw conditionalError;
    });
    const repository = buildRepository(client);

    await expect(repository.update(buildOrder({ version: 4 }))).rejects.toBeInstanceOf(
      OrderWriteConflict,
    );
  });

  it('error-fallo-sdk-actualizacion', async () => {
    const client = new DocumentClientDouble(async () => {
      throw new Error('DynamoDB socket timeout');
    });
    const repository = buildRepository(client);

    await expect(repository.findById('order-1')).rejects.toBeInstanceOf(PersistenceUnavailable);
    await expect(repository.update(buildOrder({ version: 4 }))).rejects.toBeInstanceOf(
      PersistenceUnavailable,
    );
  });
});

// === ARCHIVO: api/src/acceptance/f3.test.ts ===
import { describe, expect, it } from 'vitest';

import { OrderDeleter } from '../orders/core/OrderDeleter';
import { OrderNotFound } from '../orders/domain/errors/OrderNotFound';
import { ValidationError } from '../orders/domain/errors/ValidationError';
import { OrderDeletionRepository } from '../orders/ports/OrderDeletionRepository';

const ORDER_ID = 'order-123';

class InMemoryOrderDeletionRepository implements OrderDeletionRepository {
  readonly deletedIds: string[] = [];
  private readonly failure?: unknown;

  constructor(failure?: unknown) {
    this.failure = failure;
  }

  async delete(id: string): Promise<void> {
    this.deletedIds.push(id);

    if (this.failure !== undefined) {
      throw this.failure;
    }
  }
}

describe('OrderDeleter', () => {
  it('elimina-orden-existente: delega el identificador exacto una sola vez', async () => {
    const repository = new InMemoryOrderDeletionRepository();
    const deleter = new OrderDeleter(repository);

    await expect(deleter.delete(ORDER_ID)).resolves.toBeUndefined();

    expect(repository.deletedIds).toEqual([ORDER_ID]);
  });

  it('error-id-invalido: lanza ValidationError sin invocar el repositorio', async () => {
    const repository = new InMemoryOrderDeletionRepository();
    const deleter = new OrderDeleter(repository);

    for (const invalidId of ['', '   ', 'id con espacios']) {
      await expect(deleter.delete(invalidId)).rejects.toBeInstanceOf(ValidationError);
    }

    expect(repository.deletedIds).toHaveLength(0);
  });

  it('error-orden-inexistente: propaga OrderNotFound sin informar un borrado exitoso', async () => {
    const notFound = new OrderNotFound(ORDER_ID);
    const repository = new InMemoryOrderDeletionRepository(notFound);
    const deleter = new OrderDeleter(repository);

    await expect(deleter.delete(ORDER_ID)).rejects.toBe(notFound);
    expect(repository.deletedIds).toEqual([ORDER_ID]);
  });
});

// === ARCHIVO: api/src/acceptance/f4.test.ts ===
import { describe, expect, it } from 'vitest';

import { OrderPageService } from '../orders/core/OrderPageService';
import { InvalidPageQuery } from '../orders/domain/errors/InvalidPageQuery';
import { Order } from '../orders/domain/models/Order';
import { OrderPage } from '../orders/domain/models/OrderPage';
import { PageQuery, encodePageCursor } from '../orders/domain/models/PageQuery';
import { OrderPageRepository } from '../orders/ports/OrderPageRepository';

const SAMPLE_ORDER: Order = {
  id: 'order-1',
  customerId: 'customer-1',
  items: [
    {
      productId: 'product-1',
      productName: 'Mechanical keyboard',
      quantity: 2,
      unitPrice: 50,
    },
  ],
  total: 100,
  status: 'PENDING',
  version: 1,
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
};

const SAMPLE_PAGE: OrderPage = {
  orders: [SAMPLE_ORDER],
  nextCursor: 'next-page-token',
};

interface OrderPageServiceHarness {
  readonly service: OrderPageService;
  readonly queries: PageQuery[];
}

function createHarness(page: OrderPage = SAMPLE_PAGE): OrderPageServiceHarness {
  const queries: PageQuery[] = [];
  const repository = {
    async list(query: PageQuery): Promise<OrderPage> {
      queries.push(query);
      return page;
    },
  };

  return {
    service: new OrderPageService(repository as unknown as OrderPageRepository),
    queries,
  };
}

describe('OrderPageService', () => {
  it('aplica-pagina-predeterminada: consulta sin tamano ni cursor usa limit 20, cursor undefined y devuelve la pagina del puerto', async () => {
    const { service, queries } = createHarness();

    const result = await service.list({});

    expect(queries).toHaveLength(1);
    expect(queries[0].limit).toBe(20);
    expect(queries[0].cursor).toBeUndefined();
    expect(result).toBe(SAMPLE_PAGE);
    expect(result.orders).toEqual([SAMPLE_ORDER]);
  });

  it('reenvia-pagina-acotada: conserva un limit 50 y un cursor opaco valido sin alterar la pagina', async () => {
    const cursor = encodePageCursor({
      createdAt: SAMPLE_ORDER.createdAt,
      id: SAMPLE_ORDER.id,
    });
    const { service, queries } = createHarness();

    const result = await service.list({ limit: 50, cursor });

    expect(queries).toHaveLength(1);
    expect(queries[0].limit).toBe(50);
    expect(queries[0].cursor).toBe(cursor);
    expect(result).toBe(SAMPLE_PAGE);
  });

  it('error-tamano-pagina-invalido: rechaza limites fuera de 1..100 sin invocar el repositorio', async () => {
    for (const limit of [0, 101]) {
      const { service, queries } = createHarness();

      await expect(service.list({ limit })).rejects.toBeInstanceOf(InvalidPageQuery);
      expect(queries).toHaveLength(0);
    }
  });

  it('error-cursor-invalido: rechaza cursores vacios, con espacios o mayores a 1024 caracteres sin invocar el repositorio', async () => {
    const invalidCursors = ['', '   ', 'cursor con espacios', 'a'.repeat(1025)];

    for (const cursor of invalidCursors) {
      const { service, queries } = createHarness();

      await expect(service.list({ cursor })).rejects.toBeInstanceOf(InvalidPageQuery);
      expect(queries).toHaveLength(0);
    }
  });
});

// === ARCHIVO: api/src/orders/domain/models/OrderPage.ts ===
import { Order } from './Order';

/**
 * Página de órdenes devuelta por el caso de uso de consulta.
 *
 * El cursor es opaco para el cliente: solo debe reenviarse en la petición
 * siguiente. Su ausencia indica que no existen más resultados disponibles.
 */
export interface OrderPage {
  orders: Order[];
  nextCursor?: string;
}

/** Crea una página vacía sin inventar un cursor de continuación. */
export function emptyOrderPage(): OrderPage {
  return { orders: [] };
}

/**
 * Construye una página normalizando la colección y omitiendo cursores vacíos.
 * Se copian las líneas para evitar que quien reciba la página pueda mutar el
 * estado interno de un repositorio o de otra respuesta previamente generada.
 */
export function createOrderPage(
  orders: readonly Order[],
  nextCursor?: string,
): OrderPage {
  const page: OrderPage = {
    orders: orders.map((order) => ({
      ...order,
      items: order.items.map((item) => ({ ...item })),
    })),
  };

  if (typeof nextCursor === 'string' && nextCursor.trim().length > 0) {
    page.nextCursor = nextCursor.trim();
  }

  return page;
}

/** Indica si el cliente dispone de una posición válida para continuar. */
export function hasNextOrderPage(page: OrderPage): boolean {
  return typeof page.nextCursor === 'string' && page.nextCursor.length > 0;
}

/**
 * Validación estructural mínima del resultado antes de cruzar el borde HTTP.
 * No interpreta el cursor: su formato y autenticidad pertenecen a la capa de
 * aplicación y al adaptador que conoce la posición dentro del índice.
 */
export function isOrderPage(value: unknown): value is OrderPage {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as { orders?: unknown; nextCursor?: unknown };
  if (!Array.isArray(candidate.orders)) {
    return false;
  }

  return (
    candidate.nextCursor === undefined ||
    (typeof candidate.nextCursor === 'string' && candidate.nextCursor.trim().length > 0)
  );
}

// === ARCHIVO: api/src/orders/domain/errors/ValidationError.ts ===
/** Mensaje estable para respuestas que no quieran exponer detalles internos. */
export const DEFAULT_VALIDATION_MESSAGE = 'The provided order data is invalid.';

/** Código estable, útil para clientes y para pruebas de contrato. */
export const VALIDATION_ERROR_CODE = 'VALIDATION_ERROR';

function normalizeIssues(issues: readonly string[]): string[] {
  const normalized: string[] = [];

  for (const issue of issues) {
    if (typeof issue !== 'string') {
      continue;
    }
    const message = issue.trim();
    if (message.length > 0 && !normalized.includes(message)) {
      normalized.push(message);
    }
  }

  return normalized;
}

/**
 * Error de dominio para entradas que violan las reglas de una orden.
 *
 * Acepta tanto un mensaje como una colección de problemas para que los casos
 * de uso puedan lanzarlo de forma uniforme. La capa HTTP decide qué parte del
 * detalle es segura de exponer; el núcleo no conoce estados HTTP.
 */
export class ValidationError extends Error {
  public readonly code = VALIDATION_ERROR_CODE;
  public readonly issues: readonly string[];

  constructor(
    messageOrIssues: string | readonly string[] = DEFAULT_VALIDATION_MESSAGE,
    issues: readonly string[] = [],
  ) {
    const message =
      typeof messageOrIssues === 'string'
        ? messageOrIssues
        : DEFAULT_VALIDATION_MESSAGE;

    super(message);

    this.name = 'ValidationError';
    this.issues = normalizeIssues(
      typeof messageOrIssues === 'string' ? issues : messageOrIssues,
    );

    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace?.(this, new.target);
  }

  /** Construye el error a partir de los problemas detectados por validadores. */
  static fromIssues(
    issues: readonly string[],
    message: string = DEFAULT_VALIDATION_MESSAGE,
  ): ValidationError {
    return new ValidationError(message, normalizeIssues(issues));
  }

  /** Indica si el error contiene detalles accionables para el cliente. */
  get hasIssues(): boolean {
    return this.issues.length > 0;
  }

  /** Representación serializable sin stack ni propiedades internas de Error. */
  toJSON(): {
    code: string;
    message: string;
    issues: readonly string[];
  } {
    return {
      code: this.code,
      message: this.message,
      issues: this.issues,
    };
  }
}

// === ARCHIVO: api/src/orders/domain/errors/OrderAlreadyExists.ts ===
/** Código estable para distinguir colisiones sin inspeccionar el mensaje. */
export const ORDER_ALREADY_EXISTS_CODE = 'ORDER_ALREADY_EXISTS';

/**
 * Error de dominio producido cuando una creación intenta reutilizar la
 * identidad de una orden ya persistida.
 *
 * La implementación admite el identificador como argumento habitual y, para
 * adaptadores que necesiten conservar un mensaje propio, una forma explícita
 * de mensaje más identificador. No contiene detalles del SDK ni de DynamoDB.
 */
export class OrderAlreadyExists extends Error {
  public readonly code = ORDER_ALREADY_EXISTS_CODE;
  public readonly orderId?: string;

  constructor(orderIdOrMessage: string, orderId?: string) {
    const hasCustomMessage = orderId !== undefined;
    const resolvedOrderId = hasCustomMessage ? orderId : orderIdOrMessage;
    const normalizedId =
      typeof resolvedOrderId === 'string' ? resolvedOrderId.trim() : '';

    const message = hasCustomMessage
      ? orderIdOrMessage
      : normalizedId.length > 0
        ? `Order ${normalizedId} already exists.`
        : 'The order already exists.';

    super(message);

    this.name = 'OrderAlreadyExists';
    this.orderId = normalizedId.length > 0 ? normalizedId : undefined;

    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace?.(this, new.target);
  }

  /** Construye el error conservando un mensaje contextual del adaptador. */
  static withMessage(message: string, orderId: string): OrderAlreadyExists {
    return new OrderAlreadyExists(message, orderId);
  }

  /** Representación segura para registros y respuestas de error. */
  toJSON(): {
    code: string;
    message: string;
    orderId?: string;
  } {
    const payload: { code: string; message: string; orderId?: string } = {
      code: this.code,
      message: this.message,
    };

    if (this.orderId !== undefined) {
      payload.orderId = this.orderId;
    }

    return payload;
  }
}

// === ARCHIVO: api/src/orders/domain/errors/PersistenceUnavailable.ts ===
/**
 * Error de dominio que oculta fallos tecnicos del SDK de DynamoDB.
 *
 * El adaptador traduce aqui cualquier excepcion del cliente (timeouts,
 * credenciales invalidas, throttling, tabla ausente) para que el nucleo y el
 * borde HTTP trabajen con una sola categoria de fallo: persistencia no
 * disponible. La causa original se conserva unicamente para logs internos.
 */

/** Datos opcionales del fallo; nunca se exponen al cliente HTTP. */
export interface PersistenceUnavailableOptions {
  readonly cause?: unknown;
  readonly operation?: string;
}

export class PersistenceUnavailable extends Error {
  /** Codigo estable para que el manejador HTTP responda 503 de forma uniforme. */
  readonly code = 'PERSISTENCE_UNAVAILABLE' as const;
  /** Operacion que fallaba: create, read, update, delete o list. */
  readonly operation?: string;
  /** Excepcion original del SDK; no debe serializarse hacia el exterior. */
  readonly cause?: unknown;

  constructor(message?: string, options: PersistenceUnavailableOptions = {}) {
    super(message ?? 'Order persistence is temporarily unavailable');
    this.name = 'PersistenceUnavailable';
    this.operation = options.operation;
    this.cause = options.cause;

    // Garantiza instanceof aunque el codigo se transpile a un target antiguo.
    Object.setPrototypeOf(this, new.target.prototype);
    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, PersistenceUnavailable);
    }
  }

  /** Construye el error a partir de una excepcion tecnica del adaptador. */
  static fromCause(cause: unknown, operation?: string): PersistenceUnavailable {
    return new PersistenceUnavailable(undefined, { cause, operation });
  }

  /** True cuando el adaptador adjunto la excepcion original del SDK. */
  hasCause(): boolean {
    return this.cause !== undefined;
  }

  /** Descripcion corta y segura para logs estructurados. */
  describeCause(): string {
    if (this.cause === undefined) {
      return 'no underlying cause';
    }
    if (this.cause instanceof Error) {
      return `${this.cause.name}: ${this.cause.message}`;
    }
    return String(this.cause);
  }

  /** Forma serializable sin filtrar la causa tecnica ni el nombre de la tabla. */
  toJSON(): { name: string; code: string; message: string; operation?: string } {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      ...(this.operation !== undefined ? { operation: this.operation } : {}),
    };
  }
}

// === ARCHIVO: api/src/orders/domain/errors/OrderNotFound.ts ===
/**
 * Error de dominio para lecturas, actualizaciones o borrados de ordenes
 * inexistentes.
 *
 * Evita que el adaptador filtre respuestas crudas de DynamoDB (item vacio o
 * ConditionalCheckFailed) y entrega un unico tipo que el borde HTTP traduce a
 * 404 Not Found sin revelar detalles de la tabla.
 */
export class OrderNotFound extends Error {
  /** Identificador solicitado por el cliente. */
  readonly orderId: string;
  /** Codigo estable para construir respuestas de error consistentes. */
  readonly code = 'ORDER_NOT_FOUND' as const;

  constructor(orderId: string, message?: string) {
    const normalizedId = typeof orderId === 'string' ? orderId.trim() : '';
    const printableId = normalizedId.length > 0 ? normalizedId : '<unknown>';
    super(message ?? `Order ${printableId} was not found`);

    this.name = 'OrderNotFound';
    this.orderId = normalizedId;

    Object.setPrototypeOf(this, new.target.prototype);
    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, OrderNotFound);
    }
  }

  /** Atajo legible para los casos de uso que ya validaron el identificador. */
  static forId(orderId: string): OrderNotFound {
    return new OrderNotFound(orderId);
  }

  /** Indica si el identificador recibido tenia contenido util. */
  hasOrderId(): boolean {
    return this.orderId.length > 0;
  }

  /** Representacion segura para logs y cuerpos de error controlados. */
  toJSON(): { name: string; code: string; message: string; orderId: string } {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      orderId: this.orderId,
    };
  }
}

// === ARCHIVO: api/src/orders/domain/errors/InvalidOrderTransition.ts ===
/**
 * Error de dominio para transiciones de estado no permitidas.
 *
 * El ciclo de vida valido es PENDING -> CONFIRMED/CANCELLED y
 * CONFIRMED -> COMPLETED/CANCELLED; COMPLETED y CANCELLED son terminales.
 * El caso de uso lanza este error antes de persistir para no dejar la orden
 * en un estado inconsistente ni incrementar su version.
 */
export class InvalidOrderTransition extends Error {
  /** Codigo estable para que el borde HTTP responda 409 Conflict. */
  readonly code = 'INVALID_ORDER_TRANSITION' as const;
  /** Estado persistido en el momento de intentar el cambio. */
  readonly currentStatus: string;
  /** Estado que el cliente intento asignar. */
  readonly requestedStatus: string;
  /** Orden afectada, cuando el caso de uso la tiene disponible. */
  readonly orderId?: string;

  constructor(currentStatus: string, requestedStatus: string, orderId?: string, message?: string) {
    const from = normalizeStatus(currentStatus);
    const to = normalizeStatus(requestedStatus);
    const normalizedOrderId = orderId !== undefined ? orderId.trim() : '';

    super(message ?? buildTransitionMessage(from, to, normalizedOrderId));

    this.name = 'InvalidOrderTransition';
    this.currentStatus = from;
    this.requestedStatus = to;
    this.orderId = normalizedOrderId.length > 0 ? normalizedOrderId : undefined;

    Object.setPrototypeOf(this, new.target.prototype);
    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, InvalidOrderTransition);
    }
  }

  /** Atajo explicito para los casos de uso que conocen el agregado completo. */
  static forOrder(orderId: string, currentStatus: string, requestedStatus: string): InvalidOrderTransition {
    return new InvalidOrderTransition(currentStatus, requestedStatus, orderId);
  }

  /** Alias semantico para consumidores que prefieren from/to. */
  get from(): string {
    return this.currentStatus;
  }

  get to(): string {
    return this.requestedStatus;
  }

  /** Conservar el mismo estado es valido por diseno; aqui nunca deberia ocurrir. */
  isNoOp(): boolean {
    return this.currentStatus === this.requestedStatus;
  }

  /** Forma serializable sin exponer reglas internas de persistencia. */
  toJSON(): {
    name: string;
    code: string;
    message: string;
    currentStatus: string;
    requestedStatus: string;
    orderId?: string;
  } {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      currentStatus: this.currentStatus,
      requestedStatus: this.requestedStatus,
      ...(this.orderId !== undefined ? { orderId: this.orderId } : {}),
    };
  }
}

function normalizeStatus(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function buildTransitionMessage(currentStatus: string, requestedStatus: string, orderId: string): string {
  const target = orderId.length > 0 ? ` for order ${orderId}` : '';
  const from = currentStatus.length > 0 ? currentStatus : '<unknown>';
  const to = requestedStatus.length > 0 ? requestedStatus : '<unknown>';
  return `Cannot transition order${target} from ${from} to ${to}`;
}

// === ARCHIVO: api/src/orders/domain/errors/OrderWriteConflict.ts ===
/**
 * Conflicto de concurrencia al persistir una orden.
 *
 * El adaptador lo emite cuando la condicion de existencia o de version de
 * DynamoDB no se cumple. El borde HTTP lo traduce a una respuesta 409 para
 * que el cliente vuelva a leer la orden antes de reintentar la escritura.
 */
export class OrderWriteConflict extends Error {
  readonly code = 'ORDER_WRITE_CONFLICT';
  readonly statusCode = 409;
  readonly status = 409;
  readonly orderId?: string;
  readonly expectedVersion?: number;

  constructor(...context: unknown[]) {
    const details = readConflictContext(context);
    super(buildConflictMessage(details));

    this.name = 'OrderWriteConflict';
    Object.setPrototypeOf(this, new.target.prototype);
    this.orderId = details.orderId;
    this.expectedVersion = details.expectedVersion;

    if (details.cause !== undefined) {
      this.cause = details.cause;
    }
  }
}

interface ConflictContext {
  readonly orderId?: string;
  readonly expectedVersion?: number;
  readonly message?: string;
  readonly cause?: unknown;
}

function readConflictContext(context: readonly unknown[]): ConflictContext {
  let orderId: string | undefined;
  let expectedVersion: number | undefined;
  let message: string | undefined;
  let cause: unknown;

  const consumeString = (value: string): void => {
    const normalized = value.trim();
    if (normalized.length === 0) {
      return;
    }

    const looksLikeMessage =
      /\s/.test(normalized) || /conflict|version|concurr|modified/i.test(normalized);

    if (looksLikeMessage && message === undefined) {
      message = normalized;
      return;
    }
    if (orderId === undefined) {
      orderId = normalized;
      return;
    }
    if (message === undefined) {
      message = normalized;
    }
  };

  for (const entry of context) {
    if (typeof entry === 'string') {
      consumeString(entry);
      continue;
    }

    if (typeof entry === 'number' && Number.isFinite(entry)) {
      if (expectedVersion === undefined) {
        expectedVersion = entry;
      }
      continue;
    }

    if (entry instanceof Error) {
      cause = entry;
      if (message === undefined && entry.message.trim().length > 0) {
        message = entry.message;
      }
      continue;
    }

    if (isRecord(entry)) {
      if (typeof entry.orderId === 'string' && entry.orderId.trim().length > 0) {
        orderId = entry.orderId.trim();
      }
      if (
        typeof entry.expectedVersion === 'number' &&
        Number.isFinite(entry.expectedVersion)
      ) {
        expectedVersion = entry.expectedVersion;
      }
      if (typeof entry.message === 'string' && entry.message.trim().length > 0) {
        message = entry.message.trim();
      }
      if (entry.cause !== undefined) {
        cause = entry.cause;
      }
    }
  }

  return { orderId, expectedVersion, message, cause };
}

function buildConflictMessage(context: ConflictContext): string {
  if (context.message !== undefined) {
    return context.message;
  }

  if (context.orderId !== undefined && context.expectedVersion !== undefined) {
    return (
      `Order "${context.orderId}" could not be written because expected version ` +
      `${context.expectedVersion} no longer matches the stored version.`
    );
  }

  if (context.orderId !== undefined) {
    return `Order "${context.orderId}" could not be written because it was modified concurrently.`;
  }

  return 'The order could not be written because it was modified concurrently.';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// === ARCHIVO: api/src/orders/domain/errors/InvalidPageQuery.ts ===
/**
 * Error de una consulta de paginacion invalida.
 *
 * Se usa para rechazar tamanos de pagina fuera de rango y cursores que no
 * respetan el formato opaco. El borde HTTP lo presenta como un 400 sin
 * exponer detalles internos del indice.
 */
export class InvalidPageQuery extends Error {
  readonly code = 'INVALID_PAGE_QUERY';
  readonly statusCode = 400;
  readonly status = 400;
  readonly issues: readonly string[];
  readonly field?: string;

  constructor(...context: unknown[]) {
    const details = readPageQueryContext(context);
    super(buildPageQueryMessage(details));

    this.name = 'InvalidPageQuery';
    Object.setPrototypeOf(this, new.target.prototype);
    this.issues = details.issues;
    this.field = details.field;

    if (details.cause !== undefined) {
      this.cause = details.cause;
    }
  }
}

interface PageQueryErrorContext {
  readonly message?: string;
  readonly issues: readonly string[];
  readonly field?: string;
  readonly cause?: unknown;
}

function readPageQueryContext(context: readonly unknown[]): PageQueryErrorContext {
  const textParts: string[] = [];
  const issues: string[] = [];
  let field: string | undefined;
  let cause: unknown;

  for (const entry of context) {
    if (typeof entry === 'string') {
      const normalized = entry.trim();
      if (normalized.length > 0) {
        textParts.push(normalized);
      }
      continue;
    }

    if (typeof entry === 'number' && Number.isFinite(entry)) {
      textParts.push(String(entry));
      continue;
    }

    if (Array.isArray(entry)) {
      for (const item of entry) {
        if (typeof item === 'string' && item.trim().length > 0) {
          issues.push(item.trim());
        }
      }
      continue;
    }

    if (entry instanceof Error) {
      cause = entry;
      if (entry.message.trim().length > 0) {
        issues.push(entry.message.trim());
      }
      continue;
    }

    if (isRecord(entry)) {
      if (typeof entry.field === 'string' && entry.field.trim().length > 0) {
        field = entry.field.trim();
      }
      if (typeof entry.message === 'string' && entry.message.trim().length > 0) {
        textParts.push(entry.message.trim());
      }
      if (Array.isArray(entry.issues)) {
        for (const item of entry.issues) {
          if (typeof item === 'string' && item.trim().length > 0) {
            issues.push(item.trim());
          }
        }
      }
      if (entry.cause !== undefined) {
        cause = entry.cause;
      }
    }
  }

  let message: string | undefined;
  if (textParts.length > 0) {
    message = textParts.join(': ');
  }
  if (message === undefined && issues.length > 0) {
    message = issues.join('; ');
  }
  if (field === undefined) {
    const candidate = textParts.find((part) => /^(limit|cursor|query|page)$/i.test(part));
    if (candidate !== undefined) {
      field = candidate;
    }
  }

  return { message, issues, field, cause };
}

function buildPageQueryMessage(context: PageQueryErrorContext): string {
  if (context.message !== undefined) {
    return context.message;
  }
  return 'The page query is invalid: limit must be between 1 and 100 and cursor must be a valid opaque token.';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// === ARCHIVO: api/src/orders/ports/IdGenerator.ts ===
/**
 * Puerto de generacion de identificadores del nucleo.
 *
 * Los casos de uso dependen de este contrato en lugar de importar una
 * libreria concreta de UUID. El adaptador de infraestructura puede usar el
 * generador de la plataforma, una secuencia o un doble determinista en las
 * pruebas sin modificar las reglas de negocio.
 */
export interface IdGenerator {
  /**
   * Devuelve un identificador unico y no vacio para una nueva orden.
   * La implementacion no debe depender del estado de la orden.
   */
  generate(): string;
}

/** Alias semantico para adaptadores que nombran el rol como puerto de salida. */
export type IdGeneratorPort = IdGenerator;

// === ARCHIVO: api/src/orders/ports/Clock.ts ===
/**
 * Representaciones de tiempo admitidas por el puerto.
 *
 * El nucleo normaliza la lectura a una marca ISO-8601 antes de incorporarla a
 * una orden. Mantener esa conversion fuera del puerto permite que los dobles de
 * prueba expresen el instante de la forma mas clara para cada escenario.
 */
export type ClockReading = Date | string | number;

/**
 * Puerto de salida para consultar el instante actual.
 *
 * Los casos de uso dependen de esta abstraccion en lugar de invocar
 * directamente new Date() o Date.now(). De ese modo createdAt y updatedAt
 * pueden fijarse en pruebas, y las verificaciones de concurrencia y del ciclo
 * de vida no dependen del reloj real del proceso.
 */
export interface Clock {
  /** Devuelve el instante actual en una representacion normalizable. */
  now(): ClockReading;
}

// === ARCHIVO: api/src/orders/ports/OrderCreationRepository.ts ===
import type { Order } from '../domain/models/Order';

/**
 * Puerto de persistencia para la creacion de ordenes.
 *
 * El contrato recibe una Order ya validada y con sus invariantes asignados:
 * identificador, total, estado inicial, version y marcas de tiempo. La
 * implementacion concreta decide como traducirla a su modelo de almacenamiento
 * sin filtrar ese detalle hacia el nucleo.
 *
 * Una escritura que no pueda completarse debe rechazar la promesa con el error
 * de dominio correspondiente; nunca debe informar exito de forma silenciosa.
 */
export interface OrderCreationRepository {
  /**
   * Persiste una orden nueva de manera atomica.
   *
   * La implementacion debe impedir que una orden existente sea reemplazada por
   * otra con el mismo identificador y debe preservar la Order recibida como
   * unica fuente de los datos escritos.
   */
  save(order: Order): Promise<void>;
}

// === ARCHIVO: api/src/orders/ports/OrderEditRepository.ts ===
import type { Order } from '../domain/models/Order';

/**
 * Puerto de lectura y escritura para los casos de uso de edicion.
 *
 * Separa la recuperacion del agregado de su persistencia para que el nucleo
 * pueda validar transiciones y concurrencia antes de solicitar una escritura.
 * Ningun metodo expone items, claves ni expresiones propias de DynamoDB.
 */
export interface OrderEditRepository {
  /**
   * Recupera la orden con el identificador indicado.
   *
   * Devuelve null cuando no existe; el caso de uso traduce esa ausencia al
   * error de dominio que el borde HTTP convierte en una respuesta 404.
   */
  findById(id: string): Promise<Order | null>;

  /**
   * Persiste una orden previamente validada y versionada.
   *
   * La escritura debe ser condicional: si la orden desaparecio o su version
   * cambio desde la lectura, la promesa debe rechazarse con el conflicto de
   * dominio en lugar de sobrescribir modificaciones ajenas.
   */
  update(order: Order): Promise<void>;
}

// === ARCHIVO: api/src/orders/ports/OrderDeletionRepository.ts ===
/**
 * Puerto de salida para eliminar ordenes.
 *
 * El caso de uso depende de esta abstraccion y nunca de DynamoDB: asi la
 * politica de borrado (validar el identificador y propagar la ausencia) se
 * puede probar sin AWS. La implementacion concreta vive en el adaptador de
 * infraestructura y es la unica que conoce la condicion attribute_exists(PK).
 */
export interface OrderDeletionRepository {
  /**
   * Elimina la orden indicada.
   *
   * Debe lanzar OrderNotFound cuando el identificador no existe y
   * PersistenceUnavailable cuando el almacenamiento no responde. Nunca debe
   * convertir una falla en un exito silencioso: el caso de uso propaga esos
   * errores tal cual hacia el borde HTTP.
   */
  delete(id: string): Promise<void>;
}

// === ARCHIVO: api/src/orders/ports/OrderPageRepository.ts ===
import { OrderPage } from '../domain/models/OrderPage';
import { PageQuery } from '../domain/models/PageQuery';

/**
 * Puerto de salida para el listado paginado de ordenes.
 *
 * El nucleo entrega una consulta ya validada y acotada (limite entre 1 y 100
 * y cursor opaco con sintaxis comprobada). La implementacion debe respetar
 * ese contrato usando exclusivamente una operacion Query sobre el indice de
 * ordenes; el puerto no expone ninguna operacion tipo Scan ni lecturas
 * completas de respaldo, de modo que una implementacion que las use rompa la
 * frontera en lugar de pasar desapercibida.
 */
export interface OrderPageRepository {
  /**
   * Devuelve una pagina estable de ordenes y, cuando hay mas resultados, el
   * cursor opaco para continuar desde la posicion exacta. Si no hay pagina
   * siguiente, nextCursor debe omitirse.
   */
  list(query: PageQuery): Promise<OrderPage>;
}

// === ARCHIVO: api/src/orders/adapters/dynamodb/DynamoDbDocumentClient.ts ===
// src/orders/adapters/dynamodb/DynamoDbDocumentClient.ts
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import type { DynamoDBClientConfig } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient as AwsDynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { getEnv } from '../../../config/env';
import type { AppEnv } from '../../../config/env';

/** Tipo publico del cliente documental que consumen los adaptadores y la composicion. */
export type DynamoDBDocumentClient = AwsDynamoDBDocumentClient;

/** Region por defecto para desarrollo local; en despliegue manda el entorno. */
const DEFAULT_AWS_REGION = 'us-east-1';

export interface DynamoDbCredentials {
  readonly accessKeyId: string;
  readonly secretAccessKey: string;
  readonly sessionToken?: string;
}

export interface DynamoDbClientOverrides {
  readonly region?: string;
  readonly endpoint?: string;
  readonly credentials?: DynamoDbCredentials;
}

function nonBlank(value: string | undefined): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

/**
 * Lee la configuracion validada del entorno sin lanzar. Si algo falla, el
 * cliente se construye con los valores locales y el problema aparece al
 * primer uso real, nunca durante el arranque del proceso.
 */
function readAppEnv(): Partial<AppEnv> {
  try {
    return getEnv();
  } catch {
    return {};
  }
}

function resolveRegion(overrides: DynamoDbClientOverrides, env: Partial<AppEnv>): string {
  return (
    nonBlank(overrides.region) ??
    nonBlank(env.awsRegion) ??
    nonBlank(process.env.AWS_REGION) ??
    nonBlank(process.env.AWS_DEFAULT_REGION) ??
    DEFAULT_AWS_REGION
  );
}

function resolveEndpoint(
  overrides: DynamoDbClientOverrides,
  env: Partial<AppEnv>,
): string | undefined {
  return (
    nonBlank(overrides.endpoint) ??
    nonBlank(env.dynamoDbEndpoint) ??
    nonBlank(process.env.DYNAMODB_ENDPOINT)
  );
}

/**
 * Las credenciales se leen del entorno de ejecucion. Si no hay un par
 * explicito se omite la propiedad para que el SDK use su cadena por defecto
 * (variables de entorno, perfil compartido o rol de la tarea).
 */
function resolveCredentials(overrides: DynamoDbClientOverrides): DynamoDbCredentials | undefined {
  if (overrides.credentials !== undefined) {
    return overrides.credentials;
  }

  const accessKeyId = nonBlank(process.env.AWS_ACCESS_KEY_ID);
  const secretAccessKey = nonBlank(process.env.AWS_SECRET_ACCESS_KEY);
  if (accessKeyId === undefined || secretAccessKey === undefined) {
    return undefined;
  }

  const sessionToken = nonBlank(process.env.AWS_SESSION_TOKEN);
  return sessionToken === undefined
    ? { accessKeyId, secretAccessKey }
    : { accessKeyId, secretAccessKey, sessionToken };
}

/**
 * Construye el cliente documental que consumen los adaptadores.
 *
 * Es una operacion puramente local: no abre conexiones, no crea tablas y no
 * lanza por la ausencia de variables. El endpoint solo se agrega cuando esta
 * definido, lo que permite apuntar a DynamoDB Local en desarrollo y a AWS
 * real en los demas ambientes.
 */
export function createDynamoDbDocumentClient(
  overrides: DynamoDbClientOverrides = {},
): AwsDynamoDBDocumentClient {
  const env = readAppEnv();
  const config: DynamoDBClientConfig = {
    region: resolveRegion(overrides, env),
  };

  const endpoint = resolveEndpoint(overrides, env);
  if (endpoint !== undefined) {
    config.endpoint = endpoint;
  }

  const credentials = resolveCredentials(overrides);
  if (credentials !== undefined) {
    config.credentials = { ...credentials };
  }

  const lowLevelClient = new DynamoDBClient(config);

  return AwsDynamoDBDocumentClient.from(lowLevelClient, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertClassInstanceToMap: false,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

/** Alias semantico para composiciones que nombran la construccion como build. */
export const buildDynamoDbDocumentClient = createDynamoDbDocumentClient;

let sharedDocumentClient: AwsDynamoDBDocumentClient | undefined;

/**
 * Cliente compartido de proceso. Se crea de forma perezosa para que importar
 * este modulo nunca tenga efectos de red ni dependa del orden de arranque.
 */
export function getDynamoDbDocumentClient(): AwsDynamoDBDocumentClient {
  if (sharedDocumentClient === undefined) {
    sharedDocumentClient = createDynamoDbDocumentClient();
  }
  return sharedDocumentClient;
}

/** Libera sockets y limpia el singleton; util en pruebas y apagado ordenado. */
export function resetDynamoDbDocumentClient(): void {
  if (sharedDocumentClient !== undefined) {
    sharedDocumentClient.destroy();
    sharedDocumentClient = undefined;
  }
}

export default createDynamoDbDocumentClient;

// === ARCHIVO: api/src/orders/adapters/identity/UuidIdGenerator.ts ===
import { randomUUID } from 'node:crypto';
import { IdGenerator } from '../../ports/IdGenerator';

/**
 * Adaptador de salida que implementa el puerto IdGenerator con el generador
 * criptografico de Node.js.
 *
 * El dominio depende del puerto, no de la funcion concreta: por eso la fuente
 * de aleatoriedad se puede sustituir en pruebas sin tocar los casos de uso.
 * El valor entregado siempre es un UUID version 4 en minusculas, apto para
 * componer claves como ORDER#<id> sin caracteres problematicos.
 */

const UUID_V4_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export class UuidIdGenerator implements IdGenerator {
  private readonly randomUuid: () => string;

  constructor(randomUuid: () => string = randomUUID) {
    this.randomUuid = randomUuid;
  }

  generate(): string {
    const value = this.randomUuid();

    if (typeof value !== 'string' || !UUID_V4_PATTERN.test(value)) {
      throw new Error('UuidIdGenerator produced an invalid UUID v4 value');
    }

    return value.toLowerCase();
  }
}

/** Valida de forma local un identificador antes de usarlo como clave. */
export function isGeneratedUuid(value: string): boolean {
  return typeof value === 'string' && UUID_V4_PATTERN.test(value);
}

// === ARCHIVO: api/src/orders/adapters/time/SystemClock.ts ===
import { Clock } from '../../ports/Clock';

/**
 * Adaptador de salida que implementa el puerto Clock con la hora UTC del
 * sistema.
 *
 * JavaScript representa un Date como un instante absoluto; al convertirlo con
 * toISOString se obtiene la representacion UTC estable que el dominio guarda en
 * createdAt y updatedAt. Aislar esta lectura permite que los casos de uso sean
 * deterministas en pruebas: basta con sustituir el reloj por un doble fijo.
 */

export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }

  /** Devuelve el instante actual formateado como ISO-8601 en UTC. */
  nowUtcIso(): string {
    return this.now().toISOString();
  }
}

/** Convierte una fecha al formato ISO-8601 usado por los bordes del sistema. */
export function toUtcIsoString(value: Date): string {
  if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
    throw new TypeError('SystemClock requires a valid Date to format as UTC');
  }
  return value.toISOString();
}

// === ARCHIVO: api/src/orders/adapters/dynamodb/DynamoOrderDeleter.ts ===
import { DeleteCommand } from '@aws-sdk/lib-dynamodb';

import { OrderNotFound } from '../../domain/errors/OrderNotFound';
import { PersistenceUnavailable } from '../../domain/errors/PersistenceUnavailable';
import { OrderDeletionRepository } from '../../ports/OrderDeletionRepository';
import { DynamoDBDocumentClient } from './DynamoDbDocumentClient';

const ORDER_KEY_PREFIX = 'ORDER#';
const CONDITIONAL_FAILURE_PATTERN = /conditional[\s_-]*check[\s_-]*failed/i;

interface DocumentClientPort {
  send(command: DeleteCommand): Promise<unknown>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * DynamoDB puede reportar el fallo condicional como name, code o __type,
 * dependiendo de si el error viene del SDK o de un doble de pruebas.
 */
function isConditionalCheckFailed(error: unknown): boolean {
  if (typeof error === 'string') {
    return CONDITIONAL_FAILURE_PATTERN.test(error);
  }

  if (!isRecord(error)) {
    return false;
  }

  const candidates = [error.name, error.code, error.__type, error.message];
  return candidates.some(
    (candidate) =>
      typeof candidate === 'string' && CONDITIONAL_FAILURE_PATTERN.test(candidate),
  );
}

function describeError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'Unknown DynamoDB error';
}

/**
 * Adaptador de borrado condicional de ordenes.
 *
 * La condicion attribute_exists(PK) hace atomica la distincion entre una
 * orden existente y una inexistente: si otra operacion la elimino antes,
 * DynamoDB rechaza el DeleteItem y el adaptador lo traduce a OrderNotFound.
 */
export class DynamoOrderDeleter implements OrderDeletionRepository {
  private readonly client: DocumentClientPort;
  private readonly tableName: string;

  constructor(client: DynamoDBDocumentClient, tableName: string) {
    this.client = client;
    this.tableName = tableName;
  }

  async delete(id: string): Promise<void> {
    try {
      const key = this.orderKey(id);
      const command = new DeleteCommand({
        TableName: this.tableName,
        Key: {
          PK: key,
          SK: key,
        },
        ConditionExpression: 'attribute_exists(PK)',
      });

      await this.client.send(command);
    } catch (error: unknown) {
      if (isConditionalCheckFailed(error)) {
        throw new OrderNotFound(id);
      }

      const detail = describeError(error);
      throw new PersistenceUnavailable(
        `DynamoDB could not delete order ${id}: ${detail}`,
        { cause: error, operation: 'delete' },
      );
    }
  }

  private orderKey(id: string): string {
    return `${ORDER_KEY_PREFIX}${id}`;
  }
}

// === ARCHIVO: api/src/orders/adapters/dynamodb/DynamoOrderPageRepository.ts ===
import { QueryCommand, QueryCommandInput } from '@aws-sdk/lib-dynamodb';
import { Order } from '../../domain/models/Order';
import {
  OrderItem,
  normalizeOrderItem,
  roundMoney,
  validateOrderItem,
} from '../../domain/models/OrderItem';
import { OrderPage } from '../../domain/models/OrderPage';
import {
  PageQuery,
  decodePageCursor,
  encodePageCursor,
  normalizePageQuery,
} from '../../domain/models/PageQuery';
import { InvalidPageQuery } from '../../domain/errors/InvalidPageQuery';
import { PersistenceUnavailable } from '../../domain/errors/PersistenceUnavailable';
import { OrderPageRepository } from '../../ports/OrderPageRepository';
import { DynamoDBDocumentClient } from './DynamoDbDocumentClient';

const ORDERS_INDEX_NAME = 'GSI1';
const ORDERS_PARTITION_KEY = 'ORDERS';
const ORDER_KEY_PREFIX = 'ORDER#';

// Se proyectan solo los atributos del agregado. Los nombres viajan con alias
// porque "status" e "items" son palabras reservadas de DynamoDB.
const PROJECTION_EXPRESSION =
  '#id, #customerId, #items, #total, #status, #version, #createdAt, #updatedAt';

const PROJECTION_ATTRIBUTE_NAMES: Readonly<Record<string, string>> = {
  '#id': 'id',
  '#customerId': 'customerId',
  '#items': 'items',
  '#total': 'total',
  '#status': 'status',
  '#version': 'version',
  '#createdAt': 'createdAt',
  '#updatedAt': 'updatedAt',
};

/**
 * Puerto minimo que necesita este adaptador del cliente documental.
 * Se tipa localmente para no acoplar el listado a la forma concreta del
 * wrapper compartido ni a los comandos de otros casos de uso.
 */
interface DocumentClientPort {
  send(command: QueryCommand): Promise<unknown>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Adaptador de lectura paginada sobre GSI1.
 *
 * Nunca ejecuta Scan: la unica operacion es Query sobre la particion ORDERS,
 * ordenada por GSI1SK (createdAt#id). El LastEvaluatedKey de DynamoDB se
 * traduce a un cursor base64url opaco para que el cliente no conozca claves.
 */
export class DynamoOrderPageRepository implements OrderPageRepository {
  private readonly client: DocumentClientPort;
  private readonly tableName: string;

  constructor(client: DynamoDBDocumentClient, tableName: string) {
    this.client = client as unknown as DocumentClientPort;
    this.tableName = typeof tableName === 'string' ? tableName.trim() : '';
  }

  async list(query: PageQuery = {}): Promise<OrderPage> {
    const normalized = normalizePageQuery(query);
    const tableName = this.requireTableName();
    const input = this.buildQueryInput(tableName, normalized.limit, normalized.cursor);

    let output: unknown;
    try {
      output = await this.client.send(new QueryCommand(input));
    } catch {
      throw new PersistenceUnavailable(
        'The orders listing could not be completed. Please retry later.',
      );
    }

    return this.toOrderPage(output);
  }

  private requireTableName(): string {
    // La configuracion se valida en el primer uso, no al arrancar el proceso.
    if (this.tableName.length === 0) {
      throw new PersistenceUnavailable('The orders table name is not configured.');
    }
    return this.tableName;
  }

  private buildQueryInput(
    tableName: string,
    limit: number,
    cursor: string | undefined,
  ): QueryCommandInput {
    const input: QueryCommandInput = {
      TableName: tableName,
      IndexName: ORDERS_INDEX_NAME,
      KeyConditionExpression: '#gsi1pk = :ordersPartition',
      ProjectionExpression: PROJECTION_EXPRESSION,
      ExpressionAttributeNames: {
        '#gsi1pk': 'GSI1PK',
        ...PROJECTION_ATTRIBUTE_NAMES,
      },
      ExpressionAttributeValues: {
        ':ordersPartition': ORDERS_PARTITION_KEY,
      },
      Limit: limit,
      ScanIndexForward: false,
    };

    if (cursor !== undefined) {
      input.ExclusiveStartKey = this.toExclusiveStartKey(cursor);
    }

    return input;
  }

  private toExclusiveStartKey(cursor: string): Record<string, string> {
    const position = decodePageCursor(cursor);
    if (position === undefined) {
      throw new InvalidPageQuery('The provided cursor is invalid or has expired.');
    }

    // En un indice global la clave de continuacion incluye tanto las claves
    // del indice como las de la tabla base.
    return {
      PK: `${ORDER_KEY_PREFIX}${position.id}`,
      SK: `${ORDER_KEY_PREFIX}${position.id}`,
      GSI1PK: ORDERS_PARTITION_KEY,
      GSI1SK: `${position.createdAt}#${position.id}`,
    };
  }

  private toOrderPage(output: unknown): OrderPage {
    const record = isRecord(output) ? output : undefined;
    const rawItems = record !== undefined && Array.isArray(record.Items) ? record.Items : [];

    const orders: Order[] = [];
    for (const rawItem of rawItems) {
      const order = this.toOrder(rawItem);
      if (order !== undefined) {
        orders.push(order);
      }
    }

    const page: OrderPage = { orders };
    const nextCursor = this.toNextCursor(record?.LastEvaluatedKey);
    if (nextCursor !== undefined) {
      page.nextCursor = nextCursor;
    }
    return page;
  }

  private toNextCursor(rawKey: unknown): string | undefined {
    if (rawKey === undefined) {
      return undefined;
    }
    if (!isRecord(rawKey)) {
      throw new PersistenceUnavailable('The persistence layer returned an invalid page key.');
    }

    const partition = rawKey.GSI1PK;
    if (partition !== undefined && partition !== ORDERS_PARTITION_KEY) {
      throw new PersistenceUnavailable('The persistence layer returned an unexpected page key.');
    }

    const sortKey = rawKey.GSI1SK;
    if (typeof sortKey !== 'string') {
      throw new PersistenceUnavailable('The persistence layer returned an incomplete page key.');
    }

    // GSI1SK = <createdAt>#<id>. El ISO-8601 no contiene '#', por lo que el
    // primer separador delimita ambos componentes con seguridad.
    const separatorIndex = sortKey.indexOf('#');
    if (separatorIndex <= 0 || separatorIndex === sortKey.length - 1) {
      throw new PersistenceUnavailable('The persistence layer returned a malformed page key.');
    }

    const createdAt = sortKey.slice(0, separatorIndex);
    const id = sortKey.slice(separatorIndex + 1);
    if (id.trim().length === 0 || Number.isNaN(Date.parse(createdAt))) {
      throw new PersistenceUnavailable('The persistence layer returned a malformed page key.');
    }

    return encodePageCursor({ createdAt, id });
  }

  private toOrder(value: unknown): Order | undefined {
    if (!isRecord(value)) {
      return undefined;
    }

    const { id, customerId, items, total, status, version, createdAt, updatedAt } = value;

    if (typeof id !== 'string' || id.trim().length === 0) {
      return undefined;
    }
    if (typeof customerId !== 'string' || customerId.trim().length === 0) {
      return undefined;
    }
    if (!Array.isArray(items) || items.length === 0) {
      return undefined;
    }

    const mappedItems: OrderItem[] = [];
    for (const rawItem of items) {
      if (validateOrderItem(rawItem).length > 0) {
        return undefined;
      }
      mappedItems.push(normalizeOrderItem(rawItem as OrderItem));
    }

    if (typeof total !== 'number' || !Number.isFinite(total) || total < 0) {
      return undefined;
    }
    if (typeof status !== 'string' || status.trim().length === 0) {
      return undefined;
    }
    if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) {
      return undefined;
    }
    if (typeof createdAt !== 'string' || Number.isNaN(Date.parse(createdAt))) {
      return undefined;
    }
    if (typeof updatedAt !== 'string' || Number.isNaN(Date.parse(updatedAt))) {
      return undefined;
    }

    // Se construye el modelo explicitamente para no exponer atributos de
    // infraestructura que pudieran colarse en la proyeccion.
    return {
      id,
      customerId,
      items: mappedItems,
      total: roundMoney(total),
      status,
      version,
      createdAt,
      updatedAt,
    };
  }
}

export default DynamoOrderPageRepository;

// === ARCHIVO: api/src/orders/http/OrdersController.ts ===
import type { NextFunction, Request, Response } from 'express';
import { OrderCreator } from '../core/OrderCreator';
import { OrderEditor } from '../core/OrderEditor';
import { OrderDeleter } from '../core/OrderDeleter';
import { OrderPageService } from '../core/OrderPageService';
import type { Order } from '../domain/models/Order';
import { parseCreateOrderInput } from '../domain/models/CreateOrderInput';
import { parseUpdateOrderInput } from '../domain/models/UpdateOrderInput';
import { validatePageQuery, type PageQuery } from '../domain/models/PageQuery';
import type { OrderPage } from '../domain/models/OrderPage';
import { ValidationError } from '../domain/errors/ValidationError';
import { InvalidPageQuery } from '../domain/errors/InvalidPageQuery';

const SERVICE_NAME = 'orders-service';
const ORDER_ID_MAX_LENGTH = 256;

interface DeleteOrderResult {
  id: string;
  deleted: boolean;
}

interface HealthStatus {
  status: string;
  service: string;
}

/**
 * Borde HTTP del CRUD de ordenes.
 *
 * No contiene reglas de negocio ni conoce DynamoDB: traduce la peticion al
 * contrato de cada caso de uso, delega en el nucleo y serializa la respuesta.
 * Los errores se delegan al middleware errorHandler para centralizar el mapeo
 * de estado HTTP en un solo lugar.
 */
export class OrdersController {
  constructor(
    private readonly orderCreator: OrderCreator,
    private readonly orderEditor: OrderEditor,
    private readonly orderDeleter: OrderDeleter,
    private readonly orderPageService: OrderPageService,
  ) {}

  async createOrder(request: Request, response: Response, next?: NextFunction): Promise<void> {
    await this.execute(next, async () => {
      const parsed = parseCreateOrderInput(request.body);
      if (!parsed.ok) {
        throw new ValidationError(parsed.issues);
      }

      const order: Order = await this.orderCreator.create(parsed.value);
      response.status(201).json(order);
    });
  }

  async listOrders(request: Request, response: Response, next?: NextFunction): Promise<void> {
    await this.execute(next, async () => {
      const query = this.readPageQuery(request);
      const page: OrderPage = await this.orderPageService.list(query);
      response.status(200).json(page);
    });
  }

  async getOrder(request: Request, response: Response, next?: NextFunction): Promise<void> {
    await this.execute(next, async () => {
      const id = this.readOrderId(request.params?.id);
      const order: Order = await this.orderEditor.getById(id);
      response.status(200).json(order);
    });
  }

  async updateOrder(request: Request, response: Response, next?: NextFunction): Promise<void> {
    await this.execute(next, async () => {
      const id = this.readOrderId(request.params?.id);
      const parsed = parseUpdateOrderInput(request.body);
      if (!parsed.ok) {
        throw new ValidationError(parsed.issues);
      }

      const order: Order = await this.orderEditor.update(id, parsed.value);
      response.status(200).json(order);
    });
  }

  async deleteOrder(request: Request, response: Response, next?: NextFunction): Promise<void> {
    await this.execute(next, async () => {
      const id = this.readOrderId(request.params?.id);
      await this.orderDeleter.delete(id);
      const result: DeleteOrderResult = { id, deleted: true };
      response.status(200).json(result);
    });
  }

  health(_request: Request, response: Response): void {
    const body: HealthStatus = { status: 'ok', service: SERVICE_NAME };
    response.status(200).json(body);
  }

  private async execute(
    next: NextFunction | undefined,
    action: () => Promise<void>,
  ): Promise<void> {
    try {
      await action();
    } catch (error) {
      if (typeof next === 'function') {
        next(error);
        return;
      }
      throw error;
    }
  }

  private readOrderId(rawValue: unknown): string {
    const id = this.firstQueryValue(rawValue) ?? '';
    if (id.length === 0) {
      throw new ValidationError(['id must be a non-empty string']);
    }
    if (id.length > ORDER_ID_MAX_LENGTH) {
      throw new ValidationError([`id must not exceed ${ORDER_ID_MAX_LENGTH} characters`]);
    }
    return id;
  }

  private readPageQuery(request: Request): PageQuery {
    const rawLimit = this.firstQueryValue(request.query?.limit);
    const rawCursor = this.firstQueryValue(request.query?.cursor);
    const issues: string[] = [];

    let limit: number | undefined;
    if (rawLimit !== undefined) {
      const normalized = rawLimit.trim();
      if (!/^\d+$/.test(normalized)) {
        issues.push('limit must be an integer between 1 and 100');
      } else {
        const parsed = Number(normalized);
        if (!Number.isInteger(parsed) || parsed < 1 || parsed > 100) {
          issues.push('limit must be an integer between 1 and 100');
        } else {
          limit = parsed;
        }
      }
    }

    const query: PageQuery = {};
    if (limit !== undefined) {
      query.limit = limit;
    }
    if (rawCursor !== undefined) {
      query.cursor = rawCursor.trim();
    }

    issues.push(...validatePageQuery(query));
    if (issues.length > 0) {
      throw new InvalidPageQuery({ issues });
    }
    return query;
  }

  private firstQueryValue(value: unknown): string | undefined {
    if (Array.isArray(value)) {
      return value.length > 0 ? this.firstQueryValue(value[0]) : undefined;
    }
    if (typeof value !== 'string') {
      return undefined;
    }
    return value;
  }
}

// === ARCHIVO: api/src/orders/http/errorHandler.ts ===
import { NextFunction, Request, Response } from 'express';
import { InvalidOrderTransition } from '../domain/errors/InvalidOrderTransition';
import { InvalidPageQuery } from '../domain/errors/InvalidPageQuery';
import { OrderAlreadyExists } from '../domain/errors/OrderAlreadyExists';
import { OrderNotFound } from '../domain/errors/OrderNotFound';
import { OrderWriteConflict } from '../domain/errors/OrderWriteConflict';
import { PersistenceUnavailable } from '../domain/errors/PersistenceUnavailable';
import { ValidationError } from '../domain/errors/ValidationError';

interface ErrorBody {
  error: {
    code: string;
    message: string;
    details?: string[];
  };
}

interface ResolvedHttpError {
  status: number;
  body: ErrorBody;
}

function readMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  return fallback;
}

/**
 * Algunas implementaciones de ValidationError exponen los problemas como
 * `issues` o `details`. Se leen de forma defensiva para no acoplar el borde a
 * una firma concreta del error de dominio.
 */
function readDetails(error: unknown): string[] | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }
  const candidate = error as { issues?: unknown; details?: unknown };
  const rawDetails = candidate.issues ?? candidate.details;
  if (!Array.isArray(rawDetails)) {
    return undefined;
  }
  const details = rawDetails.filter((entry): entry is string => typeof entry === 'string');
  return details.length > 0 ? details : undefined;
}

function isMalformedJsonBody(error: unknown): boolean {
  if (!(error instanceof SyntaxError)) {
    return false;
  }
  const candidate = error as SyntaxError & {
    status?: unknown;
    type?: unknown;
    body?: unknown;
  };
  return (
    candidate.status === 400 &&
    (candidate.type === 'entity.parse.failed' || candidate.body !== undefined)
  );
}

function isPayloadTooLarge(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) {
    return false;
  }
  const candidate = error as { type?: unknown; status?: unknown };
  return candidate.type === 'entity.too.large' || candidate.status === 413;
}

function withDetails(body: ErrorBody, error: unknown): ErrorBody {
  const details = readDetails(error);
  if (details !== undefined) {
    body.error.details = details;
  }
  return body;
}

function resolveHttpError(error: unknown): ResolvedHttpError {
  // El orden importa: los errores mas especificos se evaluan antes que sus
  // posibles clases base para conservar el codigo de respuesta correcto.
  if (error instanceof InvalidPageQuery) {
    return {
      status: 400,
      body: withDetails(
        {
          error: {
            code: 'INVALID_PAGE_QUERY',
            message: readMessage(error, 'The pagination query is invalid.'),
          },
        },
        error,
      ),
    };
  }

  if (error instanceof ValidationError) {
    return {
      status: 400,
      body: withDetails(
        {
          error: {
            code: 'VALIDATION_ERROR',
            message: readMessage(error, 'The request payload is invalid.'),
          },
        },
        error,
      ),
    };
  }

  if (error instanceof OrderNotFound) {
    return {
      status: 404,
      body: {
        error: {
          code: 'ORDER_NOT_FOUND',
          message: readMessage(error, 'The requested order does not exist.'),
        },
      },
    };
  }

  if (error instanceof OrderAlreadyExists) {
    return {
      status: 409,
      body: {
        error: {
          code: 'ORDER_ALREADY_EXISTS',
          message: readMessage(error, 'An order with the same identifier already exists.'),
        },
      },
    };
  }

  if (error instanceof OrderWriteConflict) {
    return {
      status: 409,
      body: {
        error: {
          code: 'ORDER_WRITE_CONFLICT',
          message: readMessage(
            error,
            'The order was modified by another request. Reload it and retry.',
          ),
        },
      },
    };
  }

  if (error instanceof InvalidOrderTransition) {
    return {
      status: 409,
      body: {
        error: {
          code: 'INVALID_ORDER_TRANSITION',
          message: readMessage(error, 'The requested status transition is not allowed.'),
        },
      },
    };
  }

  if (error instanceof PersistenceUnavailable) {
    // Nunca se devuelve el mensaje original: puede contener detalles del SDK,
    // nombres de tabla o endpoints internos.
    return {
      status: 503,
      body: {
        error: {
          code: 'PERSISTENCE_UNAVAILABLE',
          message: 'The persistence service is temporarily unavailable. Please retry later.',
        },
      },
    };
  }

  if (isMalformedJsonBody(error)) {
    return {
      status: 400,
      body: {
        error: {
          code: 'INVALID_JSON',
          message: 'The request body contains invalid JSON.',
        },
      },
    };
  }

  if (isPayloadTooLarge(error)) {
    return {
      status: 413,
      body: {
        error: {
          code: 'PAYLOAD_TOO_LARGE',
          message: 'The request payload exceeds the allowed size.',
        },
      },
    };
  }

  return {
    status: 500,
    body: {
      error: {
        code: 'INTERNAL_ERROR',
        message: 'An unexpected error occurred while processing the request.',
      },
    },
  };
}

/**
 * Middleware terminal de Express. Traduce errores de dominio a respuestas
 * estables y evita filtrar trazas, nombres de clases del SDK o credenciales.
 */
export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (res.headersSent) {
    next(error);
    return;
  }

  const resolved = resolveHttpError(error);
  if (resolved.status === 500) {
    const safeError =
      error instanceof Error ? { name: error.name, message: error.message } : { error };
    console.error('[orders-api] Unhandled request error', safeError);
  }

  res.status(resolved.status).json(resolved.body);
}

/** Respuesta uniforme para rutas no registradas. */
export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: `No route matches ${req.method} ${req.originalUrl}.`,
    },
  });
}

export default errorHandler;

// === ARCHIVO: api/src/orders/http/orderRoutes.ts ===
import { NextFunction, Request, RequestHandler, Response, Router } from 'express';

import { OrdersController } from './OrdersController';

const SERVICE_NAME = 'orders-api';

type OrderOperation = 'create' | 'list' | 'get' | 'update' | 'delete';

type ControllerAction = (
  request: Request,
  response: Response,
  next: NextFunction,
) => unknown;

const ACTION_CANDIDATES: Readonly<Record<OrderOperation, readonly string[]>> = {
  create: ['create', 'createOrder', 'handleCreate', 'createOrderHandler', 'postOrder'],
  list: ['list', 'listOrders', 'handleList', 'listOrdersHandler', 'index'],
  get: ['getById', 'getOrder', 'findById', 'get', 'handleGetById', 'getOrderHandler'],
  update: ['update', 'updateOrder', 'handleUpdate', 'updateOrderHandler', 'putOrder'],
  delete: ['delete', 'remove', 'deleteOrder', 'handleDelete', 'deleteOrderHandler', 'destroy'],
};

const ACTION_PATTERNS: Readonly<Record<OrderOperation, RegExp>> = {
  create: /create|add|post/i,
  list: /list|page|index/i,
  get: /get|find|show|detail/i,
  update: /update|edit|put|patch/i,
  delete: /delete|remove|destroy/i,
};

/**
 * Resuelve la acción del controlador sin acoplar el router a una variante de
 * nombres. El controlador sigue siendo el único responsable de traducir el
 * resultado del caso de uso a una respuesta HTTP.
 */
function resolveControllerAction(
  controller: OrdersController,
  operation: OrderOperation,
): ControllerAction {
  const record = controller as unknown as Record<string, unknown>;
  const prototype = Object.getPrototypeOf(controller) as Record<string, unknown> | null;

  for (const candidate of ACTION_CANDIDATES[operation]) {
    const action = record[candidate];
    if (typeof action === 'function') {
      return (action as ControllerAction).bind(controller);
    }
  }

  const propertyNames = new Set<string>(Object.keys(record));
  if (prototype !== null) {
    for (const name of Object.getOwnPropertyNames(prototype)) {
      propertyNames.add(name);
    }
  }

  const pattern = ACTION_PATTERNS[operation];
  for (const name of propertyNames) {
    if (name === 'constructor' || !pattern.test(name)) {
      continue;
    }
    const action = record[name] ?? prototype?.[name];
    if (typeof action === 'function') {
      return (action as ControllerAction).bind(controller);
    }
  }

  throw new Error(`OrdersController does not expose an action for ${operation}`);
}

/**
 * Express 4 no captura promesas rechazadas automáticamente. Este adaptador
 * entrega cualquier fallo al manejador global sin obligar al controlador a
 * repetir try/catch en cada endpoint.
 */
function toRequestHandler(action: ControllerAction): RequestHandler {
  return (request, response, next) => {
    try {
      const result = action(request, response, next);
      void Promise.resolve(result).catch(next);
    } catch (error) {
      next(error);
    }
  };
}

/**
 * Define el contrato HTTP completo de órdenes. Las rutas son absolutas para
 * que el router pueda montarse directamente en la raíz de la aplicación.
 */
export function createOrdersRouter(controller: OrdersController): Router {
  const router = Router();

  const create = toRequestHandler(resolveControllerAction(controller, 'create'));
  const list = toRequestHandler(resolveControllerAction(controller, 'list'));
  const get = toRequestHandler(resolveControllerAction(controller, 'get'));
  const update = toRequestHandler(resolveControllerAction(controller, 'update'));
  const remove = toRequestHandler(resolveControllerAction(controller, 'delete'));

  router.post('/orders', create);
  router.get('/orders', list);
  router.get('/orders/:id', get);
  router.put('/orders/:id', update);
  router.delete('/orders/:id', remove);

  router.get('/health', (_request, response) => {
    response.status(200).json({ status: 'ok', service: SERVICE_NAME });
  });

  return router;
}

export const createOrderRouter = createOrdersRouter;
export const createOrderRoutes = createOrdersRouter;
export const buildOrderRoutes = createOrdersRouter;
export const buildOrdersRouter = createOrdersRouter;
export const orderRoutes = createOrdersRouter;

export function registerOrderRoutes(app: Router, controller: OrdersController): Router {
  app.use(createOrdersRouter(controller));
  return app;
}

export default createOrdersRouter;

// === ARCHIVO: api/src/orders/composition/ordersComposition.ts ===
import { Router } from 'express';

import { getEnv } from '../../config/env';
import { createDynamoDbDocumentClient } from '../adapters/dynamodb/DynamoDbDocumentClient';
import type { DynamoDBDocumentClient } from '../adapters/dynamodb/DynamoDbDocumentClient';
import { DynamoOrderCreator } from '../adapters/dynamodb/DynamoOrderCreator';
import { DynamoOrderDeleter } from '../adapters/dynamodb/DynamoOrderDeleter';
import { DynamoOrderEditorRepository } from '../adapters/dynamodb/DynamoOrderEditorRepository';
import { DynamoOrderPageRepository } from '../adapters/dynamodb/DynamoOrderPageRepository';
import { UuidIdGenerator } from '../adapters/identity/UuidIdGenerator';
import { SystemClock } from '../adapters/time/SystemClock';
import { OrderCreator } from '../core/OrderCreator';
import { OrderDeleter } from '../core/OrderDeleter';
import { OrderEditor } from '../core/OrderEditor';
import { OrderPageService } from '../core/OrderPageService';
import { createOrdersRouter } from '../http/orderRoutes';
import { OrdersController } from '../http/OrdersController';
import type { Clock } from '../ports/Clock';
import type { IdGenerator } from '../ports/IdGenerator';
import type { OrderCreationRepository } from '../ports/OrderCreationRepository';
import type { OrderDeletionRepository } from '../ports/OrderDeletionRepository';
import type { OrderEditRepository } from '../ports/OrderEditRepository';
import type { OrderPageRepository } from '../ports/OrderPageRepository';

const SERVICE_NAME = 'orders-api';

export interface OrdersRuntimeConfig {
  readonly awsRegion?: string;
  readonly region?: string;
  readonly ordersTableName?: string;
  readonly tableName?: string;
  readonly dynamoDbEndpoint?: string;
  readonly endpoint?: string;
  readonly documentClient?: DynamoDBDocumentClient;
}

export interface OrdersComposition {
  readonly router: Router;
  readonly controller: OrdersController;
  readonly documentClient: DynamoDBDocumentClient;
  readonly orderCreationRepository: OrderCreationRepository;
  readonly orderEditRepository: OrderEditRepository;
  readonly orderDeletionRepository: OrderDeletionRepository;
  readonly orderPageRepository: OrderPageRepository;
  readonly idGenerator: IdGenerator;
  readonly clock: Clock;
  readonly orderCreator: OrderCreator;
  readonly orderEditor: OrderEditor;
  readonly orderDeleter: OrderDeleter;
  readonly orderPageService: OrderPageService;
}

interface ResolvedRuntimeConfig {
  readonly region: string;
  readonly tableName: string;
  readonly endpoint?: string;
  readonly documentClient?: DynamoDBDocumentClient;
}

function firstNonBlank(...values: ReadonlyArray<string | undefined>): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return undefined;
}

/**
 * Resuelve la configuracion combinando lo recibido por parametro con los
 * valores validados del entorno. Nunca toca la red ni falla por ausencia.
 */
function resolveRuntimeConfig(config: OrdersRuntimeConfig): ResolvedRuntimeConfig {
  const env = getEnv();

  const region = firstNonBlank(config.awsRegion, config.region) ?? env.awsRegion;
  const tableName = firstNonBlank(config.ordersTableName, config.tableName) ?? env.ordersTableName;
  const endpoint = firstNonBlank(config.dynamoDbEndpoint, config.endpoint) ?? env.dynamoDbEndpoint;

  return { region, tableName, endpoint, documentClient: config.documentClient };
}

/**
 * Entrega el cliente inyectado si existe; si no, construye uno local. La
 * construccion del SDK es sincrona y no abre conexiones durante el arranque.
 */
function createDocumentClient(config: ResolvedRuntimeConfig): DynamoDBDocumentClient {
  if (config.documentClient !== undefined) {
    return config.documentClient;
  }
  return createDynamoDbDocumentClient({ region: config.region, endpoint: config.endpoint });
}

/**
 * Composition root de órdenes. Es el único punto que conoce los adaptadores
 * concretos y los conecta con los puertos del núcleo. No ejecuta Scan, no crea
 * tablas y no espera disponibilidad de DynamoDB durante el arranque.
 */
export function createOrdersComposition(config: OrdersRuntimeConfig = {}): OrdersComposition & Router {
  const runtimeConfig = resolveRuntimeConfig(config);
  const documentClient = createDocumentClient(runtimeConfig);
  const resolvedTableName = runtimeConfig.tableName;

  const orderCreationRepository: OrderCreationRepository = new DynamoOrderCreator(
    documentClient,
    resolvedTableName,
  );
  const orderEditRepository: OrderEditRepository = new DynamoOrderEditorRepository(
    documentClient,
    resolvedTableName,
  );
  const orderDeletionRepository: OrderDeletionRepository = new DynamoOrderDeleter(
    documentClient,
    resolvedTableName,
  );
  const orderPageRepository: OrderPageRepository = new DynamoOrderPageRepository(
    documentClient,
    resolvedTableName,
  );

  const idGenerator: IdGenerator = new UuidIdGenerator();
  const clock: Clock = new SystemClock();

  const orderCreator = new OrderCreator(orderCreationRepository, idGenerator, clock);
  const orderEditor = new OrderEditor(orderEditRepository, clock);
  const orderDeleter = new OrderDeleter(orderDeletionRepository);
  const orderPageService = new OrderPageService(orderPageRepository);

  const controller = new OrdersController(
    orderCreator,
    orderEditor,
    orderDeleter,
    orderPageService,
  );

  const ordersRouter = createOrdersRouter(controller);
  const router = Router();

  router.use(ordersRouter);
  router.get('/health', (_request, response) => {
    response.status(200).json({ status: 'ok', service: SERVICE_NAME });
  });

  const composition: OrdersComposition = {
    router,
    controller,
    documentClient,
    orderCreationRepository,
    orderEditRepository,
    orderDeletionRepository,
    orderPageRepository,
    idGenerator,
    clock,
    orderCreator,
    orderEditor,
    orderDeleter,
    orderPageService,
  };

  return Object.assign(router, composition);
}

export function createOrdersController(config: OrdersRuntimeConfig = {}): OrdersController {
  return createOrdersComposition(config).controller;
}

export default createOrdersComposition;

// === ARCHIVO: api/src/app.module.ts ===
import type { Express } from 'express';

import { createApp } from './app';
import { env } from './config/env';
import {
  buildOrdersController,
  type OrdersRuntimeConfig,
} from './orders/composition/ordersComposition';
import type { OrdersController } from './orders/http/OrdersController';

/**
 * Modulo raiz de la aplicacion.
 *
 * Aunque el reto usa Express y no un framework con modulos declarativos, este
 * archivo cumple el mismo rol de composition root: resuelve la configuracion,
 * construye el controlador con sus adaptadores y entrega una aplicacion HTTP
 * lista para ser montada en un servidor. Mantener esta responsabilidad fuera
 * de main permite probar el borde HTTP sin abrir puertos.
 */
export interface AppModule {
  readonly app: Express;
  readonly controller: OrdersController;
}

export interface AppModuleOptions {
  /**
   * Permite inyectar un controlador ya construido en pruebas. Cuando se omite,
   * el modulo crea el grafo real de ordenes a partir del entorno.
   */
  readonly controller?: OrdersController;
  /**
   * Sobrescribe la configuracion de infraestructura. Los valores ausentes se
   * completan con la configuracion validada de env.ts.
   */
  readonly runtimeConfig?: OrdersRuntimeConfig;
}

function resolveRuntimeConfig(overrides?: OrdersRuntimeConfig): OrdersRuntimeConfig {
  const resolved: {
    awsRegion: string;
    ordersTableName: string;
    dynamoDbEndpoint?: string;
  } = {
    awsRegion: overrides?.awsRegion ?? overrides?.region ?? env.awsRegion,
    ordersTableName:
      overrides?.ordersTableName ?? overrides?.tableName ?? env.ordersTableName,
  };

  const endpoint = overrides?.dynamoDbEndpoint ?? overrides?.endpoint ?? env.dynamoDbEndpoint;
  if (endpoint !== undefined && endpoint.trim().length > 0) {
    resolved.dynamoDbEndpoint = endpoint.trim();
  }

  if (overrides?.documentClient !== undefined) {
    return { ...resolved, documentClient: overrides.documentClient };
  }

  return resolved;
}

/**
 * Construye el modulo completo sin realizar conexiones de red. El cliente de
 * DynamoDB se crea de forma perezosa dentro de la composicion de ordenes, por
 * lo que la aplicacion puede arrancar aunque el servicio local no este activo.
 */
export function createAppModule(options: AppModuleOptions = {}): AppModule {
  const controller =
    options.controller ?? buildOrdersController(resolveRuntimeConfig(options.runtimeConfig));

  return {
    app: createApp({ controller }),
    controller,
  };
}

/** Atajo para consumidores que solo necesitan la instancia de Express. */
export function createHttpApp(options: AppModuleOptions = {}): Express {
  return createAppModule(options).app;
}

// === ARCHIVO: api/src/app.ts ===
import express, {
  type Express,
  type Request,
  type RequestHandler,
  type Response,
} from 'express';
import cors from 'cors';

import type { OrdersController } from './orders/http/OrdersController';
import { createOrderRoutes } from './orders/http/orderRoutes';
import { errorHandler } from './orders/http/errorHandler';

export interface CreateAppOptions {
  readonly controller: OrdersController;
  readonly corsOrigin?: boolean | string | RegExp;
  readonly requestLogging?: boolean;
}

interface HealthStatus {
  status: string;
  service: string;
}

interface RouteNotFoundBody {
  error: {
    code: string;
    message: string;
  };
}

const SERVICE_NAME = 'orders-api';
const JSON_BODY_LIMIT = '1mb';

/**
 * Resuelve el origen CORS sin obligar a configurar variables para desarrollo.
 * En ausencia de configuracion se refleja el origen de la peticion, lo que
 * permite que la interfaz React local consuma la API sin friccion.
 */
function resolveCorsOrigin(configured: CreateAppOptions['corsOrigin']): boolean | string | RegExp {
  if (configured !== undefined) {
    return configured;
  }

  const environmentOrigin = process.env.CORS_ORIGIN?.trim();
  if (environmentOrigin === undefined || environmentOrigin.length === 0 || environmentOrigin === '*') {
    return true;
  }

  return environmentOrigin;
}

/**
 * Registro minimo y deliberadamente no intrusivo. No inspecciona cabeceras ni
 * intercepta el ciclo de vida de la respuesta; su unico proposito es dejar
 * constancia de actividad cuando se habilita explicitamente.
 */
function requestLoggingMiddleware(): RequestHandler {
  return (_request, _response, next): void => {
    console.info(`[http] ${new Date().toISOString()} incoming request`);
    next();
  };
}

function healthHandler(_request: Request, response: Response): void {
  const body: HealthStatus = {
    status: 'ok',
    service: SERVICE_NAME,
  };
  response.status(200).json(body);
}

function notFoundHandler(_request: Request, response: Response): void {
  const body: RouteNotFoundBody = {
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: 'The requested route does not exist.',
    },
  };
  response.status(404).json(body);
}

/**
 * Construye la aplicacion HTTP sin abrir puertos ni conectarse a servicios
 * externos. Esto mantiene el arranque determinista y facilita las pruebas con
 * supertest usando exactamente la misma composicion que produccion.
 */
export function createApp(options: CreateAppOptions): Express {
  if (options === undefined || options.controller === undefined) {
    throw new TypeError('createApp requires an OrdersController instance.');
  }

  const app = express();
  const shouldLogRequests = options.requestLogging ?? process.env.NODE_ENV === 'development';

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  if (shouldLogRequests) {
    app.use(requestLoggingMiddleware());
  }

  app.use(
    cors({
      origin: resolveCorsOrigin(options.corsOrigin),
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      maxAge: 600,
    }),
  );
  app.use(express.json({ limit: JSON_BODY_LIMIT, strict: true }));
  app.use(express.urlencoded({ extended: false, limit: JSON_BODY_LIMIT }));

  app.get('/health', healthHandler);
  app.use(createOrderRoutes(options.controller));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export function createApplication(
  controller: OrdersController,
  overrides: Omit<CreateAppOptions, 'controller'> = {},
): Express {
  return createApp({ controller, ...overrides });
}

export default createApp;

// === ARCHIVO: api/src/main.ts ===
import http from 'node:http';

import { createAppModule } from './app.module';
import { env } from './config/env';

const DEFAULT_HOST = '0.0.0.0';
const SHUTDOWN_TIMEOUT_MS = 10_000;

function resolveHost(): string {
  const configuredHost = process.env.HOST?.trim();
  return configuredHost !== undefined && configuredHost.length > 0
    ? configuredHost
    : DEFAULT_HOST;
}

function registerGracefulShutdown(server: http.Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }
    shuttingDown = true;

    console.log(`[server] Received ${signal}; closing HTTP server`);

    const forcedShutdown = setTimeout(() => {
      console.error(
        `[server] Graceful shutdown exceeded ${SHUTDOWN_TIMEOUT_MS} ms; forcing exit`,
      );
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);
    forcedShutdown.unref();

    server.close((error?: Error) => {
      clearTimeout(forcedShutdown);

      if (error !== undefined) {
        console.error(`[server] Error while closing HTTP server: ${error.message}`);
        process.exitCode = 1;
        return;
      }

      console.log('[server] HTTP server closed');
      process.exitCode = 0;
    });

    // Cierra conexiones keep-alive inactivas para no esperar innecesariamente.
    server.closeIdleConnections?.();
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

/**
 * Punto de entrada de la API.
 *
 * La construccion del modulo solo crea objetos en memoria: no espera una
 * conexion a DynamoDB ni falla si el servicio no esta disponible. Por eso el
 * servidor puede escuchar y responder /health antes de que exista cualquier
 * llamada real de persistencia.
 */
export function bootstrap(): http.Server {
  const { app } = createAppModule();
  const server = http.createServer(app);
  const host = resolveHost();
  const port = env.port;

  server.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`[server] Port ${port} is already in use`);
    } else if (error.code === 'EACCES') {
      console.error(`[server] Port ${port} requires elevated privileges`);
    } else {
      console.error(`[server] HTTP server error: ${error.message}`);
    }
    process.exitCode = 1;
  });

  registerGracefulShutdown(server);

  server.listen(port, host, () => {
    const printableHost = host === DEFAULT_HOST ? 'localhost' : host;
    console.log(
      `[server] Orders API listening on http://${printableHost}:${port} (${env.nodeEnv})`,
    );
  });

  return server;
}

export const server = bootstrap();

// === ARCHIVO: client/src/main.tsx ===
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  return (
    <main>
      <section aria-labelledby="app-title">
        <h1 id="app-title">Gestión de pedidos</h1>
        <p>La aplicación está lista para comenzar.</p>
      </section>
    </main>
  );
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz para montar la aplicación.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// === ARCHIVO: client/package.json ===
{
  "name": "reto-react",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc --noEmit && vite build",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "vitest": "4.0.18"
  },
  "devDependencies": {
    "@types/react": "18.3.31",
    "@types/react-dom": "18.3.7",
    "@vitejs/plugin-react": "4.7.0",
    "typescript": "5.7.3",
    "vite": "5.4.21"
  }
}

// === ARCHIVO: client/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": [
      "ES2020",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "strictPropertyInitialization": false,
    "noEmit": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "allowImportingTsExtensions": true,
    "useDefineForClassFields": true,
    "types": [
      "vite/client"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "src/**/*.test.ts",
    "src/**/*.test.tsx",
    "src/**/*.spec.ts",
    "src/**/*.spec.tsx"
  ]
}

// === ARCHIVO: client/vite.config.ts ===
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });

// === ARCHIVO: client/index.html ===
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Reto</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

// === ARCHIVO: client/src/vite-env.d.ts ===
/// <reference types="vite/client" />

// === ARCHIVO: client/src/features/orders/model/OrderItem.ts ===
export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export type OrderItemNumericField = 'quantity' | 'unitPrice';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isOrderItem(value: unknown): value is OrderItem {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.productId === 'string' &&
    typeof value.productName === 'string' &&
    typeof value.quantity === 'number' &&
    Number.isFinite(value.quantity) &&
    typeof value.unitPrice === 'number' &&
    Number.isFinite(value.unitPrice)
  );
}

export function isValidOrderItem(item: OrderItem): boolean {
  return (
    item.productId.trim().length > 0 &&
    item.productName.trim().length > 0 &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    Number.isFinite(item.unitPrice) &&
    item.unitPrice >= 0
  );
}

export function calculateOrderItemSubtotal(item: OrderItem): number {
  return item.quantity * item.unitPrice;
}

export function isPositiveOrderItemNumber(
  field: OrderItemNumericField,
  value: number,
): boolean {
  if (!Number.isFinite(value)) {
    return false;
  }

  return field === 'quantity'
    ? Number.isInteger(value) && value > 0
    : value >= 0;
}

// === ARCHIVO: client/src/features/orders/model/Order.ts ===
import { isOrderItem } from './OrderItem';
import type { OrderItem } from './OrderItem';

export interface Order {
  id: string;
  customerId: string;
  items: OrderItem[];
  total: number;
  status: string;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export type OrderIdentity = Pick<Order, 'id' | 'version'>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isOrder(value: unknown): value is Order {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === 'string' &&
    typeof value.customerId === 'string' &&
    Array.isArray(value.items) &&
    value.items.every((item) => isOrderItem(item)) &&
    typeof value.total === 'number' &&
    Number.isFinite(value.total) &&
    typeof value.status === 'string' &&
    typeof value.version === 'number' &&
    Number.isInteger(value.version) &&
    typeof value.createdAt === 'string' &&
    typeof value.updatedAt === 'string'
  );
}

export function calculateOrderItemsTotal(
  order: Pick<Order, 'items'>,
): number {
  return order.items.reduce(
    (total, item) => total + item.quantity * item.unitPrice,
    0,
  );
}

export function hasExpectedOrderVersion(
  order: OrderIdentity,
  expectedVersion: number,
): boolean {
  return (
    Number.isInteger(expectedVersion) &&
    expectedVersion >= 0 &&
    order.version === expectedVersion
  );
}

export function canReplaceConfirmedOrder(
  confirmed: Order,
  candidate: Order,
): boolean {
  return (
    confirmed.id === candidate.id &&
    candidate.version >= confirmed.version
  );
}

// === ARCHIVO: client/src/features/orders/model/CreateOrderInput.ts ===
import { isOrderItem, isValidOrderItem } from './OrderItem';
import type { OrderItem } from './OrderItem';

export interface CreateOrderInput {
  customerId: string;
  items: OrderItem[];
}

export type CreateOrderField = keyof CreateOrderInput;

export interface CreateOrderValidationIssue {
  field: CreateOrderField;
  message: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isCreateOrderInput(value: unknown): value is CreateOrderInput {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.customerId === 'string' &&
    Array.isArray(value.items) &&
    value.items.every((item) => isOrderItem(item))
  );
}

export function validateCreateOrderInput(
  input: CreateOrderInput,
): CreateOrderValidationIssue[] {
  const issues: CreateOrderValidationIssue[] = [];

  if (input.customerId.trim().length === 0) {
    issues.push({
      field: 'customerId',
      message: 'El identificador del cliente es obligatorio.',
    });
  }

  if (input.items.length === 0) {
    issues.push({
      field: 'items',
      message: 'La orden debe contener al menos una línea.',
    });
  } else if (input.items.some((item) => !isValidOrderItem(item))) {
    issues.push({
      field: 'items',
      message:
        'Cada línea debe tener producto, cantidad entera positiva y precio no negativo.',
    });
  }

  return issues;
}

export function isCreateOrderInputValid(input: CreateOrderInput): boolean {
  return validateCreateOrderInput(input).length === 0;
}

// === ARCHIVO: client/src/features/orders/model/UpdateOrderInput.ts ===
import { isOrderItem, isValidOrderItem } from './OrderItem';
import type { OrderItem } from './OrderItem';

export interface UpdateOrderInput {
  expectedVersion: number;
  customerId?: string;
  items?: OrderItem[];
  status?: string;
}

export type UpdateOrderField = keyof UpdateOrderInput;
export type UpdateOrderValidationField = UpdateOrderField | 'form';

export interface UpdateOrderValidationIssue {
  field: UpdateOrderValidationField;
  message: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isUpdateOrderInput(value: unknown): value is UpdateOrderInput {
  if (!isRecord(value)) {
    return false;
  }

  const validVersion =
    typeof value.expectedVersion === 'number' &&
    Number.isInteger(value.expectedVersion) &&
    value.expectedVersion >= 0;
  const validCustomer =
    value.customerId === undefined || typeof value.customerId === 'string';
  const validItems =
    value.items === undefined ||
    (Array.isArray(value.items) &&
      value.items.every((item) => isOrderItem(item)));
  const validStatus =
    value.status === undefined || typeof value.status === 'string';

  return validVersion && validCustomer && validItems && validStatus;
}

export function hasOrderChanges(input: UpdateOrderInput): boolean {
  return (
    input.customerId !== undefined ||
    input.items !== undefined ||
    input.status !== undefined
  );
}

export function validateUpdateOrderInput(
  input: UpdateOrderInput,
): UpdateOrderValidationIssue[] {
  const issues: UpdateOrderValidationIssue[] = [];

  if (!Number.isInteger(input.expectedVersion) || input.expectedVersion < 0) {
    issues.push({
      field: 'expectedVersion',
      message: 'La versión esperada debe ser un entero no negativo.',
    });
  }

  if (!hasOrderChanges(input)) {
    issues.push({
      field: 'form',
      message: 'La actualización debe incluir al menos un cambio.',
    });
  }

  if (
    input.customerId !== undefined &&
    input.customerId.trim().length === 0
  ) {
    issues.push({
      field: 'customerId',
      message: 'El identificador del cliente no puede estar vacío.',
    });
  }

  if (input.items !== undefined) {
    if (input.items.length === 0) {
      issues.push({
        field: 'items',
        message: 'La orden no puede quedar sin líneas.',
      });
    } else if (input.items.some((item) => !isValidOrderItem(item))) {
      issues.push({
        field: 'items',
        message: 'Una o más líneas de la orden no son válidas.',
      });
    }
  }

  if (input.status !== undefined && input.status.trim().length === 0) {
    issues.push({
      field: 'status',
      message: 'El estado no puede estar vacío.',
    });
  }

  return issues;
}

// === ARCHIVO: client/src/features/orders/model/PageQuery.ts ===
export interface PageQuery {
  limit?: number;
  cursor?: string;
}

export type PageQueryField = keyof PageQuery;

export interface PageQueryValidationIssue {
  field: PageQueryField;
  message: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isPageQuery(value: unknown): value is PageQuery {
  if (!isRecord(value)) {
    return false;
  }

  return (
    (value.limit === undefined || typeof value.limit === 'number') &&
    (value.cursor === undefined || typeof value.cursor === 'string')
  );
}

export function validatePageQuery(
  query: PageQuery,
): PageQueryValidationIssue[] {
  const issues: PageQueryValidationIssue[] = [];

  if (
    query.limit !== undefined &&
    (!Number.isInteger(query.limit) || query.limit < 1)
  ) {
    issues.push({
      field: 'limit',
      message: 'El tamaño de página debe ser un entero positivo.',
    });
  }

  if (query.cursor !== undefined && query.cursor.trim().length === 0) {
    issues.push({
      field: 'cursor',
      message: 'El cursor no puede ser una cadena vacía.',
    });
  }

  return issues;
}

export function buildPageQueryParams(query: PageQuery): URLSearchParams {
  const params = new URLSearchParams();

  if (query.limit !== undefined) {
    params.set('limit', String(query.limit));
  }

  if (query.cursor !== undefined && query.cursor.length > 0) {
    params.set('cursor', query.cursor);
  }

  return params;
}

// === ARCHIVO: client/src/features/orders/model/OrderPage.ts ===
import { isOrder } from './Order';
import type { Order } from './Order';

export interface OrderPage {
  orders: Order[];
  nextCursor?: string;
}

export interface OrderPageSummary {
  orderCount: number;
  hasNextPage: boolean;
  nextCursor?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isOrderPage(value: unknown): value is OrderPage {
  if (!isRecord(value) || !Array.isArray(value.orders)) {
    return false;
  }

  if (!value.orders.every((order) => isOrder(order))) {
    return false;
  }

  return (
    value.nextCursor === undefined || typeof value.nextCursor === 'string'
  );
}

export function hasNextOrderPage(page: OrderPage): boolean {
  return (
    typeof page.nextCursor === 'string' &&
    page.nextCursor.trim().length > 0
  );
}

export function findOrderInPage(
  page: OrderPage,
  orderId: string,
): Order | undefined {
  return page.orders.find((order) => order.id === orderId);
}

export function summarizeOrderPage(page: OrderPage): OrderPageSummary {
  if (hasNextOrderPage(page) && page.nextCursor !== undefined) {
    return {
      orderCount: page.orders.length,
      hasNextPage: true,
      nextCursor: page.nextCursor,
    };
  }

  return {
    orderCount: page.orders.length,
    hasNextPage: false,
  };
}

export function replaceOrderInPage(
  page: OrderPage,
  replacement: Order,
): OrderPage {
  let replaced = false;
  const orders = page.orders.map((order) => {
    if (order.id !== replacement.id) {
      return order;
    }

    replaced = true;
    return replacement.version >= order.version ? replacement : order;
  });

  return replaced ? { ...page, orders } : page;
}

// === ARCHIVO: client/src/features/orders/hooks/useCreateOrder.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useState } from 'react';
import type { OrderApi } from '../api/OrderApi';
import type { CreateOrderInput } from '../model/CreateOrderInput';
import type { Order } from '../model/Order';

function getCreateOrderErrorMessage(cause: unknown): string {
  throw new Error('TODO(reto): getCreateOrderErrorMessage');
}

export function useCreateOrder(gateway: OrderApi): {
  create(input: CreateOrderInput): Promise<Order>;
  isSubmitting: boolean;
  error: string | null;
} {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = useCallback(
    async (input: CreateOrderInput): Promise<Order> => {
      throw new Error('TODO(reto): useCallback');
    },
    [gateway],
  );

  return { create, isSubmitting, error };
}

// === ARCHIVO: client/src/features/orders/hooks/useOrderEditor.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useMemo, useState } from 'react';
import type { OrderApi } from '../api/OrderApi';
import type { Order } from '../model/Order';
import type { UpdateOrderInput } from '../model/UpdateOrderInput';

function resolveErrorMessage(cause: unknown, fallback: string): string {
  throw new Error('TODO(reto): resolveErrorMessage');
}

export function useOrderEditor(gateway: OrderApi): {
  load(id: string): Promise<void>;
  update(id: string, input: UpdateOrderInput): Promise<Order>;
  order: Order | null;
  isSaving: boolean;
  error: string | null;
} {
  const [order, setOrder] = useState<Order | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(
    async (id: string): Promise<void> => {
      throw new Error('TODO(reto): useCallback');
    },
    [gateway],
  );

  const update = useCallback(
    async (id: string, input: UpdateOrderInput): Promise<Order> => {
      throw new Error('TODO(reto): useCallback');
    },
    [gateway],
  );

  return useMemo(
    () => ({ load, update, order, isSaving, error }),
    [load, update, order, isSaving, error],
  );
}

// === ARCHIVO: client/src/features/orders/hooks/useDeleteOrder.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useMemo, useState } from 'react';
import type { OrderApi } from '../api/OrderApi';

export interface UseDeleteOrderResult {
  remove(id: string): Promise<void>;
  deletedId: string | null;
  isDeleting: boolean;
  error: string | null;
}

type DeleteOrderOperation = (id: string) => Promise<unknown>;

interface DeleteOrderGateway {
  deleteOrder?: DeleteOrderOperation;
  delete?: DeleteOrderOperation;
}

const DELETE_FALLBACK_ERROR = 'No se pudo eliminar la orden. Inténtalo nuevamente.';
const NOT_CONFIRMED_ERROR = 'El servicio no confirmó la eliminación de la orden.';
const MISSING_OPERATION_ERROR = 'El puerto OrderApi no expone la operación de eliminación.';

function toDeleteErrorMessage(cause: unknown): string {
  throw new Error('TODO(reto): toDeleteErrorMessage');
}

function resolveDeleteOrder(gateway: OrderApi): DeleteOrderOperation {
  throw new Error('TODO(reto): resolveDeleteOrder');
}

function deletionWasRejected(result: unknown): boolean {
  throw new Error('TODO(reto): deletionWasRejected');
}

export function useDeleteOrder(gateway: OrderApi): UseDeleteOrderResult {
  throw new Error('TODO(reto): useDeleteOrder');
}

export default useDeleteOrder;

// === ARCHIVO: client/src/features/orders/api/OrderApi.ts ===
import type { CreateOrderInput } from '../model/CreateOrderInput';
import type { Order } from '../model/Order';
import type { OrderPage } from '../model/OrderPage';
import type { PageQuery } from '../model/PageQuery';
import type { UpdateOrderInput } from '../model/UpdateOrderInput';

/**
 * Resultado de una eliminación confirmada por el servidor.
 * Forma compartida con el contrato HTTP: la operación es idempotente
 * e informa si la orden existía al momento de borrarla.
 */
export interface DeleteOrderResult {
  id: string;
  deleted: boolean;
}

/**
 * Puerto de acceso a las órdenes desde la interfaz de usuario.
 *
 * Los hooks dependen de este contrato y nunca de fetch, de URLs ni de
 * detalles de transporte: así el estado de React se prueba con promesas
 * controladas y el adaptador HTTP se intercambia sin tocar componentes.
 */
export interface OrderApi {
  /** Crea una orden y devuelve la versión confirmada por el servidor. */
  create(input: CreateOrderInput): Promise<Order>;

  /** Obtiene una orden por su identificador. */
  getById(id: string): Promise<Order>;

  /**
   * Lista una página de órdenes.
   * El cursor pertenece al servidor: la interfaz no filtra en memoria.
   */
  list(query?: PageQuery): Promise<OrderPage>;

  /**
   * Actualiza una orden usando su versión esperada.
   * Si el servidor detecta un conflicto, la promesa se rechaza y la
   * interfaz conserva la última orden confirmada.
   */
  update(id: string, input: UpdateOrderInput): Promise<Order>;

  /** Elimina una orden y devuelve la confirmación de la operación. */
  delete(id: string): Promise<DeleteOrderResult>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Valida la forma del resultado de borrado antes de confiar en él. */
export function isDeleteOrderResult(
  value: unknown,
): value is DeleteOrderResult {
  if (!isRecord(value)) {
    return false;
  }

  return typeof value.id === 'string' && typeof value.deleted === 'boolean';
}

/**
 * Type guard para verificar que un objeto cumple el puerto completo.
 * Útil al inyectar el adaptador HTTP en el contexto de los hooks.
 */
export function isOrderApi(value: unknown): value is OrderApi {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.create === 'function' &&
    typeof value.getById === 'function' &&
    typeof value.list === 'function' &&
    typeof value.update === 'function' &&
    typeof value.delete === 'function'
  );
}

// === ARCHIVO: infra/versions.tf ===
terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 5.100.0"
    }
  }
}

// === ARCHIVO: infra/providers.tf ===
provider "aws" {
  region = "us-east-1"
}

// === ARCHIVO: infra/variables.tf ===
variable "project_name" {
  type        = string
  description = "Nombre corto del proyecto. Se utiliza en las etiquetas y como prefijo lógico de los recursos de órdenes."
  default     = "orders"

  validation {
    condition = (
      var.project_name == null ||
      trimspace(var.project_name) == "" ||
      (length(trimspace(var.project_name)) >= 2 && length(var.project_name) <= 64)
    )
    error_message = "El nombre del proyecto debe tener entre 2 y 64 caracteres cuando se suministra."
  }
}

variable "project" {
  type        = string
  description = "Alias opcional de project_name para mantener compatibilidad con configuraciones raíz que nombran el proyecto simplemente como project."
  default     = null

  validation {
    condition = (
      var.project == null ||
      trimspace(var.project) == "" ||
      (length(trimspace(var.project)) >= 2 && length(var.project) <= 64)
    )
    error_message = "El alias project debe tener entre 2 y 64 caracteres cuando se suministra."
  }
}

variable "environment" {
  type        = string
  description = "Ambiente de despliegue, por ejemplo dev, qa, staging o prod. Forma parte de la trazabilidad de los recursos."
  default     = "dev"

  validation {
    condition     = can(regex("^[a-z][a-z0-9-]{1,19}$", var.environment))
    error_message = "El ambiente debe iniciar con una letra minúscula y contener únicamente letras minúsculas, números o guiones, con una longitud de 2 a 20 caracteres."
  }
}

variable "owner" {
  type        = string
  description = "Equipo o persona responsable del recurso. Se publica como etiqueta obligatoria para facilitar la operación y el control de costos."
  default     = "platform-team"

  validation {
    condition = (
      length(trimspace(var.owner)) > 0 &&
      length(var.owner) <= 128
    )
    error_message = "El propietario no puede estar vacío ni superar 128 caracteres."
  }
}

variable "table_name" {
  type        = string
  description = "Nombre físico de la tabla DynamoDB que almacena las órdenes. El límite se mantiene en 120 caracteres para que el nombre de la política IAM derivada también sea válido."
  default     = "orders"

  validation {
    condition     = can(regex("^[A-Za-z0-9_.-]{3,120}$", var.table_name))
    error_message = "El nombre de la tabla debe tener entre 3 y 120 caracteres y solo puede contener letras, números, punto, guion y guion bajo."
  }
}

variable "access_role_name" {
  type        = string
  description = "Nombre opcional del rol IAM que recibirá la política de acceso. Si es null o vacío, la política se crea pero no se asocia a ningún rol."
  default     = null
  nullable    = true

  validation {
    condition = (
      var.access_role_name == null ||
      trimspace(var.access_role_name) == "" ||
      can(regex("^[A-Za-z0-9+=,.@_-]{1,64}$", var.access_role_name))
    )
    error_message = "El rol IAM debe ser un nombre válido de hasta 64 caracteres; no se debe suministrar un ARN ni una ruta."
  }
}

variable "role_name" {
  type        = string
  description = "Alias opcional de access_role_name. Permite que la configuración raíz entregue el rol con un nombre de variable más corto sin cambiar el contrato del módulo."
  default     = null
  nullable    = true

  validation {
    condition = (
      var.role_name == null ||
      trimspace(var.role_name) == "" ||
      can(regex("^[A-Za-z0-9+=,.@_-]{1,64}$", var.role_name))
    )
    error_message = "El alias role_name debe ser un nombre de rol IAM válido de hasta 64 caracteres."
  }
}

variable "point_in_time_recovery_enabled" {
  type        = bool
  description = "Activa la recuperación a un punto en el tiempo de la tabla. Se habilita por defecto para proteger las órdenes ante escrituras o eliminaciones accidentales."
  default     = true
}

variable "enable_point_in_time_recovery" {
  type        = bool
  description = "Alias opcional de point_in_time_recovery_enabled para configuraciones que expresan la opción como una acción."
  default     = true
}

variable "deletion_protection_enabled" {
  type        = bool
  description = "Impide eliminar la tabla mediante Terraform o la API de DynamoDB mientras la protección esté activa. Puede activarse en ambientes productivos."
  default     = false
}

variable "enable_deletion_protection" {
  type        = bool
  description = "Alias opcional de deletion_protection_enabled para mantener una configuración raíz expresiva."
  default     = false
}

variable "kms_key_arn" {
  type        = string
  description = "ARN opcional de una clave KMS administrada por el cliente. Si no se informa, DynamoDB utiliza cifrado del lado del servidor con su clave administrada por AWS."
  default     = null
  nullable    = true

  validation {
    condition = (
      var.kms_key_arn == null ||
      trimspace(var.kms_key_arn) == "" ||
      can(regex("^arn:[^:]+:kms:[^:]+:[0-9]{12}:key/.+$", var.kms_key_arn))
    )
    error_message = "La clave KMS debe suministrarse como un ARN válido de KMS o dejarse en null."
  }
}

variable "tags" {
  type        = map(string)
  description = "Etiquetas adicionales que se combinan con las etiquetas obligatorias de proyecto, ambiente y propietario."
  default     = {}
}

variable "additional_tags" {
  type        = map(string)
  description = "Segundo mapa opcional de etiquetas para facilitar la composición desde distintos archivos de variables sin duplicar el contrato."
  default     = {}
}

variable "common_tags" {
  type        = map(string)
  description = "Etiquetas comunes opcionales provenientes de la configuración raíz. Las etiquetas obligatorias del módulo conservan precedencia para evitar pérdida de trazabilidad."
  default     = {}
}

// === ARCHIVO: infra/modules/orders-table/main.tf ===
locals {
  project_name = (
    var.project_name != null && trimspace(var.project_name) != ""
    ? var.project_name
    : var.project != null && trimspace(var.project) != "" ? var.project : "orders"
  )

  environment = (
    var.environment != null && trimspace(var.environment) != ""
    ? var.environment
    : "dev"
  )

  table_name = (
    var.table_name != null && trimspace(var.table_name) != ""
    ? var.table_name
    : "orders"
  )

  access_role_name = (
    var.access_role_name != null && trimspace(var.access_role_name) != ""
    ? var.access_role_name
    : var.role_name != null && trimspace(var.role_name) != "" ? var.role_name : null
  )

  point_in_time_recovery_enabled = (
    var.enable_point_in_time_recovery != null
    ? var.enable_point_in_time_recovery
    : var.point_in_time_recovery_enabled != null ? var.point_in_time_recovery_enabled : true
  )

  deletion_protection_enabled = (
    var.enable_deletion_protection != null
    ? var.enable_deletion_protection
    : var.deletion_protection_enabled != null ? var.deletion_protection_enabled : false
  )

  kms_key_arn = (
    var.kms_key_arn != null && trimspace(var.kms_key_arn) != ""
    ? var.kms_key_arn
    : null
  )

  common_tags = merge(
    var.common_tags,
    var.additional_tags,
    var.tags,
    {
      Project     = local.project_name
      Environment = local.environment
      Owner       = var.owner
      ManagedBy   = "Terraform"
      Domain      = "orders"
    }
  )
}

resource "aws_dynamodb_table" "orders" {
  name                        = local.table_name
  billing_mode                = "PAY_PER_REQUEST"
  hash_key                    = "PK"
  range_key                   = "SK"
  table_class                 = "STANDARD"
  deletion_protection_enabled = local.deletion_protection_enabled

  attribute {
    name = "PK"
    type = "S"
  }

  attribute {
    name = "SK"
    type = "S"
  }

  attribute {
    name = "GSI1PK"
    type = "S"
  }

  attribute {
    name = "GSI1SK"
    type = "S"
  }

  # El acceso principal recupera una orden por su identificador. Para el listado
  # cronológico, cada ítem proyecta GSI1PK="ORDERS" y GSI1SK con una fecha
  # ISO-8601, lo que permite consultar el índice sin realizar un Scan.
  global_secondary_index {
    name            = "GSI1"
    hash_key        = "GSI1PK"
    range_key       = "GSI1SK"
    projection_type = "ALL"
  }

  point_in_time_recovery {
    enabled = local.point_in_time_recovery_enabled
  }

  server_side_encryption {
    enabled     = true
    kms_key_arn = local.kms_key_arn
  }

  tags = local.common_tags
}

// === ARCHIVO: infra/modules/orders-table/variables.tf ===
variable "project_name" {
  type        = string
  description = "Nombre corto del proyecto utilizado en las etiquetas de la tabla y de la política IAM."
  default     = null
  nullable    = true

  validation {
    condition = (
      var.project_name == null ||
      trimspace(var.project_name) == "" ||
      (length(trimspace(var.project_name)) >= 2 && length(var.project_name) <= 64)
    )
    error_message = "El nombre del proyecto debe tener entre 2 y 64 caracteres cuando se suministra."
  }
}

variable "project" {
  type        = string
  description = "Alias opcional de project_name para conservar una interfaz de módulo compatible con configuraciones que usan project."
  default     = null
  nullable    = true

  validation {
    condition = (
      var.project == null ||
      trimspace(var.project) == "" ||
      (length(trimspace(var.project)) >= 2 && length(var.project) <= 64)
    )
    error_message = "El alias project debe tener entre 2 y 64 caracteres cuando se suministra."
  }
}

variable "environment" {
  type        = string
  description = "Ambiente en el que se despliega la tabla. Se valida para evitar etiquetas y nombres inconsistentes entre ambientes."
  default     = "dev"
  nullable    = true

  validation {
    condition = (
      var.environment == null ||
      can(regex("^[a-z][a-z0-9-]{1,19}$", var.environment))
    )
    error_message = "El ambiente debe iniciar con letra minúscula y contener entre 2 y 20 letras minúsculas, números o guiones."
  }
}

variable "owner" {
  type        = string
  description = "Equipo o persona responsable de la tabla. Se incorpora como etiqueta obligatoria para operación, soporte y gobierno."
  default     = "platform-team"

  validation {
    condition = (
      length(trimspace(var.owner)) > 0 &&
      length(var.owner) <= 128
    )
    error_message = "El propietario no puede estar vacío ni superar 128 caracteres."
  }
}

variable "table_name" {
  type        = string
  description = "Nombre físico de la tabla de órdenes. También se usa para construir el nombre de la política IAM, por lo que su longitud máxima es 120 caracteres."
  default     = "orders"
  nullable    = true

  validation {
    condition = (
      var.table_name == null ||
      trimspace(var.table_name) == "" ||
      can(regex("^[A-Za-z0-9_.-]{3,120}$", var.table_name))
    )
    error_message = "El nombre de tabla debe tener entre 3 y 120 caracteres y solo puede contener letras, números, punto, guion y guion bajo."
  }
}

variable "access_role_name" {
  type        = string
  description = "Nombre opcional del rol IAM al que se adjuntará la política. El módulo no define roles ni credenciales: la asociación solo ocurre cuando se entrega un nombre."
  default     = null
  nullable    = true

  validation {
    condition = (
      var.access_role_name == null ||
      trimspace(var.access_role_name) == "" ||
      can(regex("^[A-Za-z0-9+=,.@_-]{1,64}$", var.access_role_name))
    )
    error_message = "El rol IAM debe ser un nombre válido de hasta 64 caracteres, sin ARN ni ruta."
  }
}

variable "role_name" {
  type        = string
  description = "Alias opcional de access_role_name. Si ambos se suministran, access_role_name tiene precedencia."
  default     = null
  nullable    = true

  validation {
    condition = (
      var.role_name == null ||
      trimspace(var.role_name) == "" ||
      can(regex("^[A-Za-z0-9+=,.@_-]{1,64}$", var.role_name))
    )
    error_message = "El alias role_name debe ser un nombre de rol IAM válido de hasta 64 caracteres."
  }
}

variable "point_in_time_recovery_enabled" {
  type        = bool
  description = "Controla la recuperación a un punto en el tiempo. Su valor por defecto protege la tabla frente a modificaciones o borrados accidentales."
  default     = true
  nullable    = true
}

variable "enable_point_in_time_recovery" {
  type        = bool
  description = "Alias opcional de point_in_time_recovery_enabled. Cuando tiene valor, prevalece sobre la variable canónica."
  default     = null
  nullable    = true
}

variable "deletion_protection_enabled" {
  type        = bool
  description = "Activa la protección contra eliminación de la tabla. El valor por defecto facilita el ciclo de vida de ambientes efímeros."
  default     = false
  nullable    = true
}

variable "enable_deletion_protection" {
  type        = bool
  description = "Alias opcional de deletion_protection_enabled para configuraciones que expresan la opción como una acción."
  default     = null
  nullable    = true
}

variable "kms_key_arn" {
  type        = string
  description = "ARN opcional de una clave KMS administrada por el cliente para cifrar la tabla. Un valor vacío equivale a no suministrar clave."
  default     = null
  nullable    = true

  validation {
    condition = (
      var.kms_key_arn == null ||
      trimspace(var.kms_key_arn) == "" ||
      can(regex("^arn:[^:]+:kms:[^:]+:[0-9]{12}:key/.+$", var.kms_key_arn))
    )
    error_message = "La clave KMS debe ser un ARN válido o null."
  }
}

variable "tags" {
  type        = map(string)
  description = "Etiquetas específicas del despliegue que se combinan con las etiquetas comunes del módulo."
  default     = {}
}

variable "additional_tags" {
  type        = map(string)
  description = "Mapa adicional de etiquetas para facilitar la composición de variables desde la configuración raíz."
  default     = {}
}

variable "common_tags" {
  type        = map(string)
  description = "Etiquetas heredadas de la configuración raíz. No pueden reemplazar las etiquetas obligatorias de proyecto, ambiente y propietario."
  default     = {}
}

// === ARCHIVO: infra/modules/orders-table/outputs.tf ===
output "table_name" {
  description = "Nombre físico de la tabla DynamoDB de órdenes, útil para configurar el acceso de la aplicación."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN completo de la tabla DynamoDB de órdenes, utilizado para construir permisos o integraciones posteriores."
  value       = aws_dynamodb_table.orders.arn
}

output "access_policy_arn" {
  description = "ARN de la política IAM de mínimo privilegio que permite operar sobre la tabla y consultar su índice GSI1."
  value       = aws_iam_policy.orders_table_access.arn
}

output "iam_policy_arn" {
  description = "Alias de access_policy_arn para consumidores que identifican la salida directamente por el servicio IAM."
  value       = aws_iam_policy.orders_table_access.arn
}

output "policy_arn" {
  description = "Alias corto del ARN de la política de acceso, conveniente para composiciones de módulos externos."
  value       = aws_iam_policy.orders_table_access.arn
}

output "orders_table_name" {
  description = "Alias explícito del nombre de la tabla para configuraciones raíz que prefieren salidas con el dominio incluido."
  value       = aws_dynamodb_table.orders.name
}

output "orders_table_arn" {
  description = "Alias explícito del ARN de la tabla de órdenes para mantener compatibilidad entre consumidores del módulo."
  value       = aws_dynamodb_table.orders.arn
}

output "orders_table_access_policy_arn" {
  description = "Alias explícito del ARN de la política asociada al dominio de órdenes."
  value       = aws_iam_policy.orders_table_access.arn
}

output "orders_table_policy_arn" {
  description = "Alias alternativo de la política de órdenes para simplificar su referencia desde una configuración raíz."
  value       = aws_iam_policy.orders_table_access.arn
}

// === ARCHIVO: infra/modules/orders-table/iam.tf ===
data "aws_iam_policy_document" "orders_table_access" {
  statement {
    sid    = "OrdersTableItemOperations"
    effect = "Allow"

    actions = [
      "dynamodb:GetItem",
      "dynamodb:PutItem",
      "dynamodb:DeleteItem",
    ]

    resources = [
      aws_dynamodb_table.orders.arn,
    ]
  }

  statement {
    sid    = "OrdersChronologicalQueries"
    effect = "Allow"

    actions = [
      "dynamodb:Query",
    ]

    resources = [
      aws_dynamodb_table.orders.arn,
      "${aws_dynamodb_table.orders.arn}/index/GSI1",
    ]
  }
}

resource "aws_iam_policy" "orders_table_access" {
  name        = "${local.table_name}-access"
  description = "Permisos de mínimo privilegio para crear, consultar, reemplazar y eliminar órdenes en DynamoDB, además de consultar su índice cronológico."
  policy      = data.aws_iam_policy_document.orders_table_access.json
  tags        = local.common_tags
}

# La política siempre se crea para poder publicar su ARN. La asociación es el
# único recurso condicional: cuando no se suministra access_role_name, el módulo
# no referencia ningún rol y evita fallos por roles inexistentes en el ambiente.
resource "aws_iam_role_policy_attachment" "orders_table_access" {
  count = local.access_role_name == null ? 0 : 1

  role       = local.access_role_name
  policy_arn = aws_iam_policy.orders_table_access.arn
}

// === ARCHIVO: infra/environments/dev/terraform.tfvars ===
# Valores del entorno de desarrollo para la configuracion raiz de ordenes.
# Se aplica con: terraform plan -var-file="environments/dev/terraform.tfvars"
# Este archivo no contiene credenciales: la autenticacion se resuelve con la
# cadena de proveedores del AWS SDK (perfil local, variables de entorno o rol).

project_name = "orders"
project      = null
environment  = "dev"
owner        = "platform-team"

# Nombre fisico de la tabla en desarrollo. Se separa del nombre de produccion
# para que ambos ambientes puedan convivir en la misma cuenta sin colisiones.
table_name = "orders-dev"

# La asociacion de la politica IAM es opcional. En desarrollo se deja en null
# hasta que exista el rol del servicio; el modulo solo adjunta la politica
# cuando se entrega un nombre de rol valido.
access_role_name = null
role_name        = null

# La recuperacion a un punto en el tiempo permanece activa incluso en dev para
# ensayar restauraciones con datos reales de prueba. La proteccion contra
# borrado se desactiva para permitir destruir el ambiente efimero sin pasos
# manuales adicionales.
point_in_time_recovery_enabled = true
enable_point_in_time_recovery  = true
deletion_protection_enabled    = false
enable_deletion_protection     = false

# Sin clave KMS administrada por el cliente en dev: se usa el cifrado en reposo
# administrado por AWS. Si se requiere una clave propia, se asigna su ARN.
kms_key_arn = null

# Etiquetas comunes del despliegue. El modulo combina estos mapas con las
# etiquetas obligatorias de proyecto, ambiente y propietario.
tags = {
  Application        = "orders"
  CostCenter         = "orders-platform"
  DataClassification = "internal"
}

additional_tags = {
  Ephemeral = "true"
  ManagedBy = "terraform"
}

common_tags = {}

// === ARCHIVO: infra/terraform.tfvars ===
# Valores predeterminados de la configuracion raiz. Terraform carga este archivo
# automaticamente en cada plan; los ambientes pueden sobreescribirlo con
# -var-file="environments/<ambiente>/terraform.tfvars".

project_name = "orders"
project      = null
environment  = "dev"
owner        = "platform-team"

# Nombre base de la tabla de ordenes. Para despliegues paralelos por ambiente
# se recomienda sobreescribirlo en el archivo del ambiente (por ejemplo,
# "orders-dev") o mantener nombres separados por cuenta.
table_name = "orders"

# Rol IAM opcional al que se adjuntara la politica de minimo privilegio. Se deja
# en null por defecto: el modulo crea la politica pero no la asocia hasta que se
# entregue un rol existente. Nunca se declaran credenciales en este archivo.
access_role_name = null
role_name        = null

# Controles de durabilidad. La recuperacion a un punto en el tiempo queda activa
# por defecto; la proteccion contra eliminacion queda desactivada para no
# bloquear el ciclo de vida de ambientes temporales.
point_in_time_recovery_enabled = true
enable_point_in_time_recovery  = true
deletion_protection_enabled    = false
enable_deletion_protection     = false

# ARN opcional de una clave KMS administrada por el cliente. null equivale a no
# suministrar clave y usar el cifrado administrado por AWS para la tabla.
kms_key_arn = null

# Mapas de etiquetas que se combinan dentro del modulo con las etiquetas
# obligatorias. Los valores de proyecto, ambiente y propietario se agregan
# siempre desde la configuracion raiz y no se reemplazan por estos mapas.
tags = {
  Application = "orders"
  Domain      = "order-management"
}

additional_tags = {
  ManagedBy = "terraform"
  Component = "orders-table"
}

common_tags = {}

// === ARCHIVO: infra/README.md ===
# Infraestructura de la tabla de ordenes

Configuracion Terraform que crea la tabla de DynamoDB donde se persisten las
ordenes, su indice global secundario para consultas cronologicas y la politica
IAM de minimo privilegio para operar sobre ambos recursos. La configuracion
raiz es deliberadamente delgada: delega el detalle en el modulo reutilizable
`modules/orders-table` y solo expone parametros y salidas.

## Estructura

```text
.
├── versions.tf              # Version de Terraform y proveedor AWS fijado
├── providers.tf             # Region del proveedor AWS
├── variables.tf             # Variables raiz con valores por defecto
├── terraform.tfvars         # Valores predeterminados cargados automaticamente
├── environments/dev/        # Valores especificos del entorno de desarrollo
├── main.tf                  # Composicion del modulo de la tabla de ordenes
├── outputs.tf               # Salidas consumibles por la aplicacion y el IAM
└── modules/orders-table/    # Tabla, indice GSI1 y politica IAM
```

## Requisitos

- Terraform >= 1.9.0 y < 2.0.0.
- Credenciales de AWS resueltas fuera del codigo: perfil local, variables de
  entorno del AWS SDK o rol de ejecucion. No se versionan llaves ni secretos.
- Permisos para administrar DynamoDB, IAM y, si se usa, KMS.

## Flujo de trabajo

Desde la raiz del proyecto:

```bash
terraform init
terraform fmt -check -recursive
terraform validate
terraform plan -var-file="environments/dev/terraform.tfvars"
terraform apply -var-file="environments/dev/terraform.tfvars"
```

Sin `-var-file`, Terraform carga `terraform.tfvars`, que contiene los valores
predeterminados. Antes de `apply`, revisa el plan: los cambios de claves o de
nombre de tabla pueden implicar reemplazo del recurso.

## Variables principales

| Variable | Descripcion | Valor por defecto |
| --- | --- | --- |
| `project_name` | Nombre corto usado en etiquetas | `orders` |
| `environment` | Ambiente validado en minusculas | `dev` |
| `owner` | Responsable de la tabla | `platform-team` |
| `table_name` | Nombre fisico de la tabla | `orders` |
| `access_role_name` | Rol IAM al que se adjunta la politica; `null` no la asocia | `null` |
| `point_in_time_recovery_enabled` | Recuperacion a un punto en el tiempo | `true` |
| `deletion_protection_enabled` | Proteccion contra borrado de la tabla | `false` |
| `kms_key_arn` | ARN de clave KMS administrada por el cliente | `null` |
| `tags`, `additional_tags`, `common_tags` | Etiquetas combinadas por el modulo | `{}` |

Los alias `project`, `role_name`, `enable_point_in_time_recovery` y
`enable_deletion_protection` se conservan por compatibilidad. Cuando se
suministran, el valor canonico o el alias toma precedencia segun lo documentado
en `modules/orders-table/variables.tf`.

## Salidas

- `orders_table_name`: nombre fisico de la tabla para configurar la aplicacion.
- `orders_table_arn`: ARN completo de la tabla para permisos e integraciones.

## Acceso IAM

El modulo crea una politica limitada a `dynamodb:GetItem`, `PutItem`,
`DeleteItem` y `Query` sobre la tabla y su indice `GSI1`. La asociacion a un rol
ocurre unicamente cuando `access_role_name` o `role_name` recibe un nombre
valido; de lo contrario, la politica queda disponible para adjuntarla desde la
configuracion del servicio que la consuma.

// === ARCHIVO: infra/main.tf ===
# Composición raíz de la infraestructura de órdenes.
#
# La configuración del proveedor AWS y las versiones requeridas viven en
# providers.tf y versions.tf, que ya fijan la región us-east-1 y el provider
# hashicorp/aws 5.100.0. Este archivo únicamente resuelve los valores del
# despliegue y delega la creación de la tabla y de su política IAM en el
# módulo reusable modules/orders-table.

data "aws_region" "current" {
  # Se expone la región efectiva para trazabilidad sin duplicar el bloque
  # provider ni aceptar credenciales o regiones ocultas en variables locales.
}

locals {
  # El alias project permite conservar compatibilidad con configuraciones
  # anteriores; project_name sigue siendo el valor canónico del despliegue.
  project_name = coalesce(var.project_name, var.project, "orders")
  environment  = coalesce(var.environment, "dev")

  # Si no se suministra un nombre físico válido, se deriva uno determinista
  # por ambiente para evitar colisiones entre despliegues de una misma cuenta.
  table_name = (
    var.table_name != null && trimspace(var.table_name) != ""
    ? var.table_name
    : format("%s-%s-orders", local.project_name, local.environment)
  )

  # Las etiquetas obligatorias se consolidan aquí y el módulo vuelve a
  # aplicarlas con precedencia para impedir que un tag externo las reemplace.
  deployment_tags = merge(
    var.common_tags,
    var.tags,
    var.additional_tags,
    {
      Project     = local.project_name
      Environment = local.environment
      Owner       = var.owner
      ManagedBy   = "terraform"
      Component   = "orders-table"
    }
  )
}

module "orders_table" {
  source = "./modules/orders-table"

  # Interfaz del módulo: identidad, ambiente y gobierno de la tabla.
  project_name = local.project_name
  environment  = local.environment
  owner        = var.owner
  table_name   = local.table_name

  # El rol es opcional. Cuando no se entrega, el módulo conserva la política
  # IAM pero no intenta adjuntarla a un rol inexistente.
  access_role_name = var.access_role_name
  role_name        = var.role_name

  # Controles de durabilidad, eliminación y cifrado parametrizados desde la
  # configuración raíz para que cada ambiente decida su nivel de protección.
  point_in_time_recovery_enabled = var.point_in_time_recovery_enabled
  deletion_protection_enabled    = var.deletion_protection_enabled
  kms_key_arn                    = var.kms_key_arn

  # Las etiquetas ya vienen combinadas; se entregan como common_tags para que
  # el módulo conserve su contrato y evite merges duplicados en este nivel.
  common_tags     = local.deployment_tags
  tags            = {}
  additional_tags = {}
}

// === ARCHIVO: infra/outputs.tf ===
# Salidas de la composición raíz.
#
# Se publican los identificadores necesarios para configurar la aplicación y
# para encadenar otros módulos sin acoplarlos a los recursos internos del
# módulo orders-table. Los valores se leen directamente de sus salidas.

output "name" {
  description = "Nombre físico de la tabla DynamoDB de órdenes creada por el módulo."
  value       = module.orders_table.orders_table_name
}

output "arn" {
  description = "ARN de la tabla DynamoDB de órdenes, apto para integraciones y políticas externas."
  value       = module.orders_table.orders_table_arn
}

output "access_policy_arn" {
  description = "ARN de la política IAM de mínimo privilegio para leer y escribir órdenes y consultar GSI1."
  value       = module.orders_table.orders_table_access_policy_arn
}

output "table_name" {
  description = "Alias explícito del nombre de la tabla para consumidores que prefieren el nombre del dominio."
  value       = module.orders_table.table_name
}

output "table_arn" {
  description = "Alias explícito del ARN de la tabla para mantener compatibilidad con composiciones existentes."
  value       = module.orders_table.table_arn
}

output "environment" {
  description = "Ambiente efectivo en el que se desplegó la infraestructura de órdenes."
  value       = local.environment
}

output "aws_region" {
  description = "Región efectiva del proveedor AWS utilizada por el despliegue."
  value       = data.aws_region.current.name
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.

Tablas de DynamoDB: `orders` (pk `id`), `string` (pk `id`).


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "orders" "id"
create_table "string" "id"

```
