# Guia de implementacion frontend

Sistema de gestion de flotas vehiculares basado en la API Laravel disponible en `routes/api.php`.

Base URL sugerida para el cliente:

```text
/api/v1
```

Todas las rutas, excepto `POST /login`, requieren token Bearer de Laravel Sanctum.

## 1. Objetivo del frontend

El frontend debe permitir operar el ciclo completo de una flota:

- Autenticarse y cerrar sesion.
- Consultar tableros/resumenes operativos.
- Gestionar vehiculos, flotas, conductores, rutas, roles, abastecimientos y mantenimientos.
- Asignar vehiculos a flotas.
- Asignar conductores a vehiculos.
- Asignar rutas a vehiculos.
- Atender ordenes de combustible generadas manualmente o automaticamente por asignaciones de ruta.
- Consultar registros eliminados y restaurarlos cuando la API lo permite.
- Respetar permisos por rol: `Administrador`, `Logistica`, `Conductor`.

## 2. Roles y permisos visibles en UI

La API aplica permisos con Policies. El frontend debe ocultar o deshabilitar acciones que el rol no pueda ejecutar.

| Modulo | Administrador | Logistica | Conductor |
| --- | --- | --- | --- |
| Roles | Ver, crear, editar, eliminar, restaurar | Sin acceso | Sin acceso |
| Vehiculos | Ver y gestionar | Ver y gestionar | Solo ver |
| Rutas | Ver y gestionar | Ver y gestionar | Solo ver |
| Asignacion de rutas | Ver y gestionar | Ver y gestionar | Sin acceso |
| Combustible | Ver y gestionar | Ver y gestionar | Sin acceso |
| Mantenimientos | Ver y gestionar | Ver y gestionar | Solo ver |
| Flotas | Ver y gestionar | Ver y gestionar | Sin acceso |
| Conductores | Ver y gestionar | Ver y gestionar | Sin acceso |

Recomendacion de frontend:

- Si el backend responde `403`, mostrar una pantalla o alerta de "No tienes permisos para esta accion".
- La navegacion lateral debe filtrar opciones segun el rol recibido en login.
- El rol `Conductor` debe entrar a una experiencia de consulta, no de administracion.

## 3. Autenticacion y sesion

### Pantalla: Login

Ruta sugerida: `/login`

Endpoint:

```http
POST /api/v1/login
```

Payload:

```json
{
  "email": "admin@example.com",
  "password": "password"
}
```

Respuesta relevante:

```json
{
  "message": "Inicio de sesion exitoso",
  "access_token": "...",
  "token_type": "Bearer",
  "user": {
    "id": 1,
    "name": "Admin",
    "email": "admin@example.com",
    "role": "Administrador"
  }
}
```

Elementos:

- Campo email.
- Campo password.
- Boton ingresar.
- Mensaje de error para credenciales invalidas o validacion `422`.
- Estado de carga mientras se envia el formulario.

Comportamiento:

- Guardar `access_token` y `user` en almacenamiento seguro del cliente.
- Incluir header `Authorization: Bearer {token}` en todas las peticiones protegidas.
- Redirigir al dashboard segun rol.

### Accion: Logout

Endpoint:

```http
POST /api/v1/logout
```

Comportamiento:

- Enviar token actual.
- Limpiar token y usuario local.
- Redirigir a `/login`.
- Si la sesion expira o hay `401`, limpiar sesion local automaticamente.

## 4. Estructura recomendada de la aplicacion

Rutas frontend sugeridas:

```text
/login
/app/dashboard
/app/vehicles
/app/vehicles/:id
/app/vehicles/new
/app/vehicles/:id/edit
/app/vehicles/deleted
/app/fleets
/app/fleets/:id
/app/fleets/new
/app/fleets/:id/edit
/app/fleets/:id/vehicles
/app/fleets/deleted
/app/drivers
/app/drivers/:id
/app/drivers/new
/app/drivers/:id/edit
/app/drivers/:id/assign
/app/drivers/deleted
/app/routes
/app/routes/:id
/app/routes/new
/app/routes/:id/edit
/app/routes/deleted
/app/vehicle-routes
/app/vehicle-routes/:id
/app/vehicle-routes/new
/app/vehicle-routes/:id/edit
/app/vehicle-routes/deleted
/app/fuel-supplies
/app/fuel-supplies/:id
/app/fuel-supplies/new
/app/fuel-supplies/:id/edit
/app/fuel-supplies/deleted
/app/maintenances
/app/maintenances/:id
/app/maintenances/new
/app/maintenances/:id/edit
/app/roles
/app/roles/:id
/app/roles/new
/app/roles/:id/edit
/app/roles/deleted
/app/profile
```

