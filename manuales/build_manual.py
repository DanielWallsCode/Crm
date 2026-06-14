from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from pathlib import Path

OUT_DIR = Path(r'C:\Users\Usuario\Documents\CRM - ODONTOLOGICO\manuales')
OUT_DIR.mkdir(exist_ok=True)
DOCX = OUT_DIR / 'Manual_CRM_Odontologico.docx'

TEAL = '0F766E'
DARK = '0F172A'
MUTED = '475569'
LIGHT = 'F1F5F9'
PALE = 'E0F2F1'
BORDER = 'CBD5E1'

def set_cell_shading(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = tcPr.find(qn('w:shd'))
    if shd is None:
        shd = OxmlElement('w:shd')
        tcPr.append(shd)
    shd.set(qn('w:fill'), fill)


def set_cell_border(cell, color=BORDER, size='6'):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    tcBorders = tcPr.first_child_found_in('w:tcBorders')
    if tcBorders is None:
        tcBorders = OxmlElement('w:tcBorders')
        tcPr.append(tcBorders)
    for edge in ('top', 'left', 'bottom', 'right'):
        tag = 'w:{}'.format(edge)
        element = tcBorders.find(qn(tag))
        if element is None:
            element = OxmlElement(tag)
            tcBorders.append(element)
        element.set(qn('w:val'), 'single')
        element.set(qn('w:sz'), size)
        element.set(qn('w:space'), '0')
        element.set(qn('w:color'), color)


def set_cell_margins(cell, top=80, start=120, bottom=80, end=120):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    tcMar = tcPr.first_child_found_in('w:tcMar')
    if tcMar is None:
        tcMar = OxmlElement('w:tcMar')
        tcPr.append(tcMar)
    for m, v in {'top': top, 'start': start, 'bottom': bottom, 'end': end}.items():
        node = tcMar.find(qn(f'w:{m}'))
        if node is None:
            node = OxmlElement(f'w:{m}')
            tcMar.append(node)
        node.set(qn('w:w'), str(v))
        node.set(qn('w:type'), 'dxa')


def style_run(run, bold=False, color=None, size=None):
    run.font.name = 'Calibri'
    run._element.rPr.rFonts.set(qn('w:eastAsia'), 'Calibri')
    run.bold = bold
    if color:
        run.font.color.rgb = RGBColor.from_string(color)
    if size:
        run.font.size = Pt(size)


def add_title(doc, title, subtitle):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p.paragraph_format.space_after = Pt(6)
    run = p.add_run(title)
    style_run(run, bold=True, color=TEAL, size=28)
    p2 = doc.add_paragraph()
    p2.paragraph_format.space_after = Pt(14)
    r = p2.add_run(subtitle)
    style_run(r, color=MUTED, size=12)


def add_h1(doc, text):
    p = doc.add_paragraph()
    p.style = doc.styles['Heading 1']
    p.paragraph_format.space_before = Pt(16)
    p.paragraph_format.space_after = Pt(8)
    run = p.add_run(text)
    style_run(run, bold=True, color=TEAL, size=16)
    return p


def add_h2(doc, text):
    p = doc.add_paragraph()
    p.style = doc.styles['Heading 2']
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(5)
    run = p.add_run(text)
    style_run(run, bold=True, color=DARK, size=13)
    return p


def add_para(doc, text, bold_start=None):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.line_spacing = 1.15
    if bold_start and text.startswith(bold_start):
        r = p.add_run(bold_start)
        style_run(r, bold=True, color=DARK, size=10.5)
        r = p.add_run(text[len(bold_start):])
        style_run(r, color=DARK, size=10.5)
    else:
        r = p.add_run(text)
        style_run(r, color=DARK, size=10.5)
    return p


def add_bullets(doc, items):
    for item in items:
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.space_after = Pt(3)
        r = p.add_run(item)
        style_run(r, color=DARK, size=10.3)


def add_steps(doc, items):
    for item in items:
        p = doc.add_paragraph(style='List Number')
        p.paragraph_format.space_after = Pt(3)
        r = p.add_run(item)
        style_run(r, color=DARK, size=10.3)


def add_note(doc, title, text):
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = table.cell(0,0)
    set_cell_shading(cell, PALE)
    set_cell_border(cell, '99F6E4')
    set_cell_margins(cell, 120, 160, 120, 160)
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(2)
    r = p.add_run(title)
    style_run(r, bold=True, color=TEAL, size=10.5)
    p2 = cell.add_paragraph()
    p2.paragraph_format.space_after = Pt(0)
    r2 = p2.add_run(text)
    style_run(r2, color=DARK, size=9.8)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)


