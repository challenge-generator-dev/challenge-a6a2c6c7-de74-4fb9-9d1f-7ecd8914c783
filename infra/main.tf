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