Componentes base:

- `AppShell`: layout autenticado con barra lateral, header y menu de usuario.
- `ProtectedRoute`: valida token y rol.
- `DataTable`: tabla con busqueda, filtros, paginacion y acciones.
- `EntityForm`: patron reusable para formularios con errores de validacion.
- `StatusBadge`: badges para estados (`disponible`, `mantenimiento`, `en_ruta`, `pendiente`, `aprobada`, `en_progreso`, `finalizada`, `cancelada`, `completado`).
- `ConfirmDialog`: confirmaciones para eliminar, restaurar, completar y desvincular.
- `EmptyState`: estado sin datos.
- `ApiErrorAlert`: errores `401`, `403`, `404`, `422`, `500`.

## 5. Dashboard

Ruta sugerida: `/app/dashboard`

No existe endpoint especifico de dashboard. Construirlo consumiendo listados existentes.

Datos recomendados:

- Vehiculos por estado: `GET /vehicles?status=disponible`, `GET /vehicles?status=mantenimiento`, `GET /vehicles?status=en_ruta`.
- Rutas activas: `GET /vehicle-route?status=aprobada` y `GET /vehicle-route?status=en_progreso`.
- Ordenes de combustible pendientes: `GET /fuel-supplies`.
- Mantenimientos recientes: `GET /maintenances`.
- Flotas con cantidad de vehiculos: `GET /fleets`.

Pantalla:

- Tarjetas KPI: vehiculos disponibles, en ruta, en mantenimiento, combustible pendiente, rutas en progreso.
- Tabla compacta de proximas salidas.
- Tabla compacta de abastecimientos pendientes.
- Tabla compacta de ultimos mantenimientos.
- Accesos rapidos segun rol.

Notas:

- Como varios endpoints no tienen filtros de fecha, el frontend puede ordenar/filtrar en cliente para vistas resumidas.
- Evitar que el dashboard dependa de informacion no expuesta por la API.

## 6. Vehiculos

Endpoints:

```http
GET    /api/v1/vehicles
POST   /api/v1/vehicles
GET    /api/v1/vehicles/{vehicle}
PATCH  /api/v1/vehicles/{vehicle}
DELETE /api/v1/vehicles/{vehicle}
POST   /api/v1/vehicles/{vehicle}/restore
GET    /api/v1/vehicles?trashed=true
```

Filtros disponibles:

- `plate`
- `year`
- `type`
- `status`
- `fuel`
- `capacity`
- `mileage`
- `trashed=true`

### Pantalla: Listado de vehiculos

Ruta sugerida: `/app/vehicles`

Columnas:

- Placa.
- Marca / modelo.
- Anio.
- Tipo.
- Estado.
- Combustible.
- Capacidad kg.
- Kilometraje.
- Acciones: ver, editar, eliminar.

Controles:

- Buscar por placa.
- Filtros por tipo y estado.
- Filtro de combustible o capacidad si se necesita.
- Boton "Nuevo vehiculo" para Administrador/Logistica.
- Link a "Eliminados".

### Pantalla: Detalle de vehiculo

Ruta sugerida: `/app/vehicles/:id`

Mostrar:

- Datos generales: placa, marca, modelo, anio, tipo.
- Estado actual.
- Combustible actual y capacidad de tanque.
- Consumo por km.
- Capacidad de carga.
- Kilometraje actual.
- Flota asignada si el recurso llega cargado o si se consulta desde detalle de flota.
- Conductor asignado si el recurso llega cargado o si se consulta desde detalle de conductor.
- Historial relacionado recomendado: rutas asignadas filtrando `GET /vehicle-route?vehicle={id}`, mantenimientos `GET /maintenances?vehicle_id={id}`, combustibles `GET /fuel-supplies?vehicle={id}`.

### Pantalla: Crear / editar vehiculo

Campos:

