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