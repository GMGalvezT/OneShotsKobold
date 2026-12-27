/**
 * DUNE: AVENTURAS EN EL IMPERIO — ARCO II: LOS TRES FRENTES DEL IMPERIO (AÑOS 81–87)
 * Módulo escalable con los 3 capítulos jugables en cualquier orden,
 * sus mapas tácticos de conflicto 2d20, PNJs, escalado por orden temporal (lapso de 8 años: 80 -> 88)
 * y los 3 Activos Estratégicos (War Assets) desbloqueables para la Batalla Épica Final del Arco III.
 */

window.DUNE_ARC2_DATA = {
  timeline: [
    { id: "t-80", years: "Año 80", label: "Arco I: Funeral y Cuarto de Guerra", role: "arc1" },
    { id: "t-slot-1", years: "Años 81–82", label: "1.ª Misión del Arco II", role: "slot", slotIndex: 1 },
    { id: "t-slot-2", years: "Años 83–85", label: "2.ª Misión del Arco II", role: "slot", slotIndex: 2 },
    { id: "t-slot-3", years: "Años 86–87", label: "3.ª Misión del Arco II", role: "slot", slotIndex: 3 },
    { id: "t-88", years: "Año 88", label: "Arco III: Batalla Final (Corrin)", role: "arc3" }
  ],

  chapters: [
    /* ======================================================================
       CAPÍTULO II-A: ESPIONAJE EN IX — OJOS EN EL VACÍO
       ====================================================================== */
    {
      id: "mission-espionage",
      code: "ARCO II · ESPIONAJE",
      title: "Ojos en el Vacío",
      subtitle: "Infiltración en Ix (Alkalurops) · Descubrir el próximo movimiento de las Máquinas Pensantes",
      systemId: "ix",
      planetLabel: "Sistema Ix (Alkalurops)",
      conflictSystem: "Conflicto de Espionaje y Sabotaje Silencioso (pp. 177–179)",
      accent: "spice-blue",
      bannerImage: "assets/arc2-ix.jpg",
      premise:
        "En las profundidades subterráneas de Ix se fabrican los perturbadores Holtzman más avanzados contra las Máquinas Pensantes… pero también se ocultan líneas de prueba contaminadas. Siguiendo los rastros descubiertos tras el funeral en Corrino, los agentes de {HOUSE} descienden a las cavernas tecnócratas con una misión crítica: interceptar el nodo repetidor oculto y descifrar cuál será la próxima gran ofensiva de Omnius antes de que golpee el corazón del Imperio.",
      clockName: "Alerta de la Inquisición y Seguridad de Ix",
      clockStages: [
        "0 — Cobertura Limpia: Los agentes circulan por los niveles superiores como auditores o mercaderes autorizados.",
        "1–2 — Sospecha Tecnócrata: El Maestro Ingeniero Caelor Vern restringe los accesos a las cámaras de prueba.",
        "3 — Patrullas Butlerianas: La Inquisidora Severa Halen ordena registros aleatorios buscando herejía mecánica.",
        "4–5 — Protocolo de Purga: El enlace de {ENEMY} activa el borrado térmico del nodo repetidor; los agentes tienen 2 turnos para copiar la matriz.",
        "6 — CIERRE DE CAVERNAS: Alarma general en Alkalurops. Inquisidores y autómatas de limpieza sellan los ascensores; huida bajo fuego."
      ],
      orderScaling: {
        1: {
          years: "Años 81–82 (Inicio de la Ofensiva)",
          tag: "Ventaja de Sorpresa",
          effect:
            "Las Máquinas Pensantes aún no sospechan que {HOUSE} rastreó el nodo de Ix. La Seguridad de la Zona Oculta baja en −1 Calidad y los agentes obtienen +1 Impulso inicial."
        },
        2: {
          years: "Años 83–85 (Guerra de Desgaste)",
          tag: "Vigilancia Reforzada",
          effect:
            "Tras los primeros choques de la guerra, los inquisidores butlerianos ya auditan Ix. Todas las medidas de seguridad operan a su Calidad completa y {ENEMY} tiene informantes activos."
        },
        3: {
          years: "Años 86–87 (Vísperas del Asalto Final)",
          tag: "Cuenta Atrás Crítica",
          effect:
            "Omnius ya está reuniendo su flota para el golpe definitivo sobre Salusa Secundus y Corrin. El Reloj de Alerta empieza en 2/6, pero si triunfan, obtienen las coordenadas exactas de la flota completa de Omnius."
        }
      },
      warAsset: {
        id: "asset-omnius-matrix",
        name: "Matriz de Interceptación de Omnius",
        category: "Inteligencia Estratégica · Calidad 4",
        summary:
          "Revela el vector exacto del asalto final de las Máquinas Pensantes sobre Salusa Secundus y la concentración de Omnius Prime en Corrin.",
        arc3Effect:
          "En el Arco III: otorga Iniciativa Estratégica en el Consejo de Guerra Imperial, reduce en −1 la Dificultad de maniobras de emboscada/defensa y permite anticipar 1 golpe enemigo en la Batalla Final."
      },
      objectives: [
        {
          id: "a2-ix-obj1",
          type: "Principal",
          title: "Acceder a los talleres subterráneos sin detonar una purga",
          detail:
            "Superar el escrutinio de la Inquisidora Severa Halen y negociar o infiltrar el anillo técnico del Maestro Ingeniero Caelor Vern."
        },
        {
          id: "a2-ix-obj2",
          type: "Principal",
          title: "Extraer la Matriz de Transmisión del Nodo Corrompido",
          detail:
            "Localizar el repetidor oculto en el Sector Abisal, neutralizar al enlace de {ENEMY} y copiar el próximo movimiento estratégico de las Máquinas Pensantes."
        },
        {
          id: "a2-ix-obj3",
          type: "Bonus",
          title: "Asegurar los planos del Perturbador Holtzman de Caelor Vern",
          detail:
            "Evitar que la Inquisición ejecute a Vern o destruya sus prototipos; suma +1 Calidad extra al soporte técnico en el Arco III."
        }
      ],
      tacticalMap: {
        title: "CAVERNAS DE IX · MAPA DE ESPIONAJE Y SABOTAJE",
        zones: [
          {
            id: "ix-z1",
            name: "Anillo de Acceso y Aduana",
            shortName: "Aduana Orbital",
            kind: "Entrada / Social",
            x: 140,
            y: 150,
            security: 1,
            asset: "Registros Butlerianos (Calidad 1)",
            occupants: "Mercaderes, correos de {HOUSE}, escribas de Ix",
            clues: "Dif. 1 (Entender/Comunicar): Identificar qué cargamentos bajan sin inspección al Nivel Abisal mediante sellos de mantenimiento."
          },
          {
            id: "ix-z2",
            name: "Tribunal de la Inquisición Butleriana",
            shortName: "Tribunal Inquisición",
            kind: "Grupo Social / Peligro",
            x: 420,
            y: 90,
            security: 3,
            asset: "Celadores Armados (Calidad 3)",
            occupants: "Inquisidora Severa Halen y escolta fanática",
            clues: "Dif. 2 (Comunicar/Mover): Desviar las sospechas de la Inquisición hacia los contrabandistas de {ENEMY} o conseguir un salvoconducto temporal."
          },
          {
            id: "ix-z3",
            name: "Forjas de Perturbadores Holtzman",
            shortName: "Forjas Holtzman",
            kind: "Lugar Seguro",
            x: 420,
            y: 255,
            security: 2,
            asset: "Compuertas Blindadas + Técnicos (Calidad 2)",
            occupants: "Maestro Ingeniero Caelor Vern y aprendices",
            clues: "Dif. 2 (Entender — Criptografía/Tecnología): Vern confiesa que detectó un eco de radio autónomo robando telemetría desde el Pozo de Descarte."
          },
          {
            id: "ix-z4",
            name: "Enclave Encubierto de la Casa Rival",
            shortName: "Célula Rival",
            kind: "Lugar Seguro Hostil",
            x: 700,
            y: 150,
            security: 3,
            asset: "Trampas Ópticas + Espías de {ENEMY} (Calidad 3)",
            occupants: "Espectro-7 (enlace de {ENEMY}) y mercenarios",
            clues: "Dif. 2 (Mover/Entender): Contiene las llaves físicas del Nodo Repetidor y pruebas de que {ENEMY} vende rutas imperiales a cambio de inmunidad."
          },
          {
            id: "ix-z5",
            name: "Pozo Abisal — Nodo Repetidor de Omnius",
            shortName: "Nodo de Omnius",
            kind: "Objetivo Crítico",
            x: 700,
            y: 345,
            security: 3,
            asset: "Subrutinas Defensivas + Drones Silenciosos (Calidad 3)",
            occupants: "Repetidor bio-gel oculto y centinelas mecánicos",
            clues: "Dif. 3 (Entender + Verdad): Descifra la Matriz de Interceptación con el próximo movimiento de las Máquinas Pensantes (desbloquea el Activo del Arco III)."
          }
        ],
        links: [
          { from: "ix-z1", to: "ix-z2", label: "Inspección oficial", lx: 278, ly: 112 },
          { from: "ix-z1", to: "ix-z3", label: "Montacargas técnico", lx: 278, ly: 210 },
          { from: "ix-z2", to: "ix-z3", label: "Auditoría sorpresa", lx: 420, ly: 172 },
          { from: "ix-z3", to: "ix-z4", label: "Túnel de servicio", lx: 565, ly: 202 },
          { from: "ix-z3", to: "ix-z5", label: "Conducto de desechos", lx: 560, ly: 312 },
          { from: "ix-z4", to: "ix-z5", label: "Enlace cifrado", lx: 700, ly: 248 }
        ]
      },
      scenes: [
        {
          number: "Escena 1",
          title: "Descenso a la Garganta de Alkalurops",
          mode: "Infiltración y Cobertura",
          readAloud:
            "«El ascensor industrial desciende durante cuatro minutos hacia el vientre iluminado de Ix. Bajo vuestros pies, kilómetros de pasarelas de bronce y pozos de vapor ocultan el único lugar del Imperio capaz de fabricar armas capaces de freír el gel pensante de Omnius… y el primer lugar donde la Inquisición Butleriana busca traidores. Al abrirse las compuertas, dos celadores con antorchas de plasma revisan vuestros sellos de {HOUSE}.»",
          gmGuidance:
            "Presenta el contraste entre los tecnócratas nerviosos y el fanatismo butleriano. Si los jugadores prepararon un Activo en el Cuarto de Guerra («Identidades de Auditor Técnico»), reducen en −1 la Dificultad de entrada.",
          tests: [
            "Comunicar + Deber (Dif. 1): Superar la aduana sin que la Inquisidora Halen marque a la célula.",
            "Entender + Verdad (Dif. 2): Detectar que uno de los escribas de la aduana porta un anillo discreto vinculado a {ENEMY}."
          ],
          architectTip:
            "Desde {HOMEWORLD}, el Enviado o Maestro de Espías puede gastar 1 Impulso para enviar un despacho oficial que distraiga a la Inquisición durante 1 turno completo."
        },
        {
          number: "Escena 2",
          title: "El Pacto del Tecnócrata",
          mode: "Conflicto de Espionaje — Zonas de Ix",
          readAloud:
            "«En las Forjas Holtzman, el Maestro Ingeniero Caelor Vern ajusta manualmente una bobina de campo sin una sola pantalla digital a la vista. Cuando mencionáis la emboscada en el Corredor de Ceniza, sus dedos se detienen. “No son solo espías humanos”, susurra mirando los conductos de ventilación. “Algo en el Pozo Abisal está escuchando nuestras pruebas y respondiendo hacia el espacio profundo.”»",
          gmGuidance:
            "Corre la exploración por las zonas del mapa táctico de Ix. Los agentes pueden cooperar con Vern para bajar por los conductos de desechos o golpear primero la Célula de {ENEMY} para robar las llaves de descifrado.",
          tests: [
            "Comunicar + Justicia (Dif. 2): Convencer a Caelor Vern de entregar el plano de acceso al Pozo Abisal.",
            "Mover + Disciplina (Dif. 2 + Seguridad): Infiltrar la Célula Rival sin disparar la alarma."
          ],
          architectTip:
            "El Erudito o Consejero en el Cuarto de Guerra puede asistir remotamente mediante las claves de Lady Mirella Tavin (añade +1d20 a las pruebas de criptografía)."
        },
        {
          number: "Escena 3",
          title: "El Eco de Omnius en el Pozo Abisal",
          mode: "Clímax Técnico y Escaramuza Silenciosa",
          readAloud:
            "«Entre columnas oxidadas de maquinaria anterior a la Yihad palpita un prisma de gel azulado conectado a un emisor de taquiones ilegal: un nodo esclavo de Omnius alimentado por manos humanas. Espectro-7 ya prepara las cargas térmicas para evaporar el registro antes de que podáis leerlo, mientras dos drones araña se desprenden del techo sin emitir un solo sonido.»",
          gmGuidance:
            "Escena tensa con cuenta atrás (3 turnos antes de que el nodo se incinere o la Inquisición irrumpa). Un agente debe mantener a raya a Espectro-7 y los drones mientras otro extrae la matriz de datos en cilindros ópticos mecánicos (100% legales ante los Edictos Butlerianos).",
          tests: [
            "Entender + Verdad (Dif. 3, Tarea Extendida 4 pts): Copiar intacta la Matriz de Interceptación de Omnius antes del borrado.",
            "Combate + Justicia o Mover + Poder (Dif. 2): Neutralizar a Espectro-7 y desactivar los drones silenciosos con perturbadores de mano."
          ],
          architectTip:
            "Si los agentes capturan vivo a Espectro-7, descubren que {ENEMY} planea sabotear también los suministros en Bela Tegeuse o Richese (dando un Rasgo útil para la siguiente misión del Arco II)."
        },
        {
          number: "Escena 4",
          title: "Extracción antes de la Purga",
          mode: "Resolución y Recompensa del Arco III",
          readAloud:
            "«Con el cilindro óptico asegurado bajo la túnica y el nodo destruido en un destello Holtzman, emergéis a los muelles orbitales justo cuando las sirenas de la Inquisición cierran el nivel inferior. Al desplegar los datos ante los analistas de {HOUSE}, una verdad helada emerge de los números: las Máquinas Pensantes no están improvisando… están preparando el golpe definitivo sobre el corazón del Imperio.»",
          gmGuidance:
            "Otorga el Activo Estratégico «Matriz de Interceptación de Omnius (Calidad 4)» pulsando el botón de desbloqueo. Avanza la línea temporal de la guerra al siguiente tramo de años.",
          tests: [
            "Desenlace: Decidir si compartir los datos parcialmente con el Emperador (ganando prestigio) o guardar la ventaja táctica hasta el Arco III."
          ],
          architectTip:
            "Marca el capítulo como completado para desbloquear el Activo en la Bóveda del Arco III."
        }
      ],
      npcs: [
        {
          name: "Maestro Ingeniero Caelor Vern",
          role: "Tecnócrata de Ix — Aliado Pragmático",
          faction: "aliado",
          driveStatement: "«Sin ciencia valiente, la humanidad vencerá a las máquinas solo para morir en la ignorancia.»",
          drives: { Verdad: 8, Deber: 6, Poder: 6, Justicia: 5, Fe: 4 },
          skills: { Combate: 3, Comunicar: 5, Disciplina: 6, Mover: 4, Entender: 8 },
          focuses: "Tecnología Holtzman, Ingeniería, Diagnóstico",
          talent: "Perturbador Improvisado (puede fabricar una carga anti-máquina Calidad 2 en 1 turno).",
          secret: "Sabe que sus propios aprendices rozan la prohibición butleriana; ayudará a {HOUSE} si protegen sus talleres de Severa Halen."
        },
        {
          name: "Inquisidora Severa Halen",
          role: "Celadora de los Edictos Butlerianos — Obstáculo Implacable",
          faction: "imperial",
          driveStatement: "«Una sola chispa de mente artificial basta para condenar mil mundos.»",
          drives: { Fe: 9, Justicia: 7, Deber: 7, Poder: 5, Verdad: 5 },
          skills: { Combate: 6, Comunicar: 7, Disciplina: 8, Mover: 5, Entender: 6 },
          focuses: "Interrogatorio, Intimidación, Dogma Butleriano",
          talent: "Fuego Purificador (aumenta en +1 la Dificultad de cualquier engaño tecnológico en su zona).",
          secret: "Su hermano murió bajo el Azote de Omnius; si ve a los PJs destruir genuinamente un nodo mecánico, puede convertirse en aliada feroz."
        },
        {
          name: "Espectro-7 (Kallum Vex)",
          role: "Operador Encubierto de {ENEMY} — Adversario",
          faction: "enemigo",
          driveStatement: "«Quien sobrevive al apocalipsis no es el más devoto, sino el que vende al bando correcto.»",
          drives: { Poder: 8, Verdad: 6, Deber: 4, Justicia: 4, Fe: 3 },
          skills: { Combate: 6, Comunicar: 6, Disciplina: 6, Mover: 7, Entender: 7 },
          focuses: "Sabotaje, Sigilo, Contraseñas de Red",
          talent: "Protocolo Tierra Quemada (gasta 2 Amenaza para iniciar la autodestrucción de pruebas en su zona).",
          secret: "Recibía instrucciones directas del patriarca de {ENEMY} para mantener abierto el repetidor de Omnius hasta que cayera {HOUSE}."
        }
      ]
    },

    /* ======================================================================
       CAPÍTULO II-B: ASALTO EN BELA TEGEUSE — BOTÍN DE HIERRO Y NAVES
       ====================================================================== */
    {
      id: "mission-assault",
      code: "ARCO II · ASALTO",
      title: "Botín de Hierro y Naves",
      subtitle: "Asalto al Bastión Ferro-5 (Bela Tegeuse) · Capturar armamento pesado y fragatas",
      systemId: "bela-tegeuse",
      planetLabel: "Sistema Bela Tegeuse",
      conflictSystem: "Conflicto de Guerra y Escaramuza (pp. 180–183)",
      accent: "crimson",
      bannerImage: "assets/arc2-bela.jpg",
      premise:
        "En la órbita marcada por las cicatrices de Bela Tegeuse flota «Bastión Ferro-5», un antiguo depósito naval imperial capturado por neo-cymeks y fuerzas mecánicas. Dentro de sus hangares blindados aguardan tres fragatas de asalto intactas y arsenales pesados anti-máquinas que {HOUSE} necesita desesperadamente para llegar con fuerza propia a la batalla final de la guerra. Los agentes deben infiltrar el perímetro, quebrar la defensa cymek y sacar las naves antes de que llegue la flota mecánica de respuesta.",
      clockName: "Llegada de Refuerzos Mecánicos del Corredor",
      clockStages: [
        "0 — Aproximación Silenciosa: Las baterías orbitales barren sectores aleatorios; las lanzaderas tienen ventana libre.",
        "1–2 — Perímetro Alertado: Los sensores ópticos detectan anomalías; drones cazadores patrullan los muelles.",
        "3 — Contraataque Cymek: El Centurión Valkor-IX despliega unidades acorazadas para sellar las compuertas de los hangares.",
        "4–5 — Flotilla en Órbita Baja: Destructores autónomos entran en rango de tiro; las fragatas deben encender motores de inmediato.",
        "6 — BOMBARDEO ORBITAL: Las máquinas prefieren destruir Ferro-5 antes que cederlo. Extracción crítica bajo fuego pesado."
      ],
      orderScaling: {
        1: {
          years: "Años 81–82 (Golpe Temprano)",
          tag: "Depósito Poco Fortificado",
          effect:
            "Los neo-cymeks acaban de tomar Ferro-5 y aún no han reconectado todas las torretas. La Defensa de las Baterías baja en −1 Calidad y los sobrevivientes de Ginaz siguen luchando."
        },
        2: {
          years: "Años 83–85 (Asedio Consolidado)",
          tag: "Frente en Equilibrio",
          effect:
            "El depósito opera a plena capacidad hostil con patrullas cymek regulares y drones cazadores activos en los muelles."
        },
        3: {
          years: "Años 86–87 (Furia Final del Frente)",
          tag: "Fortaleza al Máximo",
          effect:
            "Ferro-5 está abarrotado de armamento de élite para la ofensiva final mecánica. El Reloj empieza en 2/6, pero el botín incluye munición pesada y perturbadores de última generación."
        }
      },
      warAsset: {
        id: "asset-assault-fleet",
        name: "Flotilla de Asalto y Arsenales Anti-Máquinas",
        category: "Fuerza Militar y Naval · Calidad 4",
        summary:
          "Tres fragatas de choque capturadas en Bastión Ferro-5, equipadas con baterías pesadas y cargas perturbadoras anti-cymek.",
        arc3Effect:
          "En el Arco III: añade un Activo de Guerra permanente de Calidad 4 a las fuerzas de {HOUSE}, otorga +1 Calidad a tropas de abordaje y permite romper el bloqueo orbital en la Batalla Final."
      },
      objectives: [
        {
          id: "a2-bt-obj1",
          type: "Principal",
          title: "Neutralizar las Baterías Perimetrales y asegurar los Muelles",
          detail:
            "Abrir paso a las tripulaciones de extracción desactivando el control de tiro de Ferro-5 y rescatando a los ingenieros imperiales cautivos."
        },
        {
          id: "a2-bt-obj2",
          type: "Principal",
          title: "Capturar el Arsenal Pesado y lanzar las Fragatas de Asalto",
          detail:
            "Tomar la Armería de Perturbadores, derrotar al Centurión Neo-Cymek Valkor-IX y sacar la flotilla fuera del pozo gravitatorio."
        },
        {
          id: "a2-bt-obj3",
          type: "Bonus",
          title: "Rescatar a la Capitana Rhysa Korr y su pelotón de Ginaz",
          detail:
            "Si sobreviven al asalto, se unen voluntariamente a la guardia naval de {HOUSE} como Activo «Abordadores de Ginaz (Calidad 3)»."
        }
      ],
      tacticalMap: {
        title: "BASTIÓN FERRO-5 (BELA TEGEUSE) · ZONAS DE ASALTO",
        zones: [
          {
            id: "bt-z1",
            name: "Cinturón de Escombros y Aproximación",
            shortName: "Cinturón Aprox.",
            kind: "Zona de Inserción",
            x: 135,
            y: 220,
            security: 1,
            asset: "Minas Gravitatorias (Calidad 1)",
            occupants: "Lanzaderas de {HOUSE}, restos de la batalla previa",
            clues: "Dif. 1 (Mover/Combate): Pilotaje rasante para atracar en la esclusa ciega sin activar las baterías."
          },
          {
            id: "bt-z2",
            name: "Torre de Baterías Perimetrales",
            shortName: "Baterías Orbitales",
            kind: "Fortificación",
            x: 380,
            y: 95,
            security: 3,
            asset: "Torretas Autónomas + Drones (Calidad 3)",
            occupants: "Enjambre de Drones Cazadores",
            clues: "Objetivo táctico: Destruir o cortar la energía aquí reduce en −2 la dificultad de despegue de las fragatas."
          },
          {
            id: "bt-z3",
            name: "Muelle de Fragatas Imperiales",
            shortName: "Muelle de Naves",
            kind: "Objetivo Primario",
            x: 420,
            y: 335,
            security: 2,
            asset: "Compuertas de Contención (Calidad 2)",
            occupants: "3 Fragatas capturadas + Capitana Rhysa Korr (cautiva)",
            clues: "Rescatar a Rhysa Korr permite preparar los motores de las 3 fragatas en la mitad de tiempo."
          },
          {
            id: "bt-z4",
            name: "Armería de Perturbadores Holtzman",
            shortName: "Armería Pesada",
            kind: "Objetivo Primario",
            x: 685,
            y: 295,
            security: 2,
            asset: "Bóveda Blindada (Calidad 2)",
            occupants: "Cajas de armamento anti-máquinas y escudos militares",
            clues: "Dif. 2 (Combate/Mover): Cargar los contenedores de armamento en los montacargas hacia el Muelle."
          },
          {
            id: "bt-z5",
            name: "Núcleo de Mando Cymek",
            shortName: "Núcleo Cymek",
            kind: "Bastión del Jefe",
            x: 685,
            y: 110,
            security: 3,
            asset: "Guardia Neo-Cymek Acorazada (Calidad 3)",
            occupants: "Centurión Neo-Cymek «Valkor-IX»",
            clues: "Desde aquí se controlan los cerrojos magnéticos de los muelles. Derrotar a Valkor-IX libera los anclajes."
          }
        ],
        links: [
          { from: "bt-z1", to: "bt-z2", label: "Casco exterior", lx: 250, ly: 145 },
          { from: "bt-z1", to: "bt-z3", label: "Esclusa de carga", lx: 268, ly: 292 },
          { from: "bt-z2", to: "bt-z5", label: "Galería de energía", lx: 535, ly: 100 },
          { from: "bt-z3", to: "bt-z4", label: "Riel de munición", lx: 555, ly: 325 },
          { from: "bt-z4", to: "bt-z5", label: "Pozo central", lx: 685, ly: 202 },
          { from: "bt-z2", to: "bt-z3", label: "Eje vertical", lx: 400, ly: 215 }
        ]
      },
      scenes: [
        {
          number: "Escena 1",
          title: "Inserción en el Casco Muerto",
          mode: "Aproximación Táctica",
          readAloud:
            "«Bastión Ferro-5 gira lentamente sobre la atmósfera rota de Bela Tegeuse, rodeado de esqueletos metálicos de cruceros destruidos. Vuestras lanzaderas se deslizan con los motores casi fríos entre placas de acero flotante. Por la radio de corto alcance llega un pulso morse humano débil desde el Muelle 3: sobrevivientes imperiales siguen atrincherados detrás de las fragatas.»",
          gmGuidance:
            "Los jugadores eligen el vector de entrada: sabotear primero las Baterías Perimetrales por el casco exterior o irrumpir directo en el Muelle de Naves para enlazar con Rhysa Korr.",
          tests: [
            "Mover + Deber (Dif. 2): Acoplar la lanzadera sin alertar al radar de los drones cazadores.",
            "Combate + Verdad (Dif. 1): Evaluar los patrones de patrulla mecánica y elegir la zona más vulnerable."
          ],
          architectTip:
            "Si el Señor de la Guerra o Cmdte. de Flota preparó la «Escuadra de Distracción de Garrick» en el Cuarto de Guerra, el Reloj de Refuerzos no sube durante toda la Escena 1."
        },
        {
          number: "Escena 2",
          title: "Sangre y Acero en los Muelles",
          mode: "Conflicto de Guerra / Escaramuza por Zonas",
          readAloud:
            "«Al abrirse las compuertas del hangar, el aire huele a ozono quemado y aceite frío. Tres fragatas imperiales duermen encadenadas a los brazos magnéticos, pero los pasillos superiores vibran con el paso pesado de caminantes mecánicos y enjambres de drones. Desde una barricada de contenedores, una oficial con insignia de Ginaz levanta su hoja vibratoria y os hace señas para flanquear la armería.»",
          gmGuidance:
            "Dirige el asalto usando las reglas de Guerra/Escaramuza (pp. 180–183): los agentes deben dividir esfuerzos entre asegurar la Armería Pesada, inutilizar las Baterías y proteger a los técnicos que cargan las fragatas.",
          tests: [
            "Combate + Justicia (Dif. 2): Destruir el enjambre de drones cazadores usando fuego concentrado o perturbadores.",
            "Entender + Deber (Dif. 2): Sobrecargar el generador de las Baterías Perimetrales."
          ],
          architectTip:
            "Un jugador Arquitecto en {HOMEWORLD} o en nave nodriza puede gastar 1 Impulso para mover dos unidades aliadas o coordinar fuego de supresión desde órbita exterior."
        },
        {
          number: "Escena 3",
          title: "El Centurión de Hierro (Valkor-IX)",
          mode: "Clímax de Combate y Liberación de Cerrojos",
          readAloud:
            "«Antes de que los cerrojos magnéticos liberen la última fragata, las puertas blindadas del Núcleo de Mando estallan hacia afuera. De entre el humo emerge una mole de tres metros de cerámica oscura y servomotores: el Centurión Neo-Cymek Valkor-IX, un cerebro humano preservado en fluido que renegó de su propia especie. Sus hojas térmicas giran con un rugido metálico: “Las Casas nobles morirán igual que sus ancestros.”»",
          gmGuidance:
            "Duelo/Escaramuza épica contra Valkor-IX (Tarea Extendida de Combate 8 pts para derribar su chasis acorazado, o 4 pts si usan armas perturbadoras recién tomadas de la Armería!). Mientras combaten, alguien debe accionar la palanca manual de los cerrojos magnéticos.",
          tests: [
            "Combate + Poder o Fe (Enfrentada vs. Combate 8 de Valkor-IX): Quebrar el blindaje del Neo-Cymek.",
            "Disciplina + Deber (Dif. 2): Mantener la consola de liberación abierta bajo fuego mientras despegan las fragatas."
          ],
          architectTip:
            "Las armas perturbadoras de la Armería reducen la Dificultad contra Valkor-IX en −1 y anulan su talento de blindaje."
        },
        {
          number: "Escena 4",
          title: "Despegue bajo Fuego",
          mode: "Extracción y Botín de Guerra",
          readAloud:
            "«Los brazos magnéticos ceden con un estruendo que sacude toda la estación. Las tres fragatas imperiales salen disparadas del hangar envueltas en nubes de chispas mientras Bastión Ferro-5 queda atrás bajo las salvas de la flota mecánica que llega demasiado tarde. En vuestras bodegas descansan baterías pesadas y perturbadores suficientes para cambiar una batalla entera.»",
          gmGuidance:
            "Entrega el Activo Estratégico «Flotilla de Asalto y Arsenales Anti-Máquinas (Calidad 4)». Si Rhysa Korr sobrevivió, suma también su unidad de veteranos de Ginaz.",
          tests: [
            "Mover + Deber (Dif. 1 si destruyeron Baterías / Dif. 3 si siguen activas): Escapar del pozo gravitatorio con las tres naves intactas."
          ],
          architectTip:
            "Desbloquea el Activo en la Bóveda del Arco III y avanza la línea temporal de los 8 años."
        }
      ],
      npcs: [
        {
          name: "Centurión Neo-Cymek «Valkor-IX»",
          role: "Comandante de Bastión Ferro-5 — Jefe Enemigo",
          faction: "enemigo",
          driveStatement: "«La carne se pudre y duda; el metal obedece y conquista.»",
          drives: { Poder: 9, Deber: 7, Verdad: 5, Justicia: 4, Fe: 3 },
          skills: { Combate: 8, Comunicar: 4, Disciplina: 8, Mover: 6, Entender: 6 },
          focuses: "Asalto Pesado, Abordaje, Intimidación",
          talent: "Chasis Acorazado (requiere +1 éxito adicional para infligirle derrota salvo con armas perturbadoras Holtzman).",
          secret: "Antiguo mercenario humano que vendió su cuerpo a los Titanes; su núcleo alberga registros parciales de la emboscada al anterior Regente."
        },
        {
          name: "Capitana Rhysa Korr",
          role: "Oficial de Abordaje de Ginaz — Aliada Rescatable",
          faction: "aliado",
          driveStatement: "«Mientras quede una hoja en pie y una nave con aire, no rendimos el frente.»",
          drives: { Deber: 8, Justicia: 7, Fe: 6, Poder: 5, Verdad: 5 },
          skills: { Combate: 8, Comunicar: 5, Disciplina: 7, Mover: 7, Entender: 5 },
          focuses: "Abordaje, Espada Corta, Mando Táctico",
          talent: "Punta de Lanza (otorga +1d20 a cualquier Agente que combata en su misma zona).",
          secret: "Conoce personalmente al Comandante Garrick Solen; si {HOUSE} la rescata, jurará servicio para la Batalla Final del Arco III."
        },
        {
          name: "Enjambre de Drones Cazadores",
          role: "Fuerza Autónoma de Seguridad — Unidad Hostil",
          faction: "enemigo",
          driveStatement: "«Protocolo de contención: eliminar toda firma biológica no sincronizada.»",
          drives: { Deber: 7, Poder: 6, Verdad: 4, Justicia: 3, Fe: 3 },
          skills: { Combate: 6, Comunicar: 3, Disciplina: 6, Mover: 7, Entender: 5 },
          focuses: "Persecución, Fuego de Supresión",
          talent: "Enjambre Coordinado (gasta 1 Amenaza para atacar dos objetivos en la misma zona).",
          secret: "Si se corta el repetidor de la Torre de Baterías, su Calidad se reduce a la mitad inmediatamente."
        }
      ]
    },

    /* ======================================================================
       CAPÍTULO II-C: ALIANZAS Y MAPAS EN RICHESE — RUTAS SIN ABISMO
       ====================================================================== */
    {
      id: "mission-alliances",
      code: "ARCO II · ALIANZAS Y RUTAS",
      title: "Rutas sin Abismo",
      subtitle: "Consorcio de Richese (Eridani A) · Alianzas imperiales y mapas para brincos seguros",
      systemId: "richese",
      planetLabel: "Sistema Richese (Eridani A)",
      conflictSystem: "Conflicto de Intriga Política y Contra-Sabotaje (pp. 184–186)",
      accent: "brass",
      bannerImage: "assets/arc2-richese.jpg",
      premise:
        "En el año 80+ A.G., plegar el espacio sigue siendo letal: una de cada diez naves desaparece en la nada y las rutas antiguas son terreno de emboscadas. En el Sistema Richese se celebran las deliberaciones del Consorcio de Forjas y los pioneros cartográficos que poseen las nuevas cartas de salto verificado. Los agentes de {HOUSE} deben consolidar una coalición política sólida, desbaratar los sobornos de {ENEMY} y Casa Krell, y asegurar los mapas estelares para que la flota aliada salte sin pérdidas hacia la batalla final.",
      clockName: "Influencia de la Casa Rival en el Consorcio",
      clockStages: [
        "0 — Mesa Abierta: El Arconte Balthazar Richese escucha con respeto a la delegación de {HOUSE}.",
        "1–2 — Susurros de Krell: El Barón Malen Krell siembra dudas sobre la solvencia militar de {HOUSE} tras la muerte del anterior Regente.",
        "3 — Presión Comercial: Dos casas menores amenazan con retirar su apoyo al pacto si no reciben garantías inmediatas.",
        "4–5 — Atentado Silencioso: Casa Krell intenta secuestrar al Maestro Cartógrafo Orlo Fen para monopolizar las cartas de salto.",
        "6 — PACTO ROTO: El Consorcio firma exclusividad con {ENEMY}. Los agentes deben arrebatar las copias cartográficas en una acción desesperada."
      ],
      orderScaling: {
        1: {
          years: "Años 81–82 (Diplomacia Temprana)",
          tag: "Consorcio Receptivo",
          effect:
            "Asegurar primero los mapas estelares beneficia toda la campaña: una vez ganado este capítulo, los viajes del resto del Arco II pierden toda complicación de salto espacial (+1 Impulso al iniciar las siguientes misiones)."
        },
        2: {
          years: "Años 83–85 (Puja en Plena Guerra)",
          tag: "Competencia Feroz",
          effect:
            "{ENEMY} y Casa Krell ya han comprado favores dentro del Consorcio. Las tiradas de Intriga contra la facción de Krell tienen +1 Dificultad hasta exponer sus sobornos."
        },
        3: {
          years: "Años 86–87 (Alianza de Última Hora)",
          tag: "Decisión de Todo o Nada",
          effect:
            "El Emperador convoca la gran movilización final. El Reloj empieza en 2/6, pero si {HOUSE} ya venció en Ix o Bela Tegeuse, puede usar esos triunfos como Activos de Prestigio (Calidad 3) en la negociación."
        }
      },
      warAsset: {
        id: "asset-safe-charts",
        name: "Pacto del Consorcio y Cartas de Salto Seguro",
        category: "Alianzas y Navegación · Calidad 4",
        summary:
          "Coalición formal con Richese (y enlaces de Rossak/Ginaz) más cartas estelares verificadas para saltos espaciales sin riesgo.",
        arc3Effect:
          "En el Arco III: elimina por completo el riesgo de pérdida de naves en el salto masivo hacia Corrin, suma aliados al flanco de {HOUSE} y otorga +2 Impulso al comenzar la Batalla Final."
      },
      objectives: [
        {
          id: "a2-rc-obj1",
          type: "Principal",
          title: "Ganar el voto del Arconte Balthazar Richese y la Coalición",
          detail:
            "Superar las maniobras del Barón Malen Krell (Casa Krell / {ENEMY}) en el Foro del Consorcio y sellar el tratado de suministro y apoyo mutuo."
        },
        {
          id: "a2-rc-obj2",
          type: "Principal",
          title: "Proteger al Maestro Cartógrafo Orlo Fen y obtener los Mapas Seguros",
          detail:
            "Desbaratar el intento de sabotaje/secuestro contra el archivo cartográfico y asegurar las cartas verificadas de plegamiento sin riesgo."
        },
        {
          id: "a2-rc-obj3",
          type: "Bonus",
          title: "Exponer públicamente la deuda sucia de Casa Krell",
          detail:
            "Humillar diplomáticamente a la Casa Menor vasalla de {ENEMY} ante el Consorcio, privando a {ENEMY} de sus rutas clandestinas antes del Arco III."
        }
      ],
      tacticalMap: {
        title: "FORO DE RICHESE (ERIDANI A) · ZONAS DE INTRIGA",
        zones: [
          {
            id: "rc-z1",
            name: "Foro del Consorcio de Forjas",
            shortName: "Foro del Consorcio",
            kind: "Grupo Social Central",
            x: 420,
            y: 195,
            security: 1,
            asset: "Protocolo del Consorcio (Calidad 1)",
            occupants: "Arconte Balthazar Richese, delegados de Casas aliadas",
            clues: "Dif. 1 (Comunicar): Identificar qué Casas menores dudan solo por miedo a perder sus transportes en saltos fallidos."
          },
          {
            id: "rc-z2",
            name: "Pabellón de los Cartógrafos Pioneros",
            shortName: "Pabellón Cartógrafos",
            kind: "Lugar Seguro / Clave",
            x: 150,
            y: 120,
            security: 2,
            asset: "Guardia de Navegación (Calidad 2)",
            occupants: "Maestro Cartógrafo Orlo Fen y calculadores humanos",
            clues: "Dif. 2 (Entender/Comunicar): Orlo Fen completó las cartas sin riesgo usando cálculos de especia y lentes de Richese, pero teme un atentado."
          },
          {
            id: "rc-z3",
            name: "Salón Privado de Casa Krell",
            shortName: "Salón Casa Krell",
            kind: "Zona Hostil (Intriga)",
            x: 695,
            y: 120,
            security: 3,
            asset: "Espías y Sobornadores de Krell (Calidad 3)",
            occupants: "Barón Malen Krell y mensajeros de {ENEMY}",
            clues: "Dif. 2 (Mover/Entender): Contratos falsificados que prueban que Krell alteró antiguas cartas estelares (incluyendo la ruta del Regente difunto)."
          },
          {
            id: "rc-z4",
            name: "Galería de Enlaces (Rossak y Ginaz)",
            shortName: "Enlaces Rossak/Ginaz",
            kind: "Grupo Social Aliado",
            x: 150,
            y: 335,
            security: 1,
            asset: "Vínculos de la Hermana Olenna y Ginaz (Calidad 2)",
            occupants: "Representantes de Rossak y mercenarios de Ginaz",
            clues: "Dif. 1 (Comunicar): Si ayudaron a Olenna o Garrick en Cap. 1, ofrecen su respaldo público inmediato ante el Arconte."
          },
          {
            id: "rc-z5",
            name: "Archivo Cartográfico Sellado",
            shortName: "Archivo Sellado",
            kind: "Lugar Seguro Crítico",
            x: 695,
            y: 335,
            security: 3,
            asset: "Bóveda Óptica + Cerrajería de Richese (Calidad 3)",
            occupants: "Placas originales de las Cartas de Salto Seguro",
            clues: "Escenario del intento de robo/sabotaje en la Escena 3. Defender o recuperar las placas aquí sella el triunfo."
          }
        ],
        links: [
          { from: "rc-z1", to: "rc-z2", label: "Audiencia técnica", lx: 280, ly: 148 },
          { from: "rc-z1", to: "rc-z3", label: "Puja diplomática", lx: 560, ly: 148 },
          { from: "rc-z1", to: "rc-z4", label: "Votos de aliados", lx: 280, ly: 278 },
          { from: "rc-z1", to: "rc-z5", label: "Acceso del Arconte", lx: 560, ly: 278 },
          { from: "rc-z2", to: "rc-z4", label: "Ruta de escolta", lx: 150, ly: 228 },
          { from: "rc-z3", to: "rc-z5", label: "Soborno al guardia", lx: 695, ly: 228 }
        ]
      },
      scenes: [
        {
          number: "Escena 1",
          title: "La Mesa de los Lentes Dorados",
          mode: "Apertura de Intriga Política",
          readAloud:
            "«Bajo los astrolabios gigantes de bronce del Foro de Richese, decenas de estandartes nobles cuelgan inmóviles. El Arconte Balthazar Richese recibe vuestras credenciales con cortesía glacial mientras, al otro lado del salón, el Barón Malen Krell alza su copa con una sonrisa calculada. “Los saltos seguros valen más que una flota entera”, anuncia el Arconte. “Demostradme por qué {HOUSE} merece guiar el camino hacia Corrin.”»",
          gmGuidance:
            "Establece el tablero de Intriga (pp. 184–186). Cada facción tiene una Disposición y un Deseo. Los agentes deben tejer alianzas en la Galería de Rossak/Ginaz y ganarse la confianza del Maestro Cartógrafo Orlo Fen.",
          tests: [
            "Comunicar + Deber (Dif. 2): Presentar una propuesta formal sólida usando el Dominio de la Casa o el Sello del Regente.",
            "Entender + Verdad (Dif. 1): Leer las microexpresiones del Arconte para descubrir que desconfía en secreto de Casa Krell."
          ],
          architectTip:
            "El Enviado o Tesorero en el Cuarto de Guerra puede autorizar un Activo «Cartas de Crédito de {HOUSE} (Calidad 2)» o usar un Rasgo de la Casa (gastando 1 Impulso) para reducir la Dificultad diplomática."
        },
        {
          number: "Escena 2",
          title: "El Precio de las Estrellas",
          mode: "Conflicto de Intriga y Contraespionaje",
          readAloud:
            "«En el Pabellón de los Cartógrafos, el anciano Orlo Fen despliega láminas de cristal grabadas con trayectorias de plegamiento tan finas como telarañas. “Hasta hoy, una de cada diez naves se perdía en el vacío”, murmura con las manos manchadas de polvo de especia. “Con estas cartas, ninguna flota imperial volverá a desaparecer. Por eso los enviados de Krell me han ofrecido oro primero… y silencio después.”»",
          gmGuidance:
            "Mientras negocian con el Arconte, los agentes descubren que Malen Krell ha sobornado a un guardia del Archivo Sellado para sustituir las placas seguras por coordenadas manipuladas (el mismo truco usado contra el anterior Regente).",
          tests: [
            "Comunicar + Justicia (Enfrentada vs. Comunicar 7 de Malen Krell): Desmontar las calumnias de Krell ante el Foro.",
            "Mover + Verdad (Dif. 2): Obtener los recibos de soborno en el Salón Privado de Casa Krell."
          ],
          architectTip:
            "Si ya completaron el Cap. 1 con pruebas contra Soren Kaelis, pueden usar «Pruebas del Cartógrafo Traidor» como Activo demoledor contra Malen Krell en Intriga."
        },
        {
          number: "Escena 3",
          title: "Sabotaje en el Archivo Sellado",
          mode: "Clímax de Contra-Sabotaje / Duelo Social o Físico",
          readAloud:
            "«Cuando la votación del Consorcio está a punto de cerrarse, las luces ámbar del Archivo Sellado parpadean. Dos sicarios contratados por Casa Krell acaban de reducir al centinela de la bóveda para incendiar las láminas maestras y secuestrar a Orlo Fen, mientras arriba en el Foro el Barón Krell exige suspender la sesión alegando “incompetencia de seguridad”.»",
          gmGuidance:
            "Divide la tensión en dos planos simultáneos: los agentes en el Archivo impiden el robo y salvan a Orlo Fen (Escaramuza/Sigilo), mientras los agentes/Arquitectos en el Foro presentan las pruebas ante Balthazar Richese para expulsar a Malen Krell en desgracia pública.",
          tests: [
            "Combate o Mover + Justicia (Dif. 2): Interceptar a los sicarios en el Archivo Sellado sin dañar las láminas de cristal.",
            "Comunicar + Poder (Dif. 2, Enfrentada vs. Disciplina 7 de Krell): Exponer al Barón ante el Consorcio y sellar la alianza."
          ],
          architectTip:
            "Una victoria limpia aquí sella no solo las cartas, sino también un voto aliado adicional en el Landsraad para el Arco III."
        },
        {
          number: "Escena 4",
          title: "El Juramento de las Rutas Seguras",
          mode: "Firma del Pacto y Recompensa del Arco III",
          readAloud:
            "«El Arconte Balthazar Richese estampa la lámpara dorada de su Casa junto al blasón de {HOUSE}. Orlo Fen entrega en vuestras manos el estuche blindado con las Cartas de Salto Seguro. Por primera vez en ochenta años de guerra, vuestras naves podrán cruzar la oscuridad hacia el enemigo con certeza absoluta.»",
          gmGuidance:
            "Desbloquea el Activo Estratégico «Pacto del Consorcio y Cartas de Salto Seguro (Calidad 4)». Si este fue el 3.º capítulo del Arco II, el calendario alcanza el Año 87–88 y el Emperador convoca la movilización final del Arco III.",
          tests: [
            "Cierre: Registrar el tratado y verificar qué Activos Estratégicos ya posee la Casa en la Bóveda del Arco III."
          ],
          architectTip:
            "Si ya tienen los 3 Activos Estratégicos (Ix, Bela Tegeuse y Richese), ¡la Casa entra al Arco III y a la Batalla Épica Final del Año 88 en máxima potencia!"
        }
      ],
      npcs: [
        {
          name: "Arconte Balthazar Richese",
          role: "Señor del Consorcio de Forjas — Líder a Persuadir",
          faction: "neutral",
          driveStatement: "«La precisión sobrevive al fanatismo; solo invertimos en Casas que entregan resultados.»",
          drives: { Poder: 8, Deber: 7, Verdad: 7, Justicia: 5, Fe: 4 },
          skills: { Combate: 3, Comunicar: 8, Disciplina: 7, Mover: 4, Entender: 8 },
          focuses: "Negociación, Comercio, Logística Imperial",
          talent: "Ojo del Tasador (detecta inmediatamente promesas vacías; recompensa pruebas tangibles con −1 Dif.).",
          secret: "Teme que Ix monopolice el favor del Emperador; respaldará con entusiasmo a {HOUSE} si reconoce el valor estratégico de Richese."
        },
        {
          name: "Maestro Cartógrafo Orlo Fen",
          role: "Pionero de las Rutas de Plegamiento — Aliado Clave",
          faction: "aliado",
          driveStatement: "«Cada línea correcta en el mapa salva mil almas del abismo entre estrellas.»",
          drives: { Verdad: 9, Justicia: 7, Deber: 6, Fe: 5, Poder: 3 },
          skills: { Combate: 2, Comunicar: 5, Disciplina: 7, Mover: 4, Entender: 9 },
          focuses: "Astrografía, Cálculo de Salto, Cifrado Óptico",
          talent: "Mente Estelar (reduce a cero el riesgo de extravío en cualquier salto que planifique).",
          secret: "Descubrió vestigios del mismo desvío de 0.4 grados usado contra el Regente difunto y sabe que fue firmado con sellos de Casa Krell."
        },
        {
          name: "Barón Malen Krell",
          role: "Vasallo de {ENEMY} — Antagonista Político",
          faction: "enemigo",
          driveStatement: "«En el Landsraad no gana el más noble, sino quien compra la última firma.»",
          drives: { Poder: 8, Verdad: 6, Deber: 5, Justicia: 3, Fe: 3 },
          skills: { Combate: 4, Comunicar: 7, Disciplina: 7, Mover: 5, Entender: 6 },
          focuses: "Soborno, Insinuación, Sabotaje Comercial",
          talent: "Bolsa Envenenada (puede gastar 2 Amenaza para empeorar la Disposición de un delegado neutral en un paso).",
          secret: "Su Casa Menor está endeudada hasta el cuello con {ENEMY}; si pierde el contrato de Richese, su linaje queda arruinado."
        }
      ]
    }
  ]
};