- `fleet_id` opcional.
- `driver_id` opcional.
- `plate_number` requerido, unico.
- `brand` requerido.
- `model` requerido.
- `year` requerido, entre 1980 y anio actual.
- `type`: `pickup`, `camion`, `sedan`, `rastra`.
- `capacity_weight_kg`: 1 a 25000.
- `current_mileage`: minimo 0.
- `fuel_percentage`: 0 a 100.
- `tank_capacity_gallons`: 0.01 a 400.
- `fuel_consumption_per_km`: minimo 0.01.
- `status`: al crear permite `disponible`, `mantenimiento`, `en_ruta`; al editar solo `disponible` o `mantenimiento` segun validacion actual.

Reglas de UI:

- Normalizar placa a mayusculas antes de enviar.
- Si se selecciona flota, validar compatibilidad antes de enviar:
  - `pickup` -> flota `liviana`.
  - `sedan` -> flota `ligera`.
  - `camion` o `rastra` -> flota `pesada`.
- Si se selecciona conductor, debe estar disponible.
- Mostrar errores `422` por campo.

Payload de creacion:

```json
{
  "fleet_id": 1,
  "driver_id": 2,
  "plate_number": "P123456",
  "brand": "Toyota",
  "model": "Hilux",
  "year": 2022,
  "type": "pickup",
  "capacity_weight_kg": 1200,
  "current_mileage": 35000,
  "fuel_percentage": 80,
  "tank_capacity_gallons": 20,
  "fuel_consumption_per_km": 0.12,
  "status": "disponible"
}
```

### Pantalla: Vehiculos eliminados

Ruta sugerida: `/app/vehicles/deleted`

Endpoint:

```http
GET /api/v1/vehicles?trashed=true
POST /api/v1/vehicles/{vehicle}/restore
```

Acciones:

- Restaurar.
- Ver informacion basica.

## 7. Flotas

Endpoints:

```http
GET    /api/v1/fleets
POST   /api/v1/fleets
GET    /api/v1/fleets/{fleet}
PATCH  /api/v1/fleets/{fleet}
DELETE /api/v1/fleets/{fleet}
POST   /api/v1/fleets/{fleet}/restore
POST   /api/v1/fleets/{fleet}/vehicles
DELETE /api/v1/fleets/{fleet}/vehicles/{vehicle}
GET    /api/v1/fleets?trashed=true
```

### Pantalla: Listado de flotas

Columnas:

- Nombre.
- Tipo.
- Descripcion.
- Cantidad de vehiculos.
- Fecha de creacion.
- Acciones.

### Pantalla: Crear / editar flota

Campos:

- `name` requerido, maximo 255.
- `type`: `liviana`, `pesada`, `ligera`.
- `description` opcional.

### Pantalla: Detalle de flota

Mostrar:

- Datos de la flota.
- Vehiculos asignados.
- Accion "Administrar vehiculos".
- Accion "Desvincular" por vehiculo si no esta en ruta.

### Pantalla: Administrar vehiculos de una flota

Ruta sugerida: `/app/fleets/:id/vehicles`

Flujo:

1. Cargar flota con `GET /fleets/{id}`.
2. Cargar vehiculos `GET /vehicles?status=disponible`.
3. Filtrar en cliente vehiculos sin flota si el recurso lo permite. Si el listado no trae `fleet_id` como id plano, puede requerirse ajuste backend o usar reglas por respuesta.
4. Permitir seleccion multiple.
5. Enviar:

```json
{
  "vehicles": [1, 2, 3]
}
```

Respuesta incluye:

- `assigned`: ids asignados.
- `failed`: vehiculos rechazados con razon.

UI:

- Mostrar resumen de asignados y fallidos despues de guardar.
- Validar compatibilidad tipo vehiculo/flota antes de enviar.
- Deshabilitar vehiculos no compatibles.

### Pantalla: Flotas eliminadas

Usar:

```http
GET  /api/v1/fleets?trashed=true
POST /api/v1/fleets/{fleet}/restore
```

## 8. Conductores

Endpoints:

```http
GET    /api/v1/drivers
POST   /api/v1/drivers
GET    /api/v1/drivers/{driver}
PATCH  /api/v1/drivers/{driver}
DELETE /api/v1/drivers/{driver}
POST   /api/v1/drivers/{driver}/restore
POST   /api/v1/drivers/{driver}/assign
DELETE /api/v1/drivers/{driver}/assign
GET    /api/v1/drivers?available=true
GET    /api/v1/drivers?trashed=true
```

### Pantalla: Listado de conductores

Columnas:

