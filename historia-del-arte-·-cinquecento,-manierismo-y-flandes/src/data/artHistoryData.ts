export type Room3DId = 'cinquecento' | 'venecia' | 'manierismo' | 'flandes';

export interface ArtworkPlateMeta {
  key: string;
  title: string;
  artist: string;
  year: string;
  medium: string;
  location: string;
  description: string;
  room3d: Room3DId;
}

export interface WorkLink {
  label: string;
  imageKey: string;
}

export const ARTWORK_PLATES: Record<string, ArtworkPlateMeta> = {
  hero_athens: {
    key: 'hero_athens',
    title: 'La escuela de Atenas',
    artist: 'Rafael Sanzio',
    year: '1508 – 1511',
    medium: 'Fresco sobre estuco · Estancia de la Signatura',
    location: 'Museos Vaticanos, Ciudad del Vaticano',
    description:
      'Arquetipo de la armonía clásica del Alto Renacimiento: bóvedas de cañón casetonadas en rigurosa perspectiva lineal centralizada, simetría arquitectónica y agrupación piramidal de filósofos en torno a Platón y Aristóteles.',
    room3d: 'cinquecento',
  },
  concept_disegno: {
    key: 'concept_disegno',
    title: 'Disegno vs. Colorito: Polaridad entre Roma y Venecia',
    artist: 'Rafael Sanzio y Tiziano Vecellio',
    year: 'c. 1510 – 1545',
    medium: 'Fresco estructural romano frente a óleo sobre lienzo veneciano',
    location: 'Roma / Florencia vs. Venecia',
    description:
      'Mientras la escuela florentino-romana fundamenta la composición en el dibujo preparatorio intelectual y el contorno nítido (disegno), Venecia construye el volumen directamente mediante manchas cromáticas cálidas y atmósfera luminosa (colorito).',
    room3d: 'venecia',
  },
  concept_sfumato: {
    key: 'concept_sfumato',
    title: 'Sfumato y Terribilità: Psicología frente a Fuerza Escultórica',
    artist: 'Leonardo da Vinci y Miguel Ángel',
    year: '1503 – 1519',
    medium: 'Óleo sobre tabla de álamo / Fresco mural',
    location: 'París / Ciudad del Vaticano',
    description:
      'Leonardo disuelve los contornos en gradaciones neblinosas (sfumato) y perspectiva aérea azulada; Miguel Ángel proyecta una anatomía hercúlea de tensión contenida e imponente energía espiritual (terribilità).',
    room3d: 'venecia',
  },
  concept_serpentinata: {
    key: 'concept_serpentinata',
    title: 'Línea Serpentinata y Canon Anticlásico',
    artist: 'Parmigianino y Giambologna',
    year: '1534 – 1582',
    medium: 'Óleo sobre tabla y escultura en mármol/bronce',
    location: 'Florencia, Italia',
    description:
      'El Manierismo subvierte el equilibrio del Cinquecento mediante figuras estilizadas que ascienden en espiral helicoidal, exigiendo múltiples ángulos de visión y exhibiendo virtuosismo cortesano.',
    room3d: 'manierismo',
  },
  concept_veladuras: {
    key: 'concept_veladuras',
    title: 'Veladuras al Óleo sobre Tabla de Roble',
    artist: 'Jan van Eyck',
    year: 'c. 1434',
    medium: 'Técnica mixta: temple y capas translúcidas de óleo sobre tabla',
    location: 'Brujas / Gante, Flandes',
    description:
      'Sobre una imprimación blanca de creta, capas sucesivas de óleo translúcido refractan la luz desde el fondo, produciendo un brillo de gema y un realismo empírico microscópico en tejidos, metales y espejos.',
    room3d: 'flandes',
  },
  timeline_flandes: {
    key: 'timeline_flandes',
    title: 'Primitivos Flamencos: El Matrimonio Arnolfini',
    artist: 'Jan van Eyck',
    year: '1434',
    medium: 'Óleo sobre tabla de roble · 82 × 60 cm',
    location: 'National Gallery, Londres',
    description:
      'Burguesía mercantil en Brujas, luz nórdica lateral desde ventana emplomada, lámpara de latón y espejo convexo al fondo con firma testimonial del pintor.',
    room3d: 'flandes',
  },
  timeline_pleno: {
    key: 'timeline_pleno',
    title: 'Pleno Renacimiento en la Roma Papal',
    artist: 'Rafael Sanzio',
    year: '1508 – 1511',
    medium: 'Fresco monumental',
    location: 'Estancias Vaticanas, Roma',
    description:
      'Bajo Julio II y León X, Roma desplaza a Florencia como capital artística europea. La pintura alcanza el estatus de arte liberal guiado por el humanismo neoplatónico.',
    room3d: 'cinquecento',
  },
  timeline_manierismo: {
    key: 'timeline_manierismo',
    title: 'Crisis Tras 1527: Manierismo y Cromatismo Veneciano',
    artist: 'Parmigianino / Tiziano',
    year: '1520 – 1600',
    medium: 'Óleo sobre tabla y óleo sobre lienzo',
    location: 'Roma, Parma, Florencia y Venecia',
    description:
      'Tras el Saco de Roma (1527) y la Reforma, la armonía clásica se quiebra hacia el artificio intelectual manierista mientras Venecia consolida la pincelada suelta y luminosa.',
    room3d: 'manierismo',
  },
  pillar_perspectiva: {
    key: 'pillar_perspectiva',
    title: 'Perspectiva Lineal y Aérea en el Cinquecento',
    artist: 'Rafael Sanzio y Leonardo da Vinci',
    year: '1508 – 1511',
    medium: 'Estudio geométrico y cromático espacial',
    location: 'Vaticano / Florencia',
    description:
      'Convergencia ortogonal en punto de fuga único combinada con gradación atmosférica azulada en los planos lejanos.',
    room3d: 'cinquecento',
  },
  pillar_sfumato: {
    key: 'pillar_sfumato',
    title: 'Claroscuro Envolvente y Sfumato',
    artist: 'Leonardo da Vinci',
    year: '1503 – 1519',
    medium: 'Óleo sobre tabla de álamo',
    location: 'Museo del Louvre, París',
    description:
      'Transición imperceptible entre luz y penumbra que elimina el perfil cortante del siglo XV y otorga volumen orgánico al rostro.',
    room3d: 'venecia',
  },
  pillar_anatomia: {
    key: 'pillar_anatomia',
    title: 'Anatomía Idealizada y Estudio del Desnudo',
    artist: 'Miguel Ángel Buonarroti',
    year: '1508 – 1512',
    medium: 'Fresco · Bóveda de la Capilla Sixtina',
    location: 'Ciudad del Vaticano',
    description:
      'Basada en la escultura helenística y disecciones directas, la musculatura hercúlea de los Ignudi encarna la tensión heroica y la terribilità.',
    room3d: 'cinquecento',
  },
  pillar_piramidal: {
    key: 'pillar_piramidal',
    title: 'Madonna del jilguero (Composición Piramidal)',
    artist: 'Rafael Sanzio',
    year: '1506',
    medium: 'Óleo sobre tabla · 107 × 77 cm',
    location: 'Galería Uffizi, Florencia',
    description:
      'Agrupación triangular equilibrada que sustituye las escenas yuxtapuestas del Quattrocento mediante gestos entrelazados y serenidad geométrica.',
    room3d: 'cinquecento',
  },
  pillar_tematica: {
    key: 'pillar_tematica',
    title: 'Temática Secular: Mito, Alegoría y Retrato Cortesano',
    artist: 'Tiziano Vecellio y Rafael',
    year: '1511 – 1538',
    medium: 'Óleo sobre lienzo y fresco',
    location: 'Venecia / Florencia / Vaticano',
    description:
      'El mecenazgo cortesano consolida las poesie mitológicas, las alegorías filosóficas neoplatónicas y el retrato psicológico de aparato.',
    room3d: 'venecia',
  },
  pillar_arquitectura: {
    key: 'pillar_arquitectura',
    title: 'Marco Arquitectónico Clásico y Masa Monumental',
    artist: 'Donato Bramante',
    year: '1502',
    medium: 'Travertino y mármol · Planta centralizada',
    location: 'San Pietro in Montorio, Roma',
    description:
      'La arquitectura actúa por su volumen escultórico como caja de resonancia clásica de la figura humana.',
    room3d: 'cinquecento',
  },
  era_quattrocento: {
    key: 'era_quattrocento',
    title: '1480 · Quattrocento Tardío: Línea y Detalle',
    artist: 'Sandro Botticelli / Domenico Ghirlandaio',
    year: 'c. 1480',
    medium: 'Temple sobre tabla / Fresco florentino',
    location: 'Florencia, Italia',
    description:
      'Predominio absoluto de la línea nítida, luz homogénea sin sombras dramáticas y narración minuciosa de episodios yuxtapuestos.',
    room3d: 'cinquecento',
  },
  era_cinquecento: {
    key: 'era_cinquecento',
    title: '1508 · Pleno Cinquecento: Armonía Piramidal',
    artist: 'Rafael Sanzio / Leonardo da Vinci',
    year: '1508 – 1512',
    medium: 'Fresco y óleo sobre tabla',
    location: 'Roma / Milán',
    description:
      'Síntesis clásica de espacio unitario, claroscuro volumétrico y anatomía idealizada en equilibrio entre razón y emoción.',
    room3d: 'cinquecento',
  },
  era_manierismo: {
    key: 'era_manierismo',
    title: '1540 · Manierismo: Torsión y Luz Teatral',
    artist: 'Parmigianino / Miguel Ángel tardío',
    year: '1534 – 1545',
    medium: 'Óleo y fresco anticlásico',
    location: 'Parma / Florencia / Roma',
    description:
      'Ruptura de la caja espacial, proporciones estilizadas en línea serpentinata, vacíos asimétricos y cromatismo ácido o tornasolado.',
    room3d: 'manierismo',
  },
  master_leonardo: {
    key: 'master_leonardo',
    title: 'La Gioconda (Monna Lisa)',
    artist: 'Leonardo da Vinci',
    year: '1503 – 1519',
    medium: 'Óleo sobre tabla de álamo · 77 × 53 cm',
    location: 'Museo del Louvre, París',
    description:
      'Obra cumbre de la composición piramidal, el sfumato facial y la perspectiva aérea que funde figura y paisaje geológico en penumbra atmosférica.',
    room3d: 'venecia',
  },
  ultima_cena: {
    key: 'ultima_cena',
    title: 'La Última Cena',
    artist: 'Leonardo da Vinci',
    year: '1495 – 1498',
    medium: 'Temple y óleo al seco sobre muro · 460 × 880 cm',
    location: 'Convento de Santa Maria delle Grazie, Milán',
    description:
      'Cristo funciona como vértice piramidal y punto de fuga perspectivo único, rodeado por cuatro grupos de tres apóstoles que reaccionan dramáticamente al anuncio de la traición.',
    room3d: 'cinquecento',
  },
  virgen_rocas: {
    key: 'virgen_rocas',
    title: 'La Virgen de las Rocas',
    artist: 'Leonardo da Vinci',
    year: '1483 – 1486',
    medium: 'Óleo sobre tabla (transferido a lienzo) · 199 × 122 cm',
    location: 'Museo del Louvre, París',
    description:
      'Primera gran síntesis leonardesca del esquema piramidal en penumbra cavernosa, donde el sfumato y el diálogo silencioso de gestos unifican a las figuras con la geología húmeda.',
    room3d: 'venecia',
  },
  santa_ana: {
    key: 'santa_ana',
    title: 'La Virgen, el Niño Jesús y Santa Ana',
    artist: 'Leonardo da Vinci',
    year: 'c. 1503 – 1519',
    medium: 'Óleo sobre tabla de álamo · 168 × 130 cm',
    location: 'Museo del Louvre, París',
    description:
      'Compleja pirámide dinámica descendente ante un paisaje alpino azulado en perspectiva aérea, ejemplo supremo de equilibrio orgánico y transición tonal.',
    room3d: 'venecia',
  },
  master_miguelangel: {
    key: 'master_miguelangel',
    title: 'Miguel Ángel · Bóveda Sixtina y Terribilità',
    artist: 'Miguel Ángel Buonarroti',
    year: '1508 – 1512 / 1536 – 1541',
    medium: 'Fresco mural monumental',
    location: 'Capilla Sixtina, Ciudad del Vaticano',
    description:
      'De la arquitectura fingida clásica de la Bóveda al torbellino dramático del Juicio Final: pintura concebida con potencia escultórica y escorzo.',
    room3d: 'manierismo',
  },
  tondo_doni: {
    key: 'tondo_doni',
    title: 'Tondo Doni (Sagrada Familia)',
    artist: 'Miguel Ángel Buonarroti',
    year: 'c. 1504 – 1506',
    medium: 'Temple y óleo sobre tabla circular · Ø 120 cm',
    location: 'Galería de los Uffizi, Florencia',
    description:
      'Única pintura sobre tabla conservada de Miguel Ángel: grupo en torsión helicoidal apretada, colores brillantes y escultóricos contornos que anticipan el Manierismo.',
    room3d: 'manierismo',
  },
  creacion_adan: {
    key: 'creacion_adan',
    title: 'La Creación de Adán (Bóveda Sixtina)',
    artist: 'Miguel Ángel Buonarroti',
    year: 'c. 1511',
    medium: 'Fresco · 280 × 570 cm',
    location: 'Capilla Sixtina, Ciudad del Vaticano',
    description:
      'Escena culminante del Génesis en la bóveda vaticana: el contraste entre el cuerpo lánguido de Adán y el ímpetu dinámico del Creador se condensa en la tensión eléctrica de los dedos.',
    room3d: 'cinquecento',
  },
  esculturas_ma: {
    key: 'esculturas_ma',
    title: 'Piedad del Vaticano, David y Moisés',
    artist: 'Miguel Ángel Buonarroti',
    year: '1499 – 1515',
    medium: 'Escultura en mármol de Carrara',
    location: 'Vaticano / Florencia / San Pietro in Vincoli',
    description:
      'Trilogía escultórica fundamental que define el ideal anatómico clásico (Piedad y David) y su evolución hacia la fuerza contenida y la terribilità (Moisés).',
    room3d: 'cinquecento',
  },
  master_rafael: {
    key: 'master_rafael',
    title: 'Rafael Sanzio · Estancias Vaticanas',
    artist: 'Rafael Sanzio',
    year: '1508 – 1511',
    medium: 'Fresco sobre muro',
    location: 'Palacio Apostólico, Vaticano',
    description:
      'Síntesis suprema del dibujo florentino, la gracia umbra y la solemnidad romana en composiciones de claridad espacial insuperable.',
    room3d: 'cinquecento',
  },
  bella_jardinera: {
    key: 'bella_jardinera',
    title: 'La Bella Jardinera (Madonna con el Niño y San Juanito)',
    artist: 'Rafael Sanzio',
    year: '1507',
    medium: 'Óleo sobre tabla · 122 × 80 cm',
    location: 'Museo del Louvre, París',
    description:
      'Obra maestra del periodo florentino de Rafael: armonía piramidal pura, serenidad lumínica e integración suave de figuras en un paisaje abierto.',
    room3d: 'cinquecento',
  },
  el_cardenal: {
    key: 'el_cardenal',
    title: 'El cardenal',
    artist: 'Rafael Sanzio',
    year: 'c. 1510 – 1511',
    medium: 'Óleo sobre tabla · 79 × 61 cm',
    location: 'Museo del Prado, Madrid',
    description:
      'Retrato de penetración psicológica aristocrática, geometría piramidal serena y contraste preciso entre la seda roja de la muceta y el fondo neutro.',
    room3d: 'cinquecento',
  },
  el_parnaso: {
    key: 'el_parnaso',
    title: 'El Parnaso (Estancia de la Signatura)',
    artist: 'Rafael Sanzio',
    year: '1509 – 1511',
    medium: 'Fresco · 670 cm de anchura',
    location: 'Museos Vaticanos, Ciudad del Vaticano',
    description:
      'Alegoría humanista de la poesía con Apolo y las Musas rodeados de poetas clásicos y modernos en equilibrio rítmico alrededor del vano de la ventana.',
    room3d: 'cinquecento',
  },
  castiglione: {
    key: 'castiglione',
    title: 'Retrato de Baltasar de Castiglione',
    artist: 'Rafael Sanzio',
    year: 'c. 1514 – 1515',
    medium: 'Óleo sobre lienzo · 82 × 67 cm',
    location: 'Museo del Louvre, París',
    description:
      'Arquetipo del cortesano renacentista: paleta contenida de grises, pardos y negros aterciopelados, mirada directa serena y calidez psicológica.',
    room3d: 'cinquecento',
  },
  master_tiziano: {
    key: 'master_tiziano',
    title: 'Tiziano Vecellio · Cumbre del Colorito Veneciano',
    artist: 'Tiziano Vecellio',
    year: 'c. 1538 – 1560',
    medium: 'Óleo sobre lienzo',
    location: 'Venecia / Museo del Prado / Uffizi',
    description:
      'El color cálido y la pincelada abierta construyen el volumen sin sujeción a contornos lineales; referente para Carlos V, Felipe II y Rubens.',
    room3d: 'venecia',
  },
  asuncion_tiziano: {
    key: 'asuncion_tiziano',
    title: 'La Asunción de la Virgen (Assunta)',
    artist: 'Tiziano Vecellio',
    year: '1516 – 1518',
    medium: 'Óleo sobre tabla · 690 × 360 cm',
    location: 'Basílica de Santa Maria Gloriosa dei Frari, Venecia',
    description:
      'Retablo monumental de fuerza ascensional en tres registros cromáticos que consagra a Tiziano como gran maestro del color luminoso y el dinamismo veneciano.',
    room3d: 'venecia',
  },
  venus_urbino: {
    key: 'venus_urbino',
    title: 'Venus de Urbino',
    artist: 'Tiziano Vecellio',
    year: '1538',
    medium: 'Óleo sobre lienzo · 119 × 165 cm',
    location: 'Galería de los Uffizi, Florencia',
    description:
      'Desnudo mitológico trasladado a un interior palaciego veneciano contemporáneo, donde los rojos profundos de la cortina y los blancos nacarados exaltan la sensualidad del colorito.',
    room3d: 'venecia',
  },
  carlos_v_muhlberg: {
    key: 'carlos_v_muhlberg',
    title: 'Carlos V a caballo en Mühlberg',
    artist: 'Tiziano Vecellio',
    year: '1548',
    medium: 'Óleo sobre lienzo · 335 × 283 cm',
    location: 'Museo del Prado, Madrid',
    description:
      'Retrato ecuestre imperial que funde el ideal estoico romano con la atmósfera crepuscular veneciana de oros, carmesíes y aceros bruñidos.',
    room3d: 'venecia',
  },
  danae_tiziano: {
    key: 'danae_tiziano',
    title: 'Dánae recibiendo la lluvia de oro (Poesie)',
    artist: 'Tiziano Vecellio',
    year: '1553',
    medium: 'Óleo sobre lienzo · 129 × 181 cm',
    location: 'Museo del Prado, Madrid',
    description:
      'Obra de madurez para Felipe II donde la pincelada suelta y empastada disuelve los contornos en vibrante materia pictórica dorada.',
    room3d: 'venecia',
  },
  school_comparison: {
    key: 'school_comparison',
    title: 'Disegno Romano frente a Colorito Veneciano',
    artist: 'Escuelas Italianas del Cinquecento',
    year: 'Siglo XVI',
    medium: 'Fresco y tabla vs. Óleo sobre lienzo',
    location: 'Roma-Florencia / Venecia',
    description:
      'Contraste metodológico entre la primacía intelectual de la línea escultórica toscano-romana y la sensibilidad atmosférica y lumínica de la laguna veneciana.',
    room3d: 'venecia',
  },
  venetian_giorgione: {
    key: 'venetian_giorgione',
    title: 'Giorgione · La tempestad y el Paisaje Poético',
    artist: 'Giorgione da Castelfranco',
    year: 'c. 1506 – 1508',
    medium: 'Óleo sobre lienzo · 82 × 73 cm',
    location: 'Galería de la Academia, Venecia',
    description:
      'Obra enigmática de pequeño formato para coleccionistas humanistas donde el relámpago atmosférico y la vegetación húmeda adquieren protagonismo autónomo.',
    room3d: 'venecia',
  },
  venetian_tintoretto: {
    key: 'venetian_tintoretto',
    title: 'Tintoretto · El lavatorio y las Diagonales Dinámicas',
    artist: 'Jacopo Robusti (Tintoretto)',
    year: '1548 – 1549',
    medium: 'Óleo sobre lienzo · 210 × 533 cm',
    location: 'Museo del Prado, Madrid',
    description:
      'Perspectiva oblicua forzada, claroscuro teatral y dinamismo escenográfico que tienden un puente directo desde el Manierismo veneciano hacia el Barroco.',
    room3d: 'venecia',
  },
  venetian_verones: {
    key: 'venetian_verones',
    title: 'Paolo Veronés · Las bodas de Caná y Cena en casa de Leví',
    artist: 'Paolo Caliari (Veronés)',
    year: '1563 – 1573',
    medium: 'Óleo sobre lienzo de gran formato',
    location: 'Museo del Louvre / Academia de Venecia',
    description:
      'Columnatas palladianas monumentales, colores plateados luminosos y fastuosos banquetes cortesanos concebidos como gran teatro cívico veneciano.',
    room3d: 'venecia',
  },
  sixtina_boveda: {
    key: 'sixtina_boveda',
    title: 'Bóveda de la Capilla Sixtina (1508–1512)',
    artist: 'Miguel Ángel Buonarroti',
    year: '1508 – 1512',
    medium: 'Fresco sobre bóveda · Encargo de Julio II',
    location: 'Ciudad del Vaticano',
    description:
      'Arquitectura fingida que compartimenta nueve episodios del Génesis, flanqueados por sibilas, profetas e ignudi en brillante paleta cromática tras la restauración de 1980.',
    room3d: 'cinquecento',
  },
  sixtina_juicio: {
    key: 'sixtina_juicio',
    title: 'El Juicio Final (1536–1541)',
    artist: 'Miguel Ángel Buonarroti',
    year: '1536 – 1541',
    medium: 'Fresco sobre muro del altar · Encargo de Pablo III',
    location: 'Capilla Sixtina, Ciudad del Vaticano',
    description:
      'Composición unitaria sin marcos arquitectónicos, dominada por un torbellino ascendente y descendente de cuerpos en torsión dramática y pesimismo post-Saco de Roma.',
    room3d: 'manierismo',
  },
  manierismo_serpentinata: {
    key: 'manierismo_serpentinata',
    title: 'Canon Alargado y Línea Serpentinata',
    artist: 'Parmigianino y Giambologna',
    year: '1534 – 1582',
    medium: 'Óleo sobre tabla y escultura',
    location: 'Florencia, Italia',
    description:
      'Estilización antinaturalista del cuello, manos y torso en torsión helicoidal en forma de S ascendente.',
    room3d: 'manierismo',
  },
  rapto_sabinas: {
    key: 'rapto_sabinas',
    title: 'El rapto de las sabinas',
    artist: 'Giambologna',
    year: '1579 – 1583',
    medium: 'Escultura en mármol de Carrara · 410 cm',
    location: 'Loggia dei Lanzi, Florencia',
    description:
      'Cumbre escultórica de la línea serpentinata: tres figuras entrelazadas en un único bloque de mármol que obligan al espectador a girar alrededor sin fachada principal única.',
    room3d: 'manierismo',
  },
  manierismo_espacio: {
    key: 'manierismo_espacio',
    title: 'Espacio Irracional y Escalas Ambiguas',
    artist: 'Jacopo da Pontormo / Parmigianino',
    year: '1526 – 1540',
    medium: 'Óleo sobre tabla',
    location: 'Florencia, Italia',
    description:
      'Fragmentación de la caja espacial renacentista: hacinamiento en primer plano frente a vacíos abruptos y figuras diminutas sin transición proporcional.',
    room3d: 'manierismo',
  },
  descendimiento_pontormo: {
    key: 'descendimiento_pontormo',
    title: 'El descendimiento de la cruz',
    artist: 'Jacopo da Pontormo',
    year: '1525 – 1528',
    medium: 'Óleo sobre tabla · 313 × 192 cm',
    location: 'Capilla Capponi, Santa Felicita, Florencia',
    description:
      'Composición centrífuga sin suelo firme ni cruz visible, cuerpos ingrávidos entrelazados en torsiones y colores irreales rosa, celeste y verde ácido.',
    room3d: 'manierismo',
  },
  manierismo_cangianti: {
    key: 'manierismo_cangianti',
    title: 'Cromatismo Ácido, Cangianti y Luz Arbitraria',
    artist: 'Agnolo Bronzino y Miguel Ángel',
    year: '1540 – 1550',
    medium: 'Óleo sobre tabla / Fresco',
    location: 'Florencia / Londres',
    description:
      'Gamas frías, sedas tornasoladas (rosa-esmeralda-lila) y focos de iluminación teatral desconectados de fuentes naturales.',
    room3d: 'manierismo',
  },
  triunfo_venus_bronzino: {
    key: 'triunfo_venus_bronzino',
    title: 'Alegoría del Triunfo de Venus',
    artist: 'Agnolo Bronzino',
    year: 'c. 1545',
    medium: 'Óleo sobre tabla · 146 × 116 cm',
    location: 'National Gallery, Londres',
    description:
      'Sofisticada alegoría cortesana de cuerpos marmóreos fríos, escorzos forzados y erotismo intelectual cargado de máscaras y símbolos ocultos.',
    room3d: 'manierismo',
  },
  manierismo_alegoria: {
    key: 'manierismo_alegoria',
    title: 'Alegorías Cortesanas y Ruptura Arquitectónica',
    artist: 'Agnolo Bronzino y Giulio Romano',
    year: '1525 – 1545',
    medium: 'Óleo cortesano y arquitectura manierista',
    location: 'Mantua / Florencia',
    description:
      'Iconografía hermética para élites cultas y edificios con licencias lúdicas como triglifos caídos o ménsulas sin carga.',
    room3d: 'manierismo',
  },
  leonor_toledo: {
    key: 'leonor_toledo',
    title: 'Retrato de Leonor de Toledo con su hijo Giovanni',
    artist: 'Agnolo Bronzino',
    year: '1545',
    medium: 'Óleo sobre tabla · 115 × 96 cm',
    location: 'Galería de los Uffizi, Florencia',
    description:
      'Retrato áulico de distanciamiento frío e impasible, donde la suntuosidad geométrica del brocado español domina sobre la emotividad.',
    room3d: 'manierismo',
  },
  palacio_te: {
    key: 'palacio_te',
    title: 'Palacio del Té (Arquitectura Manierista)',
    artist: 'Giulio Romano',
    year: '1525 – 1535',
    medium: 'Arquitectura palaciega estucada y frescos ilusionistas',
    location: 'Mantua, Italia',
    description:
      'Ruptura lúdica de la gramática vitruviana mediante triglifos que parecen deslizarse del friso y dovelas sin labrar.',
    room3d: 'manierismo',
  },
  entierro_orgaz: {
    key: 'entierro_orgaz',
    title: 'El entierro del señor de Orgaz',
    artist: 'Doménikos Theotokópoulos (El Greco)',
    year: '1586 – 1588',
    medium: 'Óleo sobre lienzo · 480 × 360 cm',
    location: 'Iglesia de Santo Tomé, Toledo',
    description:
      'Síntesis magistral hispana del color veneciano (Tiziano/Tintoretto) con las figuras alargadas, la luz sobrenatural y la ausencia de profundidad clásica del Manierismo.',
    room3d: 'manierismo',
  },
  parmigianino_cuello: {
    key: 'parmigianino_cuello',
    title: 'La Virgen del cuello largo',
    artist: 'Girolamo Francesco Maria Mazzola (Parmigianino)',
    year: '1534 – 1540',
    medium: 'Óleo sobre tabla · 216,5 × 132,5 cm',
    location: 'Galería de los Uffizi, Florencia',
    description:
      'Obra paradigma del Manierismo: cuello y dedos estilizados, Niño dormido prefigurando la Pietà, ángeles apretados a la izquierda y columna sin capitel junto a un diminuto San Jerónimo.',
    room3d: 'manierismo',
  },
  arch_templete: {
    key: 'arch_templete',
    title: 'Templete de San Pietro in Montorio',
    artist: 'Donato Bramante',
    year: '1502',
    medium: 'Travertino, granito y mármol · Orden toscano',
    location: 'Gianicolo, Roma',
    description:
      'Financiado por los Reyes Católicos. Planta circular inspirada en los tholoi clásicos, columnata períptera, balaustrada y cúpula semiesférica sobre tambor.',
    room3d: 'cinquecento',
  },
  arch_sanpedro: {
    key: 'arch_sanpedro',
    title: 'Cúpula de la Basílica de San Pedro',
    artist: 'Bramante, Miguel Ángel y Giacomo della Porta',
    year: '1506 – 1590',
    medium: 'Mampostería travertina y doble casquete nervado',
    location: 'Ciudad del Vaticano',
    description:
      'Retoma la planta centralizada de cruz griega; Miguel Ángel proyecta el tambor con columnas pareadas rítmicas y cúpula apuntada cerrada en 1590.',
    room3d: 'cinquecento',
  },
  arch_laurenciana: {
    key: 'arch_laurenciana',
    title: 'Vestíbulo y Escalinata de la Biblioteca Laurenciana',
    artist: 'Miguel Ángel Buonarroti',
    year: '1524 – 1559',
    medium: 'Pietra serena gris y estuco blanco',
    location: 'San Lorenzo, Florencia',
    description:
      'Manifiesto arquitectónico del Manierismo: columnas empotradas en hornacinas sin aparente función portante, ménsulas invertidas y escalinata triple desbordante.',
    room3d: 'manierismo',
  },
  arch_rotonda: {
    key: 'arch_rotonda',
    title: 'Villa Almerico Capra (La Rotonda)',
    artist: 'Andrea Palladio',
    year: 'c. 1566',
    medium: 'Ladrillo estucado y piedra caliza',
    location: 'Vicenza, Véneto',
    description:
      'Clasicismo vitruviano en plena época manierista: planta centralizada absolutamente simétrica con cuatro pórticos jónicos hexástilos y cúpula central.',
    room3d: 'cinquecento',
  },
  flemish_campin: {
    key: 'flemish_campin',
    title: 'Tríptico de Mérode (Anunciación)',
    artist: 'Robert Campin (Maestro de Flémalle)',
    year: 'c. 1427 – 1432',
    medium: 'Óleo sobre tabla de roble',
    location: 'The Cloisters, Nueva York',
    description:
      'Iniciador del realismo burgués flamenco: traslada la escena sagrada a un salón doméstico contemporáneo cargado de símbolos teológicos cotidianos.',
    room3d: 'flandes',
  },
  flemish_vaneyck: {
    key: 'flemish_vaneyck',
    title: 'El Matrimonio Arnolfini',
    artist: 'Jan van Eyck',
    year: '1434',
    medium: 'Óleo sobre tabla · 82 × 60 cm',
    location: 'National Gallery, Londres',
    description:
      'Veladuras luminosas al óleo, texturas táctiles de piel y lana, lámpara de latón y espejo convexo posterior con la firma: «Johannes de Eyck fuit hic 1434».',
    room3d: 'flandes',
  },
  poliptico_gante: {
    key: 'poliptico_gante',
    title: 'Políptico de la Adoración del Cordero Místico (Gante)',
    artist: 'Hubert y Jan van Eyck',
    year: '1432',
    medium: 'Óleo sobre tabla de roble · 350 × 460 cm',
    location: 'Catedral de San Bavón, Gante',
    description:
      'Obra fundacional del Renacimiento nórdico: monumental retablo plegable que unifica anatomía naturalista, botánica empírica y brillo óptico de veladuras.',
    room3d: 'flandes',
  },
  flemish_weyden: {
    key: 'flemish_weyden',
    title: 'El Descendimiento de la Cruz',
    artist: 'Rogier van der Weyden',
    year: 'c. 1436',
    medium: 'Óleo sobre tabla de roble · 220 × 262 cm',
    location: 'Museo del Prado, Madrid',
    description:
      'Patetismo contenido y ritmo curvo paralelo entre Cristo y la Virgen desmayada, comprimidos como esculturas policromadas dentro de una caja dorada poco profunda.',
    room3d: 'flandes',
  },
  flemish_memling: {
    key: 'flemish_memling',
    title: 'Retrato y Trípticos de Brujas',
    artist: 'Hans Memling',
    year: 'c. 1475 – 1490',
    medium: 'Óleo sobre tabla',
    location: 'Hospital de San Juan, Brujas',
    description:
      'Equilibrio sereno, elegancia lírica y consolidación del retrato de busto en tres cuartos abierto a paisajes luminosos, decisivo en la pintura hispano-flamenca.',
    room3d: 'flandes',
  },
  flemish_bosch: {
    key: 'flemish_bosch',
    title: 'El jardín de las delicias',
    artist: 'Jheronimus Bosch (El Bosco)',
    year: 'c. 1490 – 1510',
    medium: 'Óleo sobre tabla de roble · Tríptico',
    location: 'Museo del Prado, Madrid',
    description:
      'Imaginario moralizante y satírico poblado de criaturas híbridas, frutos gigantes y arquitecturas oníricas en pincelada ágil; admirado y coleccionado por Felipe II.',
    room3d: 'flandes',
  },
  carro_heno: {
    key: 'carro_heno',
    title: 'El carro de heno (Tríptico)',
    artist: 'Jheronimus Bosch (El Bosco)',
    year: 'c. 1516',
    medium: 'Óleo sobre tabla de roble · 135 × 200 cm',
    location: 'Museo del Prado, Madrid',
    description:
      'Alegoría satírica sobre la codicia humana basada en el proverbio flamenco «el mundo es un carro de heno y cada cual coge lo que puede».',
    room3d: 'flandes',
  },
  flemish_patinir: {
    key: 'flemish_patinir',
    title: 'El paso de la laguna Estigia',
    artist: 'Joachim Patinir',
    year: 'c. 1520 – 1524',
    medium: 'Óleo sobre tabla · 64 × 103 cm',
    location: 'Museo del Prado, Madrid',
    description:
      'Pionero del paisaje panorámico autónomo mediante la perspectiva cromática en tres bandas sucesivas: primer plano pardo, plano medio verde y horizonte azulado.',
    room3d: 'flandes',
  },
  flemish_bruegel: {
    key: 'flemish_bruegel',
    title: 'La torre de Babel',
    artist: 'Pieter Bruegel el Viejo',
    year: '1563',
    medium: 'Óleo sobre tabla · 114 × 155 cm',
    location: 'Kunsthistorisches Museum, Viena',
    description:
      'Monumental crítica moral a la soberbia humana representada con precisión ingenieril de andamios y arquitectura espiral abrumadora.',
    room3d: 'flandes',
  },
  cazadores_nieve: {
    key: 'cazadores_nieve',
    title: 'Los cazadores en la nieve (Ciclo de los Meses)',
    artist: 'Pieter Bruegel el Viejo',
    year: '1565',
    medium: 'Óleo sobre tabla · 117 × 162 cm',
    location: 'Kunsthistorisches Museum, Viena',
    description:
      'Paisaje invernal panorámico donde el ritmo diagonal de árboles y cazadores integra la vida cotidiana campesina con la inmensidad natural.',
    room3d: 'flandes',
  },
  boda_campesina: {
    key: 'boda_campesina',
    title: 'La boda campesina',
    artist: 'Pieter Bruegel el Viejo',
    year: 'c. 1567 – 1568',
    medium: 'Óleo sobre tabla · 114 × 164 cm',
    location: 'Kunsthistorisches Museum, Viena',
    description:
      'Observación antropológica y humorística de las costumbres populares flamencas sin recurrir a la idealización heroica italiana.',
    room3d: 'flandes',
  },
  museum_flandes: {
    key: 'museum_flandes',
    title: 'Lectura Visual de Flandes: Lupa y Veladura',
    artist: 'Taller de Brujas y Amberes',
    year: 'Siglos XV – XVI',
    medium: 'Óleo sobre tabla de roble',
    location: 'Museo del Prado / National Gallery',
    description:
      'Exige observación cercana para apreciar texturas microscópicas, reflejos especulares y símbolos domésticos ocultos tras la luz fría del norte.',
    room3d: 'flandes',
  },
  museum_italia: {
    key: 'museum_italia',
    title: 'Lectura Visual de Italia: Distancia Racional',
    artist: 'Roma, Florencia y Venecia',
    year: 'Siglo XVI',
    medium: 'Fresco mural y lienzo monumental',
    location: 'Vaticano / Florencia / Venecia',
    description:
      'Exige contemplación distanciada para percibir la unidad arquitectónica, el punto de fuga matemático, la simetría piramidal y el canon heroico.',
    room3d: 'cinquecento',
  },
};

