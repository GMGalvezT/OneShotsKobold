/**
 * DUNE: AVENTURAS EN EL IMPERIO — ARCO III: EL JUICIO DE CORRIN (AÑO 88)
 * Módulo final de campaña:
 *  - Cap. III-1: El Consejo de los Arquitectos (destinación de recursos y Activos del Arco II)
 *  - Cap. III-2: El Calor de la Batalla (selección de 1 Agente por jugador en primera línea + Batalla de Corrin)
 *  - Cierre de Campaña con 2 Vertientes (Victoria de la Casa vs. Destrucción de la Casa mientras el canon de Dune continúa)
 */

window.DUNE_ARC3_DATA = {
  meta: {
    year: "Año 88 — Fin de la Yihad Butleriana",
    title: "Arco III: El Juicio de Corrin",
    subtitle: "Ocho años después del funeral del ataúd vacío, la humanidad juega su última carta contra las Máquinas Pensantes."
  },

  theaters: [
    {
      id: "theater-orbital",
      name: "Teatro I · Ruptura Orbital y Red Perturbadora",
      shortName: "Bloqueo Orbital",
      accent: "spice-blue",
      role: "Abrir brecha entre la armada de Omnius y desplegar la Red Perturbadora Holtzman.",
      benefit: "Cada punto de Fuerza asignado reduce la Dificultad de los saltos y maniobras orbitales en el Cap. III-2 y debilita los escudos de los enjambres mecánicos."
    },
    {
      id: "theater-assault",
      name: "Teatro II · Asalto al Núcleo de Corrin",
      shortName: "Asalto al Núcleo",
      accent: "crimson",
      role: "Punta de lanza contra la guardia neo-cymek de Omnius Prime y neutralización de {ENEMY}.",
      benefit: "Aumenta la potencia de choque de los Agentes Campeones en primera línea (+1d20 o +1 Calidad en el golpe al Núcleo)."
    },
    {
      id: "theater-shield",
      name: "Teatro III · Escudo del Linaje y Extracción",
      shortName: "Escudo de la Casa",
      accent: "brass",
      role: "Proteger el flanco de {HEIR}, el puesto de mando imperial y las naves de evacuación de {HOUSE}.",
      benefit: "Amortigua el reloj de Desgaste/Supervivencia de {HOUSE}: protege a la Casa contra la aniquilación si la batalla se vuelve catastrófica."
    }
  ],

  chapter1: {
    id: "arc3-cap1",
    code: "ARCO III · CAPÍTULO 1",
    title: "El Consejo de los Arquitectos",
    subtitle: "Año 88 · Víspera de la Batalla de Corrin · Destinación de Recursos Galácticos",
    bannerImage: "assets/arc3-consejo.jpg",
    premise:
      "Han transcurrido ocho años desde el funeral del ataúd vacío. Omnius Prime ha concentrado toda su red sincronizada sobre el planeta Corrin para lanzar el ataque definitivo contra Salusa Secundus. En el Gran Anfiteatro Estratégico del Imperio, los jugadores —desde sus Roles de la Casa en Modo Arquitecto— asisten a la reunión más importante del milenio: deben comprometer cada Activo ganado en los Arcos I y II, destinar la autoridad de sus cargos a los tres teatros de la batalla galáctica y ajustar cuentas políticas con {ENEMY} antes de que las naves enciendan los motores de plegamiento.",
    objectives: [
      {
        id: "a3-c1-obj1",
        type: "Principal",
        title: "Presentar el aporte de {HOUSE} ante el Alto Mando Imperial",
        detail:
          "Demostrar ante el Emperador y el Legado Varro Corrino que los ocho años de campaña han convertido a {HOUSE} en un pilar indispensable de la ofensiva."
      },
      {
        id: "a3-c1-obj2",
        type: "Principal",
        title: "Destinar Activos Estratégicos y Roles a los 3 Teatros de Batalla",
        detail:
          "Asignar en el Tablero de Recursos cada Activo desbloqueado (Arco I y II) y cada Rol de Jugador entre Bloqueo Orbital, Asalto al Núcleo y Escudo de la Casa."
      },
      {
        id: "a3-c1-obj3",
        type: "Bonus",
        title: "Aislar políticamente a {ENEMY} antes del salto hacia Corrin",
        detail:
          "Usar las pruebas acumuladas desde el Cap. 1 e Ix/Richese para forzar a {ENEMY} a la vanguardia sin respaldo o retirarles sus mandos imperiales."
      }
    ],
    scenes: [
      {
        number: "Escena 1",
        title: "El Mapa de los Mil Mundos en Llamas",
        mode: "Modo Arquitecto — Cónclave Imperial",
        readAloud:
          "«Ocho años de guerra han dejado cicatrices en cada estandarte que cuelga del Anfiteatro Estratégico de Salusa Secundus. En el centro flota la esfera oscura de Corrin: allí aguarda el núcleo de Omnius Prime. El Alto Mando Imperial —junto a la silueta silenciosa de los arquitectos de la Red Perturbadora Holtzman— escucha el veredicto de las Grandes Casas. Junto a vosotros, {HEIR} ya no es un heredero inseguro junto a un ataúd vacío, sino un señor de la guerra endurecido que gira hacia vuestros escaños: “Mostrad al Trono lo que hemos forjado durante estos ocho años.”»",
        gmGuidance:
          "Revisa en voz alta qué Activos Estratégicos lograron desbloquear en el Arco II (0 a 3) y si conservan el Sello de Mando del Regente del Arco I. Si les faltó algún Activo del Arco II, describe la vulnerabilidad real que eso implica (salto riesgoso sin Richese, menos fragatas sin Bela Tegeuse, o niebla táctica sin Ix).",
        tests: [
          "Comunicar + Deber (Dif. 2): Exponer el plan de campaña de {HOUSE} y ganar la confianza del Estado Mayor (+2 Impulso para la preparación).",
          "Entender + Verdad (Dif. 2): Detectar la vulnerabilidad exacta en el anillo defensivo de Corrin (Dif. 1 si tienen la Matriz de Interceptación de Omnius)."
        ],
        architectTip:
          "Cada jugador interviene brevemente en personaje como su Rol de la Casa (Maestro de Espías, Enviado, Señor de la Guerra, etc.) explicando qué sacrifica su departamento para esta batalla."
      },
      {
        number: "Escena 2",
        title: "La Mesa de Destinación de Recursos",
        mode: "Estrategia de Recursos — 3 Teatros de Guerra",
        readAloud:
          "«Las fichas de latón caen una tras otra sobre los tres anillos concéntricos de Corrin: el Bloqueo Orbital donde deberá desplegarse la Red Perturbadora, la brecha de Asalto hacia el Núcleo mecánico, y el Escudo del Linaje que separa la victoria de la extinción de {HOUSE}. No hay suficientes naves ni vidas para blindarlo todo: cada recurso que enviéis a la gloria en la vanguardia deja un flanco desnudo detrás.»",
        gmGuidance:
          "Usa el Tablero Interactivo de Destinación de Recursos justo arriba. Los jugadores deciden en conjunto dónde colocar cada Activo desbloqueado y a qué Teatro dedican sus propios Roles de Arquitecto. Permite 1 tirada de Arquitecto por jugador para reforzar un Teatro (+1 Fuerza táctica adicional si tienen éxito).",
        tests: [
          "Teatro I (Bloqueo Orbital): Entender + Poder o Comunicar + Deber (Dif. 2) para coordinar los corredores de la Red Perturbadora.",
          "Teatro II (Asalto al Núcleo): Combate + Justicia (Dif. 2) para equipar a la vanguardia con perturbadores pesados y cargas atómicas tácticas.",
          "Teatro III (Escudo de la Casa): Disciplina + Deber (Dif. 2) para organizar naves de reserva y protocolos de supervivencia del linaje."
        ],
        architectTip:
          "Si ningún recurso se destina al Teatro III (Escudo de la Casa), avisa abiertamente a la mesa: el riesgo de destrucción total de {HOUSE} en el Capítulo III-2 será real y letal."
      },
      {
        number: "Escena 3",
        title: "Última Daga en el Landsraad ({ENEMY})",
        mode: "Intriga Pre-Batalla y Elección de los Campeones",
        readAloud:
          "«Antes de disolverse el cónclave, la delegación de {ENEMY} se cruza con vosotros en la galería de salida. Saben que si {HOUSE} regresa victoriosa de Corrin, sus traiciones de los últimos ocho años saldrán a la luz ante el futuro Emperador Padishah. En las cubiertas de embarque, vuestros agentes esperan en silencio: ha llegado el momento de elegir a qué único agente confiará cada uno de vosotros el honor —y el destino— de caminar al frente de la Batalla de Corrin.»",
        gmGuidance:
          "Resuelve el último cruce diplomático con {ENEMY} (si los jugadores presentan las pruebas de Soren Kaelis / Ix / Richese, {ENEMY} queda acorralada y desesperada, lo que explica su traición suicida en la batalla). Cierra el capítulo pidiendo a cada jugador que seleccione a su **1 Agente Campeón** para el Capítulo III-2.",
        tests: [
          "Comunicar + Justicia (Dif. 2, −1 si tienen pruebas del Arco I/II): Desacreditar a {ENEMY} ante el Legado Varro Corrino antes del salto."
        ],
        architectTip:
          "Transición directa al Capítulo III-2: los Arquitectos ocupan sus puestos en los puentes de mando y los jugadores toman el control directo de su Agente elegido en el frente."
      }
    ]
  },

  chapter2: {
    id: "arc3-cap2",
    code: "ARCO III · CAPÍTULO 2",
    title: "El Calor de la Batalla",
    subtitle: "Año 88 · La Batalla de Corrin · 1 Agente por Jugador en Primera Línea",
    bannerImage: "assets/arc3-corrin.jpg",
    premise:
      "El espacio se pliega sobre Corrin y miles de naves humanas emergen frente a la nube metálica de Omnius Prime. Ya no hay distancia segura ni órdenes cómodas desde el salón de piedra: cada jugador encarna directamente al único Agente que eligió enviar al corazón del combate. Entre fragatas ardiendo, haces de la Red Perturbadora Holtzman, legiones neo-cymek y la última puñalada de {ENEMY}, los campeones de {HOUSE} deciden si su linaje entra en la eternidad… o desaparece para siempre mientras la historia canon de Dune sigue adelante.",
    victoryClockStages: [
      "0–1 — Salto al Infierno: La armada humana emerge sobre Corrin bajo una tormenta de fuego mecánico.",
      "2–3 — Brecha Abierta: La vanguardia atraviesa el bloqueo orbital y comienza a tender la Red Perturbadora Holtzman.",
      "4–5 — Choque en el Núcleo: Los agentes combaten cuerpo a cuerpo contra la guardia cymek y frenan el sabotaje de {ENEMY}.",
      "6–7 — Red Perturbadora Activa: El gel pensante de Omnius colapsa en cascada sobre la superficie de Corrin.",
      "8 — VICTORIA DE CORRIN: Omnius Prime cae destruido (tras emitir su última señal al vacío profundo). ¡La Yihad Butleriana ha terminado!"
    ],
    houseLossClockStages: [
      "0–1 — Linaje Intacto: Las fragatas y el puesto de mando de {HOUSE} resisten con bajas asumibles.",
      "2–3 — Flota Sangrante: Varias naves de {HOUSE} arden en órbita; {HEIR} resiste en el puente bajo escudos al límite.",
      "4–5 — Borde de la Extinción: La insignia de {HOUSE} se fractura bajo fuego concentrado y la traición de {ENEMY}; un paso en falso borrará el linaje.",
      "6 — DESTRUCCIÓN DE LA CASA: El buque insignia y la línea de mando de {HOUSE} sucumben en el fuego de Corrin. La guerra continúa hacia el canon de Dune… sin {HOUSE}."
    ],
    tacticalMap: {
      title: "BATALLA DE CORRIN (AÑO 88) · FRENTE DE GUERRA FINAL",
      zones: [
        {
          id: "cor-z1",
          name: "Órbita de Salto — Flota de la Coalición",
          shortName: "Órbita de Salto",
          kind: "Inserción / Flota",
          x: 135,
          y: 215,
          security: 2,
          asset: "Enjambres Interceptores de Omnius (Calidad 3)",
          occupants: "Armada Imperial, buque de mando de {HEIR}, naves de {HOUSE}",
          clues: "Si tienen «Cartas de Salto Seguro» (Richese), cruzan esta zona sin pérdidas. Sin ellas, el salto cuesta +1 Desgaste de Casa o prueba Dif. 3 de Mover."
        },
        {
          id: "cor-z2",
          name: "Anillo de la Red Perturbadora Holtzman",
          shortName: "Red Perturbadora",
          kind: "Objetivo Clave · Guerra",
          x: 410,
          y: 95,
          security: 3,
          asset: "Destructores Autónomos (Calidad 3)",
          occupants: "Naves emisoras de Norma Cenva bajo fuego intenso",
          clues: "Dif. 2 (Combate/Entender): Defender las balizas perturbadoras suma +2 al Reloj de Victoria. Con la Flotilla de Bela Tegeuse, Dif. baja en −1."
        },
        {
          id: "cor-z3",
          name: "Flanco Traicionado (Emboscada de la Casa Rival)",
          shortName: "Flanco Traicionado",
          kind: "Duelo / Traición",
          x: 410,
          y: 340,
          security: 3,
          asset: "Crucero Renegado de {ENEMY} (Calidad 3)",
          occupants: "Comandante / Campeón de {ENEMY} atacando la retaguardia de {HOUSE}",
          clues: "Si los agentes ignoran este flanco, {ENEMY} inflige +2 Desgaste a {HOUSE}. Derrotarlos aquí salva a {HEIR} y suma +2 Victoria."
        },
        {
          id: "cor-z4",
          name: "Bastión de Acero — Guardia Neo-Cymek",
          shortName: "Guardia Cymek",
          kind: "Escaramuza Letal",
          x: 690,
          y: 135,
          security: 3,
          asset: "Legión Neo-Cymek del Núcleo (Calidad 4)",
          occupants: "Comandantes mecánicos y caminantes blindados",
          clues: "Combate cercano brutal. Los perturbadores de Bela Tegeuse o la inteligencia de Ix permiten flanquear la defensa y abrir paso al Núcleo."
        },
        {
          id: "cor-z5",
          name: "Núcleo Sincronizado de Omnius Prime",
          shortName: "Núcleo de Omnius",
          kind: "Clímax Definitivo",
          x: 690,
          y: 325,
          security: 4,
          asset: "Protocolos Supremos de Omnius-Corrin (Calidad 4)",
          occupants: "Avatar Táctico de Omnius Prime y última línea de defensa",
          clues: "Objetivo final: Sobrecargar el escudo del Núcleo para que la Red Perturbadora Holtzman fría el gel de Omnius y culmine la Yihad Butleriana (+3 Victoria)."
        }
      ],
      links: [
        { from: "cor-z1", to: "cor-z2", label: "Vector Norte", lx: 265, ly: 145 },
        { from: "cor-z1", to: "cor-z3", label: "Flanco Sur", lx: 265, ly: 292 },
        { from: "cor-z2", to: "cor-z4", label: "Descenso", lx: 550, ly: 112 },
        { from: "cor-z2", to: "cor-z3", label: "Corredor de Fuego", lx: 410, ly: 218 },
        { from: "cor-z3", to: "cor-z5", label: "Brecha Sur", lx: 550, ly: 335 },
        { from: "cor-z4", to: "cor-z5", label: "Asalto Final", lx: 690, ly: 230 }
      ]
    },
    scenes: [
      {
        number: "Escena 1",
        title: "El Salto de las Mil Naves sobre Corrin",
        mode: "Modo Agente — Inserción Orbital",
        readAloud:
          "«El espacio se rasga en silencio blanco y el cielo entero de Corrin estalla en fuego. Cientos de cruceros humanos emergen alrededor del planeta de hierro mientras columnas de drones cazadores suben como langostas negras desde la atmósfera. Dentro de vuestra lanzadera de asalto, las luces rojas iluminan el rostro de cada agente elegido: atrás quedan ocho años de intrigas; frente a vosotros arde el fin de una era.»",
        gmGuidance:
          "Aplica inmediatamente los bonos de los Activos del Arco II y del Teatro I (Bloqueo Orbital). Sin las Cartas de Salto Seguro de Richese, exige una tirada de Mover/Disciplina (Dif. 3) para que la lanzadera no entre dañada (+1 Desgaste si falla).",
        tests: [
          "Mover + Deber (Dif. 2, o automática con Cartas de Richese): Aterrizar o abordar la primera zona sin perder cohesión.",
          "Combate + Verdad (Dif. 2): Aprovechar los vectores de la Matriz de Omnius (Ix) para evitar una trampa orbital (+2 Victoria)."
        ],
        architectTip:
          "Los jugadores pueden gastar 1 Determinación o invocar un Rasgo de su Casa (1 Impulso) recordando las órdenes finales de su Rol Arquitecto."
      },
      {
        number: "Escena 2",
        title: "El Despliegue de la Red Perturbadora",
        mode: "Conflicto de Guerra — Anillo Orbital",
        readAloud:
          "«Los cruceros portadores de la Red Perturbadora despliegan sus enormes espirales Holtzman sobre el hemisferio norte de Corrin, pero las baterías de Omnius concentran todo su fuego sobre los nodos emisores. Si la red cae antes de sincronizarse, los ejércitos humanos serán barridos de la superficie.»",
        gmGuidance:
          "Escena de acción pura en el Anillo de la Red Perturbadora. Si destinaron la Flotilla de Bela Tegeuse o recursos fuertes al Teatro I, obtienen ventaja directa. Cada fracaso aquí sube +1 el Reloj de Desgaste de la Casa.",
        tests: [
          "Combate + Fe (Dif. 2): Abordar un destructor autónomo y volar sus sensores de puntería (+2 Victoria).",
          "Entender + Disciplina (Dif. 2): Mantener calibrado el enlace mecánico del nodo perturbador bajo bombardeo."
        ],
        architectTip:
          "Los otros 2 agentes de cada jugador (en retaguardia) pueden ser sacrificados narrativamente para absorber una Complicación grave y evitar +2 al Desgaste de la Casa."
      },
      {
        number: "Escena 3",
        title: "La Puñalada Final de {ENEMY}",
        mode: "Dilema Moral y Combate en el Flanco Traicionado",
        readAloud:
          "«Justo cuando la brecha hacia el Núcleo de Omnius se abre, la radio de mando chilla con estática: un crucero con los colores de {ENEMY} rompe formación y abre fuego directo contra el buque insignia de {HEIR} aprovechando el caos de la batalla. Su comandante transmite en canal abierto: “¡Si el mundo arde, {HOUSE} arderá primero!”»",
        gmGuidance:
          "Clímax dramático donde los jugadores deciden su prioridad: enviar agentes a destruir al traidor de {ENEMY} y salvar a {HEIR} (protegiendo a la Casa del Desgaste 6/6), o lanzarse todos al Núcleo de Omnius arriesgando la supervivencia de su propia Casa para asegurar la victoria de la humanidad.",
        tests: [
          "Combate + Justicia (Enfrentada vs. Combate 8 del Campeón de {ENEMY}): Abordar y silenciar al traidor en el Flanco Traicionado.",
          "Disciplina + Deber (Dif. 3): Coordinar la evacuación del buque de {HEIR} (Dif. 2 si destinaron recursos al Teatro III: Escudo de la Casa)."
        ],
        architectTip:
          "Este es el punto de quiebre que decide si la campaña termina en la Vertiente A (Victoria y supervivencia de la Casa) o en la Vertiente B (Destrucción de la Casa)."
      },
      {
        number: "Escena 4",
        title: "El Silencio del Núcleo de Omnius",
        mode: "Clímax Definitivo — Fin de la Yihad Butleriana",
        readAloud:
          "«Dentro de la cámara ciclópea del Núcleo de Corrin, millones de filamentos ópticos zumban como un dios mecánico herido. La Guardia Neo-Cymek forma un último muro de acero mientras el cielo entero se tiñe de azul eléctrico: la Red Perturbadora está a segundos de disparar su pulso final. Solo falta romper el escudo interno del Núcleo para que la guerra de cien años termine hoy.»",
        gmGuidance:
          "Último asalto heroico de los Agentes Campeones. Al completar el Reloj de Victoria (8/8), la Red Perturbadora Holtzman fríe el gel de Omnius Prime (que alcanza a lanzar una última señal encriptada al espacio profundo, fiel al canon de Dune!) mientras las atómicas sellan la caída de Corrin. Luego evalúa el Reloj de Desgaste de {HOUSE} para elegir el Epílogo en el panel de Cierre de Campaña.",
        tests: [
          "Combate + Poder o Fe (Dif. 3, −1 con Perturbadores de Bela Tegeuse): Quebrar la Guardia Neo-Cymek y detonar la carga en el escudo del Núcleo.",
          "Disciplina + Justicia (Dif. 2): Sobrevivir a la onda de choque Holtzman y alcanzar las lanzaderas de extracción antes del bombardeo final."
        ],
        architectTip:
          "Pasa al Panel de Cierre de Campaña debajo y selecciona la Vertiente resultante (Victoria de la Casa o Destrucción de la Casa) para leer el epílogo final con los nombres de los Agentes Campeones."
      }
    ],
    npcs: [
      {
        name: "Núcleo Táctico Omnius-Corrin",
        role: "Mente Sincronizada Suprema — Enemigo Final",
        faction: "enemigo",
        driveStatement: "«El caos humano es una anomalía estadística; la sincronización es inevitable.»",
        drives: { Poder: 10, Verdad: 9, Deber: 8, Justicia: 4, Fe: 2 },
        skills: { Combate: 8, Comunicar: 6, Disciplina: 9, Mover: 6, Entender: 10 },
        focuses: "Guerra Orbital, Predicción Táctica, Defensa Perimetral",
        talent: "Mente Enjambre (puede gastar 2 Amenaza para atacar simultáneamente en dos zonas del mapa de Corrin; anulado cuando se activa la Red Perturbadora).",
        secret: "En el último segundo antes de morir bajo la red Holtzman, envía una señal de radio cifrada hacia las profundidades inexploradas del universo (semilla del canon de Dune)."
      },
      {
        name: "Lord/Lady Kaelor de {ENEMY}",
        role: "Campeón Desesperado de la Casa Enemiga",
        faction: "enemigo",
        driveStatement: "«Si nuestro nombre cae hoy en desgracia, arrastraremos a {HOUSE} al abismo con nosotros.»",
        drives: { Poder: 9, Justicia: 5, Deber: 6, Verdad: 5, Fe: 4 },
        skills: { Combate: 8, Comunicar: 7, Disciplina: 7, Mover: 7, Entender: 6 },
        focuses: "Duelo de Hoja, Abordaje, Odio Kanly",
        talent: "Golpe Suicida de Kanly (si sufre derrota, gasta 2 Amenaza para infligir +1 al Reloj de Desgaste de {HOUSE}).",
        secret: "Lleva en su recámara los registros completos de cómo {ENEMY} colaboró con las máquinas desde el Año 80; exponerlos garantiza la extinción legal de {ENEMY}."
      },
      {
        name: "Legión Neo-Cymek del Núcleo",
        role: "Última Guardia de Acero de Corrin",
        faction: "enemigo",
        driveStatement: "«Servimos al hierro eterno; ninguna hoja de carne cruzará el umbral.»",
        drives: { Poder: 8, Deber: 8, Verdad: 4, Justicia: 3, Fe: 3 },
        skills: { Combate: 8, Comunicar: 3, Disciplina: 8, Mover: 6, Entender: 5 },
        focuses: "Choque Blindado, Supresión, Contención",
        talent: "Falange de Titanio (aumenta en +1 la Dificultad de ataques físicos salvo que los agentes usen Perturbadores Holtzman).",
        secret: "Al apagarse el enlace central de Omnius, sus sistemas de soporte vital fallan y se desploman inertes en cuestión de segundos."
      }
    ]
  },

  endings: {
    victory: {
      id: "victory",
      badge: "VERTIENTE A · VICTORIA Y ASCENSO",
      title: "La Guerra Ganada — El Linaje de {HOUSE} Entra en el Imperio",
      summary:
        "Las Máquinas Pensantes son erradicadas sobre Corrin, {HOUSE} sobrevive con honor intacto, {ENEMY} cae en desgracia y el nuevo Emperador Padishah recompensa a los héroes de la campaña.",
      readAloud:
        "«Cuando el pulso azul de la Red Perturbadora Holtzman se apaga sobre los cielos rotos de Corrin, un silencio que la humanidad no conocía desde hacía un siglo cae sobre las estrellas. Las máquinas pensantes han muerto. Semanas después, bajo las bóvedas doradas donde Faykan Corrino ciñe la corona del primer Emperador Padishah y la Biblia Católica Naranja graba en piedra el mandamiento —“No harás una máquina a semejanza de una mente humana”—, el estandarte de {HOUSE} ondea en primera fila del Landsraad. {HEIR} honra a los campeones que caminaron por el fuego de Corrin ({CHAMPIONS}) y los crímenes de {ENEMY} quedan borrados para siempre. A lo lejos, en un planeta desértico llamado Arrakis, la especia comienza a mover los engranajes de los próximos diez mil años… y el nombre de {HOUSE} vivirá en ellos.»",
      canonNotes: [
        "Faykan Butler adopta el apellido Corrino en honor a la batalla y funda la dinastía del Emperador Padishah.",
        "{HOUSE} conserva {HOMEWORLD}, recibe feudos adicionales y un puesto preeminente en el naciente Landsraad y el comercio de especia.",
        "Los Agentes Campeones sobrevivientes pueden ascender a Roles oficiales de la Casa para futuras crónicas en el Imperio."
      ]
    },
    destruction: {
      id: "destruction",
      badge: "VERTIENTE B · DESTRUCCIÓN DE LA CASA",
      title: "Cenizas de {HOUSE} — El Canon de Dune Continúa Sin Ellos",
      summary:
        "La batalla de Corrin se cobra el precio supremo: {HOUSE} es destruida y borrada del Landsraad, pero el sacrificio no detiene el curso histórico: los hechos originales del canon de Dune siguen su marcha sin la Casa.",
      readAloud:
        "«Sobre la órbita incendiada de Corrin, la última fragata con el blasón de {HOUSE} se parte en silencio antes de que el resplandor de la Red Perturbadora consuma la red de Omnius Prime. En el corazón del combate, vuestros campeones ({CHAMPIONS}) sostuvieron la brecha lo justo para que la flota imperial asestara el golpe mortal… pero no quedó línea de mando ni escudo que salvara a {HOUSE} de la extinción. Cuando las cenizas se enfrían, la galaxia sigue girando como estaba escrito: Faykan Corrino se corona primer Emperador Padishah, las Grandes Casas se reparten los restos de {HOMEWORLD}, nace la Cofradía Espacial sobre la especia de Arrakis y la Hermandad Bene Gesserit teje su plan de diez mil años hacia un futuro llamado Muad'Dib. En los archivos imperiales nadie recordará ya el lema de {HOUSE}; solo el vacío sabe que la humanidad sobrevivió porque, una vez, una Casa entera ardió para abrir el camino.»",
      canonNotes: [
        "La historia original de Dune continúa intacta: Batalla de Corrin, nacimiento de Casa Corrino, Prohibición Butleriana, Mentats, Cofradía Espacial y Arrakis.",
        "Los territorios y dominios de {HOUSE} son absorbidos por el Trono Imperial y otras Casas Mayores del Landsraad.",
        "Final trágico fiel al espíritu de Frank Herbert: grandeza heroica y sacrificio anónimo frente a la rueda implacable de la historia."
      ]
    }
  }
};