- Nombre.
- Email.
- DUI.
- Licencia.
- Vencimiento de licencia.
- Disponibilidad.
- Vehiculo asignado si esta cargado.
- Acciones: ver, editar, asignar/desvincular, eliminar.

Filtros:

- Disponibles / no disponibles.
- Eliminados.

### Pantalla: Crear conductor

Campos:

- `user_id` requerido.
- `license_number` requerido, unico.
- `license_expiration` requerido, posterior a hoy.

Payload:

```json
{
  "user_id": 5,
  "license_number": "A12345678",
  "license_expiration": "2027-01-01"
}
```

Advertencia tecnica:

- El backend no expone endpoints para listar o crear usuarios.
- Para que esta pantalla sea completamente funcional, el frontend necesita una fuente de usuarios con rol `Conductor`.
- Opciones:
  - Agregar endpoint backend `GET /users?role=Conductor`.
  - Agregar modulo de usuarios.
  - Usar usuarios precargados solo durante pruebas, no recomendado para produccion.

### Pantalla: Detalle de conductor

Mostrar:

- Datos de usuario: nombre, email, DUI, fecha de contratacion.
- Licencia y vencimiento.
- Disponibilidad.
- Vehiculo asignado si existe.
- Acciones permitidas.

### Pantalla: Asignar conductor a vehiculo

Ruta sugerida: `/app/drivers/:id/assign`

Flujo:

1. Cargar conductor.
2. Si `is_available=false`, bloquear asignacion.
3. Cargar vehiculos disponibles `GET /vehicles?status=disponible`.
4. Mostrar solo vehiculos sin conductor asignado si la respuesta lo permite.
5. Enviar:

```json
{
  "vehicle_id": 1
}
```

Endpoint:

```http
POST /api/v1/drivers/{driver}/assign
```

Para desvincular:

```http
DELETE /api/v1/drivers/{driver}/assign
```

Reglas:

- No se puede asignar un conductor no disponible.
- No se puede asignar a vehiculo que no este disponible.
- No se puede asignar a vehiculo que ya tenga conductor.
- No se puede desvincular si el vehiculo esta en ruta.

### Pantalla: Conductores eliminados

Usar:

```http
GET  /api/v1/drivers?trashed=true
POST /api/v1/drivers/{driver}/restore
```

## 9. Rutas

Endpoints:

```http
GET    /api/v1/routes
POST   /api/v1/routes
GET    /api/v1/routes/{route}
PATCH  /api/v1/routes/{route}
DELETE /api/v1/routes/{route}
POST   /api/v1/routes/{route}/restore
GET    /api/v1/routes?trashed=true
```

Filtros:

- `origin`
- `destination`
- `trashed=true`

### Pantalla: Listado de rutas

Columnas:

- Origen.
- Destino.
- Distancia km.
- Tiempo estimado.
- Acciones.

### Pantalla: Crear / editar ruta

Campos:

- `origin` requerido, maximo 200.
- `destination` requerido, maximo 200.

Notas:

- La API calcula `distance_km` y `estimated_time` usando OpenRouteService.
- El frontend debe mostrar estado de carga claro, porque la creacion/edicion depende de una API externa.
- Si el backend responde "No se pudo obtener la informacion de la ruta", mostrar recomendacion de revisar origen/destino.
- La API limita geocodificacion a El Salvador (`boundary.country=SV`), por lo que la UI debe orientar a ingresar lugares de El Salvador.

Payload:

```json
{
  "origin": "San Salvador",
  "destination": "Santa Ana"
}
```

### Pantalla: Rutas eliminadas

Usar:

```http
GET  /api/v1/routes?trashed=true
POST /api/v1/routes/{route}/restore
```

## 10. Asignacion de rutas a vehiculos

Endpoints:

```http
GET    /api/v1/vehicle-route
POST   /api/v1/vehicle-route
GET    /api/v1/vehicle-route/{vehicle_route}
PATCH  /api/v1/vehicle-route/{vehicle_route}
DELETE /api/v1/vehicle-route/{vehicle_route}
POST   /api/v1/vehicle-route/{vehicle_route}/restore
GET    /api/v1/vehicle-route?trashed=true
```

Filtros:

- `vehicle`
- `route`
- `status`: `pendiente`, `aprobada`, `en_progreso`, `finalizada`, `cancelada`
- `trashed=true`

### Pantalla: Listado de asignaciones