export interface PillarItem {
  id: string;
  tab: string;
  tag: string;
  title: string;
  desc: string;
  example: string;
  imageKey: string;
  workLinks: WorkLink[];
}

export const CINQUECENTO_PILLARS: PillarItem[] = [
  {
    id: 'perspectiva',
    tab: '01. Perspectiva y Espacio',
    tag: 'Pilar Espacial · Rigor y Profundidad',
    title: 'Perfeccionamiento de la Perspectiva Lineal y Aérea',
    desc: 'Superada la fase experimental del Quattrocento, los maestros del Cinquecento dominan la perspectiva lineal para construir espacios monumentales coherentes, incorporando además la perspectiva aérea o cromática (degradación tonal azulada en la lejanía) y recursos táctiles como adelantar un brazo en primer plano para situar el torso en profundidad.',
    example: 'Obras modelo: La escuela de Atenas (Rafael) y La Gioconda (Leonardo).',
    imageKey: 'pillar_perspectiva',
    workLinks: [
      { label: 'La escuela de Atenas (Rafael)', imageKey: 'hero_athens' },
      { label: 'La Gioconda (Leonardo)', imageKey: 'master_leonardo' },
    ],
  },
  {
    id: 'sfumato',
    tab: '02. Claroscuro y Sfumato',
    tag: 'Pilar Lumínico · Modelado Volumétrico',
    title: 'Uso Intensivo del Claroscuro y el Sfumato',
    desc: 'La línea incisiva del siglo XV se difumina mediante gradaciones suaves de luz y sombra. El claroscuro modela los cuerpos con rotundidad tridimensional y dirige la mirada hacia el núcleo dramático o narrativo de la escena, dotando a los rostros de una atmósfera envolvente.',
    example: 'Obras modelo: La Virgen de las Rocas y Santa Ana (Leonardo da Vinci).',
    imageKey: 'pillar_sfumato',
    workLinks: [
      { label: 'La Virgen de las Rocas', imageKey: 'virgen_rocas' },
      { label: 'Santa Ana (Leonardo)', imageKey: 'santa_ana' },
    ],
  },
  {
    id: 'anatomia',
    tab: '03. Anatomía Idealizada',
    tag: 'Pilar Humanista · Canon Clásico',
    title: 'Idealización y Precisión Anatómica del Cuerpo Humano',
    desc: 'Inspirados en la estatuaria grecorromana y en las disecciones anatómicas directas, los pintores representan el cuerpo humano desnudo o vestido con exactitud muscular, belleza idealizada y una expresión emocional contenida que culmina en la terribilità miguelangelesca.',
    example: 'Obras modelo: Ignudi y Creación de Adán en la Bóveda de la Sixtina (Miguel Ángel).',
    imageKey: 'pillar_anatomia',
    workLinks: [
      { label: 'Creación de Adán', imageKey: 'creacion_adan' },
      { label: 'Bóveda de la Sixtina', imageKey: 'sixtina_boveda' },
    ],
  },
  {
    id: 'piramidal',
    tab: '04. Composición Piramidal',
    tag: 'Pilar Estructural · Orden y Serenidad',
    title: 'Composiciones Piramidales y Dinamismo Equilibrado',
    desc: 'Frente a la yuxtaposición narrativa del primer Renacimiento, las figuras se agrupan dentro de esquemas geométricos claros —predominantemente triángulos equiláteros o pirámides—, interconectándose mediante el diálogo de miradas y gestos de las manos.',
    example: 'Obras modelo: Madonna del jilguero (Rafael) y La Última Cena (Cristo central).',
    imageKey: 'pillar_piramidal',
    workLinks: [
      { label: 'Madonna del jilguero', imageKey: 'pillar_piramidal' },
      { label: 'La Última Cena', imageKey: 'ultima_cena' },
    ],
  },
  {
    id: 'tematica',
    tab: '05. Temática Compleja',
    tag: 'Pilar Iconográfico · Secularización Culta',
    title: 'Diversificación Temática: Mito, Alegoría y Retrato',
    desc: 'Aunque los ciclos bíblicos y marianos mantienen su hegemonía por el mecenazgo eclesiástico, se consolidan los temas mitológicos (las poesie), las alegorías filosóficas neoplatónicas y el retrato psicológico de corte que exalta la individualidad del sujeto.',
    example: 'Obras modelo: El Parnaso (Rafael), Venus de Urbino (Tiziano) y Baltasar de Castiglione.',
    imageKey: 'pillar_tematica',
    workLinks: [
      { label: 'El Parnaso (Rafael)', imageKey: 'el_parnaso' },
      { label: 'Venus de Urbino (Tiziano)', imageKey: 'venus_urbino' },
      { label: 'Baltasar de Castiglione', imageKey: 'castiglione' },
    ],
  },
  {
    id: 'arquitectura',
    tab: '06. Marco Arquitectónico',
    tag: 'Pilar Escenográfico · Masa Monumental',
    title: 'Integración de Arquitectura Clásica y Paisaje',
    desc: 'La arquitectura deja de ser un mero ejercicio geométrico para actuar por su masa como caja de resonancia monumental de las figuras, o bien se sintetiza en un pedestal y una columna. El paisaje se integra como atmósfera poética o marco narrativo coherente.',
    example: 'Obras modelo: Bóveda de la Capilla Sixtina (arquitectura fingida) y Las bodas de Caná.',
    imageKey: 'pillar_arquitectura',
    workLinks: [
      { label: 'Templete de Bramante', imageKey: 'arch_templete' },
      { label: 'Las bodas de Caná (Veronés)', imageKey: 'venetian_verones' },
    ],
  },
];

