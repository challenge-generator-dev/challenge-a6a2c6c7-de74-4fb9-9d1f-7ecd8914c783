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