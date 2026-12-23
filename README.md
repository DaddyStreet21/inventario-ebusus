# Inventario 3D · Ebusus Agro

Sistema web para el control de almacenes de Ebusus Agro, con vista 3D de cada
ubicación (Rack · Módulo · Nivel · Posición) y trazabilidad de los movimientos
por usuario.

🔗 **Acceso:** https://daddystreet21.github.io/inventario-ebusus/

## Funcionalidades
- Vista 3D interactiva del almacén, con colores por categoría.
- Clasificación de artículos por categoría (Materia Prima, Agronutrición, Ebusus)
  y unidad de medida (UNI, Kg, Lt, Gr).
- Maestro de artículos con SKU único.
- Registro de ingresos, adiciones y salidas de stock por posición.
- Resumen por producto y lote con la ubicación de cada lote.
- Stock disponible: tabla con filtros por columna, como en Excel.
- Inicio de sesión interactivo y cierre automático tras 8 horas sin uso.
- Kardex de movimientos (quién, qué, cuándo y dónde).
- Versiones del inventario: comparar cambios y restaurar.
- Importación y exportación a Excel.
- Actualización en tiempo real entre usuarios.

## Jerarquías de usuario
| Rol | Permisos |
|---|---|
| **Consulta** | Ver el almacén, buscar, filtrar y exportar reportes. |
| **Operador de Almacén** | Lo anterior, más registrar ingresos y agregar o descontar stock. |
| **Administrador** | Control total: usuarios, artículos, configuración de racks, ajustes, importación y vaciado de stock. |

Los permisos se validan en el servidor (base de datos), no solo en la página.

## Cómo ingresar
1. Abre el enlace de acceso.
2. Si no tienes cuenta, pulsa **Crear cuenta**. Tu usuario quedará *pendiente*
   hasta que el administrador lo active y te asigne una jerarquía.
3. ¿Olvidaste tu contraseña? Escribe tu correo y pulsa **¿Olvidaste tu contraseña?**

## Tecnología
- Página web: HTML, Tailwind CSS, Three.js (3D) y SheetJS (Excel).
- Base de datos y usuarios: Supabase (PostgreSQL con seguridad por filas).
- Publicación: GitHub Pages.

## Archivos
- `index.html` — la aplicación.
- `supabase_setup.sql` — script que crea las tablas, permisos y funciones en Supabase.

## Soporte
Para solicitar acceso o reportar un problema, contactar al administrador del sistema.
