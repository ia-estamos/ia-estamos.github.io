/*
 * ¡IA Estamos! — datos del sitio
 * =================================
 * Este es el ÚNICO archivo que hay que editar para agregar o cambiar charlas.
 *
 * Para agregar una charla: copie un bloque { ... }, péguelo al final de la
 * lista CHARLAS (antes del "];"), y cambie los datos. Respete las comillas
 * y la coma entre bloques.
 *
 *   fecha       "AAAA-MM-DD"  (obligatorio)
 *   hora        "12:30"       (obligatorio)
 *   sala        texto libre
 *   nombre      nombre del o la expositora
 *   afiliacion  texto libre
 *   titulo      título de la charla
 *   resumen     una o dos frases (opcional, puede ser "")
 *   tags        lista tomada de TAGS (más abajo), p. ej. ["Computer Vision", "Medical"]
 *   links       opcional: { afiche: "url", slides: "url", video: "url", paper: "url" }
 *
 * La página decide sola qué charla es la "próxima" según la fecha de hoy,
 * y pasa las charlas ya realizadas al archivo.
 */

window.CONFIG = {
  // Texto que se muestra en el recuadro "Próxima" cuando no hay charlas futuras.
  sinProxima: "Temporada 2027 — fecha de inicio por confirmar",
  calendario: "https://calendar.google.com/calendar/u/0?cid=OTU2MTMwM2UyZWE5OWQwYzc4NmM3MTRmMTI4Y2E0OWE4NzBhZDY5ZjA0YzIyOGQzN2ZkNTEzYzQwYzNiZjE0MEBncm91cC5jYWxlbmRhci5nb29nbGUuY29t",
  grupo: "https://groups.google.com/g/ia-estamos"
};

// Temas disponibles para filtrar (se muestran en este orden).
window.TAGS = [
  "Computer Vision",
  "Natural Language Processing",
  "Graph Processing",
  "Learning Theory",
  "Modelization and Architecture",
  "Machine Listening",
  "Medical",
  "Earth Observations",
  "AI and Society",
  "Multimodal ML",
  "Fairness",
  "Explainable AI",
  "Miscellaneous"
];

