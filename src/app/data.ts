export interface Tutorial {
  id: string;
  categoria: string;
  subcategoria?: string;
  titulo: string;
  descripcion: string;
  imagen: string;
  pdf: string;
  video?: string;
  fecha?: string;
  estado?: string;
}

const IMG_LOGISTICS = "https://images.unsplash.com/photo-1645736315000-6f788915923b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3MlMjB3YXJlaG91c2UlMjBib3hlc3xlbnwxfHx8fDE3ODAxNTI1NTR8MA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_DOCS = "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRvY3VtZW50cyUyMGRlc2t8ZW58MXx8fHwxNzgwMzM0MDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_PRINTER = "https://images.unsplash.com/photo-1503694978374-8a2fa686963a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmludGVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3ODAzMzQwNDR8MA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_NETWORK = "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcm5ldCUyMHJvdXRlciUyMGNvbm5lY3Rpb258ZW58MXx8fHwxNzgwMzM0MDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080";

export const tutoriales: Tutorial[] = [
  // DOCUMENTOS DE TRANSPORTE Y OPERACIONES
  {
    id: "doc-1",
    categoria: "DOCUMENTOS DE TRANSPORTE Y OPERACIONES",
    titulo: "Tutorial Guía de Remisión Transportista",
    descripcion: "Instrucciones paso a paso para la correcta emisión y validación de la guía de remisión transportista.",
    imagen: IMG_DOCS,
    pdf: "#",
    fecha: "2024-02-15"
  },
  {
    id: "doc-2",
    categoria: "DOCUMENTOS DE TRANSPORTE Y OPERACIONES",
    titulo: "Tutorial Manifiesto",
    descripcion: "Guía completa para la creación y cierre de manifiestos de carga en el sistema operativo.",
    imagen: IMG_DOCS,
    pdf: "#",
    fecha: "2024-01-20"
  },
  {
    id: "doc-3",
    categoria: "DOCUMENTOS DE TRANSPORTE Y OPERACIONES",
    titulo: "Tutorial Servicio de Reparto",
    descripcion: "Procedimientos estándar para la asignación y ejecución del servicio de reparto en ruta.",
    imagen: IMG_LOGISTICS,
    pdf: "#",
    fecha: "2023-11-05"
  },
  {
    id: "doc-4",
    categoria: "DOCUMENTOS DE TRANSPORTE Y OPERACIONES",
    titulo: "Tutorial Servicio de Reparto a Empresas Costo 0",
    descripcion: "Lineamientos específicos para registrar repartos corporativos bonificados sin costo.",
    imagen: IMG_LOGISTICS,
    pdf: "#",
    fecha: "2023-10-12"
  },
  {
    id: "doc-5",
    categoria: "DOCUMENTOS DE TRANSPORTE Y OPERACIONES",
    titulo: "Tutorial Servicios Adicionales",
    descripcion: "Cómo ingresar y facturar servicios logísticos complementarios en la plataforma.",
    imagen: IMG_DOCS,
    pdf: "#",
    fecha: "2024-03-01"
  },

  // PDA Y OPERACIONES DE ALMACÉN
  {
    id: "pda-1",
    categoria: "PDA Y OPERACIONES DE ALMACÉN",
    titulo: "Tutorial PDA Módulo Embarque",
    descripcion: "Manual de uso del dispositivo PDA para registrar la carga de mercadería en unidades de transporte.",
    imagen: IMG_LOGISTICS,
    pdf: "#",
    fecha: "2023-09-15"
  },
  {
    id: "pda-2",
    categoria: "PDA Y OPERACIONES DE ALMACÉN",
    titulo: "Tutorial PDA Módulo Desembarque",
    descripcion: "Proceso de lectura y validación de bultos durante el desembarque en agencia destino.",
    imagen: IMG_LOGISTICS,
    pdf: "#",
    fecha: "2023-09-15"
  },
  {
    id: "pda-3",
    categoria: "PDA Y OPERACIONES DE ALMACÉN",
    titulo: "Tutorial PDA Módulo Inventario Rápido y por Ubicación",
    descripcion: "Ejecución de inventarios cíclicos y generales utilizando la pistola lectora PDA.",
    imagen: IMG_LOGISTICS,
    pdf: "#",
    fecha: "2024-01-10"
  },

  // IMPRESORAS Y EQUIPOS (Instalación)
  {
    id: "imp-1",
    categoria: "IMPRESORAS Y EQUIPOS",
    subcategoria: "Instalación",
    titulo: "Guía de Instalación Impresora QR",
    descripcion: "Pasos para conectar, instalar drivers y calibrar las impresoras de etiquetas QR.",
    imagen: IMG_PRINTER,
    pdf: "#",
    fecha: "2023-05-20"
  },
  {
    id: "imp-2",
    categoria: "IMPRESORAS Y EQUIPOS",
    subcategoria: "Instalación",
    titulo: "Guía de Instalación Impresora Tiketera",
    descripcion: "Configuración de impresoras térmicas para emisión de boletas y tickets de atención.",
    imagen: IMG_PRINTER,
    pdf: "#",
    fecha: "2023-05-22"
  },
  {
    id: "imp-3",
    categoria: "IMPRESORAS Y EQUIPOS",
    subcategoria: "Instalación",
    titulo: "Guía de Instalación Impresora Matricial",
    descripcion: "Manual técnico para la puesta en marcha de impresoras matriciales de formularios continuos.",
    imagen: IMG_PRINTER,
    pdf: "#",
    fecha: "2022-11-10"
  },

  // IMPRESORAS Y EQUIPOS (Mantenimiento y Soporte)
  {
    id: "imp-4",
    categoria: "IMPRESORAS Y EQUIPOS",
    subcategoria: "Mantenimiento y Soporte",
    titulo: "Tutorial Cambio de Rollo de Impresora QR",
    descripcion: "Instrucciones ilustradas para el correcto reemplazo de insumos en impresoras QR.",
    imagen: IMG_PRINTER,
    pdf: "#",
    fecha: "2024-02-05"
  },
  {
    id: "imp-5",
    categoria: "IMPRESORAS Y EQUIPOS",
    subcategoria: "Mantenimiento y Soporte",
    titulo: "Guía de Solución a Errores Frecuentes de Impresoras",
    descripcion: "Troubleshooting básico para atascos de papel, fallas de conexión y errores de impresión.",
    imagen: IMG_PRINTER,
    pdf: "#",
    fecha: "2024-02-28"
  },

  // SISTEMAS Y ACTUALIZACIONES
  {
    id: "sys-1",
    categoria: "SISTEMAS Y ACTUALIZACIONES",
    titulo: "Tutorial de la Actualización en el Sistema 22-03-2021",
    descripcion: "Resumen de las nuevas funcionalidades y cambios aplicados en el core operativo.",
    imagen: IMG_NETWORK,
    pdf: "#",
    fecha: "2021-03-22"
  },

  // CORREO Y HERRAMIENTAS CORPORATIVAS
  {
    id: "mail-1",
    categoria: "CORREO Y HERRAMIENTAS CORPORATIVAS",
    titulo: "Guía de Usuario Correo Corporativo",
    descripcion: "Configuración de firmas, gestión de carpetas y buenas prácticas en el uso del email empresarial.",
    imagen: IMG_DOCS,
    pdf: "#",
    fecha: "2023-08-11"
  },

  // INTERNET Y CONECTIVIDAD
  {
    id: "net-1",
    categoria: "INTERNET Y CONECTIVIDAD",
    titulo: "Solo para Agencias con Internet de GTD",
    descripcion: "Configuraciones especiales y parámetros de red para sucursales con enlace GTD.",
    imagen: IMG_NETWORK,
    pdf: "#",
    fecha: "2022-04-30"
  },
  {
    id: "net-2",
    categoria: "INTERNET Y CONECTIVIDAD",
    titulo: "Reporte de Caída de Internet",
    descripcion: "Protocolo de contingencia y escalamiento ante interrupciones del servicio de internet.",
    imagen: IMG_NETWORK,
    pdf: "#",
    fecha: "2024-01-05"
  }
];

export const getCategorias = () => {
  return Array.from(new Set(tutoriales.map(t => t.categoria)));
};