Columnas:

- Vehiculo.
- Ruta.
- Peso de carga.
- Combustible estimado.
- Salida.
- Llegada estimada.
- Estado.
- Acciones.

Vistas utiles:

- Todas.
- Pendientes.
- Aprobadas.
- En progreso.
- Finalizadas.
- Canceladas.
- Eliminadas.

### Pantalla: Crear asignacion de ruta

Campos:

- `vehicle_id` requerido.
- `route_id` requerido.
- `load_weight` requerido, 0.01 a 25000.
- `departure_datetime` requerido, hoy o futuro.
- `status` opcional. Aunque se envie, el backend decide `pendiente` o `aprobada` segun combustible.

Payload:

```json
{
  "vehicle_id": 1,
  "route_id": 1,
  "load_weight": 1200,
  "departure_datetime": "2026-04-19 12:00:00"
}
```

Reglas de negocio que debe reflejar la UI:

- Solo vehiculos `disponible` deben aparecer como seleccionables.
- El peso no puede exceder la capacidad del vehiculo.
- El backend calcula combustible estimado.
- El backend calcula llegada estimada con el tiempo de la ruta.
- Si el combustible actual no alcanza:
  - La asignacion queda `pendiente`.
  - Se genera una orden de abastecimiento `pendiente`.
  - Mostrar mensaje: se genero orden de combustible.
- Si el combustible alcanza:
  - La asignacion queda `aprobada`.
  - El vehiculo pasa a `en_ruta`.

### Pantalla: Detalle de asignacion

Mostrar:

- Vehiculo completo.
- Ruta completa.
- Peso de carga.
- Combustible estimado.
- Fecha/hora de salida.
- Fecha/hora de llegada estimada.
- Estado.
- Si esta pendiente por combustible, link a ordenes de abastecimiento filtradas por vehiculo/ruta.

### Pantalla: Editar asignacion

Regla:

- Solo se pueden actualizar asignaciones en estado `pendiente`.

Campos iguales a creacion.

Al guardar:

- Si sigue sin combustible, la API actualiza la orden pendiente.
- Si ya tiene combustible suficiente, la API aprueba la ruta, pone vehiculo `en_ruta` y elimina orden pendiente si ya no se necesita.

### Accion: Eliminar asignacion

Reglas:

- Solo se puede eliminar si esta `pendiente` o `aprobada`.
- Si estaba `aprobada`, libera el vehiculo a `disponible`.
- Si estaba `pendiente`, elimina tambien la orden de abastecimiento pendiente relacionada.

### Pantalla: Asignaciones eliminadas

Usar:

```http
GET  /api/v1/vehicle-route?trashed=true
POST /api/v1/vehicle-route/{vehicle_route}/restore
```

Regla de restauracion:

- Solo restaurar si el vehiculo sigue disponible.

## 11. Combustible / abastecimientos

Endpoints:

```http
GET    /api/v1/fuel-supplies
POST   /api/v1/fuel-supplies
GET    /api/v1/fuel-supplies/{fuel_supply}
PATCH  /api/v1/fuel-supplies/{fuel_supply}
DELETE /api/v1/fuel-supplies/{fuel_supply}
POST   /api/v1/fuel-supplies/{fuel_supply}/restore
GET    /api/v1/fuel-supplies?trashed=true
```

Filtros:

- `vehicle`
- `route`
- `date`
- `trashed=true`

Estados:

- `pendiente`
- `completado`

### Pantalla: Listado de abastecimientos

Columnas:

- Vehiculo.
- Ruta.
- Galones.
- Precio por galon.
- Total.
- Fecha.
- Estado.
- Acciones: ver, editar, completar, eliminar.

Filtros:

- Vehiculo.
- Ruta.
- Fecha.
- Estado en cliente si la API no filtra por estado.
- Ver eliminados.

### Pantalla: Crear orden de abastecimiento

Campos:

- `vehicle_id` requerido.
- `route_id` requerido.
- `amount_gallons` requerido.
- `price_per_gallon` opcional, default API `4.60`.
- `total_cost` opcional, calculado por API si no se envia.
- `date` opcional, default hoy.

Payload:

```json
{
  "vehicle_id": 1,
  "route_id": 1,
  "amount_gallons": 50.25,
  "price_per_gallon": 4.6
}
```

Regla:

