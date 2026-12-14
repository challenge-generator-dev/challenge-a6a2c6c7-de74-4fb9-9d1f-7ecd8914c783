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