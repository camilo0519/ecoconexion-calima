# -*- coding: utf-8 -*-
import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable, Image as RLImage
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    """
    Two-pass canvas to dynamically compute and print 'Página X de Y' 
    and executive header/footer rules.
    """
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super(NumberedCanvas, self).showPage()
        super(NumberedCanvas, self).save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont("Helvetica-Bold", 8)
        self.setFillColor(colors.HexColor("#64748B"))
        
        # Header (Pages 2+)
        if self._pageNumber > 1:
            self.drawString(50, letter[1] - 34, "CONEXIÓN ECO CALIMA")
            self.setFont("Helvetica", 8)
            self.drawRightString(letter[0] - 50, letter[1] - 34, "Propuesta Comercial · Plataforma Digital & Motor de Reservas")
            self.setStrokeColor(colors.HexColor("#CBD5E1"))
            self.setLineWidth(0.75)
            self.line(50, letter[1] - 39, letter[0] - 50, letter[1] - 39)

        # Footer (All pages)
        self.setStrokeColor(colors.HexColor("#CBD5E1"))
        self.setLineWidth(0.75)
        self.line(50, 40, letter[0] - 50, 40)
        
        self.setFont("Helvetica", 7.8)
        self.setFillColor(colors.HexColor("#64748B"))
        footer_left = "Conexión Eco Calima · Ecosistema Turístico Lago Calima · Documento Confidencial"
        page_str = f"Página {self._pageNumber} de {page_count}"
        self.drawString(50, 28, footer_left)
        self.drawRightString(letter[0] - 50, 28, page_str)
        self.restoreState()