export interface EraStage {
  badge: string;
  space: string;
  light: string;
  body: string;
  imageKey: string;
  workLinks: WorkLink[];
}

export const ERA_STAGES: EraStage[] = [
  {
    badge: '1480 · Quattrocento Tardío',
    space:
      'Perspectiva lineal matemática estricta; acumulación de detalles anecdóticos y fondos arquitectónicos minuciosos.',
    light:
      'Predominio absoluto de la línea nítida sobre el color; iluminación diáfana y homogénea sin contrastes dramáticos.',
    body: 'Figuras esbeltas y gráciles con actitud contenida y narración por yuxtaposición de episodios (ej. Botticelli, Ghirlandaio).',
    imageKey: 'era_quattrocento',
    workLinks: [
      { label: 'Quattrocento (Botticelli / Ghirlandaio)', imageKey: 'era_quattrocento' },
      { label: 'Tríptico de Mérode (Flandes coetáneo)', imageKey: 'flemish_campin' },
    ],
  },
  {
    badge: '1508 · Pleno Renacimiento (Cinquecento)',
    space:
      'Composición piramidal equilibrada, perspectiva aérea y arquitectura monumental simplificada para realzar al protagonista.',
    light:
      'Claroscuro envolvente y sfumato que suavizan los contornos, logrando volumen rotundo y atmósfera natural.',
    body: 'Belleza idealizada, anatomía hercúlea y equilibrio clásico entre razón y emoción (ej. Rafael, Leonardo, Bóveda Sixtina).',
    imageKey: 'era_cinquecento',
    workLinks: [
      { label: 'La escuela de Atenas (Rafael)', imageKey: 'hero_athens' },
      { label: 'La Gioconda (Leonardo)', imageKey: 'master_leonardo' },
      { label: 'Bóveda Sixtina (Miguel Ángel)', imageKey: 'sixtina_boveda' },
    ],
  },
  {
    badge: '1540 · Manierismo (Renacimiento Tardío)',
    space:
      'Espacio irracional y ambiguo; escalas desproporcionadas, vacíos inesperados junto a zonas abigarradas y puntos de fuga múltiples.',
    light:
      'Iluminación artificial o teatral; colores fríos, ácidos y tornasolados que rompen el naturalismo.',
    body: 'Canon alargado (cuellos y dedos estilizados), postura retorcida en línea serpentinata y tensión dramática (ej. Parmigianino, Juicio Final).',
    imageKey: 'era_manierismo',
    workLinks: [
      { label: 'La Virgen del cuello largo', imageKey: 'parmigianino_cuello' },
      { label: 'El Juicio Final', imageKey: 'sixtina_juicio' },
    ],
  },
];

