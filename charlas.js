/*
 * ¡IA Estamos! — datos del sitio
 * =================================
 * Este es el ÚNICO archivo que hay que editar para agregar o cambiar charlas.
 * Cada charla tiene automáticamente su propia página: charla.html?id=<id>
 *
 * Para agregar una charla: copie un bloque { ... }, péguelo al final de la
 * lista CHARLAS (antes del "];") y cambie los datos. Respete las comillas
 * y la coma entre bloques. Los campos marcados (opcional) se pueden borrar.
 *
 *   id          identificador corto, sin espacios ni tildes: "nombre-apellido"
 *   fecha       "AAAA-MM-DD"
 *   hora        "12:30"
 *   duracion    minutos (opcional, 60 por defecto; se usa para el calendario)
 *   tipo        (opcional) p. ej. "Seminario especial"
 *   sala        texto libre
 *   nombre      nombre del o la expositora (o varios)
 *   afiliacion  texto libre
 *   titulo      título de la charla
 *   idioma      (opcional) p. ej. "Charla en inglés"
 *   resumen     una frase corta para la tarjeta de la portada
 *   abstract    lista de párrafos: ["Párrafo 1", "Párrafo 2"]
 *   bio         (opcional) lista de párrafos sobre el o la expositora
 *   programa    (opcional) lista de líneas: ["10:00 - 10:15 h: Bienvenida", ...]
 *   afiche      (opcional) imagen del afiche: "afiches/archivo.png" o una URL
 *   foto        (opcional) foto del o la expositora: "fotos/archivo.jpg" o una URL
 *   tags        lista tomada de TAGS (más abajo)
 *   links       (opcional) { slides: "url", video: "url", paper: "url", codigo: "url", inscripcion: "url" }
 *
 * La página decide sola qué charla es la "próxima" según la fecha de hoy,
 * y pasa las charlas ya realizadas al archivo.
 */

