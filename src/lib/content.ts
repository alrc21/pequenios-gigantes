// ─────────────────────────────────────────────────────────────────────
// Single source of truth — todo el copy de "pagina web.docx"
// ─────────────────────────────────────────────────────────────────────

export const school = {
  name: "Pequeños Gigantes",
  full: "Escuela Infantil Pequeños Gigantes",
  tagline: "We play, we learn, we grow.",
  city: "Valencia · Comunidad Valenciana",
  phone: null as string | null, // pendiente de confirmar — ocultar UI mientras sea null
  email: "info@pequeniosgigantes.es",
  address: "Avenida de Francia, 46 · 46023 Valencia",
  zone: "Quatre Carreres · cerca de la Ciudad de las Artes y las Ciencias",
};

export const nav = [
  { label: "Quiénes somos", href: "#quienes-somos" },
  { label: "Pedagogía", href: "#pedagogia" },
  { label: "Organización", href: "#organizacion" },
  { label: "Vida en el centro", href: "#vida" },
  { label: "Galería", href: "#galeria" },
  { label: "Visítanos", href: "#contacto" },
];

// ── 1. QUIÉNES SOMOS ──────────────────────────────────────────────────

export const mision = {
  title: "Misión",
  body: [
    "Somos Pequeños Gigantes, una escuela infantil privada bilingüe dirigida a niños y niñas de 0 a 6 años. Acompañamos sus primeros aprendizajes desde el respeto, la curiosidad y la diversidad.",
    "Nuestro proyecto educativo combina innovación pedagógica con una base emocional, creando un entorno seguro donde cada alumno puede desarrollarse a su propio ritmo. Fomentamos el bilingüismo de forma natural a través del juego, la exploración y la interacción diaria.",
    "Trabajamos junto a las familias, ofreciéndoles cercanía, confianza y acompañamiento, con el objetivo de construir una comunidad educativa participativa y comprometida con el bienestar infantil.",
  ],
};

export const vision = {
  title: "Visión",
  body: [
    "Nuestra visión es consolidarnos como un referente en educación infantil, ofreciendo un modelo moderno, bilingüe e inclusivo que responda a las necesidades reales de la infancia y sus familias.",
    "Aspiramos a ser una comunidad educativa cercana y de calidad, donde cada niño y niña pueda desarrollar su potencial en un entorno respetuoso, consciente y adaptado a los nuevos tiempos.",
  ],
};

export const valores = [
  { title: "Amor por el aprendizaje", body: "Aprender como una experiencia positiva, curiosa y sin presión." },
  { title: "Juego como lenguaje", body: "Forma natural de explorar, comprender y aprender." },
  { title: "Respeto a la individualidad", body: "Cada niño tiene su propio ritmo y forma de aprender." },
  { title: "Conexión con la naturaleza", body: "Contacto con el entorno y respeto por el medio ambiente." },
  { title: "Creatividad y expresión", body: "Arte, música, movimiento e imaginación." },
  { title: "Afecto y vínculo seguro", body: "Relaciones basadas en confianza, cuidado y escucha." },
  { title: "Exploración activa", body: "Aprender haciendo, experimentando y descubriendo." },
  { title: "Comunidad y cooperación", body: "Aprendizaje conjunto basado en el respeto." },
];

export const tipoCentro = {
  title: "Un centro privado, dos ciclos completos",
  body: "Pequeños Gigantes es un centro de titularidad privada que imparte la etapa completa de Educación Infantil: primer ciclo (0-3 años) y segundo ciclo (3-6 años). Disponemos de 6 aulas organizadas por edad, lo que permite ofrecer una atención ajustada al desarrollo de cada niño y niña.",
  aulas: ["0-1 años", "1-2 años", "2-3 años", "3-4 años", "4-5 años", "5-6 años"],
};

// ── 2. ¿QUÉ PRETENDEMOS? ──────────────────────────────────────────────

export const objetivos = [
  { n: "01", title: "Buen clima de convivencia", body: "El aula como espacio donde los niños se sientan seguros y valorados, favoreciendo relaciones positivas." },
  { n: "02", title: "Desarrollo integral", body: "Acompañar el desarrollo emocional, social, físico y cognitivo respetando el ritmo individual." },
  { n: "03", title: "Implicar a las familias", body: "Relación cercana basada en la comunicación, la confianza y la participación activa." },
  { n: "04", title: "Organización adecuada", body: "Entorno estructurado con espacios seguros, materiales adecuados y rutinas claras." },
  { n: "05", title: "Formación continua", body: "El equipo educativo en constante aprendizaje para ofrecer una educación actualizada." },
  { n: "06", title: "Atender la diversidad", body: "Cada niño es único: adaptamos la intervención a sus necesidades y ritmos." },
  { n: "07", title: "Bilingüismo natural", body: "Primer contacto con el inglés a través del juego, las canciones y las rutinas diarias." },
  { n: "08", title: "TIC con sentido", body: "Tecnología como recurso complementario, priorizando aprendizaje activo y experimentación." },
  { n: "09", title: "Evaluación continua", body: "Observación constante del desarrollo para adaptar la intervención y favorecer el progreso." },
];

// ── 3. CÓMO NOS ORGANIZAMOS ──────────────────────────────────────────

