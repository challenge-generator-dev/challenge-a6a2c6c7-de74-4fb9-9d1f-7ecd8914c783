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