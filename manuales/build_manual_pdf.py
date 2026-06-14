from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics

OUT_DIR = Path(r'C:\Users\Usuario\Documents\CRM - ODONTOLOGICO\manuales')
OUT_DIR.mkdir(exist_ok=True)
PDF = OUT_DIR / 'Manual_CRM_Odontologico.pdf'

TEAL = colors.HexColor('#0F766E')
DARK = colors.HexColor('#0F172A')
MUTED = colors.HexColor('#475569')
LIGHT = colors.HexColor('#F1F5F9')
PALE = colors.HexColor('#E0F2F1')
BORDER = colors.HexColor('#CBD5E1')
WHITE = colors.white

# Use Calibri-like built-ins for reliable Windows rendering.
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name='ManualTitle', parent=styles['Title'], fontName='Helvetica-Bold', fontSize=26, leading=31, textColor=TEAL, alignment=TA_LEFT, spaceAfter=8))
styles.add(ParagraphStyle(name='ManualSub', parent=styles['Normal'], fontName='Helvetica', fontSize=11.5, leading=16, textColor=MUTED, spaceAfter=14))
styles.add(ParagraphStyle(name='H1Manual', parent=styles['Heading1'], fontName='Helvetica-Bold', fontSize=15.5, leading=19, textColor=TEAL, spaceBefore=12, spaceAfter=7, keepWithNext=True))
styles.add(ParagraphStyle(name='H2Manual', parent=styles['Heading2'], fontName='Helvetica-Bold', fontSize=12.5, leading=15, textColor=DARK, spaceBefore=8, spaceAfter=5, keepWithNext=True))
styles.add(ParagraphStyle(name='BodyManual', parent=styles['BodyText'], fontName='Helvetica', fontSize=9.8, leading=13.2, textColor=DARK, spaceAfter=5))
styles.add(ParagraphStyle(name='SmallManual', parent=styles['BodyText'], fontName='Helvetica', fontSize=8.7, leading=11.2, textColor=DARK))
styles.add(ParagraphStyle(name='SmallBold', parent=styles['BodyText'], fontName='Helvetica-Bold', fontSize=8.8, leading=11.2, textColor=DARK))
styles.add(ParagraphStyle(name='NoteTitle', parent=styles['BodyText'], fontName='Helvetica-Bold', fontSize=9.4, leading=12, textColor=TEAL, spaceAfter=2))
styles.add(ParagraphStyle(name='Footer', parent=styles['BodyText'], fontName='Helvetica', fontSize=7.5, leading=9, textColor=MUTED, alignment=TA_CENTER))
styles.add(ParagraphStyle(name='BulletManual', parent=styles['BodyText'], fontName='Helvetica', fontSize=9.5, leading=12.5, leftIndent=14, firstLineIndent=-7, bulletIndent=5, textColor=DARK, spaceAfter=2.5))
styles.add(ParagraphStyle(name='StepManual', parent=styles['BodyText'], fontName='Helvetica', fontSize=9.5, leading=12.5, leftIndent=18, firstLineIndent=-10, textColor=DARK, spaceAfter=2.5))

story = []

def P(text, style='BodyManual'):
    story.append(Paragraph(text, styles[style]))

def H1(text):
    story.append(Paragraph(text, styles['H1Manual']))

def H2(text):
    story.append(Paragraph(text, styles['H2Manual']))

def bullets(items):
    for item in items:
        story.append(Paragraph('• ' + item, styles['BulletManual']))

def steps(items):
    for i, item in enumerate(items, 1):
        story.append(Paragraph(f'{i}. {item}', styles['StepManual']))

def note(title, text):
    tbl = Table([[Paragraph(title, styles['NoteTitle']), Paragraph(text, styles['SmallManual'])]], colWidths=[1.35*inch, 5.0*inch])
    tbl.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), PALE),
        ('BOX', (0,0), (-1,-1), 0.6, colors.HexColor('#99F6E4')),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 8), ('RIGHTPADDING', (0,0), (-1,-1), 8),
        ('TOPPADDING', (0,0), (-1,-1), 7), ('BOTTOMPADDING', (0,0), (-1,-1), 7),
    ]))
    story.append(tbl)
    story.append(Spacer(1, 8))