export interface GrandMaster {
  id: string;
  dates: string;
  origin: string;
  name: string;
  role: string;
  tagline: string;
  techTitle: string;
  techText: string;
  works: string;
  imageKey: string;
  workLinks: WorkLink[];
}

export const GRAND_MASTERS: GrandMaster[] = [
  {
    id: 'leonardo',
    dates: '1452 – 1519',
    origin: 'Vinci / Milán',
    name: 'Leonardo da Vinci',
    role: 'El hombre renacentista universal',
    tagline: 'Sfumato y Pirámide',
    techTitle: 'Aportación Técnica',
    techText:
      'Inventa el sfumato (difuminado de contornos en penumbra) y la perspectiva aérea (fondos azulados neblinosos). Equilibra dibujo y color con psicología enigmática.',
    works:
      'La Virgen de las Rocas (1483), La Última Cena (1495–98), La Gioconda (1503–19), Santa Ana.',
    imageKey: 'master_leonardo',
    workLinks: [
      { label: 'La Virgen de las Rocas', imageKey: 'virgen_rocas' },
      { label: 'La Última Cena', imageKey: 'ultima_cena' },
      { label: 'La Gioconda', imageKey: 'master_leonardo' },
      { label: 'Santa Ana', imageKey: 'santa_ana' },
    ],
  },
  {
    id: 'miguelangel',
    dates: '1475 – 1564',
    origin: 'Florencia / Roma',
    name: 'Miguel Ángel Buonarroti',
    role: 'Pintor escultórico y arquitecto',
    tagline: 'Terribilità y Anatomía',
    techTitle: 'Evolución Estilística',
    techText:
      'Pinta como esculpe: anatomías hercúleas, escorzos audaces y terribilità. En la Sixtina transita del clasicismo de la Bóveda (1508–12) al dramatismo manierista del Juicio Final (1536–41).',
    works:
      'Tondo Doni, Capilla Sixtina; Piedad, David, Moisés; cúpula de San Pedro.',
    imageKey: 'master_miguelangel',
    workLinks: [
      { label: 'Tondo Doni', imageKey: 'tondo_doni' },
      { label: 'Bóveda Sixtina', imageKey: 'sixtina_boveda' },
      { label: 'El Juicio Final', imageKey: 'sixtina_juicio' },
      { label: 'Piedad / David / Moisés', imageKey: 'esculturas_ma' },
      { label: 'Cúpula San Pedro', imageKey: 'arch_sanpedro' },
    ],
  },
  {
    id: 'rafael',
    dates: '1483 – 1520',
    origin: 'Urbino / Roma',
    name: 'Rafael Sanzio',
    role: 'Arquetipo del equilibrio clásico',
    tagline: 'Armonía y Gracia',
    techTitle: 'Síntesis Formal',
    techText:
      'Influido por Perugino, Leonardo y Miguel Ángel, logra la síntesis perfecta de claridad espacial, simetría y dulzura expresiva. Dirige un vasto taller en el Vaticano.',
    works:
      'La escuela de Atenas (1508–11), La Bella Jardinera, El cardenal (Prado).',
    imageKey: 'master_rafael',
    workLinks: [
      { label: 'La escuela de Atenas', imageKey: 'hero_athens' },
      { label: 'La Bella Jardinera', imageKey: 'bella_jardinera' },
      { label: 'El cardenal (Prado)', imageKey: 'el_cardenal' },
      { label: 'El Parnaso', imageKey: 'el_parnaso' },
    ],
  },
  {
    id: 'tiziano',
    dates: 'c. 1490 – 1576',
    origin: 'Venecia',
    name: 'Tiziano Vecellio',
    role: 'Cumbre de la Escuela Veneciana',
    tagline: 'Colorito y Mancha',
    techTitle: 'Primacía del Color',
    techText:
      'El color construye el volumen sin necesidad de contorno dibujado. Su pincelada evoluciona hacia la mancha suelta y vibrante. Pintor predilecto de Carlos V y Felipe II.',
    works:
      'La Asunción, Venus de Urbino (1538), Carlos V en Mühlberg (1548), Dánae.',
    imageKey: 'master_tiziano',
    workLinks: [
      { label: 'La Asunción', imageKey: 'asuncion_tiziano' },
      { label: 'Venus de Urbino', imageKey: 'venus_urbino' },
      { label: 'Carlos V en Mühlberg', imageKey: 'carlos_v_muhlberg' },
      { label: 'Dánae (Poesie)', imageKey: 'danae_tiziano' },
    ],
  },
];

