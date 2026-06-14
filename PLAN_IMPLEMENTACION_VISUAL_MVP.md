# Plan de Implementacion Visual del MVP - CRM Odontologico

## 1. Objetivo Del Plan

Este plan ordena las tareas visuales necesarias para cerrar el MVP frontend del CRM odontologico antes de avanzar con logica, backend o persistencia real.

El MVP visual debe permitir recorrer el flujo principal:

**Paciente -> Turno -> Atencion -> Evolucion clinica -> Pago -> Proximo turno.**

El objetivo de esta etapa es que el sistema pueda sentirse completo desde la experiencia de usuario, aun trabajando con datos mock. La logica real, persistencia y conexion con backend se abordaran en una etapa posterior.

## 2. Criterio General De Trabajo

Reglas de trabajo para esta etapa:

- Primero se completa la experiencia visual.
- Se trabaja con datos mock.
- Cada etapa debe dejar pantallas recorribles.
- Cada modulo debe tener estados visuales: vacio, carga, error y exito.
- No se debe conectar backend todavia.
- No se debe implementar persistencia real todavia.
- La ficha del paciente debe ser el centro del sistema.
- Los modulos Agenda, Clinica, Caja y Dashboard deben conectarse visualmente con Pacientes.
- Cada etapa debe dejar componentes reutilizables cuando corresponda.

## 3. Etapa 0 - Base Visual Del Sistema

### Objetivo

Unificar la estructura visual general antes de mejorar modulos especificos.

### Tareas

- Revisar layout general.
- Unificar sidebar.
- Unificar header.
- Definir navegacion principal.
- Revisar responsive desktop, tablet y mobile.
- Definir sistema de colores.
- Definir estilos de tipografia, espaciado y sombras.
- Crear o mejorar componentes base:
  - `KpiCard`
  - `StatusBadge`
  - `PriorityBadge`
  - `DataTable`
  - `SidePanel` / `Drawer`
  - `ConfirmDialog`
  - `EmptyState`
  - `LoadingSkeleton`
  - `ErrorState`
  - `Toast`
  - `Tabs`
  - `SearchAndFiltersBar`
- Ordenar datos mock para que sean consistentes entre modulos.
- Definir estados visuales globales:
  - Sin datos.
  - Cargando.
  - Error.
  - Accion exitosa.
  - Confirmacion requerida.

### Resultado Esperado

El sistema debe tener una base visual consistente y reutilizable para implementar el resto de modulos.

## 4. Etapa 1 - Pacientes Visual

### Objetivo

Dejar Pacientes como centro visual del CRM.

### Tareas

- Mejorar listado de pacientes.
- Agregar buscador claro.
- Agregar filtros visuales.
- Mostrar estado del paciente.
- Mostrar obra social.
- Mostrar telefono/email.
- Mostrar saldo/deuda.
- Mostrar ultimo turno o ultima visita.
- Mostrar proximo turno.
- Agregar acciones rapidas por paciente.
- Mejorar formulario visual de crear paciente.
- Mejorar formulario visual de editar paciente.
- Disenar ficha del paciente como pantalla principal.

### Ficha Del Paciente

La ficha del paciente debe incluir pestanas:

- Resumen.
- Datos personales.
- Turnos.
- Tratamientos.
- Evoluciones.
- Odontograma.
- Pagos.
- Presupuestos.
- Archivos.

Dentro del resumen de la ficha mostrar:

- Datos principales.
- Alertas clinicas/administrativas.
- Saldo o deuda.
- Proximo turno.
- Tratamientos activos.
- Ultima evolucion.
- Pagos recientes.
- Timeline de actividad.
- Acciones rapidas:
  - Agendar turno.
  - Registrar pago.
  - Crear tratamiento.
  - Cargar evolucion.
  - Crear presupuesto.

### Estados Visuales A Contemplar

- Paciente sin turnos.
- Paciente sin tratamientos.
- Paciente sin evoluciones.
- Paciente sin pagos.
- Paciente con deuda.
- Paciente con alerta clinica.
- Listado vacio.
- Busqueda sin resultados.

### Resultado Esperado

Desde la ficha del paciente se debe poder entender toda la situacion del paciente y acceder visualmente a las acciones principales del CRM.

## 5. Etapa 2 - Agenda Visual

### Objetivo

Dejar definida la experiencia visual para gestionar turnos y disponibilidad.

### Tareas

- Mejorar vista diaria.
- Mejorar vista semanal.
- Representar turnos como cards.
- Diferenciar visualmente bloqueos horarios.
- Agregar filtros por:
  - Fecha.
  - Profesional.
  - Estado.
  - Box/consultorio.
- Disenar detalle visual de turno.
- Disenar flujo de cambio de estado.
- Disenar drawer/modal de nuevo turno.
- Disenar drawer/modal de reprogramar turno.
- Agregar acceso visual a ficha del paciente desde el turno.
- Mostrar deuda o alerta del paciente dentro del detalle del turno cuando corresponda.

### Estados Visuales De Turno

- Pendiente.
- Confirmado.
- En espera.
- En atencion.
- Finalizado.
- Cancelado.
- No asistio.

Flujo visual recomendado:

**Pendiente -> Confirmado -> En espera -> En atencion -> Finalizado.**

Salidas laterales:

**Cancelado / No asistio.**

### Estados Visuales A Contemplar

- Dia sin turnos.
- Profesional sin turnos.
- Semana sin turnos.
- Turno cancelado.
- Turno no asistido.
- Horario bloqueado.
- Error visual al intentar accion simulada.
- Loading de agenda.

### Resultado Esperado

