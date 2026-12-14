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