- La ruta debe estar asignada a ese vehiculo en `vehicle_routes`.
- La orden siempre se crea `pendiente`.

### Pantalla: Editar / completar abastecimiento

Campos editables:

- `price_per_gallon`
- `total_cost`
- `date`
- `status`

Para completar:

```json
{
  "status": "completado"
}
```

Efectos backend:

- El vehiculo queda con `fuel_percentage=100`.
- Si existe una ruta pendiente para ese vehiculo/ruta, pasa a `aprobada`.
- El vehiculo pasa a `en_ruta`.
- Una orden `completado` ya no puede editarse.

UI:

- Accion primaria "Completar abastecimiento" solo si esta `pendiente`.
- Confirmar antes de completar porque afecta vehiculo y ruta.
- Deshabilitar edicion si esta `completado`.

### Pantalla: Abastecimientos eliminados

Usar:

```http
GET  /api/v1/fuel-supplies?trashed=true
POST /api/v1/fuel-supplies/{fuel_supply}/restore
```

## 12. Mantenimientos

Endpoints:

```http
GET    /api/v1/maintenances
POST   /api/v1/maintenances
GET    /api/v1/maintenances/{maintenance}
PATCH  /api/v1/maintenances/{maintenance}
DELETE /api/v1/maintenances/{maintenance}
GET    /api/v1/maintenances?vehicle_id={vehicle}
```

Nota:

- El modelo usa soft deletes, pero no hay endpoint de restauracion definido para mantenimientos en `routes/api.php`.

### Pantalla: Listado de mantenimientos

Columnas:

- Vehiculo.
- Descripcion.
- Costo.
- Fecha.
- Proximo mantenimiento por kilometraje.
- Acciones.

Filtros:

- Vehiculo.
- Fecha en cliente si se necesita.

### Pantalla: Crear / editar mantenimiento

Campos:

- `vehicle_id` requerido.
- `description` requerido.
- `cost` requerido, mayor a 0, dos decimales.
- `date` requerido.
- `next_maintenance_mileage` requerido, mayor a 0.

Payload:

```json
{
  "vehicle_id": 1,
  "description": "Cambio de aceite y filtros",
  "cost": 125.5,
  "date": "2026-04-09",
  "next_maintenance_mileage": 55000
}
```

Recomendacion:

- En detalle de vehiculo, mostrar mantenimientos relacionados.
- Alertar visualmente si `current_mileage` del vehiculo esta cerca o supera `next_maintenance_mileage`.

## 13. Roles

Endpoints:

```http
GET    /api/v1/roles
POST   /api/v1/roles
GET    /api/v1/roles/{role}
PATCH  /api/v1/roles/{role}
DELETE /api/v1/roles/{role}
POST   /api/v1/roles/{role}/restore
GET    /api/v1/roles?trashed=true
```

Solo `Administrador`.

### Pantalla: Listado de roles

Columnas:

- Nombre.
- Acciones.

Filtro:

- `name`

### Pantalla: Crear / editar rol

Campo:

- `name` requerido, maximo 100, unico.

Payload:

```json
{
  "name": "Logistica"
}
```

Nota:

- Los nombres que usan las Policies son `Administrador`, `Logistica` y `Conductor`.
- Debe evitarse editar esos nombres a variantes que rompan permisos.

### Pantalla: Roles eliminados

Usar:

```http
GET  /api/v1/roles?trashed=true
POST /api/v1/roles/{role}/restore
```

## 14. Perfil

Ruta sugerida: `/app/profile`

No existe endpoint de perfil actual. Usar informacion guardada en login:

- Nombre.
- Email.
- Rol.

Acciones:

- Cerrar sesion.

Recomendacion backend opcional:

- Agregar `GET /me` para refrescar usuario autenticado y validar rol vigente.

## 15. Estados y etiquetas

### Vehiculos

| Valor API | Etiqueta UI |
| --- | --- |
| `disponible` | Disponible |
| `mantenimiento` | En mantenimiento |
| `en_ruta` | En ruta |

### Flotas

| Valor API | Etiqueta UI |
| --- | --- |
| `liviana` | Liviana |
| `pesada` | Pesada |
| `ligera` | Ligera |

### Tipos de vehiculo

| Valor API | Etiqueta UI |
| --- | --- |
| `pickup` | Pickup |
| `camion` | Camion |
| `sedan` | Sedan |
| `rastra` | Rastra |

### Asignaciones de ruta