export const organizacion = {
  intro: "En Pequeños Gigantes nos organizamos de forma coordinada para garantizar el buen funcionamiento del centro. La dirección gestiona y coordina; la coordinación pedagógica supervisa la línea educativa; el equipo docente acompaña a los niños en cada etapa; las familias forman parte esencial del proyecto.",
  nodes: [
    { id: "direccion", title: "Dirección", body: "Gestión general del centro y coordinación del equipo.", color: "blush" },
    { id: "coordinacion", title: "Coordinación Pedagógica", body: "Supervisa la práctica educativa y apoya al profesorado.", color: "butter" },
    { id: "ciclo-1", title: "Primer ciclo · 0-3", body: "Educadoras de atención temprana y desarrollo básico.", color: "peach" },
    { id: "ciclo-2", title: "Segundo ciclo · 3-6", body: "Maestras que acompañan el aprendizaje y la autonomía.", color: "peach" },
    { id: "apoyo", title: "Personal de apoyo", body: "Cuidado, higiene y organización del aula.", color: "mint" },
    { id: "servicios", title: "Servicios del centro", body: "Comedor, aula matinal, enfermería y atención básica.", color: "sky" },
    { id: "familias", title: "Familias", body: "Participan activamente en la educación del niño.", color: "blush" },
  ] as const,
};

// ── 4. QUÉ OFRECEMOS ─────────────────────────────────────────────────

export const metodologia = {
  intro: "Nuestra metodología parte de una visión del niño como protagonista activo de su propio aprendizaje, respetando sus intereses, ritmos y necesidades.",
  pilares: [
    "Aprendizaje basado en el juego",
    "Aprendizaje basado en proyectos (ABP)",
    "Rincones de aprendizaje",
    "Talleres creativos",
    "Aprendizaje significativo",
    "Educación emocional diaria",
    "Bilingüismo integrado en la rutina",
    "Uso de TIC adaptadas",
    "Contacto con la naturaleza",
    "Desarrollo de la autonomía",
  ],
};

export const bilinguismo = {
  title: "Bilingüismo, no asignatura",
  body: [
    "El bilingüismo en Pequeños Gigantes no se entiende como una asignatura aislada, sino como una parte natural del día a día en el aula.",
    "Trabajamos mediante un enfoque de inmersión lingüística: el inglés está presente de forma continua a través de canciones, juegos, rutinas, cuentos y situaciones cotidianas. Los niños se familiarizan con el idioma de manera espontánea, sin presión ni exigencias formales.",
    "El objetivo no es que aprendan inglés como una materia, sino que lo vivan, lo escuchen y lo incorporen poco a poco en su comunicación, respetando siempre su ritmo de desarrollo.",
  ],
};

export const actividades = {
  complementarias: [
    "Salidas a parques y espacios naturales",
    "Talleres de arte, cocina y ciencia",
    "Celebraciones (Navidad, Carnaval, Día del Libro, Día de la Paz)",
    "Jornadas culturales y familiares",
    "Actividades psicomotrices",
    "Fiesta de fin de curso",
  ],
  extraescolares: [
    "Inglés reforzado lúdico",
    "Música y movimiento",
    "Ballet infantil y expresión corporal",
    "Iniciación al deporte",
    "Talleres de arte y creatividad",
  ],
  servicios: [
    "Comedor escolar saludable",
    "Aula matinal",
    "Atención psicopedagógica",
    "Enfermería básica · primeros auxilios",
    "Plataforma digital de comunicación con familias",
  ],
};

export const familyWorkshops = {
  title: "Family Workshops",
  subtitle: "Acompañamiento a familias",
  body: [
    "En Pequeños Gigantes entendemos que la educación no solo ocurre en el aula, sino también en casa. Por ello, ofrecemos un programa de acompañamiento basado en el respeto, la comunicación consciente y la crianza respetuosa.",
    "Realizamos charlas, talleres y encuentros formativos donde abordamos temas como la autonomía, los límites desde el respeto, el vínculo afectivo y el acompañamiento emocional. El objetivo: crear una comunidad educativa donde familia y escuela compartan una misma visión del desarrollo infantil.",
  ],
};

// ── 5. DÓNDE NOS UBICAMOS ────────────────────────────────────────────

export const ubicacion = {
  intro: "El centro se sitúa en la zona de Quatre Carreres, cerca de la Ciudad de las Artes y las Ciencias, un área moderna y en crecimiento. Destaca la cercanía al Jardín del Turia, que permite realizar actividades al aire libre.",
  highlights: [
    "Avenida de Francia, 46 · 46023 Valencia",
    "Junto al Jardín del Turia y la Ciudad de las Artes",
    "Bien comunicado: transporte público, carriles bici y accesos para vehículos",
    "Entorno residencial con familias jóvenes y dinamismo cultural",
  ],
  contexto: "Valencia cuenta con aproximadamente 800.000 habitantes. La zona presenta un perfil de familias jóvenes en un entorno residencial en crecimiento. Conviven el castellano, el valenciano y el inglés desde edades tempranas. El entorno cultural se enriquece con la cercanía de la Ciudad de las Artes y las Ciencias y tradiciones locales como las Fallas.",
};

export const cierre = {
  body: [
    "Pequeños Gigantes se presenta como un centro educativo que combina innovación, cercanía y respeto por la infancia, ofreciendo un entorno seguro donde cada niño puede crecer, aprender y desarrollarse plenamente.",
    "Creemos en una infancia respetada, escuchada y acompañada, donde cada niño y niña pueda ser quien es y crecer con seguridad, confianza y libertad.",
  ],
};
