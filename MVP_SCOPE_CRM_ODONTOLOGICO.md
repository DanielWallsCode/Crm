# MVP Scope - CRM Odontologico

## 1. Objetivo Del MVP

El MVP del CRM odontologico debe permitir gestionar el flujo operativo minimo de un consultorio odontologico:

**Paciente -> Turno -> Atencion -> Evolucion clinica -> Pago -> Proximo turno.**

El objetivo no es tener todas las funcionalidades avanzadas listas, sino validar que el sistema puede acompanar el circuito principal de trabajo diario entre recepcion, profesional odontologico y administracion.

## 2. Principio Central Del MVP

La ficha del paciente es el centro del sistema.

Toda informacion importante debe poder relacionarse con un paciente:

- Datos personales.
- Turnos.
- Tratamientos.
- Evoluciones.
- Pagos.
- Saldos.
- Alertas basicas.

Los modulos Agenda, Clinica, Caja y Dashboard deben funcionar como vistas globales, pero el paciente debe ser el punto de conexion principal.

## 3. Flujo Principal Del MVP

El flujo minimo que debe quedar definido es:

1. Recepcion crea o busca un paciente.
2. Se completa la ficha administrativa minima.
3. Se agenda un turno para el paciente.
4. El turno aparece en Agenda.
5. Recepcion cambia el estado del turno segun avance la atencion.
6. El profesional abre la ficha del paciente.
7. El profesional revisa antecedentes o informacion relevante.
8. Se crea o continua un tratamiento.
9. Se registra una evolucion clinica.
10. Se define un proximo paso o proximo control.
11. Recepcion registra un pago total o parcial.
12. El sistema muestra el saldo del paciente.
13. Se agenda un proximo turno si corresponde.
14. Caja permite revisar movimientos del dia.
15. Dashboard resume turnos, pendientes y alertas basicas.

## 4. Modulos Que Entran En El MVP

### 4.1 Pacientes

Pacientes entra como modulo principal del MVP.

Debe incluir:

- Listado de pacientes.
- Busqueda por nombre, DNI, telefono o email.
- Filtros basicos por estado.
- Crear paciente.
- Editar paciente.
- Ver ficha del paciente.
- Ver estado general del paciente.
- Ver saldo/deuda.
- Ver proximo turno.
- Ver tratamientos asociados.
- Ver evoluciones asociadas.
- Ver pagos asociados.
- Acciones rapidas desde la ficha:
  - Agendar turno.
  - Registrar pago.
  - Crear tratamiento.
  - Cargar evolucion.

Campos minimos del paciente:

- Nombre.
- Apellido.
- DNI.
- Telefono.
- Email.
- Fecha de nacimiento.
- Obra social.
- Numero de afiliado.
- Estado.
- Notas internas.

Estados sugeridos del paciente:

- Activo.
- En tratamiento.
- Con deuda.
- Inactivo.

Reglas minimas:

- No crear paciente sin nombre y apellido.
- DNI o telefono deberian ser requeridos para evitar fichas sin identificacion.
- El DNI deberia usarse como referencia principal para evitar duplicados.
- La ficha del paciente debe ser accesible desde Pacientes, Agenda, Clinica y Caja.

### 4.2 Agenda

Agenda entra en el MVP porque organiza la atencion diaria.

Debe incluir:

- Vista diaria.
- Vista semanal.
- Crear turno.
- Ver detalle de turno.
- Cambiar estado del turno.
- Reprogramar turno.
- Cancelar turno.
- Marcar como no asistio.
- Bloquear horario basico.
- Filtrar por profesional.
- Filtrar por estado.
- Filtrar por fecha.

Campos minimos del turno:

- Paciente.
- Profesional.
- Box o consultorio.
- Fecha.
- Hora.
- Duracion.
- Tipo de turno.
- Estado.
- Notas.

Estados del turno:

- Pendiente.
- Confirmado.
- En espera.
- En atencion.
- Finalizado.
- Cancelado.
- No asistio.

Flujo de estado recomendado:

**Pendiente -> Confirmado -> En espera -> En atencion -> Finalizado.**

Salidas laterales:

**Cancelado / No asistio.**