| Valor API | Etiqueta UI |
| --- | --- |
| `pendiente` | Pendiente |
| `aprobada` | Aprobada |
| `en_progreso` | En progreso |
| `finalizada` | Finalizada |
| `cancelada` | Cancelada |

### Combustible

| Valor API | Etiqueta UI |
| --- | --- |
| `pendiente` | Pendiente |
| `completado` | Completado |

## 16. Manejo de respuestas y errores

Patrones de respuesta:

- Muchos endpoints devuelven `{ data: ... }`.
- Algunos devuelven directamente un Resource JSON.
- Algunos endpoints paginados devuelven colecciones Laravel con `data`, `links` y `meta`.

El cliente API debe normalizar respuestas:

```ts
function unwrapData(response) {
  return response.data?.data ?? response.data;
}
```

Errores:

- `401`: sesion expirada o token invalido. Cerrar sesion local.
- `403`: sin permiso. Mostrar mensaje y ocultar accion en proximas vistas.
- `404`: recurso no encontrado. Mostrar pantalla de no encontrado.
- `422`: validacion o regla de negocio. Mostrar errores por campo si existe `errors`; si solo viene `message`, mostrar alerta general.
- `500`: error inesperado. Mostrar alerta general y registrar detalle para depuracion.

## 17. Cliente HTTP recomendado

Crear un cliente centralizado:

- `api/auth.ts`
- `api/vehicles.ts`
- `api/fleets.ts`
- `api/drivers.ts`
- `api/routes.ts`
- `api/vehicleRoutes.ts`
- `api/fuelSupplies.ts`
- `api/maintenances.ts`
- `api/roles.ts`

Responsabilidades:

- Agregar header Bearer.
- Manejar `401`.
- Convertir parametros de filtros.
- Normalizar `data`.
- Exponer metodos con nombres de negocio, no URLs en componentes.

Ejemplo de interfaz:

```ts
type Paginated<T> = {
  data: T[];
  links?: unknown;
  meta?: unknown;
};

type ApiValidationError = {
  message: string;
  errors?: Record<string, string[]>;
};
```

## 18. Formularios y validaciones frontend

Validar en cliente para mejorar experiencia, pero confiar en backend como fuente final.

Validaciones importantes:

- Fechas de salida de rutas: hoy o futuro.
- Licencia de conductor: fecha futura.
- Combustible: 0 a 100%.
- Galones y costos: positivos.
- Peso de carga: no superar capacidad del vehiculo seleccionado.
- Compatibilidad flota/vehiculo.
- Rutas: origen y destino obligatorios.
- No permitir completar orden ya completada.
- No permitir editar asignacion que no este pendiente.

## 19. Pantallas minimas por rol

### Administrador

- Login.
- Dashboard.
- Roles: listado, detalle, crear, editar, eliminados.
- Vehiculos: listado, detalle, crear, editar, eliminados.
- Flotas: listado, detalle, crear, editar, administrar vehiculos, eliminados.
- Conductores: listado, detalle, crear, editar, asignar/desvincular vehiculo, eliminados.
- Rutas: listado, detalle, crear, editar, eliminados.
- Asignaciones de ruta: listado, detalle, crear, editar, eliminados.
- Combustible: listado, detalle, crear, editar/completar, eliminados.
- Mantenimientos: listado, detalle, crear, editar.
- Perfil / logout.

### Logistica

- Login.
- Dashboard.
- Vehiculos: listado, detalle, crear, editar, eliminados.
- Flotas: listado, detalle, crear, editar, administrar vehiculos, eliminados.
- Conductores: listado, detalle, crear, editar, asignar/desvincular vehiculo, eliminados.
- Rutas: listado, detalle, crear, editar, eliminados.
- Asignaciones de ruta: listado, detalle, crear, editar, eliminados.
- Combustible: listado, detalle, crear, editar/completar, eliminados.
- Mantenimientos: listado, detalle, crear, editar.
- Perfil / logout.

### Conductor

- Login.
- Dashboard de consulta.
- Vehiculos: listado y detalle.
- Rutas: listado y detalle.
- Mantenimientos: listado y detalle.
- Perfil / logout.

## 20. Flujos criticos de negocio

### Crear asignacion de ruta

