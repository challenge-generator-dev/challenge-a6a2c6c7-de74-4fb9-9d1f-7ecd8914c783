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