export const VENETIAN_MASTERS = [
  {
    dates: 'c. 1477 – 1510',
    name: 'Giorgione',
    desc: 'Inaugura el paisaje poético y atmosférico con temas enigmáticos para coleccionistas cultos. Obra: La tempestad.',
    imageKey: 'venetian_giorgione',
  },
  {
    dates: 'c. 1490 – 1576',
    name: 'Tiziano',
    desc: 'Tonos cálidos, opulencia cromática y pincelada abierta. Maestría en desnudos (Venus de Urbino) y retratos imperiales.',
    imageKey: 'venus_urbino',
  },
  {
    dates: '1518 – 1594',
    name: 'Tintoretto',
    desc: 'Puente hacia el Manierismo y Barroco: diagonales violentas, perspectivas forzadas y claroscuro dramático (El lavatorio).',
    imageKey: 'venetian_tintoretto',
  },
  {
    dates: '1528 – 1588',
    name: 'Paolo Veronés',
    desc: 'Escenografías teatrales de arquitectura clásica, colores claros y festines fastuosos (Las bodas de Caná, Cena en casa de Leví).',
    imageKey: 'venetian_verones',
  },
];

export const MANIERISMO_TRAITS = [
  {
    id: 'canon',
    label: '01. Canon Alargado y Línea Serpentinata',
    title: '01. Canon Alargado y Línea Serpentinata',
    text: 'Se abandona el canon clásico de proporciones humanas para estilizar extremidades, cuellos y torsos. Las figuras se disponen en torsiones helicoidales ascendentes (línea serpentinata) que obligan al espectador a rodear la obra o recorrerla desde múltiples puntos de vista.',
    examples:
      'Ejemplos: La Virgen del cuello largo (Parmigianino) y El rapto de las sabinas (Giambologna).',
    imageKey: 'manierismo_serpentinata',
    workLinks: [
      { label: 'La Virgen del cuello largo', imageKey: 'parmigianino_cuello' },
      { label: 'El rapto de las sabinas', imageKey: 'rapto_sabinas' },
    ],
  },
  {
    id: 'espacio',
    label: '02. Espacio Irracional y Escalas Ambiguas',
    title: '02. Espacio Irracional y Escalas Incongruentes',
    text: 'La caja espacial racional del Renacimiento se fragmenta. Conviven primeros planos congestionados de figuras con vacíos abruptos, perspectivas forzadas o arquitecturas que desafían la lógica constructiva.',
    examples:
      'Ejemplos: El descendimiento de la cruz (Pontormo) y El lavatorio (Tintoretto).',
    imageKey: 'descendimiento_pontormo',
    workLinks: [
      { label: 'El descendimiento (Pontormo)', imageKey: 'descendimiento_pontormo' },
      { label: 'El lavatorio (Tintoretto)', imageKey: 'venetian_tintoretto' },
    ],
  },
  {
    id: 'cangianti',
    label: '03. Cromatismo Ácido y Luz Arbitraria',
    title: '03. Cromatismo Ácido, Metálico e Iluminación Arbitraria',
    text: 'Frente a la armonía cromática naturalista, se emplean gamas frías, tonos tornasolados (cambianti), contrastes estridentes y focos de luz irreales que acentúan el dramatismo y la inquietud espiritual.',
    examples:
      'Ejemplos: El Juicio Final (Miguel Ángel) y Alegoría del Triunfo de Venus (Bronzino).',
    imageKey: 'triunfo_venus_bronzino',
    workLinks: [
      { label: 'El Juicio Final', imageKey: 'sixtina_juicio' },
      { label: 'Triunfo de Venus (Bronzino)', imageKey: 'triunfo_venus_bronzino' },
    ],
  },
  {
    id: 'alegorias',
    label: '04. Alegorías Crípticas y Arquitectura',
    title: '04. Alegorías Sofisticadas y Ruptura Arquitectónica',
    text: 'Arte intelectual concebido para cortes refinadas y entendidos, cargado de símbolos complejos. En arquitectura, Giulio Romano (Palacio del Té) y Vignola (Il Gesù, fachada de dos cuerpos con volutas) alteran el lenguaje clásico con efectos de sorpresa.',
    examples:
      'Ejemplos: Retrato de Leonor de Toledo (Bronzino) y Palacio del Té (Giulio Romano).',
    imageKey: 'leonor_toledo',
    workLinks: [
      { label: 'Leonor de Toledo (Bronzino)', imageKey: 'leonor_toledo' },
      { label: 'Palacio del Té (Giulio Romano)', imageKey: 'palacio_te' },
    ],
  },
];

