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