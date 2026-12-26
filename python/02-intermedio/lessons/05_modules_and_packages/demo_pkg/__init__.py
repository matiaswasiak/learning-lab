"""Paquete de demostración con inicialización controlada y API pública (`__all__`)."""

from .mod_1 import func_1, func_2
from .mod_2 import func_3, func_4

URL = "https://docs.python.org/3/"

# Define explícitamente qué símbolos forman parte de la interfaz pública del paquete
__all__ = ["URL", "func_1", "func_2", "func_3", "func_4"]
