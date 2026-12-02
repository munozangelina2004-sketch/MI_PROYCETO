# Práctica 4. Evolución del sistema de recepción y atención de personas

## Sistema inicial

El prototipo implementa los procesos 3 (Citas y turnos) y 4 (Comunicación). La versión inicial permite registrar y listar citas y comunicaciones en el navegador. Acepta registros incompletos y citas duplicadas, y carece de seguimiento de comunicaciones.

## Mejora 1. Validación de citas

Se añadió una validación de nombre, fecha, hora y departamento. El sistema exige una fecha futura e impide reservar dos veces el mismo departamento a la misma hora y fecha. El propósito es reducir registros incompletos y evitar conflictos de agenda.

## Mejora 2. Seguimiento de comunicaciones

Se añadió la validación del remitente, mensaje y canal. Las comunicaciones nuevas quedan como Pendiente y pueden pasar a Atendido o volver a Pendiente. El propósito es identificar qué comunicaciones requieren atención.

## Pruebas

Ejecutar `node --test pruebas.cjs` en la carpeta del proyecto. El resultado de ocho pruebas automáticas está en `resultados-pruebas.txt`. Los casos comprueban citas futuras, nombre vacío, duplicados, fechas pasadas, citas simultáneas en departamentos distintos, mensajes vacíos, estado inicial y cambio de estado. Las pruebas ejecutan las reglas de negocio. Para comprobar la interfaz, abrir index.html, registrar una cita válida y repetirla, intentar guardar un mensaje vacío, registrar uno válido, marcarlo como atendido y recargar la página.

## Comparación y limitaciones

La versión final incorpora controles para prevenir registros inválidos y conflictos, y permite distinguir comunicaciones pendientes de atendidas. Los registros viven en el navegador. Los datos de citas de la versión inicial usan un almacenamiento independiente. El prototipo carece de servidor, autenticación y agenda compartida.

## Evidencia de versiones

Consultar el historial del repositorio una vez guardados los tres commits. Adjuntar al informe las capturas del historial y de las pruebas realizadas en el navegador.
