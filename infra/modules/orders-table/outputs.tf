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