window.CONFIG = {
  // Texto del recuadro "Próxima" cuando no hay charlas futuras.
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
    id: "yannis-karmim",
    fecha: "2026-05-06", hora: "12:30",
    sala: "Sala P303 Philippe Flajolet, DCC",
    nombre: "Yannis Karmim",
    afiliacion: "Inria Paris (Almanach) · Universidad de Chile · Inria Chile",
    titulo: "Understand memorisation and knowledge acquisition in LLM",
    resumen: "Cómo los modelos de lenguaje memorizan y adquieren conocimiento, estudiado con un conjunto de datos sobre cultura latinoamericana.",
    abstract: [
      "La charla discutió cómo los grandes modelos de lenguaje memorizan y adquieren conocimiento, a partir del trabajo en un dataset para evaluar conocimiento sobre cultura LATAM."
    ],
    foto: "fotos/yannis-karmim.png",
    tags: ["Natural Language Processing", "Explainable AI"],
    links: { slides: "https://relela.com/slides/2026-05-06-yannis-karmim-knowledge-acquisition-llm.pdf" }
  },
  {
    id: "jose-guillen",
    fecha: "2026-06-03", hora: "12:30",
    sala: "OpenBeauchef, 2° piso, Edificio Poniente, Av. Beauchef 851",
    nombre: "José Guillén",
    afiliacion: "CENIA",
    titulo: "A Simple Method to Enhance Pre-trained Language Models with Speech Tokens for Classification",
    resumen: "Incorporar señales de audio a modelos de lenguaje preentrenados, con aplicaciones en detección de falacias y análisis de emociones.",
    abstract: [
      "Los modelos de lenguaje suelen trabajar principalmente con texto, dejando de lado información valiosa presente en la voz, como el tono o la entonación. En esta charla se presentará un método simple y eficiente para incorporar señales de audio a modelos de lenguaje preentrenados, mejorando su desempeño en tareas de clasificación. Los resultados muestran que esta estrategia permite aprovechar información del habla de manera efectiva, obteniendo mejores resultados en aplicaciones como la detección de falacias argumentativas y el análisis de emociones."
    ],
    bio: [
      "José Guillén es Research Engineer en CENIA y estudiante de magíster en la Universidad Técnica Federico Santa María. Su investigación se centra en aprendizaje multimodal, modelos de lenguaje, robótica social e inteligencia artificial aplicada a problemas ambientales."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-jose-guillen.png",
    tags: ["Multimodal ML", "Machine Listening", "Natural Language Processing"],
    links: {
      paper: "https://arxiv.org/pdf/2512.07571",
      slides: "https://relela.com/slides/2026-06-03-jose-guillen-speech-tokens-classification.pdf"
    }
  },
  {
    id: "maximilian-leutschafft",
    fecha: "2026-06-17", hora: "12:30",
    sala: "OpenBeauchef, 2° piso, Edificio Poniente",
    nombre: "Maximilian Leutschafft",
    afiliacion: "Technical University of Munich, Alemania",
    titulo: "Need for Speed – Will AI Overtake Aerodynamic Simulations?",
    resumen: "¿Puede la IA reemplazar simulaciones aerodinámicas que hoy toman horas o días? Principios, estado del arte y obstáculos.",
    abstract: [
      "Probar diseños en simulaciones virtuales es una práctica estándar en la ingeniería moderna. Lamentablemente, estas simulaciones suelen tardar horas o incluso días en completarse, lo que limita la productividad en el área. Los modelos modernos de inteligencia artificial prometen predecir esas mismas soluciones en cuestión de segundos. Durante la presentación, cuestionaremos esta promesa, resumiremos los principios fundamentales, exploraremos soluciones de vanguardia y hablaremos sobre los obstáculos actuales."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-maximilian-leutschafft.png",
    tags: ["Miscellaneous"]
  },
  {
    id: "arie-wortsman-zurich",
    fecha: "2026-06-24", hora: "15:00",
    sala: "Sala Multimedia CMM (6° piso, entrada por el 7°)",
    nombre: "Arie Wortsman Zurich",
    afiliacion: "Center for Data Science, ENS Paris",
    titulo: "Scaling Laws from Sequential Feature Recovery: A Solvable Model",
    resumen: "Un modelo resoluble en el que las leyes de escalamiento surgen del aprendizaje secuencial de características en redes multicapa.",
    abstract: [
      "Proponemos un mecanismo simple mediante el cual las leyes de escala (scaling laws) surgen del aprendizaje de características (feature learning) en redes multicapa. Estudiamos un objetivo jerárquico de alta dimensión que es, a nivel global, una función de alto grado, pero que puede ser representado mediante una combinación de características compositivas latentes cuyos pesos disminuyen según una ley de potencias. Probamos la existencia de umbrales de recuperación precisos para cada característica y mostramos que la agregación de estas transiciones produce un decaimiento explícito en forma de ley de potencias del error de predicción. Los experimentos numéricos confirman la recuperación secuencial predicha, el suavizado de los umbrales en tamaños finitos y la separación con respecto a los modelos de referencia (baselines) de kernel no jerárquicos. En conjunto, estos resultados muestran cómo pueden surgir leyes de escala suaves a partir de una cascada de transiciones abruptas en el aprendizaje de características."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-arie-wortsman.png",
    tags: ["Learning Theory"]
  },
  {
    id: "fabrizzio-pezzolla",
    fecha: "2026-07-01", hora: "12:30",
    sala: "Auditorio Ramón Picarte, 3° piso, Edificio Norte, Av. Beauchef 851",
    nombre: "Fabrizzio Pezzolla",
    afiliacion: "Universidad de Chile",
    titulo: "Can AI simulate public opinion?",
    resumen: "Panorama de los encuestados sintéticos y sus límites: respuestas homogéneas y peor desempeño en contextos como el chileno.",
    abstract: [
      "Los modelos de lenguaje permiten simular respuestas de encuestas a bajo costo, en un momento en que las encuestas tradicionales enfrentan una disminución en las tasas de respuesta, costos crecientes y la desconfianza del público. La charla ofrece una visión general de los llamados encuestados sintéticos: cómo se construyen, qué tan bien reproducen las opiniones de diferentes grupos y en qué aspectos fallan. Se revisan los principales enfoques y sus limitaciones conocidas, como la tendencia a homogeneizar las respuestas o el sesgo hacia datos en inglés y de Estados Unidos, lo que se traduce en un menor desempeño en contextos como Chile. El objetivo es analizar, de manera accesible, hasta dónde puede llegar actualmente esta tecnología y qué preguntas siguen abiertas."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-fabrizzio-pezzolla-public-opinion.png",
    tags: ["AI and Society", "Natural Language Processing"],
    links: { slides: "https://relela.com/slides/2026-07-01-fabrizzio-pezzolla-public-opinion.pdf" }
  },
  {
    id: "giovanni-castiglioni",
    fecha: "2026-07-15", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC, 3er piso, Edificio Norte, Av. Beauchef 851",
    nombre: "Giovanni Castiglioni",
    afiliacion: "Universidad de Chile · Université Bretagne Sud",
    titulo: "Learning Gaussian Embeddings from Temporal Views of Satellite Image Time Series",
    resumen: "Un método basado en JEPA para series temporales de imágenes satelitales, con mejoras en mapeo de cultivos, inundaciones y áreas quemadas.",
    abstract: [
      "El aprendizaje autosupervisado permite aprender características útiles sin depender de muestras etiquetadas, pero el preentrenamiento de modelos fundacionales geoespaciales sobre series temporales de imágenes satelitales sigue siendo difícil por sus dependencias espaciotemporales. La charla presenta un marco basado en JEPA que extrae características con distribución normal desde datos geoespaciales multitemporales, usando vistas globales y locales basadas en agregación temporal.",
      "El método busca representaciones robustas para tareas de teledetección y permite estimar densidad de datos geoespaciales mediante JEPA-Score. Los resultados reportados muestran mejoras frente a modelos fundacionales geoespaciales comparables en tareas como mapeo de tipos de cultivos, segmentación de áreas inundadas y detección de cicatrices de incendios forestales."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-giovanni-castiglioni-gaussian-embeddings.png",
    tags: ["Earth Observations", "Computer Vision"]
  },
  {
    id: "jose-miguel-zapata",
    fecha: "2026-08-19", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC, Piso 3, Edificio Norte, Av. Beauchef 851",
    nombre: "José Miguel Zapata",
    afiliacion: "Universidad de Chile",
    titulo: "Framework de Evaluación de Capacidades Cognitivas de LLMs y su Aplicación al Análisis del Mercado Laboral Chileno",
    resumen: "Un marco psicométrico para evaluar las capacidades cognitivas de 8 LLMs frente a 200 ocupaciones del mercado laboral chileno.",
    abstract: [
      "Los modelos de lenguaje de gran escala (LLMs) se han posicionado como una fuerza transformadora del mercado laboral. Sin embargo, los estudios tradicionales de exposición a la IA suelen entregar un único puntaje por ocupación, sin detallar qué capacidades cognitivas específicas están en juego.",
      "En esta charla se presentará el Framework de Evaluación de Capacidades Cognitivas (FECC), un protocolo psicométrico basado en el modelo Cattell-Horn-Carroll que evalúa 8 LLMs (de 5 familias arquitectónicas) mediante una adaptación del test Woodcock-Johnson IV, contrastando sus capacidades con las demandas de las 200 ocupaciones principales del mercado laboral chileno.",
      "Descubre cómo este marco permite diagnosticar con precisión qué capacidades cognitivas limitan o aceleran la exposición a la IA en distintas profesiones en Chile."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-jose-miguel-zapata-fecc.png",
    tags: ["Natural Language Processing", "AI and Society"]
  },
  {
    id: "constanza-vasquez",
    fecha: "2026-08-26", hora: "12:30",
    sala: "Auditorio Ramón Picarte, 3er piso, Av. Beauchef 851",
    nombre: "Constanza Vásquez",
    afiliacion: "SCIAN Lab, Universidad de Chile · DCC, Universidad de Concepción",
    titulo: "Segmentación de tumores usando imágenes de CT en datos chilenos",
    resumen: "Un conjunto de datos público del Hospital Clínico de la Universidad de Chile con lesiones segmentadas en tomografías, usado para entrenar MedSAM y nnUNet.",
    abstract: [
      "La evaluación de la respuesta al tratamiento oncológico mediante el protocolo RECIST 1.1 es el estándar clínico, pero su ejecución manual es lenta y variable entre radiólogos. Esta charla presenta un nuevo dataset público desarrollado en el Hospital Clínico de la Universidad de Chile: 1.246 lesiones segmentadas manualmente en 58 tomografías de 22 pacientes oncológicos, con mediciones RECIST 1.1 documentadas para 82 lesiones diana.",
      "Es el primer recurso en ofrecer máscaras de segmentación por instancia para todas las lesiones medibles junto a sus mediciones clínicas correspondientes.",
      "Se mostrará además cómo este dataset fue utilizado para entrenar y validar modelos de IA (MedSAM y nnUNet) para segmentación automática de lesiones, abriendo camino a flujos de trabajo más rápidos y reproducibles en radiología oncológica."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-constanza-vasquez-tumores-ct.png",
    tags: ["Computer Vision", "Medical"]
  },
  {
    id: "tamara-quiroga",
    fecha: "2026-09-02", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC, Piso 3, Edificio Norte",
    nombre: "Tamara Quiroga",
    afiliacion: "Pontificia Universidad Católica de Chile",
    titulo: "¿Cómo medir los sesgos de la IA en contextos reales?",
    resumen: "Uso de LLMs para adaptar pruebas de sesgo a contextos reales como Twitter, Wikipedia o reseñas de películas; la medición cambia según el contexto.",
    abstract: [
      "Las pruebas tradicionales para detectar sesgos en modelos de IA utilizan frases o plantillas diseñadas artificialmente. Son fáciles de controlar, pero muchas veces no reflejan cómo las personas realmente hablan y escriben.",
      "Esta investigación explora si los modelos de lenguaje pueden adaptar automáticamente estas pruebas a distintos contextos reales, como Twitter, Wikipedia o reseñas de películas, manteniendo su significado. Los resultados muestran que el contexto importa: las mediciones de sesgo pueden cambiar significativamente dependiendo del tipo de lenguaje utilizado. Adaptar las pruebas al contexto real permite obtener resultados más cercanos a los sesgos que efectivamente aparecen en el uso cotidiano.",
      "En definitiva, el trabajo propone una forma escalable de construir evaluaciones de sesgo que sean controladas, pero al mismo tiempo más cercanas al lenguaje y los contextos reales. La principal lección es que no basta con preguntar si una IA es sesgada: también debemos preguntarnos “¿sesgada en qué contexto, hacia quién y bajo qué condiciones?”."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-tamara-quiroga-sesgos-ia.png",
    tags: ["Fairness", "Natural Language Processing"]
  },
  {
    id: "eduardo-graells-garrido",
    fecha: "2026-09-23", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC, Piso 3, Edificio Norte, Av. Beauchef 851",
    nombre: "Eduardo Graells-Garrido",
    afiliacion: "Universidad de Chile · CENIA",
    titulo: "El rol de la imaginación en tiempos agénticos",
    resumen: "Los LLMs amplían la brecha entre programadores con y sin experiencia, y pasar los tests no basta para confiar en el código generado.",
    abstract: [
      "Los modelos de lenguaje (LLM) están ensanchando la brecha entre quienes tienen experiencia programando y quienes no; sin ella, usar estas herramientas evita que se forme el criterio necesario para que su resultado aporte verdadero valor.",
      "Tiempo atrás, entender un código a fondo era como maravillarse con una buena historia. En la década pasada, el código ya no maravillaba porque se estandarizó. Y hoy, con código generado por LLM, incluso se ejecuta software que nadie leyó o entendió simplemente porque pasó los tests. ¡Ahí está la trampa! ¿Son los tests suficientes para una máquina que decide más de lo que una persona imagina? Detectar y explicar esos errores es lo que distingue a alguien senior. Alguien junior no tiene esa capacidad, y con la máquina resolviéndolo todo en minutos, es más difícil que la adquiera.",
      "En esta charla hablaremos de imaginación y maravilla, y de cómo hacerlas crecer dentro de ti para que tu código (o el que genera tu LLM de preferencia) sea mejor."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-eduardo-graells-garrido-imaginacion.png",
    tags: ["AI and Society", "Natural Language Processing"]
  },
  {
    id: "tom-hanika",
    fecha: "2026-09-30", hora: "12:30",
    sala: "OpenBeauchef, Edificio Poniente, Piso 2, Av. Beauchef 851",
    nombre: "Tom Hanika",
    afiliacion: "University of Hildesheim",
    titulo: "Geometric Regularization Without Manifolds",
    idioma: "Charla en inglés",
    resumen: "Regularización por capas basada en dimensión intrínseca y en el diámetro observable de Gromov, sin suponer una variedad.",
    abstract: [
      "Regularization controls model complexity, most commonly by adding a penalty to the training objective. One geometrically motivated instance is manifold regularization, which assumes that the data lies near a low-dimensional submanifold and penalizes functions that vary along it. However, this assumption is fragile. In high dimensions, the presumed manifold is difficult to estimate. Furthermore, for non-metric data, the manifold may not even exist.",
      "We propose a regularization approach that maintains the geometric motivation while disregarding the manifold assumption. Our approach is based on the concept of intrinsic dimension, which stems from the concentration of measure phenomenon in metric measure spaces. The central tool in this approach is Gromov's observable diameter, which measures how much of a space's geometry remains visible under real-valued observation. When applied layer by layer to a neural network, the observable diameter yields a computable, distribution-sensitive estimate of the effective degrees of freedom carried by each representation. This approach eliminates the need to posit or reconstruct an underlying manifold.",
      "We use this quantity to regularize learning. It identifies the directions and components that genuinely contribute to the intrinsic dimension per layer. This gives a principled criterion for controlling complexity and pruning overparameterized models. Finally, we relate this layer-wise geometric view to the question of when and why regularization aids generalization.",
      "(This is joint work with Friedrich Martin Schneider and Vladimir Pestov.)"
    ],
    bio: [
      "Tom Hanika is Co-Director of the Information Systems and Machine Learning Lab at University of Hildesheim, Research Associate at University of Kassel and Temporary Lecturer at Humboldt-Universität zu Berlin. His research bridges the mathematical foundations of machine learning with practical applications in explainable Artificial Intelligence. He specializes in the interactive extraction of knowledge from complex explicit and implicit data, ensuring that learning systems are both highly effective and structurally sound.",
      "At the core of his foundational work is the study of semantics arising from implicational theories, with a particular emphasis on the interplay between metrics, orders and measures. He is especially driven by the mathematical challenges of learning in high dimensions, as these push the boundaries of what current machine learning models can achieve. On the applied side, he explores unsupervised learning from large text corpora and actively translates his theoretical methods into real-world solutions. He frequently collaborates to apply explanation techniques across diverse fields, including Biology, Geography, Physics, and the Digital Humanities. Beyond research, he is a senior developer for the social publication sharing system BibSonomy and maintains the Formal Concept Analysis tool conexp-clj."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-tom-hanika-geometric-regularization.png",
    tags: ["Learning Theory"]
  },
  {
    id: "maximiliano-westerhout",
    fecha: "2026-10-07", hora: "12:30",
    sala: "Sala P303 Philippe Flajolet, DCC, 3er piso, Edificio Poniente, Av. Beauchef 851",
    nombre: "Maximiliano Westerhout",
    afiliacion: "Research Assistant · Magíster en Ciencia de Datos",
    titulo: "LoAC: Length-Optimized Active Contour Loss for Boundary Segmentation in Biomedical Images",
    resumen: "Una nueva función de pérdida para segmentar bordes en imágenes biomédicas, evaluada en lesiones de piel del conjunto PH2.",
    abstract: [
      "How can we improve biomedical image segmentation while preserving fine details and geometric structure?",
      "This talk introduces LoAC (Length Optimized Active Contour Loss), a novel loss function designed to improve boundary delineation and contour consistency in biomedical image segmentation. LoAC enhances the optimization of active-contour-based losses by incorporating multi-orientation gradient information, magnitude and orientation constraints, and normalization strategies.",
      "Experiments on the PH2 skin lesion segmentation dataset show that LoAC achieves strong performance, with the highest mean Dice Score, IoU, and Recall among the evaluated methods, including Cross Entropy, Dice, NAC, and ABeDice. The results highlight the potential of geometry-aware loss functions for producing more accurate and consistent biomedical image segmentation."
    ],
    bio: [
      "Maximiliano Westerhout holds a Master’s degree in Data Science (MDS) and currently works as a Research Assistant."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-maximiliano-westerhout-loac.png",
    tags: ["Computer Vision", "Medical"]
  },
  {
    id: "valentina-aravena",
    fecha: "2026-11-04", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC, Piso 3, Edificio Norte",
    nombre: "Valentina Aravena",
    afiliacion: "Universidad de Chile",
    titulo: "Which Prompting Technique for Argumentative Essay Scoring? A Unified Prompt Optimization Comparison",
    resumen: "Comparación de ocho técnicas de prompting para corregir ensayos con LLMs, incluida una nueva (Dual-Rater Adjudication), según su efecto y su costo.",
    abstract: [
      "Los modelos de lenguaje (LLMs) ya se están utilizando para evaluar ensayos, pero las investigaciones suelen diseñar manualmente los prompts utilizados en estas evaluaciones. Esto plantea una pregunta importante: cuando una técnica obtiene mejores resultados que otra, ¿se debe realmente a la técnica o al prompt utilizado?",
      "En esta charla se presentará una comparación sistemática de ocho técnicas de prompting para la evaluación de ensayos argumentativos. Entre ellas se incluye Dual-Rater Adjudication, una nueva propuesta que combina dos evaluadores con un mecanismo de adjudicación para resolver sus discrepancias.",
      "La presentación abordará dos preguntas centrales: ¿cuánto influye la elección de la técnica de prompting en los resultados de evaluación? ¿Y cuál es el costo asociado a cada alternativa?"
    ],
    afiche: "https://relela.com/img/ciclo/afiche-valentina-aravena-essay-scoring.png",
    tags: ["Natural Language Processing"]
  },
  {
    id: "felipe-urrutia",
    fecha: "2026-11-11", hora: "12:30",
    sala: "Sala Philippe Flajolet, DCC, Piso 3, Edificio Poniente",
    nombre: "Felipe Urrutia",
    afiliacion: "Pontificia Universidad Católica de Chile · CENIA",
    titulo: "Posicional versus Simbólico: Aprendizaje, Mecanismos y Generalización",
    resumen: "Las cabezas de atención de un Transformer se especializan entre comportamientos posicionales y simbólicos; el mecanismo posicional es más frágil en secuencias largas.",
    abstract: [
      "Las cabezas de atención de un Transformer se especializan en un continuo entre comportamiento posicional y simbólico. En simple, una cabeza se comporta posicionalmente en un input si atiende a un cierto lugar por la posición que ocupa, independientemente del contenido que hay allí. Por otro lado, un comportamiento simbólico ocurre cuando la cabeza atiende a un cierto lugar por el contenido que posee, independientemente de su posición.",
      "En tareas que requieren razonamiento multi-hop, se ha observado que la especialización de cabezas emerge de forma medible durante el entrenamiento. A partir de los pesos de la red, se han deducido dos mecanismos (Selective Indexing y Retrieval) para entender cómo generalizan con la longitud de la secuencia. Se ha descubierto que el mecanismo posicional es estructuralmente más frágil ante secuencias largas que el simbólico, una falla observada tanto en modelos entrenados desde cero como en modelos comerciales cerrados."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-felipe-urrutia-posicional-simbolico.png",
    tags: ["Natural Language Processing", "Modelization and Architecture", "Explainable AI"]
  },
  {
    id: "cinthia-sanchez",
    fecha: "2026-11-25", hora: "12:30",
    sala: "OpenBeauchef, 2.º piso, Edificio Poniente, Av. Beauchef 851",
    nombre: "Cinthia Sánchez",
    afiliacion: "Centro Nacional de Inteligencia Artificial (CENIA)",
    titulo: "Densidad de supervisión en Transformers",
    resumen: "Cómo la fracción de tokens supervisados al entrenar un Transformer cambia la solución que aprende, su generalización y sus mecanismos internos.",
    abstract: [
      "Al entrenar un Transformer en una tarea, debemos decidir qué posiciones de la secuencia participan en la función de pérdida (loss) de predicción del siguiente token (next-token prediction). Por ejemplo, podemos supervisar toda la secuencia o únicamente el token de respuesta. ¿Cómo condiciona esta elección la solución que aprende el modelo?",
      "En esta charla estudiaremos esta pregunta a través de la tarea de variable binding multi-hop (a=7, b=a, c=3, d=b → ¿d?), entrenando modelos Transformer decoder-only desde cero con distintas densidades de supervisión, es decir, variando la fracción de tokens supervisados.",
      "Veremos cómo esta decisión afecta la dinámica de convergencia, la generalización a programas más largos y con más saltos, y los mecanismos internos que el modelo desarrolla para resolver la tarea."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-cinthia-sanchez-densidad-supervision.png",
    tags: ["Modelization and Architecture", "Explainable AI"]
  },
  {
    id: "dominik-schlechtweg",
    fecha: "2026-12-02", hora: "12:30",
    sala: "OpenBeauchef, 2.º piso, Edificio Poniente, Av. Beauchef 851",
    nombre: "Dominik Schlechtweg",
    afiliacion: "Institute for Natural Language Processing (IMS), University of Stuttgart",
    titulo: "Probabilistic models of human-annotated semantic proximity graphs",
    idioma: "Charla en inglés",
    resumen: "Grafos de usos de palabras anotados por personas y comparación bayesiana de modelos para estudiar la polisemia.",
    abstract: [
      "Polysemy is everywhere in human language. Yet, the phenomenon is still very poorly understood and modeled. A central question is whether sense assignments in context are discrete or graded (discreteness). Another question is if and how senses are geometrically represented in the mental lexicon (spatial organization). Equally important is the question to what extent word meanings are shared between speakers (individuality). With this study I aim to introduce a new type of evidence and the corresponding modeling perspective into the linguistic debate around polysemy. The evidence comes from human-annotated \"Word Usage Graphs\", representing word uses in a weighted undirected graph with edge weights reflecting how similar in meaning two uses are (semantic proximity). These graphs can be seen as rich semantic measurements of latent structures underlying the cognitive organization of word meaning. The most adequate explanatory model for these measurements can be rigorously chosen through Bayesian model comparison. Hypotheses about discreteness, spatial organization and individuality of word meaning can be encoded into such graph models, e.g. in the form of latent blocks or spatial regions of word uses. In the talk, I will introduce you to the central data and the models used in the study, and present first model comparison results. I will also describe the main modeling challenges resulting e.g. from data sparsity."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-dominik-schlechtweg-semantic-proximity.png",
    tags: ["Natural Language Processing", "Graph Processing"]
  },
  {
    id: "matias-valdenegro-toro",
    fecha: "2026-12-09", hora: "12:30",
    sala: "Auditorio Ramón Picarte, DCC, Piso 3, Edificio Norte",
    nombre: "Matías Valdenegro Toro",
    afiliacion: "University of Groningen, Países Bajos",
    titulo: "Incertidumbre en Grandes Modelos de Visión-Lenguaje, Visión Computacional e IA Médica",
    resumen: "Cuantificación de la incertidumbre en redes neuronales, con aplicaciones en visión, modelos de visión-lenguaje y dermatología.",
    abstract: [
      "Si entrenamos modelos de Machine Learning, en cualquier dataset, nos da respuestas correctas si estas son cercanas al set de entrenamiento, pero si están fuera del set de entrenamiento, las respuestas son poco confiables. La gran pregunta es, ¿cómo sabemos qué respuestas son confiables y cuáles no?",
      "Este tema tiene relación con Estimación y Cuantificación de la Incertidumbre en modelos de Machine Learning, los cuales son la base para muchas aplicaciones.",
      "En esta charla, presentaré aplicaciones de Redes Neuronales con Cuantificación de la Incertidumbre, cubriendo Visión Computacional, Grandes Modelos de Lenguaje y Modelos de Visión-Lenguaje. Esto incluye la superresolución, la generación de fotogramas, la verbalización de la incertidumbre y aplicaciones en IA para Medicina como Dermatología y IA Explicable."
    ],
    bio: [
      "Matías Valdenegro Toro es actualmente Profesor Asistente de Machine Learning en la Universidad de Groningen, Países Bajos. Es Ingeniero Civil en Computación de la Universidad Tecnológica Metropolitana, Magíster en Sistemas Autónomos de la Universidad de Ciencias Aplicadas Bonn-Rhein-Sieg (Alemania) y Doctor (PhD) por la Universidad Heriot-Watt (Escocia), donde desarrolló una tesis doctoral sobre detección de basura submarina mediante imágenes de sonar y Deep Learning."
    ],
    afiche: "https://relela.com/img/ciclo/afiche-matias-valdenegro-toro-incertidumbre.png",
    tags: ["Computer Vision", "Multimodal ML", "Medical", "Explainable AI"]
  },
  {
    id: "seminario-ia-socialmente-inteligente",
    tipo: "Seminario especial",
    fecha: "2026-12-17", hora: "10:00", duracion: 300,
    sala: "Auditorio Enrique d'Etigny, FCFM, Av. Beauchef 851",
    nombre: "Catherine Pelachaud, Carlos Busso y Brian Ravenet",
    afiliacion: "CNRS-ISIR, Sorbonne Université · Carnegie Mellon University · Université Paris-Saclay, LISN",
    titulo: "Inteligencia artificial socialmente inteligente: cómo las máquinas perciben, se adaptan e interactúan con seres humanos",
    idioma: "Ponencias en inglés",
    resumen: "Jornada con tres referentes en computación afectiva e interacción humano-IA.",
    abstract: [
      "La inteligencia artificial ya no se limita únicamente al procesamiento de datos: cada vez más nos escucha, observa, habla y responde. A medida que los sistemas de IA se consolidan como colaboradores en los ámbitos del aprendizaje, la salud, el trabajo y la cooperación, surge una interrogante fundamental: ¿cómo pueden las máquinas percibir las emociones humanas y las señales sociales para responder de manera natural, verosímil y genuinamente útil?",
      "En conjunto, estas ponencias en inglés ofrecen una visión panorámica de la ciencia detrás de las máquinas socialmente inteligentes y las oportunidades que abren tanto para la investigación como para la sociedad."
    ],
    bio: [
      "Catherine Pelachaud (CNRS-ISIR, Universidad de la Sorbona): directora de investigación del CNRS y referente internacional en computación afectiva, agentes conversacionales socioemocionales e interacción humano-computador. Su trabajo aborda el modelamiento de la comunicación verbal y no verbal y de los mecanismos de adaptación durante las interacciones sociales. En su presentación, abordará cómo los agentes virtuales pueden adaptar su comportamiento al de sus interlocutores humanos.",
      "Carlos Busso (Universidad Carnegie Mellon): profesor del Language Technologies Institute, IEEE Fellow e ISCA Fellow, especializado en inteligencia artificial multimodal centrada en el ser humano, procesamiento del habla, computación afectiva y aprendizaje de máquinas multimodal. En su presentación, abordará los avances recientes en las capacidades de razonamiento de modelos de lenguaje multimodales que integran habla, lenguaje y visión.",
      "Brian Ravenet (Universidad Paris-Saclay, LISN): profesor e investigador especializado en interacción humano-computador, agentes virtuales socialmente interactivos y videojuegos. Su investigación se centra en el modelamiento de la expresividad no verbal y del comportamiento socioafectivo de personajes virtuales. En su presentación, explorará las interacciones socioafectivas en entornos virtuales colaborativos."
    ],
    programa: [
      "10:00 - 10:15 h: Palabras de bienvenida",
      "10:15 - 11:10 h: Catherine Pelachaud, Enhancing Human-Agent Interaction through Adaptation Mechanisms",
      "11:10 - 11:30 h: Café",
      "11:30 - 12:30 h: Carlos Busso, Reasoning with Multimodal Language Models",
      "12:30 - 14:00 h: Almuerzo",
      "14:00 - 14:55 h: Brian Ravenet, Socio-affective Computer-Human Interactions for Collaborative Virtual Environments",
      "14:55 - 15:00 h: Cierre y agradecimientos"
    ],
    afiche: "https://relela.com/img/ciclo/afiche-seminario-ia-estamos-2026.png",
    tags: ["Multimodal ML", "Machine Listening", "AI and Society"],
    links: { inscripcion: "https://forms.gle/KhJqS2xAFSNfwDeQ9" }
  },
  {
    id: "sofia-callejas",
    fecha: "2027-01-06", hora: "12:30",
    sala: "Por confirmar",
    nombre: "Sofía Callejas",
    afiliacion: "LISN, Université Paris-Saclay · Universidad de Chile",
    titulo: "Can we automatically detect when and why people are laughing watching stand-up comedy?",
    resumen: "Detección no supervisada y multilingüe de risas en audio, planteada como detección de anomalías, probada en stand-up, sitcoms y AudioSet.",
    abstract: [
      "Laughter is a social non-vocalization that is universal across cultures and languages, and is crucial for human communication, including social bonding and communication signaling.",
      "However, detecting laughter in audio is a challenging task, and segmenting it is even more difficult. Currently, Machine Learning methods generally rely on costly manual annotation, and their datasets are mostly based on English contexts.",
      "Thus, we propose an unsupervised multilingual method that sets up the laughter segmentation task as an anomaly detection of energy-based segmented audio sequences. Our method applies an Isolation Forest on audio representations learned from BYOL-A encoder. We compare our method with several state-of-the-art laughter detection algorithms on four datasets, including stand-up comedy, sitcoms, and general short audio from AudioSet.",
      "Our results show that state-of-the-art methods are not optimized for multilingual contexts, while our method outperforms them in non-English settings."
    ],
    bio: [
      "Sofia Callejas is a PhD student at LISN, Université Paris-Saclay and Universidad de Chile working on multimodal humor detection and classification in human–human and human–machine interactions. She holds a Master’s degree in Artificial Intelligence from École Centrale de Lille and a degree in Electrical Eng. from the Universidad de Chile. Her research focuses on multimodal learning, combining vision, language, and tabular data, with prior work on plankton image classification and multimodal EEG–fMRI integration."
    ],
    foto: "https://www.lisn.upsaclay.fr/app/uploads/2025/10/Callejas_Sofia-20251022-0914-281x188.jpg",
    tags: ["Machine Listening", "Multimodal ML"],
    links: { paper: "https://www.isca-archive.org/interspeech_2026/callejas26_interspeech.pdf" }
  },
  {
    id: "felipe-hernandez",
    fecha: "2027-01-13", hora: "12:30",
    sala: "Por confirmar",
    nombre: "Felipe Hernández",
    afiliacion: "Universidad de Chile",
    titulo: "Tracing and Mitigating Name-Induced Cultural Bias Through Sparse Autoencoders",
    resumen: "Rasgos de autoencoders dispersos que explican el sesgo cultural inducido por nombres en modelos de lenguaje, y cómo suprimirlos.",
    abstract: [
      "When a personal name appears in a prompt, language models can generate responses skewed toward cultural stereotypes associated with that name's perceived origin, even when culture is not the topic at hand. This name-induced bias has been documented behaviorally, but little is known about which internal representations drive it or how these relate to name-associated pretraining contexts. We address both questions using sparse autoencoder features.",
      "By contrasting biased and unbiased model generations, we identify the latent features most associated with stereotyped outputs. We then trace their activations in name-associated DataComp-LM (DCLM) pretraining documents and show that these patterns improve predictions of name-level cultural bias beyond country-level differences. We further show that suppressing these features during generation nearly eliminates measured name-induced bias across seven countries, providing causal evidence of their role, while largely preserving performance on general and cultural knowledge benchmarks. Although suppression also reduces bias in generations without a name cue, this suggests that the selected features are involved in broader cultural associations rather than name-induced bias alone.",
      "Our findings demonstrate the potential of SAE-based interventions for mechanistic debiasing and offer a promising direction for investigating the relationship between training-data contexts, internal representations, and cultural bias."
    ],
    foto: "fotos/felipe-hernandez.jpg",
    tags: ["Natural Language Processing", "Fairness", "Explainable AI"],
    links: { codigo: "https://anonymous.4open.science/r/tracing-and-mitigating-name-bias-940C/" }
  },
  {
    id: "jose-guillen-wildfire",
    fecha: "2027-01-20", hora: "12:30",
    sala: "Por confirmar",
    nombre: "José Guillén",
    afiliacion: "CENIA",
    titulo: "From Next Day Wildfire to Next Days Wildfire: A New Multi-Continent Dataset of Active-Fire Spread for Sequence-to-Sequence Forecasting",
    resumen: "AFSeq, un conjunto de datos de 1.194 incendios recientes en 8 países, y UTAE-AR, un modelo que pronostica la propagación día a día.",
    abstract: [
      "Benchmarks such as WildfireSpreadTS (WSTS) have enabled data-driven forecasting of wildfire spread from multimodal satellite time series, but they suffer from limitations: size restricts them to large fires that burn for weeks, and they are from similar environments.",
      "We introduce AFSeq, a multimodal dataset of 1,194 recent fire events (2023 to 2026) from 8 different countries across three regions, dominated by the short, small fires that existing benchmarks underrepresent. Our dataset is the largest and most diverse to date for time-series-based wildfire spread prediction.",
      "We also introduce UTAE-AR, an extension of a classical U-Net with Temporal Auto Encoder, enhanced with recurrent modules before the decoder. This allows the model to not only predict the next day but the whole sequence in an autoregressive way. Moreover, our model can feed its own predicted fire mask back one day at a time, producing the day-by-day forecasts that single-step models cannot.",
      "Our results show that UTAE-AR surpasses state-of-the-art on both WSTS, WSTS+ and AFSeq for next-day accuracy while having 21.5% of their parameters, and being able to predict confidently at a longer horizon."
    ],
    foto: "fotos/jose-guillen.jpg",
    tags: ["Earth Observations", "Computer Vision"],
    links: { paper: "https://arxiv.org/pdf/2610.38086" }
  }
];