def table(headers, rows, widths):
    data = [[Paragraph(h, styles['SmallBold']) for h in headers]]
    for row in rows:
        data.append([Paragraph(str(c), styles['SmallManual']) for c in row])
    tbl = Table(data, colWidths=[w*inch for w in widths], repeatRows=1, hAlign='LEFT')
    tbl.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), LIGHT),
        ('TEXTCOLOR', (0,0), (-1,0), DARK),
        ('GRID', (0,0), (-1,-1), 0.45, BORDER),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 6), ('RIGHTPADDING', (0,0), (-1,-1), 6),
        ('TOPPADDING', (0,0), (-1,-1), 5), ('BOTTOMPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(tbl)
    story.append(Spacer(1, 8))

story.append(Paragraph('Manual de Uso - CRM Odontologico', styles['ManualTitle']))
story.append(Paragraph('Guia completa para capacitacion interna y operacion diaria de la plataforma', styles['ManualSub']))
note('Alcance', 'Describe lo implementado hasta el 31/05/2026 en el workspace actual: frontend Next.js, API Express, datos de ejemplo y conexion preparada para Supabase. Varias acciones ya tienen interfaz completa, pero todavia no guardan todo en base de datos.')

table(['Modulo', 'Objetivo principal', 'Uso esperado'], [
    ['Dashboard', 'Resumen operativo del dia', 'Ver turnos, indicadores y prioridades antes de comenzar la jornada.'],
    ['Pacientes', 'Fichas administrativas y clinicas', 'Buscar pacientes, abrir ficha, cargar datos, iniciar tratamientos, pagos y turnos.'],
    ['Agenda', 'Turnos y disponibilidad', 'Filtrar agenda diaria/semanal, cambiar estados, reprogramar y bloquear horarios.'],
    ['Clinica', 'Tratamientos, evoluciones y odontograma', 'Seguir casos clinicos, registrar evoluciones y revisar alertas por prioridad.'],
    ['Caja', 'Cobros, presupuestos y cierre diario', 'Registrar pagos, presupuestos, pendientes, planes y cierre de caja.'],
], [1.2, 2.0, 3.2])

H1('1. Vision general de la plataforma')
P('El CRM Odontologico organiza la gestion del consultorio en cinco areas conectadas por una navegacion lateral: Dashboard, Pacientes, Agenda, Clinica y Caja. En escritorio la barra lateral queda fija; en pantallas chicas se abre desde el boton de menu del encabezado.')
H2('Estado tecnico actual')
bullets([
    'Frontend construido con Next.js, React, Tailwind CSS, Framer Motion y lucide-react.',
    'API construida con Node.js, Express y TypeScript. Expone /health y /patients.',
    'Supabase/PostgreSQL esta preparado; si no hay credenciales, /patients responde con fuente mock.',
    'La mayor parte de la interfaz usa datos de demostracion definidos en archivos data.ts.',
    'Los formularios actuales sirven para entrenar el flujo operativo; en varios casos aun no persisten informacion real.'
])

H1('2. Ingreso y navegacion')
P('Al abrir la plataforma se ingresa al Dashboard. Desde la barra lateral se puede cambiar a Pacientes, Agenda, Clinica o Caja. Cada modulo tiene un encabezado, indicadores superiores y acciones contextuales.')
steps([
    'Abrir la aplicacion web en el navegador local.',
    'Usar la barra lateral para elegir el modulo de trabajo.',
    'Revisar las tarjetas de indicadores ubicadas al inicio de cada pantalla.',
    'Aplicar filtros o abrir acciones segun el flujo que corresponda.',
    'Cerrar paneles laterales con el boton X o con Cancelar cuando no se desea guardar.'
])

H1('3. Dashboard')
P('Funciona como tablero de apertura de jornada. Resume carga de agenda, pacientes activos, cobros pendientes y tratamientos abiertos.')
table(['Elemento', 'Que muestra', 'Como interpretarlo'], [
    ['KPIs superiores', 'Turnos hoy, pacientes activos, cobros pendientes y tratamientos abiertos', 'Miden carga operativa y puntos de atencion antes de atender.'],
    ['Agenda del dia', 'Lista de turnos con hora, paciente, tratamiento y estado', 'Ayuda a recepcion y profesionales a preparar la jornada.'],
    ['Buscador', 'Campo para paciente o tratamiento', 'Permite ubicar rapidamente un turno dentro de la lista visible.'],
    ['Prioridades', 'Confirmaciones, saldos y fichas incompletas', 'Indica tareas administrativas y clinicas que no conviene dejar pasar.'],
], [1.35, 2.35, 2.8])
note('Recomendacion', 'Comenzar cada dia por Dashboard, luego pasar a Agenda para confirmar horarios y a Caja para revisar saldos pendientes relevantes.')

H1('4. Modulo Pacientes')
P('Centraliza la ficha administrativa, busqueda, filtros, accesos rapidos y paneles de trabajo relacionados con cada paciente.')
H2('Indicadores')
bullets(['Pacientes activos: fichas en seguimiento.', 'Nuevos este mes: altas recientes.', 'Tratamientos abiertos: casos clinicos activos.', 'Pagos pendientes: saldo administrativo acumulado.'])
H2('Busqueda y filtros')
table(['Filtro', 'Opciones o criterio', 'Resultado'], [
    ['Busqueda libre', 'Nombre, DNI, telefono, email o ID', 'Reduce la tabla a coincidencias encontradas.'],
    ['Estado clinico', 'Todos, Activo, En tratamiento, Con deuda, Inactivo', 'Muestra pacientes segun situacion actual.'],
    ['Obra social', 'Todas, Particular, OSDE, Swiss Medical, Galeno', 'Segmenta por cobertura.'],
    ['Limpiar filtros', 'Boton de reset', 'Vuelve a busqueda vacia y filtros por defecto.'],
], [1.35, 2.35, 2.8])
H2('Accesos rapidos')
table(['Accion', 'Para que se usa', 'Campos principales'], [
    ['Crear ficha clinica', 'Completar antecedentes, motivo y datos iniciales', 'Paciente, motivo, profesional, alergias, medicacion, enfermedades, odontograma inicial y consentimientos.'],
    ['Registrar tratamiento', 'Crear tratamiento asociado al paciente', 'Paciente, tratamiento, estado, pieza/zona, prioridad, descripcion, proxima accion, importe y sena.'],
    ['Registrar pago', 'Cargar pago administrativo desde Pacientes', 'Paciente, monto, medio, comprobante, concepto, fecha, estado y notas.'],
    ['Agendar turno', 'Programar una atencion', 'Paciente, profesional, box, fecha, hora, duracion, tipo, estado, recordatorios y notas.'],
], [1.35, 2.05, 3.1])
H2('Ficha del paciente')
bullets([
    'Vista general: contacto, obra social, saldo y ultima visita.',
    'Antecedentes medicos: alergias, medicacion y condiciones relevantes.',
    'Alertas clinicas: deuda, consentimiento pendiente o informacion sensible.',
    'Tratamientos activos: estado, presupuesto, pagado, notas y proxima accion.',
    'Odontograma simple: resumen por piezas destacadas.',
    'Ultima evolucion: nota breve de seguimiento.'
])
note('Practica sugerida', 'Abrir un paciente de ejemplo, revisar saldo y tratamiento, volver a la lista, filtrar por Con deuda y limpiar filtros.')

H1('5. Modulo Agenda')
P('Gestiona turnos, estados, confirmaciones, disponibilidad y bloqueos. Puede verse por dia o por semana.')
H2('Indicadores y filtros')
table(['Elemento', 'Descripcion'], [
    ['Turnos hoy', 'Cantidad de atenciones planificadas para la fecha seleccionada.'],
    ['Confirmados', 'Pacientes con confirmacion cargada.'],
    ['Pendientes', 'Turnos que requieren contacto o seguimiento.'],
    ['Huecos libres', 'Disponibilidad estimada para asignar turnos.'],
    ['Filtro fecha', 'Por defecto usa 30/05/2026 en los datos de demostracion.'],
    ['Filtro profesional', 'Todos, Dra. Martinez, Dr. Gomez, Dr. Romero.'],
    ['Filtro estado', 'Todos o estados de turno disponibles.'],
], [1.55, 4.95])
H2('Crear un turno')
steps(['Entrar a Agenda o Pacientes y elegir Nuevo turno / Agendar turno.', 'Seleccionar paciente.', 'Elegir profesional y box.', 'Definir fecha, hora y duracion.', 'Indicar tipo, estado inicial y notas.', 'Marcar recordatorios si corresponde.', 'Confirmar con Agendar turno.'])
H2('Detalle de turno')
P('Al abrir un turno se muestra paciente, motivo, fecha, hora, duracion, box, profesional, tipo, recordatorio, deuda activa y notas. Desde el mismo panel se puede cambiar el estado o reprogramar.')
table(['Accion de estado', 'Uso operativo'], [
    ['Confirmar', 'Cuando el paciente confirma asistencia.'], ['Pasar a espera', 'Cuando el paciente llego y aguarda atencion.'], ['Iniciar atencion', 'Cuando el profesional comienza la consulta.'], ['Finalizar', 'Cuando la atencion termina.'], ['Cancelar', 'Cuando el turno se anula.'], ['No asistio', 'Cuando el paciente no concurre.']
], [1.55, 4.95])
H2('Bloquear horario')
table(['Campo', 'Detalle'], [
    ['Motivo', 'Almuerzo, Profesional ausente, Urgencia reservada o Mantenimiento.'], ['Fecha y hora', 'Dia y hora de inicio del bloqueo.'], ['Duracion', 'Tiempo reservado.'], ['Consultorio', 'General, Box 1, Box 2 o Box 3.'], ['Profesional', 'Todos o profesional especifico.'], ['Notas internas', 'Aclaraciones para el equipo.']
], [1.35, 5.15])

H1('6. Modulo Clinica')
P('Concentra tratamientos, evoluciones, prioridades, alertas y un odontograma resumido. Esta pensado para seguimiento odontologico diario.')
H2('Indicadores clinicos')
bullets(['Tratamientos activos: casos clinicos en seguimiento.', 'Evoluciones pendientes: turnos o casos sin nota clinica cargada.', 'Alertas clinicas: pacientes o tratamientos con prioridad critica.', 'Fichas completas: porcentaje de documentacion al dia.'])
H2('Busqueda y tablero')
P('El tablero filtra por texto, estado y prioridad. La busqueda contempla paciente, ID, tratamiento, pieza/zona, profesional y proxima accion.')
table(['Estado / prioridad', 'Uso'], [
    ['Planificado', 'Tratamiento definido pero aun no iniciado.'], ['En curso', 'Tratamiento activo con seguimiento.'], ['En observacion', 'Caso que requiere control especifico.'], ['Finalizado', 'Tratamiento cerrado.'], ['Prioridad Alta', 'Revisar antes que otros casos, por alerta o control critico.'], ['Prioridad Media/Baja', 'Seguimiento regular segun agenda clinica.']
], [1.75, 4.75])
H2('Detalle de tratamiento')
bullets(['Muestra estado, prioridad, tratamiento y paciente.', 'Resume pieza/zona, profesional e inicio.', 'Presenta ultima evolucion y proxima accion.', 'Permite abrir carga de evolucion.', 'Incluye acciones visuales para odontograma y adjuntar archivo, aun pendientes de integracion completa.', 'Lista historial de evoluciones asociadas al tratamiento.'])
H2('Registrar evolucion clinica')
steps(['Abrir Clinica y seleccionar un tratamiento, o usar el boton Evolucion.', 'Completar paciente, tratamiento y fecha.', 'Registrar procedimiento realizado, hallazgos, indicaciones y proximo paso.', 'Guardar evolucion.'])
note('Buena practica clinica', 'La evolucion debe responder: que se hizo, que se observo, que se indico y cual es el proximo control.')

H1('7. Modulo Caja')
P('Ordena cobros, presupuestos, saldos pendientes, planes de pago y cierre diario. Es el modulo principal para recepcion y administracion.')
H2('Indicadores')
table(['Indicador', 'Significado'], [
    ['Ingresos hoy', 'Cobros registrados en la jornada.'], ['Cobros pendientes', 'Saldo por cobrar acumulado.'], ['Pagos recibidos', 'Cantidad de movimientos confirmados.'], ['Caja del dia', 'Efectivo disponible y estado de caja.'], ['Ticket promedio', 'Promedio por cobro.'], ['Planes activos', 'Tratamientos con cuotas vigentes.']
], [1.65, 4.85])
H2('Acciones principales')
table(['Accion', 'Funcion', 'Campos'], [
    ['Registrar pago', 'Crear un nuevo cobro asociado a paciente o tratamiento', 'Paciente, concepto, monto, metodo y notas.'], ['Crear presupuesto', 'Generar propuesta economica para tratamiento', 'Paciente, tratamiento, profesional, valido hasta, total y notas.'], ['Crear plan', 'Accion visual preparada; sin implementacion funcional actual', 'Pendiente de desarrollo.'], ['Cerrar caja', 'Revisar totales del dia y confirmar cierre', 'Efectivo contado, transferencias, tarjetas y observaciones.']
], [1.35, 2.35, 2.8])
H2('Filtros y paneles de apoyo')
bullets(['Busqueda por paciente, concepto, tratamiento, profesional o metodo.', 'Estado: Todos, Pagado, Parcial, Pendiente o Vencido.', 'Metodo: Todos, Efectivo, Transferencia, Tarjeta, Mercado Pago u Obra social.', 'Presupuestos: borradores, enviados y aprobados.', 'Cobros pendientes: monto, tratamiento, dias pendientes y prioridad.', 'Planes de pago: total, pagado, cuotas y proximo vencimiento.'])

H1('8. Flujos operativos recomendados')
H2('Recepcion - inicio del dia')
steps(['Abrir Dashboard y revisar prioridades.', 'Entrar a Agenda, confirmar turnos del dia y detectar pendientes.', 'Abrir Caja para identificar pacientes con saldo antes de su turno.', 'Bloquear horarios no disponibles si hubo cambios operativos.', 'Mantener Agenda actualizada con estados: confirmado, espera, atencion, finalizado o ausente.'])
H2('Recepcion - alta de paciente')
steps(['Ir a Pacientes y presionar Nuevo paciente.', 'Completar datos personales y contacto.', 'Cargar obra social y estado inicial.', 'Agregar notas internas relevantes.', 'Crear ficha clinica si el paciente inicia atencion.'])
H2('Profesional - atencion clinica')
steps(['Consultar Agenda para identificar el proximo paciente.', 'Abrir Pacientes o Clinica para revisar antecedentes, alertas y tratamientos.', 'Registrar tratamiento si corresponde.', 'Al finalizar, cargar evolucion clinica y proxima accion.', 'Indicar a recepcion si debe registrar pago, presupuesto o nuevo turno.'])
H2('Administracion - cierre de jornada')
steps(['Ir a Caja y revisar movimientos visibles.', 'Filtrar pendientes o vencidos para seguimiento.', 'Registrar pagos faltantes.', 'Crear presupuestos aprobados o enviados durante el dia.', 'Usar Cerrar caja para informar efectivo, transferencias, tarjetas y observaciones.'])

H1('9. Datos, persistencia y limitaciones actuales')
table(['Area', 'Estado actual', 'Implicancia para capacitacion'], [
    ['Pacientes API', 'GET /patients y POST /patients existen; usan Supabase si esta configurado o mock si no.', 'Sirve para validar conexion futura, pero la UI actual trabaja principalmente con datos locales.'],
    ['Formularios UI', 'Abren paneles y permiten completar campos; muchos botones cierran el panel sin persistir.', 'Usarlos para aprender el flujo, no como registro definitivo todavia.'],
    ['Agenda', 'Estados y reprogramacion se actualizan en memoria durante la sesion.', 'Los cambios pueden perderse al recargar la pagina.'],
    ['Caja', 'Registro de pago, presupuesto y cierre tienen formularios funcionales visualmente.', 'Pendiente conectar guardado real y reportes contables.'],
    ['Clinica', 'Tratamientos y evoluciones se muestran con datos de ejemplo.', 'Pendiente persistencia, adjuntos y odontograma editable completo.'],
], [1.2, 2.65, 2.65])

H1('10. Glosario rapido')
table(['Termino', 'Definicion practica'], [
    ['Ficha administrativa', 'Datos personales, contacto, cobertura, estado y saldo del paciente.'], ['Ficha clinica', 'Antecedentes, motivo de consulta, odontograma inicial, alertas y consentimientos.'], ['Tratamiento', 'Plan o procedimiento clinico asociado a paciente, pieza/zona, estado y proxima accion.'], ['Evolucion', 'Nota clinica fechada que documenta atencion, hallazgos y seguimiento.'], ['Bloqueo de horario', 'Espacio reservado como no disponible para turnos.'], ['Presupuesto', 'Propuesta economica para un tratamiento, con monto y validez.'], ['Cierre de caja', 'Revision final de efectivo, medios digitales y observaciones de la jornada.'],
], [1.55, 4.95])

H1('11. Checklist de capacitacion')
table(['Practica', 'Completado'], [
    ['Navegar por Dashboard, Pacientes, Agenda, Clinica y Caja.', '[  ]'], ['Buscar un paciente por nombre, DNI y estado.', '[  ]'], ['Abrir ficha de paciente, revisar tratamientos y saldo.', '[  ]'], ['Crear un paciente de prueba desde el formulario.', '[  ]'], ['Agendar un turno de prueba y revisar sus campos.', '[  ]'], ['Cambiar estado de un turno y reprogramarlo.', '[  ]'], ['Bloquear un horario por almuerzo o urgencia reservada.', '[  ]'], ['Filtrar tratamientos clinicos por prioridad.', '[  ]'], ['Registrar una evolucion clinica de prueba.', '[  ]'], ['Crear presupuesto, registrar pago y simular cierre de caja.', '[  ]'], ['Explicar que datos son mock/locales y que falta conectar a base real.', '[  ]'],
], [5.55, 0.95])
note('Actualizacion futura', 'Este manual debe actualizarse cuando se conecte persistencia real, autenticacion de usuarios, roles, reportes, adjuntos clinicos y odontograma editable completo.')

def footer(canvas, doc):
    canvas.saveState()
    canvas.setFont('Helvetica', 7.5)
    canvas.setFillColor(MUTED)
    canvas.drawCentredString(letter[0] / 2.0, 0.42 * inch, f'CRM Odontologico - Manual de uso interno - Mayo 2026 - Pagina {doc.page}')
    canvas.restoreState()

pdf = SimpleDocTemplate(str(PDF), pagesize=letter, rightMargin=0.75*inch, leftMargin=0.75*inch, topMargin=0.72*inch, bottomMargin=0.72*inch, title='Manual de Uso - CRM Odontologico', author='Codex')
pdf.build(story, onFirstPage=footer, onLaterPages=footer)
print(PDF)
