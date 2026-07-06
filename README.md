# Uber Clone Frontend - CS2031 DBP 2026-1

## Integrantes:

- Leonardo Julian Huanay Quiroz
- Emily Alessandra Chacon Ttito

## Pantallas implementadas

| # | Pantalla | ¿Hecho? | Endpoints requeridos |
|---|---|---|---|
| 1 | **Login / Registro** — formulario con email, contraseña y selector de rol. Guarda el JWT en `localStorage`, lo adjunta en cada request como `Authorization: Bearer <token>` y redirige según rol | ✅ | `POST /auth/register` · `POST /auth/login` · `GET /users/me` |
| 2 | **Dashboard pasajero** — muestra nombre del usuario, botón para pedir viaje y lista de sus viajes con badge de estado (`PENDING` / `IN_PROGRESS` / `COMPLETED`) | ✅ | `GET /users/me` · `GET /trips` |
| 3 | **Solicitar viaje** — muestra conductores disponibles antes de confirmar, formulario con origen y destino, llama `POST /trips` y redirige al detalle del viaje creado | ✅ | `GET /drivers/available` · `POST /trips` |
| 4 | **Detalle de viaje (pasajero)** — muestra pickup, dropoff, estado y conductor asignado (nombre + rating) o "buscando conductor..." si `driver` es `null`. Si el viaje está `COMPLETED` y `passengerRating` es `null`, muestra formulario de calificación (1–5 estrellas + comentario opcional). Hace polling cada 3–5 s mientras el estado sea `PENDING` o `IN_PROGRESS` |  | `GET /trips/{id}` · `POST /trips/{id}/rate` |
| 5 | **Dashboard conductor** — muestra su propio rating, lista viajes `PENDING` con botón "Aceptar" y resalta al inicio el viaje activo (`IN_PROGRESS`) con botón "Completar viaje" | ✅ | `GET /users/me` · `GET /trips/pending` · `GET /trips/my` · `PATCH /trips/{id}/accept` |
| 6 | **Detalle de viaje (conductor)** — muestra pickup, dropoff y datos del pasajero. Botón "Completar viaje" si el estado es `IN_PROGRESS`. Muestra resumen tras completar |  | `GET /trips/{id}` · `PATCH /trips/{id}/complete` |
| 7 | **Historial** — tabla de viajes pasados para ambos roles con filtro por estado |  | `GET /trips` (PASSENGER) · `GET /trips/my` (DRIVER) |