export const ARCHITECTURE_MONUMENTS = [
  {
    id: 'arch-1',
    date: '1502 · Bramante',
    title: 'Templete San Pietro in Montorio',
    detail:
      'Financiado por los Reyes Católicos. Planta centralizada circular inspirada en los tholoi romanos, orden toscano, balaustrada y cúpula sobre tambor. Arquetipo de armonía clásica.',
    imageKey: 'arch_templete',
  },
  {
    id: 'arch-2',
    date: '1506–1590 · Bramante / M. Ángel',
    title: 'Basílica de San Pedro (Cúpula)',
    detail:
      'Proyecto inicial de cruz griega de Bramante. Miguel Ángel retoma la planta centralizada y diseña la monumental cúpula sobre tambor con columnas pareadas, cerrada por Della Porta (1590).',
    imageKey: 'arch_sanpedro',
  },
  {
    id: 'arch-3',
    date: '1524 · Miguel Ángel',
    title: 'Biblioteca Laurenciana (Vestíbulo)',
    detail:
      'Manierismo arquitectónico puro en Florencia: columnas empotradas en hornacinas (sin función portante aparente), ménsulas invertidas y una escalinata triple que desborda el espacio.',
    imageKey: 'arch_laurenciana',
  },
  {
    id: 'arch-4',
    date: 'c. 1566 · Andrea Palladio',
    title: 'Villa Capra (La Rotonda)',
    detail:
      'Clasicismo riguroso en el Véneto basado en Vitruvio: planta centralizada simétrica con cuatro pórticos hexástilos jónicos con frontón clásico y cúpula central. Modelo del palladianismo.',
    imageKey: 'arch_rotonda',
  },
];