def build_eco_calima_pdf(output_pdf_path):
    doc = SimpleDocTemplate(
        output_pdf_path,
        pagesize=letter,
        leftMargin=50,
        rightMargin=50,
        topMargin=46,
        bottomMargin=46
    )

    styles = getSampleStyleSheet()

    # Custom Palettes (Eco Calima Emerald)
    c_primary = colors.HexColor("#062C1B")    # Deep Forest Green
    c_green = colors.HexColor("#059669")      # Emerald Accent
    c_green_dark = colors.HexColor("#047857") # Dark Emerald
    c_dark = colors.HexColor("#0F172A")       # Slate 900
    c_text = colors.HexColor("#334155")       # Slate 700
    c_muted = colors.HexColor("#64748B")      # Slate 500
    c_bg_light = colors.HexColor("#F8FAFC")   # Slate 50
    c_bg_green = colors.HexColor("#ECFDF5")   # Emerald 50

    # Custom Paragraph Styles
    title_eyebrow = ParagraphStyle(
        'TitleEyebrow',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11,
        textColor=c_green,
        textTransform='uppercase',
        spaceAfter=2
    )

    doc_title = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=c_primary,
        spaceAfter=4
    )

    doc_subtitle = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13.5,
        textColor=c_muted,
        spaceAfter=8
    )

    h1_style = ParagraphStyle(
        'H1Style',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=15,
        textColor=c_primary,
        spaceBefore=10,
        spaceAfter=6,
        keepWithNext=True
    )

    h2_stage = ParagraphStyle(
        'H2Stage',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=c_dark
    )

    price_badge = ParagraphStyle(
        'PriceBadge',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=c_green_dark,
        alignment=2 # Right aligned
    )

    body = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12.5,
        textColor=c_text,
        spaceAfter=5
    )

    bullet_style = ParagraphStyle(
        'BulletStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11.5,
        textColor=c_text,
        leftIndent=10,
        firstLineIndent=-10,
        spaceAfter=2.5
    )

    callout_text = ParagraphStyle(
        'CalloutText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11.5,
        textColor=colors.HexColor("#1E293B")
    )

    table_header = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10.5,
        textColor=colors.white
    )

    table_cell = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.8,
        leading=10.5,
        textColor=c_text
    )

    table_cell_bold = ParagraphStyle(
        'TableCellBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10.5,
        textColor=c_dark
    )

    table_cell_right = ParagraphStyle(
        'TableCellRight',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10.5,
        textColor=c_green_dark,
        alignment=2
    )

    story = []

    # =========================================================================
    # PAGE 1: PORTADA & ETAPAS 1 Y 2
    # =========================================================================
    logo_path = r"c:\Users\danie\Downloads\eco calima\assets\logo_temp.png"

    left_header = [
        Paragraph("PROYECTO DE INGENIERÍA DIGITAL & MOTOR DE RESERVAS TURÍSTICAS", title_eyebrow),
        Paragraph("Propuesta Comercial de Desarrollo Web", doc_title),
        Paragraph("Plataforma Integral, Catálogo de Experiencias & Sistema de Gestión para <b>Conexión Eco Calima</b>", doc_subtitle)
    ]

    if os.path.exists(logo_path):
        logo_img = RLImage(logo_path, width=48, height=48)
        header_table = Table([[left_header, logo_img]], colWidths=[444, 68])
        header_table.setStyle(TableStyle([
            ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
            ('ALIGN', (1,0), (1,0), 'RIGHT'),
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
            ('TOPPADDING', (0,0), (-1,-1), 0),
            ('BOTTOMPADDING', (0,0), (-1,-1), 0),
        ]))
        story.append(header_table)
    else:
        for p in left_header:
            story.append(p)

    story.append(HRFlowable(width="100%", thickness=1.5, color=c_green, spaceBefore=3, spaceAfter=8))

    # Meta Info Card
    info_data = [
        [
            Paragraph("<b>Cliente / Destinatario:</b> Conexión Eco Calima", body),
            Paragraph("<b>Fecha de Emisión:</b> Agosto 2026", body)
        ],
        [
            Paragraph("<b>Ubicación Operativa:</b> Lago Calima · Calima El Darién / Yotoco, Valle", body),
            Paragraph("<b>Vigencia de la Oferta:</b> 15 días calendario", body)
        ],
        [
            Paragraph("<b>Tipo de Solución:</b> Portal Web Turístico & Motor de Reservas", body),
            Paragraph("<b>Moneda Oficial:</b> Pesos Colombianos (COP)", body)
        ]
    ]
    info_table = Table(info_data, colWidths=[276, 236])
    info_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), c_bg_light),
        ('BOX', (0,0), (-1,-1), 0.75, colors.HexColor("#E2E8F0")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#F1F5F9")),
        ('TOPPADDING', (0,0), (-1,-1), 3.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(info_table)
    story.append(Spacer(1, 8))

    # 1. OBJETIVO DEL PROYECTO
    story.append(Paragraph("1. Objetivo del Proyecto", h1_style))
    p_obj = (
        "Diseñar, desarrollar y poner en producción una <b>plataforma web de última generación con estética de lujo (Airbnb Luxe)</b> "
        "para <b>Conexión Eco Calima</b>. El sistema centraliza toda la oferta ecoturística del Lago Calima (alojamientos campestres, "
        "glampings de alta gama, pasadías náuticos, deportes de viento y paquetes combinados), dotando al negocio de un "
        "<b>motor de cotizaciones y reservas autónomo en tiempo real</b>, pasarela de checkout con generación de vouchers digitales "
        "con código QR, confirmación multicanal inmediata (WhatsApp Business y correo electrónico), arquitectura multi-idioma (10 idiomas) "
        "y un <b>panel administrativo propio</b> para el control integral de aliados, inventario, precios, reseñas y clientes."
    )
    story.append(Paragraph(p_obj, body))
    story.append(Spacer(1, 6))

    # 2. ETAPAS DE IMPLEMENTACIÓN
    story.append(Paragraph("2. Etapas de Implementación & Alcance Técnico", h1_style))

    def make_stage_header(title, price):
        t = Table([[Paragraph(title, h2_stage), Paragraph(price, price_badge)]], colWidths=[382, 130])
        t.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#F1F5F9")),
            ('LINELEFT', (0,0), (0,0), 3.5, c_green),
            ('TOPPADDING', (0,0), (-1,-1), 3.5),
            ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
            ('LEFTPADDING', (0,0), (-1,-1), 7),
            ('RIGHTPADDING', (0,0), (-1,-1), 7),
            ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ]))
        return t

    # ETAPA 1
    story.append(make_stage_header("Etapa 1. Arquitectura Frontend Luxe & Catálogo Multicategoría", "$650.000 COP"))
    story.append(Spacer(1, 3))
    e1_items = [
        "<b>Diseño UI/UX Estilo Airbnb Luxe:</b> Navegación intuitiva, moderna y limpia optimizada para conversión en dispositivos móviles y de escritorio.",
        "<b>Catálogo Modular Dinámico:</b> Secciones independientes y conectadas para <i>Alojamientos</i>, <i>Pasadías</i>, <i>Deportes Náuticos</i> y <i>Paquetes Turísticos</i>.",
        "<b>Búsqueda Predictiva:</b> Filtros inteligentes por categoría, fechas de viaje y cantidad de personas para cotización inmediata.",
        "<b>Fichas Técnicas de Alta Conversión:</b> Galerías interactivas, mapa de ubicación, políticas claras y desglose de servicios incluidos."
    ]
    for it in e1_items:
        story.append(Paragraph(f"• {it}", bullet_style))
    story.append(Spacer(1, 6))

    # ETAPA 2
    story.append(make_stage_header("Etapa 2. Motor de Cotización Dinámica & Motor de Reservas", "$550.000 COP"))
    story.append(Spacer(1, 3))
    e2_items = [
        "<b>Cálculo Tarifario Reactivo en Vivo:</b> Selector de fechas (Check-in / Check-out) con validación automática de días mínimos y disponibilidad.",
        "<b>Discriminación de Tarifas Especiales:</b> Precios por persona (pasadías y deportes) o por noche (alojamientos y glamping boutique).",
        "<b>Cálculo Inteligente de Menores & Grupos:</b> Tasas de descuento automático para niños configurables por producto.",
        "<b>Selector de Adicionales (Addons):</b> Venta cruzada de transporte Cali/Buga, almuerzos campestres, decoración romántica y tours de jetski."
    ]
    for it in e2_items:
        story.append(Paragraph(f"• {it}", bullet_style))

    # =========================================================================
    # PAGE 2: ETAPAS 3, 4, 5 Y 6
    # =========================================================================
    story.append(PageBreak())

    story.append(Paragraph("2. Etapas de Implementación & Alcance Técnico (Continuación)", h1_style))
    story.append(Spacer(1, 4))

    # ETAPA 3
    story.append(make_stage_header("Etapa 3. Pasarela de Checkout, Vouchers QR & Blindaje Legal Turístico", "$450.000 COP"))
    story.append(Spacer(1, 3))
    e3_items = [
        "<b>Formulario de Checkout Seguro:</b> Captura validada de datos de huéspedes (CC/CE/Pasaporte, procedencia, contacto y requerimientos especiales).",
        "<b>Generación de Vouchers Digitales con Código QR:</b> Comprobante descargable para escaneo y validación de ingreso por parte de los operadores locales.",
        "<b>Confirmación Multicanal Automatizada:</b> Enlace estructurado a WhatsApp Business y despacho automático de confirmación por correo electrónico.",
        "<b>Cumplimiento Normativo Turístico:</b> Términos legales bajo la Ley 300 de 1996, Protección de Menores Ley 679 de 2001, Habeas Data Ley 1581 y Código Ambiental."
    ]
    for it in e3_items:
        story.append(Paragraph(f"• {it}", bullet_style))
    story.append(Spacer(1, 6))

    # ETAPA 4
    story.append(make_stage_header("Etapa 4. Panel de Administración Propio & Backend PHP/MySQL", "$550.000 COP"))
    story.append(Spacer(1, 3))
    e4_items = [
        "<b>Panel de Control Administrativo (admin.html):</b> Interfaz privada para que el equipo de Conexión Eco Calima gestione su inventario sin depender de programadores.",
        "<b>CRUD Completo de Productos & Precios:</b> Creación, edición, activación y suspensión de alojamientos, pasadías, deportes y paquetes en segundos.",
        "<b>Gestión de Aliados Comerciales & Comisiones:</b> Fichas de aliados locales (ej. La Huerta Hotel, Mystic Paradise, operadores náuticos) con cálculo de comisiones.",
        "<b>Libro de Reservas & Sistema de Reseñas:</b> Visualización del historial de reservas y módulo de moderación y aprobación de comentarios de clientes."
    ]
    for it in e4_items:
        story.append(Paragraph(f"• {it}", bullet_style))
    story.append(Spacer(1, 6))

    # ETAPA 5
    story.append(make_stage_header("Etapa 5. Sistema Multi-idioma Internacional (10 Idiomas) & SEO Local", "$350.000 COP"))
    story.append(Spacer(1, 3))
    e5_items = [
        "<b>Conmutador de Idiomas con 10 Lenguajes:</b> Traducción fluida para Español, Inglés, Francés, Portugués, Alemán, Italiano, Chino, Japonés, Coreano y Árabe.",
        "<b>SEO On-Page & Datos Estructurados Schema.org:</b> Metadatos OpenGraph, Twitter Cards, georreferenciación oficial de Darién y marcado para Google Search.",
        "<b>Indexación & Herramientas de Rastreo:</b> Generación automática de mapa de sitio (sitemap.xml) y directivas optimizadas para robots (robots.txt)."
    ]
    for it in e5_items:
        story.append(Paragraph(f"• {it}", bullet_style))
    story.append(Spacer(1, 6))

    # ETAPA 6
    story.append(make_stage_header("Etapa 6. Despliegue en Servidor Cloud, Certificados SSL & Puesta a Punto", "$250.000 COP"))
    story.append(Spacer(1, 3))
    e6_items = [
        "<b>Configuración del Entorno de Producción:</b> Despliegue en hosting (Hostinger / cPanel) con optimización de motor PHP 8.x y base de datos MySQL.",
        "<b>Seguridad Web & Certificados SSL:</b> Aprovisionamiento de HTTPS seguro y encabezados de protección contra vulnerabilidades comunes.",
        "<b>Pruebas Integrales de Rendimiento:</b> Verificación de tiempos de respuesta, flujos de reserva completos y políticas de caché (.htaccess) para máxima velocidad."
    ]
    for it in e6_items:
        story.append(Paragraph(f"• {it}", bullet_style))

    # =========================================================================
    # PAGE 3: RESUMEN ECONÓMICO & COSTOS OPERATIVOS
    # =========================================================================
    story.append(PageBreak())

    story.append(Paragraph("3. Resumen Económico de la Propuesta", h1_style))
    p_econ = "A continuación se presenta el desglose consolidado por etapas de desarrollo y el descuento comercial exclusivo por contratación del proyecto completo llave en mano:"
    story.append(Paragraph(p_econ, body))
    story.append(Spacer(1, 4))
    
    table_stages = [
        [Paragraph("Etapa / Componente Técnico", table_header), Paragraph("Valor Individual", table_header)],
        [Paragraph("<b>Etapa 1.</b> Arquitectura Frontend Luxe & Catálogo Multicategoría", table_cell), Paragraph("$650.000 COP", table_cell_right)],
        [Paragraph("<b>Etapa 2.</b> Motor de Cotización Dinámica & Motor de Reservas", table_cell), Paragraph("$550.000 COP", table_cell_right)],
        [Paragraph("<b>Etapa 3.</b> Pasarela de Checkout, Vouchers QR y Blindaje Legal Turístico", table_cell), Paragraph("$450.000 COP", table_cell_right)],
        [Paragraph("<b>Etapa 4.</b> Panel de Administración Propio & Backend PHP/MySQL", table_cell), Paragraph("$550.000 COP", table_cell_right)],
        [Paragraph("<b>Etapa 5.</b> Sistema Multi-idioma Internacional (10 Idiomas) & SEO Local", table_cell), Paragraph("$350.000 COP", table_cell_right)],
        [Paragraph("<b>Etapa 6.</b> Despliegue en Servidor Cloud, Certificados SSL & Puesta a Punto", table_cell), Paragraph("$250.000 COP", table_cell_right)],
        [Paragraph("<b>SUBTOTAL CONTRATACIÓN POR ETAPAS INDIVIDUALES</b>", table_cell_bold), Paragraph("<b>$2.800.000 COP</b>", table_cell_right)],
        [Paragraph("<b>Descuento Comercial Especial por Proyecto Integral Llave en Mano</b>", ParagraphStyle('Discount', parent=table_cell, textColor=colors.HexColor("#059669"), fontName='Helvetica-Bold')), Paragraph("<b>-$400.000 COP</b>", ParagraphStyle('DiscountR', parent=table_cell_right, textColor=colors.HexColor("#059669")))],
        [Paragraph("<b>VALOR TOTAL INVERSIÓN PROYECTO INTEGRAL</b>", ParagraphStyle('TotalL', parent=table_cell_bold, fontSize=9, textColor=c_primary)), Paragraph("<b>$2.400.000 COP</b>", ParagraphStyle('TotalR', parent=table_cell_right, fontSize=9.5, textColor=c_green_dark))]
    ]

    t_summary = Table(table_stages, colWidths=[372, 140])
    t_summary.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), c_primary),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#CBD5E1")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#E2E8F0")),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
        ('BACKGROUND', (0,7), (-1,7), colors.HexColor("#F8FAFC")),
        ('BACKGROUND', (0,8), (-1,8), colors.HexColor("#ECFDF5")),
        ('BACKGROUND', (0,9), (-1,9), c_bg_green),
        ('LINEBELOW', (0,9), (-1,9), 2, c_green),
    ]))
    story.append(t_summary)
    story.append(Spacer(1, 14))

    # 4. COSTOS OPERATIVOS Y DE TERCEROS
    story.append(Paragraph("4. Infraestructura, Costos Operativos y de Terceros", h1_style))
    p_costos = (
        "Para el funcionamiento continuo del portal web en la nube, se detallan los servicios tecnológicos complementarios. "
        "Dichos servicios se contratan directamente a nombre de Conexión Eco Calima para garantizar el control total de sus activos:"
    )
    story.append(Paragraph(p_costos, body))
    story.append(Spacer(1, 4))

    ops_data = [
        [Paragraph("Concepto / Servicio", table_header), Paragraph("Proveedor Sugerido", table_header), Paragraph("Costo Estimado", table_header), Paragraph("Frecuencia", table_header)],
        [
            Paragraph("<b>Dominio Oficial .com</b><br/><font color='#64748B'>Registro de marca y administración DNS</font>", table_cell),
            Paragraph("Namecheap / Hostinger", table_cell),
            Paragraph("~$65.000 COP", table_cell),
            Paragraph("Anual", table_cell)
        ],
        [
            Paragraph("<b>Servidor Cloud Hosting</b><br/><font color='#64748B'>PHP 8.2+, MySQL, SSL y almacenamiento SSD</font>", table_cell),
            Paragraph("Hostinger Business / CPanel", table_cell),
            Paragraph("~$180.000 – $280.000 COP", table_cell),
            Paragraph("Anual", table_cell)
        ],
        [
            Paragraph("<b>Pasarela de Pagos (Opcional)</b><br/><font color='#64748B'>Wompi / ePayco / MercadoPago</font>", table_cell),
            Paragraph("Wompi Bancolombia", table_cell),
            Paragraph("2.65% + $700 COP por trans.", table_cell),
            Paragraph("Por venta", table_cell)
        ],
        [
            Paragraph("<b>Servidor de Correo Transaccional</b><br/><font color='#64748B'>Envío de confirmaciones y vouchers</font>", table_cell),
            Paragraph("SMTP Hostinger / Resend", table_cell),
            Paragraph("$0 COP (Incluido en Hosting)", table_cell),
            Paragraph("Mensual", table_cell)
        ],
        [
            Paragraph("<b>Mantenimiento & Soporte Técnico</b><br/><font color='#64748B'>Respaldos periódicos y soporte mensual</font>", table_cell),
            Paragraph("Equipo de Desarrollo", table_cell),
            Paragraph("$150.000 COP", table_cell),
            Paragraph("Mensual (Opcional)", table_cell)
        ]
    ]

    t_ops = Table(ops_data, colWidths=[182, 115, 140, 75])
    t_ops.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), c_primary),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#CBD5E1")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#E2E8F0")),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 7),
        ('RIGHTPADDING', (0,0), (-1,-1), 7),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ]))
    story.append(t_ops)

    # =========================================================================
    # PAGE 4: FORMA DE PAGO, CONDICIONES & RETORNO DE INVERSIÓN
    # =========================================================================
    story.append(PageBreak())

    story.append(Paragraph("5. Forma de Pago y Entregas Funcionales", h1_style))
    p_pago = (
        "El proyecto se financia bajo un esquema de <b>cuatro (4) hitos de entrega funcional</b> con demostración y validación en vivo previa al siguiente desembolso:"
    )
    story.append(Paragraph(p_pago, body))
    story.append(Spacer(1, 4))

    milestones = [
        [
            Paragraph("<b>25% Inicio y Catálogo Base</b><br/><font color='#64748B'>Acta de inicio, estructura UI/UX, montaje del catálogo multicategoría y buscador predictivo (Etapa 1).</font>", table_cell),
            Paragraph("<b>$600.000 COP</b>", table_cell_right)
        ],
        [
            Paragraph("<b>25% Motor de Cotización & Reservas</b><br/><font color='#64748B'>Entrega del motor interactivo de cálculo de fechas, personas, niños y adicionales en tiempo real (Etapa 2).</font>", table_cell),
            Paragraph("<b>$600.000 COP</b>", table_cell_right)
        ],
        [
            Paragraph("<b>25% Checkout, Vouchers QR & Panel Admin</b><br/><font color='#64748B'>Entrega de Checkout con WhatsApp/Email, generador de vouchers QR y panel administrativo de productos y aliados (Etapas 3 y 4).</font>", table_cell),
            Paragraph("<b>$600.000 COP</b>", table_cell_right)
        ],
        [
            Paragraph("<b>25% Multi-idioma, SEO & Despliegue Final</b><br/><font color='#64748B'>Entrega de sistema multi-idioma (10 idiomas), optimización SEO local, SSL y puesta en producción en el servidor (Etapas 5 y 6).</font>", table_cell),
            Paragraph("<b>$600.000 COP</b>", table_cell_right)
        ]
    ]

    t_milestones = Table(milestones, colWidths=[382, 130])
    t_milestones.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#CBD5E1")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#E2E8F0")),
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#F8FAFC")),
        ('BACKGROUND', (0,2), (-1,2), colors.HexColor("#F8FAFC")),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ]))
    story.append(t_milestones)
    story.append(Spacer(1, 10))

    # 6. CONDICIONES COMERCIALES
    story.append(Paragraph("6. Condiciones Comerciales & Garantías", h1_style))
    terms = [
        "<b>Tiempo Estimado de Ejecución:</b> 15 a 20 días hábiles a partir de la firma de aceptación y recepción de insumos (fotografías, tarifas y accesos al hosting).",
        "<b>Propiedad Intelectual Total:</b> La totalidad del código fuente, arquitectura web, bases de datos y archivos visuales pasan a ser <b>100% propiedad exclusiva de Conexión Eco Calima</b> sin regalías ni pagos mensuales forzosos.",
        "<b>Garantía de Estabilidad Técnica:</b> 30 días calendario de garantía post-entrega para corrección de bugs o ajustes funcionales sin costo adicional.",
        "<b>Capacitación al Equipo Comercial:</b> Sesión remota de capacitación de 1 hora para el equipo de Conexión Eco Calima sobre el uso del Panel Administrativo y gestión de aliados.",
        "<b>Confidencialidad:</b> Toda la información comercial, acuerdos con aliados turísticos y bases de datos se tratan bajo estricta reserva profesional."
    ]
    for term in terms:
        story.append(Paragraph(f"• {term}", bullet_style))
    story.append(Spacer(1, 10))

    # 7. RESULTADO ESPERADO Y RETORNO DE INVERSIÓN (ROI)
    story.append(Paragraph("7. Impacto de Negocio & Retorno de Inversión (ROI)", h1_style))
    p_res = (
        "Al culminar la implementación, <b>Conexión Eco Calima</b> contará con un activo digital de primer nivel competitivo internacional: "
        "una vitrina ecoturística que transmite lujo, seguridad y profesionalismo. "
        "<br/><br/>"
        "<b>Retorno Tangible de la Inversión:</b> "
        "Al canalizar reservas directas automatizadas, el ahorro del 15% – 20% en comisiones de intermediarios (Booking y Airbnb) "
        "y la captación de turismo internacional de alto poder adquisitivo gracias a la plataforma multi-idioma, "
        "<b>permiten amortizar la inversión total de la plataforma en menos de 45 a 60 días de operación continua</b>."
    )
    
    callout_box = Table([[Paragraph(p_res, callout_text)]], colWidths=[512])
    callout_box.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#F0FDF4")), # Emerald 50
        ('LINELEFT', (0,0), (-1,-1), 3.5, colors.HexColor("#059669")),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor("#A7F3D0")),
        ('TOPPADDING', (0,0), (-1,-1), 7),
        ('BOTTOMPADDING', (0,0), (-1,-1), 7),
        ('LEFTPADDING', (0,0), (-1,-1), 9),
        ('RIGHTPADDING', (0,0), (-1,-1), 9),
    ]))
    story.append(callout_box)

    # Build the document
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Documento generado exitosamente en: {output_pdf_path}")

if __name__ == "__main__":
    out_dir = r"C:\Users\danie\Downloads"
    out_file = os.path.join(out_dir, "Cotizacion Plataforma Web Eco Calima.pdf")
    build_eco_calima_pdf(out_file)
