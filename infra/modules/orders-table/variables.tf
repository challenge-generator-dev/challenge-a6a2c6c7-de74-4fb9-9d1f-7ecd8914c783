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