export interface FlemishMaster {
  id: string;
  name: string;
  dates: string;
  era: 'xv' | 'xvi';
  eraLabel: string;
  work: string;
  trait: string;
  imageKey: string;
  workLinks: WorkLink[];
}

export const FLEMISH_MASTERS: FlemishMaster[] = [
  {
    id: 'campin',
    name: 'Robert Campin (Maestro de Flémalle)',
    dates: '1378 – 1444',
    era: 'xv',
    eraLabel: 'Primitivos s. XV',
    work: 'Tríptico de Mérode',
    trait: 'Iniciador del realismo burgués doméstico y del simbolismo oculto en objetos cotidianos.',
    imageKey: 'flemish_campin',
    workLinks: [{ label: 'Tríptico de Mérode', imageKey: 'flemish_campin' }],
  },
  {
    id: 'vaneyck',
    name: 'Jan van Eyck',
    dates: '1390 – 1441',
    era: 'xv',
    eraLabel: 'Primitivos s. XV',
    work: 'Matrimonio Arnolfini (1434) · Políptico de Gante',
    trait: 'Perfeccionamiento de veladuras al óleo, brillo de joya, espejo convexo y conciencia de autoría (firma sus obras).',
    imageKey: 'flemish_vaneyck',
    workLinks: [
      { label: 'Matrimonio Arnolfini', imageKey: 'flemish_vaneyck' },
      { label: 'Políptico de Gante', imageKey: 'poliptico_gante' },
    ],
  },
  {
    id: 'weyden',
    name: 'Rogier van der Weyden',
    dates: '1399 – 1464',
    era: 'xv',
    eraLabel: 'Primitivos s. XV',
    work: 'El Descendimiento (Museo del Prado, h. 1436)',
    trait: 'Intensidad dramática y patetismo contenido; figuras escultóricas comprimidas en un espacio dorado poco profundo.',
    imageKey: 'flemish_weyden',
    workLinks: [{ label: 'El Descendimiento (Prado)', imageKey: 'flemish_weyden' }],
  },
  {
    id: 'memling',
    name: 'Hans Memling',
    dates: 'c. 1435 – 1494',
    era: 'xv',
    eraLabel: 'Primitivos s. XV',
    work: 'Escenas de la Pasión · Retratos en Brujas',
    trait: 'Serenidad lírica, equilibrio compositivo y gran influencia en el retrato de tres cuartos europeo.',
    imageKey: 'flemish_memling',
    workLinks: [{ label: 'Retratos en Brujas', imageKey: 'flemish_memling' }],
  },
  {
    id: 'bosch',
    name: 'Jheronimus Bosch (El Bosco)',
    dates: '1450 – 1516',
    era: 'xv',
    eraLabel: 'Primitivos s. XV',
    work: 'El jardín de las delicias · El carro de heno',
    trait: 'Imaginario fantástico, moralizante y satírico con pincelada ágil; muy coleccionado por Felipe II.',
    imageKey: 'flemish_bosch',
    workLinks: [
      { label: 'El jardín de las delicias', imageKey: 'flemish_bosch' },
      { label: 'El carro de heno', imageKey: 'carro_heno' },
    ],
  },
  {
    id: 'patinir',
    name: 'Joachim Patinir',
    dates: '1480 – 1524',
    era: 'xvi',
    eraLabel: 'Siglo XVI',
    work: 'El paso de la laguna Estigia (1524)',
    trait: 'Creador del paisaje panorámico autónomo con perspectiva cromática en tres planos (pardo, verde, azul).',
    imageKey: 'flemish_patinir',
    workLinks: [{ label: 'Laguna Estigia', imageKey: 'flemish_patinir' }],
  },
  {
    id: 'bruegel',
    name: 'Pieter Bruegel el Viejo',
    dates: 'c. 1525 – 1569',
    era: 'xvi',
    eraLabel: 'Siglo XVI',
    work: 'La torre de Babel (1563) · Cazadores en la nieve · Boda campesina',
    trait: 'Naturalismo monumental de la vida campesina, proverbios flamencos y síntesis crítica sin idealización italianizante.',
    imageKey: 'flemish_bruegel',
    workLinks: [
      { label: 'La torre de Babel', imageKey: 'flemish_bruegel' },
      { label: 'Cazadores en la nieve', imageKey: 'cazadores_nieve' },
      { label: 'Boda campesina', imageKey: 'boda_campesina' },
    ],
  },
];