def add_table(doc, headers, rows, widths=None):
    table = doc.add_table(rows=1, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    hdr = table.rows[0].cells
    for i, h in enumerate(headers):
        if widths:
            hdr[i].width = Inches(widths[i])
        set_cell_shading(hdr[i], LIGHT)
        set_cell_border(hdr[i])
        set_cell_margins(hdr[i])
        hdr[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        p = hdr[i].paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(h)
        style_run(r, bold=True, color=DARK, size=9.4)
    for row in rows:
        cells = table.add_row().cells
        for i, value in enumerate(row):
            if widths:
                cells[i].width = Inches(widths[i])
            set_cell_border(cells[i])
            set_cell_margins(cells[i])
            cells[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            p = cells[i].paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.08
            r = p.add_run(str(value))
            style_run(r, color=DARK, size=9.2)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)
    return table


def add_footer(section):
    footer = section.footer.paragraphs[0]
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = footer.add_run('CRM Odontologico - Manual de uso interno - Mayo 2026')
    style_run(r, color=MUTED, size=8)


doc = Document()
section = doc.sections[0]
section.top_margin = Inches(0.75)
section.bottom_margin = Inches(0.75)
section.left_margin = Inches(0.8)
section.right_margin = Inches(0.8)
add_footer(section)

styles = doc.styles
styles['Normal'].font.name = 'Calibri'
styles['Normal'].font.size = Pt(10.5)
for style_name in ['Heading 1','Heading 2','Heading 3']:
    styles[style_name].font.name = 'Calibri'

add_title(doc, 'Manual de Uso - CRM Odontologico', 'Guia completa para capacitacion interna y operacion diaria de la plataforma')
add_note(doc, 'Alcance del documento', 'Este manual describe lo implementado hasta el 31/05/2026 en el workspace actual: frontend Next.js, API Express, datos de ejemplo y conexion preparada para Supabase. Algunas acciones cierran paneles o actualizan estado local, pero todavia no guardan todo en base de datos.')

add_h1(doc, '1. Vision general de la plataforma')
add_para(doc, 'El CRM Odontologico organiza la gestion del consultorio en cinco areas: Dashboard, Pacientes, Agenda, Clinica y Caja. La navegacion principal vive en una barra lateral fija en escritorio y en un menu desplegable en pantallas chicas.')
add_table(doc, ['Modulo', 'Objetivo principal', 'Uso esperado'], [
    ['Dashboard', 'Resumen operativo del dia', 'Ver turnos, indicadores y prioridades antes de comenzar la jornada.'],
    ['Pacientes', 'Fichas administrativas y clinicas', 'Buscar pacientes, abrir ficha, cargar datos, iniciar tratamientos, pagos y turnos.'],
    ['Agenda', 'Turnos y disponibilidad', 'Filtrar agenda diaria/semanal, cambiar estados, reprogramar y bloquear horarios.'],
    ['Clinica', 'Tratamientos, evoluciones y odontograma', 'Seguir casos clinicos, registrar evoluciones y revisar alertas por prioridad.'],
    ['Caja', 'Cobros, presupuestos y cierre diario', 'Registrar pagos, presupuestos, pendientes, planes y cierre de caja.']
], widths=[1.25, 2.05, 3.2])

add_h2(doc, 'Estado tecnico actual')
add_bullets(doc, [
    'El frontend esta construido con Next.js, React, Tailwind CSS, Framer Motion y lucide-react.',
    'La API esta construida con Express y TypeScript. Expone /health y /patients.',
    'Supabase/PostgreSQL esta preparado como base de datos; si no hay credenciales, /patients responde con datos mock.',
    'La mayor parte de la interfaz usa datos de demostracion definidos en archivos data.ts.',
    'Los formularios actuales sirven para entrenar el flujo operativo; en varios casos aun no persisten informacion real.'
])

add_h1(doc, '2. Ingreso y navegacion')
add_para(doc, 'Al abrir la plataforma se ingresa al Dashboard. Desde la barra lateral se puede cambiar a Pacientes, Agenda, Clinica o Caja. En celular o ventanas angostas se usa el boton de menu del encabezado.')
add_steps(doc, [
    'Abrir la aplicacion web en el navegador local.',
    'Usar la barra lateral para elegir el modulo de trabajo.',
    'Revisar las tarjetas de indicadores ubicadas al inicio de cada pantalla.',
    'Aplicar filtros o abrir acciones segun el flujo que corresponda.',
    'Cerrar paneles laterales con el boton X o con Cancelar cuando no se desea guardar.'
])

add_h1(doc, '3. Dashboard')
add_para(doc, 'El Dashboard funciona como tablero de apertura de jornada. Resume carga de agenda, pacientes activos, cobros pendientes y tratamientos abiertos.')
add_table(doc, ['Elemento', 'Que muestra', 'Como interpretarlo'], [
    ['KPIs superiores', 'Turnos hoy, pacientes activos, cobros pendientes, tratamientos abiertos', 'Sirven para medir carga operativa y puntos de atencion antes de atender.'],
    ['Agenda del dia', 'Lista de turnos con hora, paciente, tratamiento y estado', 'Ayuda a recepcion y profesionales a preparar la jornada.'],
    ['Buscador', 'Campo para paciente o tratamiento', 'Permite ubicar rapidamente un turno dentro de la lista visible.'],
    ['Prioridades', 'Confirmaciones, saldos y fichas incompletas', 'Indica tareas administrativas y clinicas que no conviene dejar pasar.']
], widths=[1.5, 2.4, 2.6])
add_note(doc, 'Recomendacion de uso', 'Comenzar cada dia por el Dashboard, luego pasar a Agenda para confirmar horarios y a Caja para revisar saldos pendientes relevantes.')

add_h1(doc, '4. Modulo Pacientes')
add_para(doc, 'Pacientes centraliza la ficha administrativa, busqueda, filtros, accesos rapidos y paneles de trabajo relacionados con cada persona atendida.')
add_h2(doc, 'Indicadores del modulo')
add_bullets(doc, [
    'Pacientes activos: cantidad de fichas en seguimiento.',
    'Nuevos este mes: altas registradas recientemente.',
    'Tratamientos abiertos: casos clinicos en seguimiento.',
    'Pagos pendientes: saldo administrativo acumulado.'
])
add_h2(doc, 'Busqueda y filtros')
add_table(doc, ['Filtro', 'Opciones o criterio', 'Resultado'], [
    ['Busqueda libre', 'Nombre, DNI, telefono, email o ID', 'Reduce la tabla a coincidencias encontradas.'],
    ['Estado clinico', 'Todos, Activo, En tratamiento, Con deuda, Inactivo', 'Muestra pacientes segun situacion actual.'],
    ['Obra social', 'Todas, Particular, OSDE, Swiss Medical, Galeno', 'Permite segmentar por cobertura.'],
    ['Limpiar filtros', 'Boton de reset', 'Vuelve a busqueda vacia y filtros por defecto.']
], widths=[1.45, 2.3, 2.75])

add_h2(doc, 'Accesos rapidos')
add_table(doc, ['Accion', 'Para que se usa', 'Campos principales'], [
    ['Crear ficha clinica', 'Completar antecedentes, motivo y datos clinicos iniciales', 'Paciente, motivo, profesional, alergias, medicacion, enfermedades, odontograma inicial, consentimientos.'],
    ['Registrar tratamiento', 'Crear tratamiento asociado al paciente', 'Paciente, tratamiento, estado, pieza/zona, prioridad, descripcion, proxima accion, importe, sena.'],
    ['Registrar pago', 'Cargar pago administrativo desde el modulo de pacientes', 'Paciente, monto, medio, comprobante, concepto, fecha, estado y notas.'],
    ['Agendar turno', 'Programar una atencion', 'Paciente, profesional, box, fecha, hora, duracion, tipo, estado, recordatorios y notas.']
], widths=[1.45, 2.05, 3.0])

add_h2(doc, 'Ficha del paciente')
add_para(doc, 'Desde la tabla o tarjeta movil se puede abrir un panel lateral para ver, editar, revisar historial o registrar pago de un paciente.')
add_bullets(doc, [
    'Vista general: datos de contacto, obra social, saldo y ultima visita.',
    'Antecedentes medicos: alergias, medicacion y condiciones relevantes.',
    'Alertas clinicas: deuda, consentimiento pendiente o informacion sensible.',
    'Tratamientos activos: lista de tratamientos con estado, presupuesto, pagado, notas y proxima accion.',
    'Odontograma simple: resumen por piezas destacadas.',
    'Ultima evolucion: nota breve de seguimiento.'
])
add_note(doc, 'Capacitacion sugerida', 'Practicar con un paciente de ejemplo: abrir ficha, revisar saldo, ver tratamiento, volver a la lista, filtrar por Con deuda y limpiar filtros.')

add_h1(doc, '5. Modulo Agenda')
add_para(doc, 'Agenda gestiona turnos, estados, confirmaciones, disponibilidad y bloqueos de horario. Puede verse por dia o por semana.')
add_h2(doc, 'Indicadores y filtros')
add_table(doc, ['Elemento', 'Descripcion'], [
    ['Turnos hoy', 'Cantidad de atenciones planificadas para la fecha seleccionada.'],
    ['Confirmados', 'Pacientes con confirmacion cargada.'],
    ['Pendientes', 'Turnos que requieren contacto o seguimiento.'],
    ['Huecos libres', 'Disponibilidad estimada para asignar turnos.'],
    ['Filtro fecha', 'Por defecto usa 30/05/2026 en los datos de demostracion.'],
    ['Filtro profesional', 'Todos, Dra. Martinez, Dr. Gomez, Dr. Romero.'],
    ['Filtro estado', 'Todos o estados de turno disponibles.']
], widths=[1.75, 4.75])

add_h2(doc, 'Flujo para crear un turno')
add_steps(doc, [
    'Entrar a Agenda o a Pacientes y elegir Nuevo turno / Agendar turno.',
    'Seleccionar paciente.',
    'Elegir profesional y box.',
    'Definir fecha, hora y duracion.',
    'Indicar tipo, estado inicial y notas.',
    'Marcar recordatorios si corresponde.',
    'Confirmar con Agendar turno.'
])

add_h2(doc, 'Detalle de turno')
add_para(doc, 'Al abrir un turno se muestra paciente, motivo, fecha, hora, duracion, box, profesional, tipo, recordatorio, deuda activa y notas. Desde el mismo panel se puede cambiar el estado o reprogramar.')
add_table(doc, ['Accion de estado', 'Uso operativo'], [
    ['Confirmar', 'Cuando el paciente confirma asistencia.'],
    ['Pasar a espera', 'Cuando el paciente llego y aguarda atencion.'],
    ['Iniciar atencion', 'Cuando el profesional comienza la consulta.'],
    ['Finalizar', 'Cuando la atencion termina.'],
    ['Cancelar', 'Cuando el turno se anula.'],
    ['No asistio', 'Cuando el paciente no concurre.']
], widths=[1.7, 4.8])

add_h2(doc, 'Bloquear horario')
add_para(doc, 'El bloqueo de horario permite reservar espacios no disponibles para turnos: almuerzo, ausencia de profesional, urgencia reservada o mantenimiento.')
add_table(doc, ['Campo', 'Detalle'], [
    ['Motivo', 'Almuerzo, Profesional ausente, Urgencia reservada o Mantenimiento.'],
    ['Fecha y hora', 'Dia y hora de inicio del bloqueo.'],
    ['Duracion', 'Tiempo reservado.'],
    ['Consultorio', 'General, Box 1, Box 2 o Box 3.'],
    ['Profesional', 'Todos o profesional especifico.'],
    ['Notas internas', 'Aclaraciones para el equipo.']
], widths=[1.55, 4.95])

add_h1(doc, '6. Modulo Clinica')
add_para(doc, 'Clinica concentra tratamientos, evoluciones, prioridades, alertas y un odontograma resumido. Esta pensado para el seguimiento odontologico diario.')
add_h2(doc, 'Indicadores clinicos')
add_bullets(doc, [
    'Tratamientos activos: casos clinicos en seguimiento.',
    'Evoluciones pendientes: turnos o casos sin nota clinica cargada.',
    'Alertas clinicas: pacientes o tratamientos con prioridad critica.',
    'Fichas completas: porcentaje de documentacion al dia.'
])
add_h2(doc, 'Busqueda y tablero de tratamientos')
add_para(doc, 'El tablero filtra por texto, estado y prioridad. La busqueda contempla paciente, ID, tratamiento, pieza/zona, profesional y proxima accion.')
add_table(doc, ['Estado / prioridad', 'Uso'], [
    ['Planificado', 'Tratamiento definido pero aun no iniciado.'],
    ['En curso', 'Tratamiento activo con seguimiento.'],
    ['En observacion', 'Caso que requiere control especifico.'],
    ['Finalizado', 'Tratamiento cerrado.'],
    ['Prioridad Alta', 'Revisar antes que otros casos, por alerta o control critico.'],
    ['Prioridad Media/Baja', 'Seguimiento regular segun agenda clinica.']
], widths=[1.8, 4.7])

add_h2(doc, 'Detalle de tratamiento')
add_bullets(doc, [
    'Muestra estado, prioridad, tratamiento y paciente.',
    'Resume pieza/zona, profesional e inicio.',
    'Presenta ultima evolucion y proxima accion.',
    'Permite abrir carga de evolucion.',
    'Incluye acciones visuales para odontograma y adjuntar archivo, aun pendientes de integracion completa.',
    'Lista historial de evoluciones asociadas al tratamiento.'
])

add_h2(doc, 'Registrar evolucion clinica')
add_steps(doc, [
    'Abrir Clinica y seleccionar un tratamiento, o usar el boton Evolucion.',
    'Completar paciente, tratamiento y fecha.',
    'Registrar la evolucion: procedimiento realizado, hallazgos, indicaciones y proximo paso.',
    'Guardar evolucion.'
])
add_note(doc, 'Buenas practicas clinicas', 'La evolucion debe ser breve, objetiva y accionable: que se hizo, que se observo, que se indico y cual es el proximo control.')

add_h1(doc, '7. Modulo Caja')
add_para(doc, 'Caja ordena cobros, presupuestos, saldos pendientes, planes de pago y cierre diario. Es el modulo principal para recepcion y administracion.')
add_h2(doc, 'Indicadores de caja')
add_table(doc, ['Indicador', 'Significado'], [
    ['Ingresos hoy', 'Cobros registrados en la jornada.'],
    ['Cobros pendientes', 'Saldo por cobrar acumulado.'],
    ['Pagos recibidos', 'Cantidad de movimientos confirmados.'],
    ['Caja del dia', 'Efectivo disponible y estado de caja.'],
    ['Ticket promedio', 'Promedio por cobro.'],
    ['Planes activos', 'Tratamientos con cuotas vigentes.']
], widths=[1.8, 4.7])

add_h2(doc, 'Acciones principales')
add_table(doc, ['Accion', 'Funcion', 'Campos'], [
    ['Registrar pago', 'Crear un nuevo cobro asociado a paciente o tratamiento', 'Paciente, concepto, monto, metodo y notas.'],
    ['Crear presupuesto', 'Generar propuesta economica para tratamiento', 'Paciente, tratamiento, profesional, valido hasta, total y notas.'],
    ['Crear plan', 'Accion visual preparada; sin implementacion funcional actual', 'Pendiente de desarrollo.'],
    ['Cerrar caja', 'Revisar totales del dia y confirmar cierre', 'Efectivo contado, transferencias, tarjetas y observaciones.']
], widths=[1.45, 2.25, 2.8])

add_h2(doc, 'Filtros de movimientos')
add_bullets(doc, [
    'Busqueda por paciente, concepto, tratamiento, profesional o metodo.',
    'Estado: Todos, Pagado, Parcial, Pendiente o Vencido.',
    'Metodo: Todos, Efectivo, Transferencia, Tarjeta, Mercado Pago u Obra social.',
    'Limpiar filtros vuelve a la vista completa.'
])

add_h2(doc, 'Paneles de apoyo')
add_bullets(doc, [
    'Presupuestos: muestra borradores, enviados y aprobados; desde ahi se puede crear presupuesto o registrar pago.',
    'Cobros pendientes: lista pacientes con monto, tratamiento, dias pendientes y prioridad.',
    'Planes de pago: muestra total, pagado, cuotas y proximo vencimiento.',
    'Cierre de caja: compara total estimado con efectivo y medios digitales informados.'
])

add_h1(doc, '8. Flujos operativos recomendados')
add_h2(doc, 'Recepcion - inicio del dia')
add_steps(doc, [
    'Abrir Dashboard y revisar prioridades.',
    'Entrar a Agenda, confirmar turnos del dia y detectar pendientes.',
    'Abrir Caja para identificar pacientes con saldo antes de su turno.',
    'Bloquear horarios no disponibles si hubo cambios operativos.',
    'Mantener Agenda actualizada con estados: confirmado, espera, atencion, finalizado o ausente.'
])
add_h2(doc, 'Recepcion - alta de paciente')
add_steps(doc, [
    'Ir a Pacientes y presionar Nuevo paciente.',
    'Completar datos personales y contacto.',
    'Cargar obra social y estado inicial.',
    'Agregar notas internas relevantes.',
    'Crear ficha clinica si el paciente inicia atencion.'
])
add_h2(doc, 'Profesional - atencion clinica')
add_steps(doc, [
    'Consultar Agenda para identificar el proximo paciente.',
    'Abrir Pacientes o Clinica para revisar antecedentes, alertas y tratamientos.',
    'Registrar tratamiento si corresponde.',
    'Al finalizar, cargar evolucion clinica y proxima accion.',
    'Indicar a recepcion si debe registrar pago, presupuesto o nuevo turno.'
])
add_h2(doc, 'Administracion - cierre de jornada')
add_steps(doc, [
    'Ir a Caja y revisar movimientos visibles.',
    'Filtrar pendientes o vencidos para seguimiento.',
    'Registrar pagos faltantes.',
    'Crear presupuestos aprobados o enviados durante el dia.',
    'Usar Cerrar caja para informar efectivo, transferencias, tarjetas y observaciones.'
])

add_h1(doc, '9. Datos, persistencia y limitaciones actuales')
add_table(doc, ['Area', 'Estado actual', 'Implicancia para capacitacion'], [
    ['Pacientes API', 'GET /patients y POST /patients existen; usan Supabase si esta configurado o mock si no.', 'Sirve para validar conexion futura, pero la UI actual trabaja principalmente con datos locales.'],
    ['Formularios UI', 'Abren paneles y permiten completar campos; muchos botones cierran el panel sin persistir.', 'Usarlos para aprender el flujo, no como registro definitivo todavia.'],
    ['Agenda', 'Estados y reprogramacion se actualizan en memoria durante la sesion.', 'Los cambios pueden perderse al recargar la pagina.'],
    ['Caja', 'Registro de pago, presupuesto y cierre tienen formularios funcionales visualmente.', 'Pendiente conectar guardado real y reportes contables.'],
    ['Clinica', 'Tratamientos y evoluciones se muestran con datos de ejemplo.', 'Pendiente persistencia, adjuntos y odontograma editable completo.']
], widths=[1.3, 2.55, 2.65])

add_h1(doc, '10. Glosario rapido')
add_table(doc, ['Termino', 'Definicion practica'], [
    ['Ficha administrativa', 'Datos personales, contacto, cobertura, estado y saldo del paciente.'],
    ['Ficha clinica', 'Antecedentes, motivo de consulta, odontograma inicial, alertas y consentimientos.'],
    ['Tratamiento', 'Plan o procedimiento clinico asociado a paciente, pieza/zona, estado y proxima accion.'],
    ['Evolucion', 'Nota clinica fechada que documenta atencion, hallazgos y seguimiento.'],
    ['Bloqueo de horario', 'Espacio reservado como no disponible para turnos.'],
    ['Presupuesto', 'Propuesta economica para un tratamiento, con monto y validez.'],
    ['Cierre de caja', 'Revision final de efectivo, medios digitales y observaciones de la jornada.']
], widths=[1.6, 4.9])

add_h1(doc, '11. Checklist de capacitacion')
add_table(doc, ['Practica', 'Completado'], [
    ['Navegar por Dashboard, Pacientes, Agenda, Clinica y Caja.', '[  ]'],
    ['Buscar un paciente por nombre, DNI y estado.', '[  ]'],
    ['Abrir ficha de paciente, revisar tratamientos y saldo.', '[  ]'],
    ['Crear un paciente de prueba desde el formulario.', '[  ]'],
    ['Agendar un turno de prueba y revisar sus campos.', '[  ]'],
    ['Cambiar estado de un turno y reprogramarlo.', '[  ]'],
    ['Bloquear un horario por almuerzo o urgencia reservada.', '[  ]'],
    ['Filtrar tratamientos clinicos por prioridad.', '[  ]'],
    ['Registrar una evolucion clinica de prueba.', '[  ]'],
    ['Crear presupuesto, registrar pago y simular cierre de caja.', '[  ]'],
    ['Explicar que datos son mock/locales y que falta conectar a base real.', '[  ]']
], widths=[5.6, 0.9])

add_note(doc, 'Cierre', 'Este manual debe actualizarse cuando se conecte persistencia real, autenticacion de usuarios, roles, reportes, adjuntos clinicos y odontograma editable completo.')

# Improve first-page layout with metadata block
# Save
for p in doc.paragraphs:
    if p.style.name == 'List Bullet' or p.style.name == 'List Number':
        p.paragraph_format.left_indent = Inches(0.25)
        p.paragraph_format.first_line_indent = Inches(-0.05)

doc.save(DOCX)
print(DOCX)