Reglas minimas:

- Todo turno debe estar asociado a un paciente.
- No deberia permitirse crear un turno sin fecha y hora.
- No deberia permitirse crear un turno sin profesional.
- No deberia permitirse crear un turno sin paciente.
- El detalle del turno debe permitir ir a la ficha del paciente.
- Un turno cancelado o marcado como no asistio debe quedar visible en el historial.

### 4.3 Clinica

Clinica entra en el MVP en version basica.

Debe incluir:

- Listado de tratamientos.
- Crear tratamiento.
- Ver detalle de tratamiento.
- Asociar tratamiento a paciente.
- Registrar evolucion clinica.
- Ver historial de evoluciones.
- Ver prioridad del tratamiento.
- Ver proxima accion.
- Acceder a la ficha del paciente desde un tratamiento.

Campos minimos del tratamiento:

- Paciente.
- Nombre del tratamiento.
- Pieza o zona.
- Profesional.
- Estado.
- Prioridad.
- Descripcion.
- Fecha de inicio.
- Proxima accion.
- Importe estimado opcional.

Estados del tratamiento:

- Planificado.
- En curso.
- En observacion.
- Finalizado.

Prioridades:

- Alta.
- Media.
- Baja.

Campos minimos de evolucion clinica:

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

Reglas minimas:

- Toda evolucion debe estar asociada a un paciente.
- Idealmente, toda evolucion debe estar asociada a un tratamiento.
- La evolucion debe guardar fecha y profesional.
- Las evoluciones deben verse en la ficha del paciente.
- Un tratamiento puede tener muchas evoluciones.
- La evolucion no deberia eliminarse libremente en una etapa futura; para el MVP puede dejarse preparado visualmente.

### 4.4 Caja

Caja entra en el MVP en version basica.

Debe incluir:

- Registrar pago.
- Registrar pago total.
- Registrar pago parcial.
- Ver movimientos del dia.
- Ver pagos asociados a paciente.
- Ver saldo/deuda del paciente.
- Ver pendientes basicos.
- Cierre de caja basico visual o funcional simple.

Campos minimos del pago:

- Paciente.
- Tratamiento asociado opcional.
- Concepto.
- Monto.
- Metodo de pago.
- Estado.
- Fecha.
- Notas.
- Comprobante opcional visual.

Medios de pago:

- Efectivo.
- Transferencia.
- Tarjeta.
- Mercado Pago.
- Obra social.

Estados de pago:

- Pagado.
- Parcial.
- Pendiente.
- Anulado.

Reglas minimas:

- Todo pago debe estar asociado a un paciente.
- Un pago puede estar asociado a un tratamiento.
- El sistema debe poder mostrar el total pagado y el saldo pendiente.
- Un pago parcial debe dejar saldo restante visible.
- Los pagos del dia deben poder verse desde Caja.
- La ficha del paciente debe mostrar pagos y saldo.

### 4.5 Dashboard

Dashboard entra en el MVP como vista de resumen.

Debe incluir:

- Turnos de hoy.
- Pacientes en espera.
- Pacientes con deuda.
- Tratamientos activos.
- Evoluciones pendientes o tratamientos sin ultima evolucion.
- Alertas basicas.
- Accesos rapidos:
  - Nuevo paciente.
  - Nuevo turno.
  - Registrar pago.
  - Crear tratamiento.

Reglas minimas:

- Dashboard debe ser una vista de consulta y acceso rapido.
- No debe ser el modulo que mas logica tenga al inicio.
- Debe alimentarse visualmente de Pacientes, Agenda, Clinica y Caja.
- Si todavia no hay backend, puede mostrar datos mock representativos.

## 5. Funcionalidades Que Quedan Fuera Del MVP

Las siguientes funcionalidades no entran en el MVP inicial. Pueden quedar preparadas visualmente o documentadas para fases posteriores:

- Odontograma editable completo.
- Adjuntos clinicos reales.
- Carga real de radiografias o imagenes.
- Consentimientos firmados.
- Firma digital.
- Notificaciones por WhatsApp.
- Notificaciones por email.
- Recordatorios automaticos.
- Auditoria completa de acciones.
- Roles y permisos avanzados.
- Configuracion avanzada de usuarios.
- Reportes avanzados.
- Exportacion PDF.
- Exportacion Excel.
- Facturacion.
- Integraciones con obras sociales.
- Integraciones externas.
- Planes de pago complejos.
- Presupuestos avanzados con aprobacion/rechazo formal.
- Historial de cambios clinicos completo.
- Multi-sucursal.
- Inventario o stock.
- Configuracion avanzada de horarios laborales.

## 6. Funcionalidades Que Pueden Quedar Visuales En El MVP

Estas funcionalidades pueden aparecer en la interfaz, pero no necesariamente deben tener logica completa en la primera version:

- Odontograma visual basico.
- Adjuntos visuales.
- Presupuestos simples.
- Planes de pago como pestana visual.
- Cierre de caja visual.
- Alertas clinicas simples.
- Recordatorios visuales.
- Archivos del paciente.
- Consentimientos como indicador visual.

## 7. Orden Recomendado De Implementacion Logica

Cuando se avance con backend, el orden sugerido es:

### Etapa 1 - Pacientes

- Modelo de paciente.
- Crear paciente.
- Editar paciente.
- Listar pacientes.
- Buscar pacientes.
- Ver ficha del paciente.

### Etapa 2 - Agenda

- Modelo de turno.
- Crear turno.
- Listar turnos.
- Ver turnos por dia.
- Ver turnos por paciente.
- Cambiar estado.
- Reprogramar.
- Cancelar.
- Marcar no asistio.

### Etapa 3 - Clinica

- Modelo de tratamiento.
- Modelo de evolucion.
- Crear tratamiento.
- Listar tratamientos por paciente.
- Crear evolucion.
- Listar evoluciones por paciente y tratamiento.

### Etapa 4 - Caja

- Modelo de pago.
- Registrar pago.
- Ver pagos por paciente.
- Calcular saldo basico.
- Ver movimientos del dia.
- Ver pendientes basicos.

### Etapa 5 - Dashboard

- KPIs reales.
- Turnos del dia reales.
- Pacientes con deuda reales.
- Tratamientos activos reales.
- Alertas basicas reales.

## 8. Reglas De Producto Del MVP

- El paciente es el centro del sistema.
- Toda accion importante debe poder asociarse a un paciente.
- El flujo principal debe ser simple y recorrible.
- No agregar complejidad antes de cerrar **Paciente -> Turno -> Atencion -> Evolucion -> Pago**.
- Los modulos deben estar conectados visualmente entre si.
- La ficha del paciente debe permitir acceder a turnos, tratamientos, evoluciones y pagos.
- Agenda, Clinica y Caja deben permitir volver a la ficha del paciente.
- El Dashboard no debe reemplazar a los modulos, solo resumirlos.
- Las funciones avanzadas pueden quedar visualmente preparadas, pero no deben bloquear el MVP.
- La logica debe construirse despues de tener claro el flujo funcional.

## 9. Criterio Para Decidir Si Una Funcionalidad Entra O No Entra

Una funcionalidad entra al MVP si cumple al menos una de estas condiciones:

- Es necesaria para crear o gestionar un paciente.
- Es necesaria para agendar o atender un turno.
- Es necesaria para registrar una evolucion clinica.
- Es necesaria para registrar un pago o saldo.
- Es necesaria para recorrer el flujo principal del consultorio.
- Es necesaria para que la ficha del paciente tenga sentido.

Una funcionalidad queda fuera del MVP si:

- Es avanzada.
- Requiere integraciones externas.
- Requiere logica legal o contable compleja.
- No afecta directamente el flujo **Paciente -> Turno -> Atencion -> Evolucion -> Pago**.
- Puede resolverse visualmente por ahora sin logica real.

## 10. Resultado Esperado

El resultado esperado del MVP es que el CRM permita recorrer de manera completa el circuito principal de trabajo de un consultorio odontologico:

**Crear paciente, agendar turno, atender, registrar evolucion clinica, registrar pago y dejar preparado el proximo seguimiento.**

El sistema debe sentirse simple, ordenado y centrado en el paciente.