1. Usuario selecciona vehiculo disponible.
2. Usuario selecciona ruta.
3. Usuario ingresa peso y salida.
4. Front valida peso contra capacidad.
5. API calcula combustible y llegada.
6. Si combustible alcanza, queda aprobada y vehiculo en ruta.
7. Si no alcanza, queda pendiente y se crea orden de abastecimiento.
8. Front muestra resultado y link a asignacion/abastecimiento.

### Completar abastecimiento

1. Usuario abre orden pendiente.
2. Usuario confirma completar.
3. API pone combustible del vehiculo al 100%.
4. API aprueba ruta pendiente relacionada.
5. API pone vehiculo en ruta.
6. Front actualiza listas de abastecimiento, vehiculo y asignacion.

### Finalizacion automatica de ruta

La API sincroniza estados al consultar asignaciones:

- Si una ruta `aprobada` ya alcanzo su salida, pasa a `en_progreso`.
- Si una ruta `en_progreso` ya alcanzo llegada estimada, pasa a `finalizada`.
- Al finalizar, vehiculo vuelve a `disponible`, suma kilometraje y descuenta combustible.

Implicacion frontend:

- Refrescar listados despues de abrir `/vehicle-route` o detalle.
- Mostrar que el estado puede cambiar al recargar datos.

### Gestion de flota

1. Crear flota.
2. Asignar vehiculos compatibles y disponibles.
3. Visualizar detalle con vehiculos.
4. Desvincular vehiculos que no esten en ruta.
5. Solo eliminar flota si no tiene vehiculos asignados.

### Gestion de conductor

1. Crear conductor a partir de usuario con rol `Conductor`.
2. Asignar a vehiculo disponible y sin conductor.
3. Desvincular cuando el vehiculo no este en ruta.
4. Solo eliminar conductor sin vehiculo asignado.

## 21. Requerimientos backend detectados para frontend completo

Para que todas las pantallas funcionen sin atajos, conviene agregar:

1. Modulo de usuarios:
   - `GET /users`
   - `GET /users?role=Conductor`
   - `POST /users`
   - `PATCH /users/{user}`
   - `DELETE /users/{user}`
   - `POST /users/{user}/restore`

2. Endpoint de usuario actual:
   - `GET /me`

3. Endpoint para mantenimientos eliminados/restauracion, si se desea consistencia:
   - `GET /maintenances?trashed=true`
   - `POST /maintenances/{maintenance}/restore`

4. Respuestas de vehiculo con ids planos:
   - Actualmente `VehicleResource` usa claves `fleet_id` y `driver_id`, pero cuando carga relaciones devuelve objetos Resource.
   - Para frontend es mas claro devolver `fleet`, `fleet_id`, `driver`, `driver_id` por separado.

5. Filtros adicionales:
   - `fuel-supplies?status=pendiente`
   - `maintenances?date_from=&date_to=`
   - `vehicle-route?date_from=&date_to=`

## 22. Orden sugerido de desarrollo

1. Cliente HTTP, autenticacion, layout protegido y control de roles.
2. Dashboard basico.
3. Catalogos base: vehiculos, rutas, flotas.
4. Conductores y asignacion conductor-vehiculo.
5. Asignacion vehiculo-ruta.
6. Abastecimientos y flujo de completar.
7. Mantenimientos.
8. Roles.
9. Pantallas de eliminados/restauracion.
10. Pulido: loaders, empty states, filtros, paginacion, mensajes de validacion y pruebas end-to-end.

## 23. Checklist de aceptacion

- Login guarda token y usuario.
- Logout elimina token y redirige.
- Navegacion cambia segun rol.
- `401` cierra sesion.
- `403` muestra mensaje de permisos.
- Todos los listados cargan y muestran estado vacio.
- Todos los formularios muestran errores `422`.
- Los CRUD principales funcionan para Administrador/Logistica.
- Conductor solo puede consultar vehiculos, rutas y mantenimientos.
- Se puede crear una ruta y ver distancia/tiempo calculados.
- Se puede crear vehiculo con validaciones numericas.
- Se puede crear flota y asignar vehiculos compatibles.
- Se puede crear conductor y asignarlo a vehiculo disponible.
- Se puede asignar ruta a vehiculo disponible.
- Si falta combustible, se crea abastecimiento pendiente.
- Al completar abastecimiento, la ruta pendiente queda aprobada.
- Se pueden ver y restaurar registros eliminados donde existe endpoint.
- Los estados se actualizan al refrescar datos de asignaciones.