window.CHARLAS = [
  {
    fecha: "2026-05-06", hora: "12:30",
    sala: "Sala P303, DCC, Edificio Poniente",
    nombre: "Yannis Karmim",
    afiliacion: "Inria Paris (Almanach) · Universidad de Chile · Inria Chile",
    titulo: "Understand memorisation and knowledge acquisition in LLM",
    resumen: "Cómo los modelos de lenguaje memorizan y adquieren conocimiento, estudiado con un conjunto de datos sobre cultura latinoamericana.",
    tags: ["Natural Language Processing", "Explainable AI"],
    links: { slides: "https://relela.com/slides/2026-05-06-yannis-karmim-knowledge-acquisition-llm.pdf" }
  },
  {
    fecha: "2026-06-03", hora: "12:30",
    sala: "OpenBeauchef, piso 2, Edificio Poniente",
    nombre: "José Guillén",
    afiliacion: "CENIA",
    titulo: "A Simple Method to Enhance Pre-trained Language Models with Speech Tokens for Classification",
    resumen: "Incorporar señales de audio a modelos de lenguaje preentrenados, con aplicaciones en detección de falacias y análisis de emociones.",
    tags: ["Multimodal ML", "Machine Listening", "Natural Language Processing"],
    links: {
      paper: "https://arxiv.org/pdf/2512.07571",
      slides: "https://relela.com/slides/2026-06-03-jose-guillen-speech-tokens-classification.pdf"
    }
  },
  {
    fecha: "2026-06-17", hora: "12:30",
    sala: "OpenBeauchef, piso 2, Edificio Poniente",
    nombre: "Maximilian Leutschafft",
    afiliacion: "Technical University of Munich",
    titulo: "Need for Speed – Will AI Overtake Aerodynamic Simulations?",
    resumen: "¿Puede la IA reemplazar simulaciones aerodinámicas que hoy toman horas o días? Principios, estado del arte y obstáculos.",
    tags: ["Miscellaneous"]
  },
  {
    fecha: "2026-06-24", hora: "15:00",
    sala: "Sala Multimedia CMM, piso 6 (entrada por piso 7)",
    nombre: "Arie Wortsman Zurich",
    afiliacion: "Center for Data Science, ENS Paris",
    titulo: "Scaling Laws from Sequential Feature Recovery: A Solvable Model",
    resumen: "Un modelo resoluble en el que las leyes de escalamiento surgen del aprendizaje secuencial de características en redes multicapa.",
    tags: ["Learning Theory"]
  },
  {
    fecha: "2026-07-01", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC",
    nombre: "Fabrizzio Pezzolla",
    afiliacion: "Universidad de Chile",
    titulo: "Can AI simulate public opinion?",
    resumen: "Panorama de los encuestados sintéticos y sus límites: respuestas homogéneas y peor desempeño en contextos como el chileno.",
    tags: ["AI and Society", "Natural Language Processing"],
    links: { slides: "https://relela.com/slides/2026-07-01-fabrizzio-pezzolla-public-opinion.pdf" }
  },
  {
    fecha: "2026-07-15", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC",
    nombre: "Giovanni Castiglioni",
    afiliacion: "Universidad de Chile · Université Bretagne Sud",
    titulo: "Learning Gaussian Embeddings from Temporal Views of Satellite Image Time Series",
    resumen: "Un método basado en JEPA para series temporales de imágenes satelitales, con mejoras en mapeo de cultivos, inundaciones y áreas quemadas.",
    tags: ["Earth Observations", "Computer Vision"]
  },
  {
    fecha: "2026-08-19", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC",
    nombre: "José Miguel Zapata",
    afiliacion: "Universidad de Chile",
    titulo: "Framework de Evaluación de Capacidades Cognitivas de LLMs y su Aplicación al Análisis del Mercado Laboral Chileno",
    resumen: "Un marco psicométrico para evaluar las capacidades cognitivas de 8 LLMs frente a 200 ocupaciones del mercado laboral chileno.",
    tags: ["Natural Language Processing", "AI and Society"]
  },
  {
    fecha: "2026-08-26", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC",
    nombre: "Constanza Vásquez",
    afiliacion: "SCIAN Lab, Universidad de Chile · Universidad de Concepción",
    titulo: "Segmentación de tumores usando imágenes de CT en datos chilenos",
    resumen: "Un conjunto de datos público del Hospital Clínico de la Universidad de Chile con lesiones segmentadas en tomografías, usado para entrenar MedSAM y nnUNet.",
    tags: ["Computer Vision", "Medical"]
  },
  {
    fecha: "2026-09-02", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC",
    nombre: "Tamara Quiroga",
    afiliacion: "Pontificia Universidad Católica de Chile",
    titulo: "¿Cómo medir los sesgos de la IA en contextos reales?",
    resumen: "Uso de LLMs para adaptar pruebas de sesgo a contextos reales como Twitter, Wikipedia o reseñas de películas; la medición cambia según el contexto.",
    tags: ["Fairness", "Natural Language Processing"]
  },
  {
    fecha: "2026-09-23", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC",
    nombre: "Eduardo Graells-Garrido",
    afiliacion: "Universidad de Chile · CENIA",
    titulo: "El rol de la imaginación en tiempos agénticos",
    resumen: "Los LLMs amplían la brecha entre programadores con y sin experiencia, y pasar los tests no basta para confiar en el código generado.",
    tags: ["AI and Society", "Natural Language Processing"]
  },
  {
    fecha: "2026-09-30", hora: "12:30",
    sala: "OpenBeauchef, piso 2, Edificio Poniente",
    nombre: "Tom Hanika",
    afiliacion: "University of Hildesheim",
    titulo: "Geometric Regularization Without Manifolds",
    resumen: "Regularización por capas basada en dimensión intrínseca y en el diámetro observable de Gromov, sin suponer una variedad. Trabajo conjunto con F. M. Schneider y V. Pestov.",
    tags: ["Learning Theory"]
  },
  {
    fecha: "2026-10-07", hora: "12:30",
    sala: "Sala P303, DCC, Edificio Poniente",
    nombre: "Maximiliano Westerhout",
    afiliacion: "Magíster en Ciencia de Datos, Universidad de Chile",
    titulo: "LoAC: Length-Optimized Active Contour Loss for Boundary Segmentation in Biomedical Images",
    resumen: "Una nueva función de pérdida para segmentar bordes en imágenes biomédicas, evaluada en lesiones de piel del conjunto PH2.",
    tags: ["Computer Vision", "Medical"]
  },
  {
    fecha: "2026-11-04", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC",
    nombre: "Valentina Aravena",
    afiliacion: "Universidad de Chile",
    titulo: "Which Prompting Technique for Argumentative Essay Scoring? A Unified Prompt Optimization Comparison",
    resumen: "Comparación de ocho técnicas de prompting para corregir ensayos con LLMs, incluida una nueva (Dual-Rater Adjudication), según su efecto y su costo.",
    tags: ["Natural Language Processing"]
  },
  {
    fecha: "2026-11-11", hora: "12:30",
    sala: "Sala Philippe Flajolet, DCC, piso 3, Edificio Poniente",
    nombre: "Felipe Urrutia",
    afiliacion: "Pontificia Universidad Católica de Chile · CENIA",
    titulo: "Posicional versus Simbólico: Aprendizaje, Mecanismos y Generalización",
    resumen: "Las cabezas de atención de un Transformer se especializan entre comportamientos posicionales y simbólicos; el mecanismo posicional es más frágil en secuencias largas.",
    tags: ["Natural Language Processing", "Modelization and Architecture", "Explainable AI"]
  }
];