La agenda debe permitir entender rapidamente que pacientes se atienden, en que estado esta cada turno y como se conecta cada turno con la ficha del paciente.

## 6. Etapa 3 - Clinica Visual

### Objetivo

Dejar definida la experiencia visual para tratamientos, evoluciones y seguimiento clinico.

### Tareas

- Mejorar listado de tratamientos.
- Representar tratamientos en tabla o cards.
- Mostrar paciente asociado.
- Mostrar estado del tratamiento.
- Mostrar prioridad.
- Mostrar pieza o zona.
- Mostrar profesional.
- Mostrar proxima accion.
- Disenar detalle de tratamiento.
- Disenar timeline de evoluciones.
- Disenar formulario visual de evolucion clinica.
- Disenar odontograma visual basico.
- Disenar seccion visual de adjuntos clinicos.
- Agregar acceso visual a ficha del paciente desde tratamiento/evolucion.

### Estados De Tratamiento

- Planificado.
- En curso.
- En observacion.
- Finalizado.

### Prioridades

- Alta.
- Media.
- Baja.

### Formulario Visual De Evolucion Clinica

- Paciente.
- Tratamiento asociado.
- Profesional.
- Fecha.
- Procedimiento realizado.
- Hallazgos.
- Indicaciones.
- Proximo paso.
- Proximo control.
- Notas adicionales.
- Adjuntos visuales.

### Estados Visuales A Contemplar

- Tratamiento sin evoluciones.
- Paciente sin tratamientos.
- Evolucion cargada visualmente.
- Tratamiento finalizado.
- Tratamiento con prioridad alta.
- Odontograma sin datos.
- Adjuntos vacios.
- Loading de clinica.
- Error visual simulado.

### Resultado Esperado

Clinica debe permitir visualizar como el profesional va a revisar tratamientos, registrar evolucion y entender el seguimiento del paciente.

## 7. Etapa 4 - Caja Visual

### Objetivo

Dejar definida la experiencia visual para pagos, saldos, presupuestos, pendientes y cierre de caja.

### Tareas

- Organizar Caja en pestanas:
  - Movimientos.
  - Pendientes.
  - Presupuestos.
  - Planes de pago.
  - Cierre de caja.
- Mejorar listado de movimientos.
- Disenar drawer/modal de registrar pago.
- Representar pago total.
- Representar pago parcial.
- Mostrar saldo restante.
- Mostrar pagos por paciente.
- Mostrar pendientes basicos.
- Disenar presupuesto simple.
- Disenar plan de pago visual.
- Disenar cierre de caja visual.
- Mostrar resumen por medio de pago.

### Medios De Pago

- Efectivo.
- Transferencia.
- Tarjeta.
- Mercado Pago.
- Obra social.

### Estados Visuales De Pago

- Pagado.
- Parcial.
- Pendiente.
- Anulado.

### Cierre De Caja Visual

- Medio de pago.
- Total esperado.
- Total informado.
- Diferencia.
- Observaciones.

### Estados Visuales A Contemplar

- Sin movimientos.
- Sin pendientes.
- Sin presupuestos.
- Pago parcial.
- Pago anulado.
- Cierre con diferencia.
- Cierre sin diferencia.
- Loading de caja.
- Error visual simulado.

### Resultado Esperado

Caja debe dejar claro como se visualizaran cobros, deuda, pagos parciales y cierre diario, aunque todavia no exista logica real.

## 8. Etapa 5 - Dashboard Visual

### Objetivo

Dejar el Dashboard como resumen visual del estado operativo del dia.

### Tareas

- Mejorar KPIs principales.
- Mostrar turnos del dia.
- Mostrar pacientes en espera.
- Mostrar pacientes con deuda.
- Mostrar tratamientos activos.
- Mostrar evoluciones pendientes.
- Mostrar alertas basicas.
- Mostrar timeline de proximos turnos.
- Mostrar prioridades administrativas y clinicas.
- Agregar accesos rapidos:
  - Nuevo paciente.
  - Nuevo turno.
  - Registrar pago.
  - Crear tratamiento.
- Conectar visualmente las cards del Dashboard con los modulos correspondientes.

### Estados Visuales A Contemplar

- Dia sin turnos.
- Sin alertas.
- Sin pendientes.
- Loading del Dashboard.
- Error visual simulado.

### Resultado Esperado

El Dashboard debe funcionar como pantalla de apertura de jornada y permitir entender rapidamente que requiere atencion.

## 9. Entregables Por Etapa

Para cada etapa, incluir:

- Pantallas a revisar o crear.
- Componentes involucrados.
- Estados visuales necesarios.
- Datos mock necesarios.
- Acciones visuales simuladas.
- Criterio de aceptacion visual.
- Riesgos o dependencias con otras etapas.

## 10. Criterios De Aceptacion Globales

El MVP visual se considera cerrado cuando:

- El flujo **Paciente -> Turno -> Atencion -> Evolucion clinica -> Pago -> Proximo turno** se puede recorrer visualmente.
- La ficha del paciente funciona como centro del sistema.
- Agenda, Clinica y Caja permiten volver visualmente a la ficha del paciente.
- Todas las pantallas principales tienen empty states.
- Todas las acciones principales tienen feedback visual.
- Los estados visuales son consistentes.
- El diseno es responsive.
- Los componentes reutilizables se usan de forma consistente.
- No se agrego backend ni persistencia real.
- Los datos mock son coherentes entre modulos.

## 11. Resultado Esperado Del Documento

El archivo debe servir como guia de trabajo para implementar el MVP visual por etapas, sin perder el foco ni mezclar todavia logica/backend.