export interface QuizQuestion {
  q: string;
  imageKey: string;
  workLinks: WorkLink[];
  options: {
    text: string;
    correct: boolean;
    feedback: string;
    imageKey: string;
  }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    q: '1. ¿Qué diferencia fundamental separa la Bóveda de la Capilla Sixtina (1508–1512) del Juicio Final (1536–1541), ambos pintados por Miguel Ángel?',
    imageKey: 'sixtina_juicio',
    workLinks: [
      { label: 'Bóveda Sixtina (1508–12)', imageKey: 'sixtina_boveda' },
      { label: 'El Juicio Final (1536–41)', imageKey: 'sixtina_juicio' },
    ],
    options: [
      {
        text: 'Mientras la Bóveda emplea pintura al fresco con un esquema arquitectónico fingido que ordena escenas del Génesis en equilibrio clásico, el Juicio Final se ejecuta al óleo sobre muro con una composición única y tensa.',
        correct: false,
        imageKey: 'sixtina_boveda',
        feedback:
          'Parcialmente correcto: aciertas plenamente en la estructura compartimentada clásica de la Bóveda frente a la composición única y dramática del Juicio Final, pero ambos conjuntos murales están ejecutados al fresco (no al óleo).',
      },
      {
        text: 'La Bóveda compartimenta el espacio mediante arquitectura simulada bajo los ideales de serenidad y armonía del Pleno Renacimiento, mientras que el Juicio Final suprime los marcos arquitectónicos en una visión abigarrada y pesimista propia del Manierismo.',
        correct: true,
        imageKey: 'sixtina_juicio',
        feedback:
          'Correcto: entre 1508–1512 (pontificado de Julio II) y 1536–1541 (pontificado de Pablo III, tras la Reforma y el Saco de Roma), Miguel Ángel transita del equilibrio clásico compartimentado al dramatismo unitario y la terribilità manierista.',
      },
      {
        text: 'Ambos murales pertenecen estilísticamente al Manierismo romano por su anatomía hercúlea y escorzos, diferenciándose únicamente en que la Bóveda fue encargada por Pablo III y el Juicio Final por Julio II.',
        correct: false,
        imageKey: 'creacion_adan',
        feedback:
          'Parcialmente correcto: ambos comparten anatomías musculosas y escorzos audaces, pero los comitentes están invertidos (Julio II encargó la Bóveda y Pablo III el Juicio Final) y la Bóveda pertenece al Pleno Renacimiento.',
      },
    ],
  },
  {
    q: '2. Respecto a la polaridad técnica y estética entre la Escuela Florentino-Romana y la Escuela Veneciana en el siglo XVI, ¿qué afirmación es historiográficamente precisa?',
    imageKey: 'school_comparison',
    workLinks: [
      { label: 'Disegno vs. Colorito', imageKey: 'school_comparison' },
      { label: 'Venus de Urbino (Tiziano)', imageKey: 'venus_urbino' },
    ],
    options: [
      {
        text: 'En Venecia predomina el colorito sobre el disegno, empleando el óleo sobre lienzo con pincelada cada vez más suelta y tonos cálidos que funden la forma con la atmósfera lumínica.',
        correct: true,
        imageKey: 'master_tiziano',
        feedback:
          'Correcto: frente a la primacía intelectual del dibujo y el contorno definido de Florencia y Roma, maestros como Giorgione y Tiziano construyen el volumen directamente mediante el color, la luz y el óleo sobre lienzo.',
      },
      {
        text: 'Tanto Roma como Venecia priorizan el dibujo preparatorio riguroso como base estructural, aunque Venecia sustituye el fresco por la tabla al temple para representar banquetes palaciegos y paisajes poéticos.',
        correct: false,
        imageKey: 'venetian_verones',
        feedback:
          'Parcialmente correcto: Venecia destacó en paisajes poéticos (Giorgione) y banquetes lujosos (Veronés), pero su rasgo definitorio fue subordinar el dibujo al color y generalizar el óleo sobre lienzo (no la tabla al temple).',
      },
      {
        text: 'La Escuela Veneciana rechaza cualquier influencia clásica o arquitectónica para centrarse exclusivamente en el paisaje atmosférico y el retrato íntimo, abandonando los grandes encargos religiosos y mitológicos.',
        correct: false,
        imageKey: 'asuncion_tiziano',
        feedback:
          'Parcialmente correcto: el paisaje y el retrato fueron esenciales en Venecia, pero Veronés y Tiziano integraron grandiosas arquitecturas clásicas y produjeron obras maestras religiosas (La Asunción) y mitológicas (las poesie).',
      },
    ],
  },
  {
    q: '3. ¿Cuál es el aporte técnico esencial de los Primitivos Flamencos del siglo XV en relación con la pintura al óleo y la representación de la realidad?',
    imageKey: 'flemish_vaneyck',
    workLinks: [
      { label: 'Matrimonio Arnolfini', imageKey: 'flemish_vaneyck' },
      { label: 'Políptico de Gante', imageKey: 'poliptico_gante' },
    ],
    options: [
      {
        text: 'Inventaron químicamente el aglutinante al óleo en Brujas, lo que les permitió aplicar empastes opacos y gruesos para capturar la anatomía idealizada de la Antigüedad clásica.',
        correct: false,
        imageKey: 'flemish_memling',
        feedback:
          'Parcialmente correcto: Brujas fue uno de sus grandes centros, pero los flamencos no inventaron el óleo ni buscaban la anatomía idealizada clásica ni empastes opacos, sino veladuras translúcidas y realismo empírico.',
      },
      {
        text: 'Sistematizaron una técnica mixta con veladuras finas y translúcidas de óleo sobre una base clara al temple, logrando una refracción lumínica de joya y un detallismo microscópico cargado de simbolismo cotidiano.',
        correct: true,
        imageKey: 'flemish_vaneyck',
        feedback:
          'Correcto: Van Eyck y sus contemporáneos perfeccionaron la superposición de veladuras transparentes sobre preparación blanca, permitiendo que la luz atraviese el pigmento y se refleje con precisión táctil y simbólica.',
      },
      {
        text: 'Aplicaron sistemáticamente las veladuras al óleo sobre lienzo de gran formato para desarrollar la perspectiva lineal matemática y la teoría humanista del artista como genio intelectual.',
        correct: false,
        imageKey: 'flemish_weyden',
        feedback:
          'Parcialmente correcto: dominaron las veladuras al óleo y alcanzaron una perspectiva empírica notable, pero trabajaron sobre tabla (no lienzo) y mantuvieron una concepción artesanal gremial sin tratados teóricos italianos.',
      },
    ],
  },
  {
    q: '4. En el análisis del Manierismo italiano (c. 1520–1600), ¿cómo se articula la relación entre el legado clásico y las nuevas soluciones formales?',
    imageKey: 'parmigianino_cuello',
    workLinks: [
      { label: 'Virgen del cuello largo', imageKey: 'parmigianino_cuello' },
      { label: 'Villa Rotonda (Palladio)', imageKey: 'arch_rotonda' },
    ],
    options: [
      {
        text: 'Los artistas ignoran por completo los modelos de Rafael y Miguel Ángel, adoptando proporciones alargadas, colores ácidos y composiciones piramidales simétricas para expresar el optimismo tras el Saco de Roma.',
        correct: false,
        imageKey: 'triunfo_venus_bronzino',
        feedback:
          'Parcialmente correcto: utilizan proporciones alargadas y colores ácidos, pero no ignoran a Rafael y Miguel Ángel (pintan «a su manera»), ni buscan simetría piramidal ni reflejan optimismo tras el Saco de Roma de 1527.',
      },
      {
        text: 'Partiendo del virtuosismo de los maestros del Alto Renacimiento, subvierten su equilibrio mediante la línea serpentinata, escalas espaciales incongruentes, luces arbitrarias y un refinado artificio intelectual.',
        correct: true,
        imageKey: 'parmigianino_cuello',
        feedback:
          'Correcto: el término deriva de pintar «a la maniera» de los grandes maestros, rompiendo la norma clásica mediante la torsión serpentinata, el espacio irracional y el hermetismo cortesano.',
      },
      {
        text: 'El Manierismo supone una ruptura homogénea en todas las artes, haciendo desaparecer por completo el clasicismo arquitectónico vitruviano hasta la llegada del Barroco en el siglo XVII.',
        correct: false,
        imageKey: 'arch_rotonda',
        feedback:
          'Parcialmente correcto: aunque en arquitectura hubo licencias anticlásicas (Giulio Romano, Biblioteca Laurenciana), en el Véneto Andrea Palladio mantuvo un clasicismo riguroso basado en Vitruvio (Villa Rotonda).',
      },
    ],
  },
  {
    q: '5. Si comparamos a Leonardo da Vinci con los maestros del Quattrocento florentino, ¿qué innovación transforma decisivamente la percepción del volumen y del entorno?',
    imageKey: 'master_leonardo',
    workLinks: [
      { label: 'La Gioconda', imageKey: 'master_leonardo' },
      { label: 'La Virgen de las Rocas', imageKey: 'virgen_rocas' },
    ],
    options: [
      {
        text: 'Sustituye la perspectiva geométrica lineal por el uso exclusivo de fondos dorados medievales, destacando las figuras mediante contornos incisivos y poses dramáticas.',
        correct: false,
        imageKey: 'era_quattrocento',
        feedback:
          'Parcialmente correcto: Leonardo supera la rigidez de la perspectiva lineal quattrocentista, pero lejos de volver a fondos dorados o contornos incisivos, elimina los perfiles marcados mediante gradaciones atmosféricas.',
      },
      {
        text: 'Introduce el sfumato para difuminar los perfiles en penumbra y la perspectiva aérea para graduar cromáticamente el paisaje, logrando un modelado blando y profundidad atmosférica sin líneas rígidas.',
        correct: true,
        imageKey: 'master_leonardo',
        feedback:
          'Correcto: con el sfumato y la perspectiva aérea (fondos azulados neblinosos), Leonardo disuelve el dibujo lineal cortante del siglo XV y dota a sus composiciones piramidales de volumen orgánico y ambigüedad psicológica.',
      },
      {
        text: 'Perfecciona el sfumato y la composición piramidal principalmente a través de grandes ciclos al fresco en el Vaticano, priorizando la musculatura titánica sobre la expresión psicológica.',
        correct: false,
        imageKey: 'hero_athens',
        feedback:
          'Parcialmente correcto: Leonardo es el creador del sfumato y maestro de la composición piramidal, pero no pintó los frescos del Vaticano (Rafael y Miguel Ángel) ni buscó musculaturas titánicas, sino la sutileza anímica.',
      },
    ],
  },
];
