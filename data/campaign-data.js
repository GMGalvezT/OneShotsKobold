/**
 * DUNE: AVENTURAS EN EL IMPERIO — CAMPAÑA YIHAD BUTLERIANA (80 A.G.)
 * Modelo de datos escalable: diseñado para agregar fácilmente nuevos capítulos,
 * sistemas estelares, conflictos de espionaje, PNJs y los Arcos II y III.
 */

window.DUNE_CAMPAIGN_DATA = {
  meta: {
    title: "CENIZAS DEL CORREDOR IMPERIAL",
    subtitle: "Campaña de Dune: Aventuras en el Imperio · Era de la Yihad Butleriana (80 A.G.)",
    era: "80 A.G. — Guerra contra las Máquinas Pensantes",
    system: "Sistema 2d20 (Modiphius)",
    defaultHouse: {
      name: "Casa Vaelor",
      houseType: "Casa Mayor",
      regentHeir: "Lord Valerius",
      motto: "«La mente humana no se doblega ante el hierro»",
      banner: {
        primaryColor: "#7a231d",
        secondaryColor: "#c99b49",
        layout: "vertical",
        crest: "astrolabe",
        crestLabel: "Astrolabio y Lanza"
      },
      homeworld: {
        name: "Kaitain Menor (Borde Interior)",
        climate: "Templado y ventoso, mesetas de basalto y puertos orbitales",
        habitation: "Ciudades-fortaleza orbitales y bastiones mineros",
        crimeAndLaw: "Ley marcial estricta durante la Yihad; contrabando vigilado",
        peopleMood: "Disciplinados y temerosos del regreso de las Máquinas Pensantes",
        wealthUse: "Invertida en flota de transporte, cifrado y defensas planetarias"
      },
      domains: {
        primary: {
          area: "Espionaje",
          category: "Pericia",
          detail: "Contraespionaje, cifrado humano y cartografía de rutas seguras"
        },
        secondary1: {
          area: "Militar",
          category: "Maquinaria",
          detail: "Fragatas rápidas y logística naval de apoyo al Emperador"
        },
        secondary2: {
          area: "Político",
          category: "Trabajadores",
          detail: "Diplomáticos, correos de guerra y enlaces del Landsraad"
        }
      },
      traits: [
        "Espionaje (Rasgo de Dominio Primario)",
        "Leal al Trono (Rasgo de Reputación)",
        "Vigilantes en la Sombra"
      ],
      enemies: [
        {
          id: "enemy-1",
          name: "Casa Drazin",
          type: "Casa Mayor",
          hatred: "Desprecio (Loathing)",
          reason: "Competencia",
          notes: "Rival directa por los contratos de logística naval del Emperador. Infiltró a Soren Kaelis para provocar la muerte del anterior Regente."
        },
        {
          id: "enemy-2",
          name: "Casa Krell",
          type: "Casa Menor",
          hatred: "Rival",
          reason: "Deuda",
          notes: "Casa Menor vasalla de Casa Drazin; provee mensajeros ciegos, sellos falsificados y puertos clandestinos cerca de Richese."
        }
      ]
    }
  },

  houseCatalog: {
    houseTypes: [
      { value: "Casa Naciente", threatPerPlayer: 0, domainsRule: "1 dominio secundario · 0 enemigos iniciales" },
      { value: "Casa Menor", threatPerPlayer: 1, domainsRule: "1 primario + 1 secundario · 1 Casa Menor enemiga" },
      { value: "Casa Mayor", threatPerPlayer: 2, domainsRule: "1 primario + 2 secundarios · 1 Casa Mayor + 1 Casa Menor enemigas" },
      { value: "Gran Casa", threatPerPlayer: 3, domainsRule: "2 primarios + 3 secundarios · 1 Gran Casa o 2 Mayores enemigas" }
    ],
    domainAreas: [
      "Artístico", "Espionaje", "Agrícola", "Industrial",
      "Kanly", "Militar", "Político", "Religioso", "Ciencia"
    ],
    domainCategories: [
      "Maquinaria", "Producto", "Pericia", "Trabajadores", "Conocimiento"
    ],
    hatredLevels: [
      "Desagrado (Dislike — +1 Dif.)",
      "Rival",
      "Desprecio (Loathing)",
      "Kanly (Vendetta Total)"
    ],
    enemyReasons: [
      "Competencia", "Afrenta", "Deuda", "Rencilla Antigua",
      "Moralidad", "Servidumbre", "Lazos Familiares", "Robo", "Celos", "Sin Motivo"
    ],
    crestOptions: [
      { value: "astrolabe", label: "Astrolabio Imperial" },
      { value: "hawk", label: "Halcón de Guerra" },
      { value: "lance", label: "Lanza Cruzada" },
      { value: "crown", label: "Corona de Basalto" },
      { value: "scales", label: "Balanza del Landsraad" },
      { value: "eye", label: "Ojo Vigilante" }
    ]
  },

  // 15 Roles oficiales/ampliados de la Casa (cada Jugador asume 1 Rol como Arquitecto y dirige 3 Agentes propios)
  defaultHouseRoles: [
    {
      id: "role-ruler",
      roleName: "Regente / Gobernante (Ruler)",
      shortRole: "Regente",
      rights: "Máxima autoridad y voto en el Landsraad. En el Cap. 1 el anterior Regente acaba de morir en la emboscada.",
      occupancy: "npc",
      playerName: "",
      characterName: "Lord Valerius (Nuevo Regente)",
      traits: "Heredero Reciente, Presionado por Corrino",
      agents: []
    },
    {
      id: "role-consort",
      roleName: "Consorte (Consort)",
      shortRole: "Consorte",
      rights: "Habla en nombre del Regente en la corte y ejerce influencia directa tras el trono.",
      occupancy: "vacant",
      playerName: "",
      characterName: "",
      traits: "",
      agents: []
    },
    {
      id: "role-heir",
      roleName: "Heredero (Heir)",
      shortRole: "Heredero",
      rights: "Sucesor designado de la Casa. Blanco prioritario de asesinos e intrigas sucesorias.",
      occupancy: "vacant",
      playerName: "",
      characterName: "",
      traits: "Vacante tras la ascensión de Lord Valerius",
      agents: []
    },
    {
      id: "role-advisor",
      roleName: "Consejero (Advisor)",
      shortRole: "Consejero",
      rights: "Experto en corte, estrategia o cálculo humano (Mentat incipiente) que aconseja al Regente.",
      occupancy: "npc",
      playerName: "",
      characterName: "Lady Mirella Tavin",
      traits: "Mentat Incipiente, Maestra de Cifrado",
      agents: []
    },
    {
      id: "role-physician",
      roleName: "Médico Jefe (Chief Physician)",
      shortRole: "Médico Jefe",
      rights: "Dirige el cuerpo médico, protege contra venenos y bio-plagas de las máquinas y realiza autopsias.",
      occupancy: "vacant",
      playerName: "",
      characterName: "",
      traits: "",
      agents: []
    },
    {
      id: "role-councilor",
      roleName: "Concejal / Administrador (Councilor)",
      shortRole: "Concejal",
      rights: "Conecta al Regente con vasallos y población; supervisa la estabilidad interna del feudo.",
      occupancy: "vacant",
      playerName: "",
      characterName: "",
      traits: "",
      agents: []
    },
    {
      id: "role-envoy",
      roleName: "Enviado / Diplomático (Envoy)",
      shortRole: "Enviado",
      rights: "Gestiona la política exterior con el Emperador, Landsraad, Casas rivales y Escuelas.",
      occupancy: "player",
      playerName: "Jugador 1",
      characterName: "Lady/Lord Enviado",
      traits: "Diplomático Imperial, Lectura de Corte",
      agents: [
        { id: "ag-envoy-1", catalogId: "ag-06", name: "Kaelen Vos", specialty: "Diplomacia y Rumores", assignedSystem: "corrino", assignedZone: "zona-corte" },
        { id: "ag-envoy-2", catalogId: "ag-07", name: "Sera Nadir", specialty: "Protocolo y Correo Imperial", assignedSystem: "corrino", assignedZone: "zona-cripta" },
        { id: "ag-envoy-3", catalogId: "ag-08", name: "Tarek Lin", specialty: "Lectura Política y Alianzas", assignedSystem: "rossak", assignedZone: "zona-claustro" }
      ]
    },
    {
      id: "role-marshal",
      roleName: "Mariscal (Marshal)",
      shortRole: "Mariscal",
      rights: "Hace cumplir la ley de la Casa, vigila los bajos fondos y frena el contrabando y sabotaje interno.",
      occupancy: "vacant",
      playerName: "",
      characterName: "",
      traits: "",
      agents: []
    },
    {
      id: "role-scholar",
      roleName: "Erudito / Sabio (Scholar)",
      shortRole: "Erudito",
      rights: "Lidera la investigación lícita, contramedidas Holtzman y auditoría de tecnología bajo los Edictos Butlerianos.",
      occupancy: "vacant",
      playerName: "",
      characterName: "",
      traits: "",
      agents: []
    },
    {
      id: "role-spymaster",
      roleName: "Maestro de Espías (Spymaster)",
      shortRole: "Maestro Espías",
      rights: "Coordina espías, informantes y contraespionaje dentro y fuera del planeta natal.",
      occupancy: "player",
      playerName: "Jugador 2",
      characterName: "Maestro de Sombras",
      traits: "Red de Informantes, Mente Fría",
      agents: [
        { id: "ag-spy-1", catalogId: "ag-01", name: "Vex Arlan", specialty: "Infiltración y Cerrajería", assignedSystem: "corrino", assignedZone: "zona-archivos" },
        { id: "ag-spy-2", catalogId: "ag-02", name: "Nyx Corvo", specialty: "Falsificación y Disfraz", assignedSystem: "corrino", assignedZone: "zona-corte" },
        { id: "ag-spy-3", catalogId: "ag-03", name: "Orin Dael", specialty: "Vigilancia y Contraespionaje", assignedSystem: "ix", assignedZone: "zona-claustro" }
      ]
    },
    {
      id: "role-assassins",
      roleName: "Maestro de Asesinos (Master of Assassins)",
      shortRole: "M. Asesinos",
      rights: "Opera ejecuciones silenciosas bajo Kanly y neutraliza amenazas letales antes de que alcancen al Regente.",
      occupancy: "vacant",
      playerName: "",
      characterName: "",
      traits: "",
      agents: []
    },
    {
      id: "role-swordmaster",
      roleName: "Maestro de Espadas (Swordmaster)",
      shortRole: "M. Espadas",
      rights: "Guardaespaldas principal, instructor marcial y experto en duelos y abordaje contra cymeks.",
      occupancy: "npc",
      playerName: "",
      characterName: "Comandante Garrick Solen",
      traits: "Veterano de Ginaz, Honor Inquebrantable",
      agents: []
    },
    {
      id: "role-treasurer",
      roleName: "Tesorero (Treasurer)",
      shortRole: "Tesorero",
      rights: "Controla finanzas, suministros, auditorías de corrupción y contratos bélicos de la Casa.",
      occupancy: "vacant",
      playerName: "",
      characterName: "",
      traits: "",
      agents: []
    },
    {
      id: "role-warmaster",
      roleName: "Señor de la Guerra (Warmaster)",
      shortRole: "Sr. Guerra",
      rights: "General supremo de las fuerzas de la Casa; planifica ofensivas y defensa planetaria.",
      occupancy: "player",
      playerName: "Jugador 3",
      characterName: "Comandante Estratega",
      traits: "Táctica de Flota, Veterano de Asedio",
      agents: [
        { id: "ag-war-1", catalogId: "ag-11", name: "Dax Korran", specialty: "Asalto y Escolta Pesada", assignedSystem: "corrino", assignedZone: "zona-guardia" },
        { id: "ag-war-2", catalogId: "ag-12", name: "Mira Sael", specialty: "Reconocimiento Táctico", assignedSystem: "bela-tegeuse", assignedZone: "zona-cripta" },
        { id: "ag-war-3", catalogId: "ag-26", name: "Bram Torg", specialty: "Demoliciones y Perturbadores", assignedSystem: "ginaz", assignedZone: "zona-guardia" }
      ]
    },
    {
      id: "role-fleet",
      roleName: "Comandante de Flota (Fleet Commander)",
      shortRole: "Cmdte. Flota",
      rights: "Supervisa naves de guerra, rutas de plegamiento y seguridad de convoyes en los frentes de 80 A.G.",
      occupancy: "vacant",
      playerName: "",
      characterName: "",
      traits: "",
      agents: []
    }
  ],

  arcs: [
    {
      id: "arc-1",
      number: "ARCO I",
      title: "¿Quiénes somos en esta guerra?",
      status: "active",
      summary:
        "Año 80 A.G. Tras la emboscada al anterior Regente y el funeral del ataúd vacío en Corrino (Cap. 1), los jugadores regresan al Cuarto de Guerra de {HOMEWORLD} (Cap. 2) para repartir a sus Agentes entre los 3 objetivos planetarios que definirán el Arco II. El Arco I cierra al sellar las órdenes de despliegue.",
      chapters: [
        {
          id: "cap-1",
          code: "CAP. 1",
          title: "El Ataúd Vacío",
          status: "available",
          recommendedOrder: "Inicio del Arco I",
          systemId: "corrino",
          conflictType: "Conflicto de Espionaje",
          summary:
            "Funeral simbólico del anterior Regente en el Sistema Corrino. Identificar a los aliados de {HEIR}, desenmascarar a Soren Kaelis ({ENEMY}) y ganar el favor del nuevo Regente."
        },
        {
          id: "cap-2",
          code: "CAP. 2",
          title: "El Cuarto de Guerra",
          status: "available",
          recommendedOrder: "Cierre del Arco I",
          systemId: "corrino",
          conflictType: "Estrategia Arquitecto y Despliegue",
          summary:
            "Consejo de guerra en el planeta natal de {HOUSE} ({HOMEWORLD}). Los jugadores reparten a sus Agentes en 3 objetivos planetarios distintos y fijan el orden de las misiones del Arco II."
        }
      ]
    },
    {
      id: "arc-2",
      number: "ARCO II",
      title: "Los Tres Frentes del Imperio",
      status: "upcoming",
      summary:
        "Cada uno de los 3 objetivos decididos en el Cuarto de Guerra se convierte en una misión de campo jugable en el orden elegido por los jugadores: Espionaje (Ix), Asalto a Base (Bela Tegeuse) y Alianzas y Mapas Estelares Seguros (Richese).",
      chapters: [
        {
          id: "a2-m1",
          code: "ARCO II · OBJ. 1",
          title: "Ojos en el Vacío (Espionaje)",
          status: "planned",
          recommendedOrder: "Orden elegido en el Cuarto de Guerra",
          systemId: "ix",
          conflictType: "Espionaje / Inteligencia",
          summary:
            "Infiltración en Ix (Alkalurops) para interceptar transmisiones y descubrir cuál será el próximo movimiento ofensivo de las Máquinas Pensantes."
        },
        {
          id: "a2-m2",
          code: "ARCO II · OBJ. 2",
          title: "Botín de Hierro y Naves (Asalto)",
          status: "planned",
          recommendedOrder: "Orden elegido en el Cuarto de Guerra",
          systemId: "bela-tegeuse",
          conflictType: "Asalto / Guerra",
          summary:
            "Asalto táctico a una base fortificada en Bela Tegeuse para capturar armamento pesado anti-máquinas, escudos Holtzman y fragatas operativas."
        },
        {
          id: "a2-m3",
          code: "ARCO II · OBJ. 3",
          title: "Rutas sin Abismo (Alianzas y Cartografía)",
          status: "planned",
          recommendedOrder: "Orden elegido en el Cuarto de Guerra",
          systemId: "richese",
          conflictType: "Intriga / Diplomacia / Navegación",
          summary:
            "Consolidación de alianzas en Richese (Eridani A) y obtención de mapas estelares verificados para ejecutar brincos espaciales seguros sin riesgo."
        }
      ]
    },
    {
      id: "arc-3",
      number: "ARCO III",
      title: "El Juicio de Corrino",
      status: "locked",
      summary:
        "Desenlace de la campaña: la ofensiva decisiva contra la célula de Máquinas Pensantes, el ajuste de cuentas definitivo con {ENEMY} y el lugar final de {HOUSE} junto al Trono Imperial.",
      chapters: []
    }
  ],

  galaxyState: {
    year: "80 A.G.",
    headline: "El Cerco de Hierro sobre el Corazón del Imperio",
    overview:
      "Ochenta años después del inicio de la nueva era imperial, la guerra contra las Máquinas Pensantes ha entrado en su fase más despiadada. El Emperador en el Sistema Corrino coordina a las Grandes Casas en una coalición tensa donde el fanatismo butleriano, el terror a los enjambres autónomos y la ambición política se entrelazan. Los saltos espaciales aún son traicioneros, las comunicaciones dependen de correos humanos y un solo mapa de ruta filtrado puede borrar a toda una línea de sangre en el vacío.",
    factions: [
      {
        name: "El Trono Imperial (Casa Corrino)",
        stance: "Aliado Supremo — Exige resultados",
        detail:
          "Comanda el esfuerzo bélico desde Salusa Secundus y Corrin. Premia con feudos y asientos de guerra a las Casas que sangren con eficacia; castiga la debilidad con irrelevancia."
      },
      {
        name: "Las Máquinas Pensantes (Red de Omnius y Cymeks)",
        stance: "Enemigo Existencial",
        detail:
          "Operan en incursiones quirúrgicas sobre líneas de suministro, ataques de drones cazadores y armas biológicas. Aprovechan traidores humanos corrompidos por ambición o desesperación."
      },
      {
        name: "Casa Drazin (Casa Mayor Rival)",
        stance: "Enemigo Político Encubierto",
        detail:
          "Rival directo de la Casa de los jugadores por el control de los contratos de logística naval y el favor del Estado Mayor Imperial. Juega sucio bajo la máscara del decoro."
      },
      {
        name: "Escuelas Primigenias (Rossak, Ginaz, Primeros Mentats)",
        stance: "Potencias Pragmáticas",
        detail:
          "Sin máquinas pensantes que calculen por la humanidad, los especialistas humanos valen más que cruceros enteros. Cada Casa compite por su consejo y lealtad."
      }
    ]
  },

  starSystems: [
    {
      id: "corrino",
      name: "Sistema Corrino",
      subtitle: "Salusa Secundus / Corrin — Trono Imperial",
      role: "Centro Político y Cuartel General de la Coalición",
      threatLevel: "Estable / Bajo Espionaje",
      threatCode: "hub",
      x: 450,
      y: 260,
      radius: 26,
      controllingForce: "Emperador y Estado Mayor del Landsraad",
      warStatus:
        "Fortaleza política y militar del Imperio. Aquí se celebran las honras fúnebres del anterior Regente y se reparten los mandatos de guerra para los cinco frentes circundantes.",
      machineActivity:
        "Baja presencia física, pero infiltración constante de agentes humanos sobornados, interceptación de correos y atentados contra dignatarios en las rutas de aproximación.",
      strategicValue:
        "Sede del Capítulo 1 («El Ataúd Vacío»). Controlar la narrativa aquí define cuántos recursos bélicos recibe la Casa.",
      hooks: [
        "Funeral simbólico del anterior Regente en el Salón de los Cenotafios.",
        "Auditorio del Legado Varro Corrino para asignar sectores de mando.",
        "Corredor de Ceniza: punto exacto en la órbita exterior donde la nave del Regente fue emboscada."
      ]
    },
    {
      id: "rossak",
      name: "Sistema Rossak",
      subtitle: "Selvas Tóxicas y Hermandad de Hechiceras",
      role: "Frente Biológico e Inteligencia Psíquica",
      threatLevel: "Alto — Guerra Biológica",
      threatCode: "high",
      x: 205,
      y: 125,
      radius: 17,
      controllingForce: "Hechiceras de Rossak y Guarnición Imperial",
      warStatus:
        "Las selvas venenosas de Rossak producen antídotos cruciales contra las plagas sintéticas de las máquinas. Los enjambres intentan incinerar los laboratorios botánicos desde órbita.",
      machineActivity:
        "Sondas diseminadoras de cepas modificadas del Azote y cazadores silenciosos en la atmósfera superior.",
      strategicValue:
        "Fuente de inteligencia sobre linajes, venenos y redes de traidores. La Hermana Olenna (presente en el Cap. 1) es el puente directo a este sistema.",
      hooks: [
        "Escolta de cultivos de antídotos hacia los mundos del núcleo.",
        "Desenmascarar una filtración dentro de los puestos de escucha de Rossak."
      ]
    },
    {
      id: "bela-tegeuse",
      name: "Sistema Bela Tegeuse",
      subtitle: "Frente de Asedio y Bastión de Cymeks",
      arc2Objective: "OBJ. ARCO II · ASALTO (ARMAS Y NAVES)",
      role: "Frente Militar de Choque",
      threatLevel: "Crítico — Combate Activo",
      threatCode: "critical",
      x: 695,
      y: 120,
      radius: 19,
      controllingForce: "En disputa — Tropas Imperiales vs. Neo-Cymeks",
      warStatus:
        "El frente más sangriento del sector. Aquí se filtraron las coordenadas del salto del anterior Regente; fuerzas de choque cymek presionan el corredor para abrir brecha hacia Corrino.",
      machineActivity:
        "Flotillas de ataque autónomas, cymeks acorazados y balizas de interferencia gravitatoria.",
      strategicValue:
        "Llave del flanco noreste. Si cae Bela Tegeuse, los convoyes hacia Corrino quedan expuestos.",
      hooks: [
        "Recuperar la caja negra óptica de la fragata destruida del difunto Regente.",
        "Romper el bloqueo cymek en la órbita de la quinta luna."
      ]
    },
    {
      id: "ginaz",
      name: "Sistema Ginaz",
      subtitle: "Archipiélagos de los Maestros de Espada",
      role: "Frente Naval y Doctrina de Combate",
      threatLevel: "Moderado — Sabotaje",
      threatCode: "medium",
      x: 165,
      y: 345,
      radius: 17,
      controllingForce: "Orden de Mercenarios y Maestros de Ginaz",
      warStatus:
        "Cuna de las unidades de abordaje que destruyen nodos mecánicos cuerpo a cuerpo donde las armas energéticas fallan. Astilleros orbitales en máxima producción.",
      machineActivity:
        "Minas ocultas en rutas de entrenamiento y saboteadores humanos infiltrados en los diques secos.",
      strategicValue:
        "Provee élite marcial y oficiales de asalto. El Comandante Garrick Solen conserva contactos directos aquí.",
      hooks: [
        "Negociar el despliegue de compañías de abordaje para la Casa de los jugadores.",
        "Cazar a la célula que sabotea los generadores de escudos de la flota."
      ]
    },
    {
      id: "ix",
      name: "Sistema Ix (Alkalurops)",
      subtitle: "Cavernas Industriales y Tecnología de Borde",
      arc2Objective: "OBJ. ARCO II · ESPIONAJE (MÁQUINAS)",
      role: "Frente Tecnológico y Contraespionaje",
      threatLevel: "Alto — Infiltración Silenciosa",
      threatCode: "high",
      x: 735,
      y: 340,
      radius: 18,
      controllingForce: "Tecnócratas de Ix bajo vigilancia Imperial",
      warStatus:
        "Sus manufacturas subterráneas diseñan perturbadores Holtzman contra máquinas pensantes, pero la sospecha de herejía butleriana mantiene a Ix al borde de una purga.",
      machineActivity:
        "Subrutinas parásitas ocultas en maquinaria vieja y agentes dobles que trafican prototipos.",
      strategicValue:
        "Contramedidas anti-máquina indispensables para ganar la guerra, pero políticamente explosivas.",
      hooks: [
        "Auditar un cargamento de perturbadores Holtzman antes de que el Emperador confisque la fábrica.",
        "Seguir el rastro de pagos cifrados entre Casa Drazin y un ingeniero renegado."
      ]
    },
    {
      id: "richese",
      name: "Sistema Richese (Eridani A)",
      subtitle: "Mundos-Forja y Rutas de Suministro",
      arc2Objective: "OBJ. ARCO II · ALIANZAS Y RUTAS SEGURAS",
      role: "Frente Logístico y Cartografía Estelar",
      threatLevel: "Moderado — Emboscadas en Ruta",
      threatCode: "medium",
      x: 455,
      y: 445,
      radius: 17,
      controllingForce: "Consorcio de Forjas de Richese y Casas Aliadas",
      warStatus:
        "Fabrica lentes ópticos, cronómetros mecánicos libres de IA y cascos de transporte pesado. Compite ferozmente con Ix por el favor imperial.",
      machineActivity:
        "Incursiones piratas teledirigidas contra transportes de especia y suministros navales.",
      strategicValue:
        "De sus archivos cartográficos salió el registro de vuelo que alguien alteró para tender la emboscada al anterior Regente.",
      hooks: [
        "Cotejar los manifiestos de navegación originales en los archivos sellados de Richese.",
        "Proteger un convoy de espejos de puntería para la flota de Corrino."
      ]
    }
  ],

  starRoutes: [
    { from: "corrino", to: "rossak", label: "Corredor de Esporas", status: "contested" },
    { from: "corrino", to: "bela-tegeuse", label: "Corredor de Ceniza (Emboscada)", status: "ambush" },
    { from: "corrino", to: "ginaz", label: "Ruta de las Hojas", status: "secure" },
    { from: "corrino", to: "ix", label: "Paso de Alkalurops", status: "contested" },
    { from: "corrino", to: "richese", label: "Vía de la Forja", status: "secure" },
    { from: "rossak", to: "ginaz", label: "Salto Periférico Oeste", status: "secondary" },
    { from: "bela-tegeuse", to: "ix", label: "Línea del Frente Este", status: "critical" },
    { from: "ix", to: "richese", label: "Corredor Mercantil", status: "secondary" }
  ],

  chapter1: {
    id: "cap-1",
    title: "Capítulo 1: El Ataúd Vacío",
    subtitle: "Funeral Simbólico del Regente · Primer Conflicto de Espionaje",
    location: "Salón de los Cenotafios — Enclave de la Casa en el Sistema Corrino",
    premise:
      "La fragata diplomática «Lanza de Salusa», donde viajaba el anterior Regente hacia una cumbre táctica en el frente de Bela Tegeuse, saltó directamente a una trampa quirúrgica de las Máquinas Pensantes. No hubo supervivientes ni restos que recuperar. Hoy, ante enviados imperiales, casas rivales y vasallos inquietos, la Casa celebra un funeral simbólico alrededor de un ataúd vacío de basalto negro cubierto únicamente con el blasón familiar.",
    objectives: [
      {
        id: "obj-allies",
        type: "Principal",
        title: "Identificar a los aliados reales del nuevo heredero",
        detail:
          "Confirmar qué figuras del funeral respaldan sinceramente a {HEIR} ({HOUSE}) frente a la presión del Landsraad: Lady Mirella Tavin (Inteligencia), Comandante Garrick Solen (Flota/Guardia) y —si se negocia su precio— la Hermana Olenna de Rossak."
      },
      {
        id: "obj-spy",
        type: "Principal",
        title: "Descubrir al espía que reveló la ruta del Regente anterior",
        detail:
          "Desenmascarar a Soren Kaelis (Agregado de Logística Naval), agente encubierto de {ENEMY}, y obtener al menos dos pruebas sólidas (código de manifiesto, sello alterado o contacto en la cripta) antes de que destruya el rastro."
      },
      {
        id: "obj-bonus",
        type: "Bonus",
        title: "Ganar el favor de {HEIR} para los movimientos de guerra",
        detail:
          "Resolver el espionaje sin provocar un escándalo público frente al Legado Varro Corrino y presentar una coalición sólida al nuevo Regente. Recompensa: Activo «Sello de Mando del Regente (Calidad 2)» y prioridad táctica al elegir el siguiente capítulo/sistema."
      }
    ],
    scenes: [
      {
        id: "esc-1",
        number: "Escena 1",
        title: "El Blasón sobre el Basalto Vacío",
        mode: "Arquitecto + Agentes en Posición",
        readAloud:
          "«El incienso de especia quemada apenas disimula el olor a ozono frío de los escudos de contención del Salón de los Cenotafios. En el centro de la nave de piedra oscura descansa un féretro sellado de basalto negro. Todos en esta sala saben que está vacío: de la Lanza de Salusa no quedó ni ceniza en el Corredor de Ceniza. Solo el estandarte de {HOUSE} cubre la piedra muda. Junto al catafalco, {HEIR} mantiene el rostro inmóvil como una máscara mortuoria mientras el Legado de Corrino observa quién tiembla… y quién sonríe demasiado pronto.»",
        gmGuidance:
          "Establece el tono claustrofóbico y solemne de Dune. Pide al jugador en rol de Arquitecto que describa brevemente su lugar en la ceremonia y cómo da la señal silenciosa a sus 3 Agentes para desplegarse por el recinto.",
        tests: [
          "Entender + Verdad (Dif. 1): Notar que los guardias de honor llevan brazaletes de la Flota de Ginaz y miran con recelo a los escribas de logística.",
          "Comunicar + Deber (Dif. 2): Sondear la reacción del Legado Varro Corrino durante el responso para medir cuánta paciencia le queda al Emperador."
        ],
        architectTip:
          "El Arquitecto puede gastar 1 Impulso o usar un Activo de protocolo para introducir a un Agente directamente en una Zona Adyacente sin tirada inicial."
      },
      {
        id: "esc-2",
        number: "Escena 2",
        title: "El Tablero de Sombras (Conflicto de Espionaje)",
        mode: "Conflicto de Espionaje por Zonas",
        readAloud:
          "«Al concluir la letanía de los caídos contra las máquinas, la multitud se fragmenta en círculos precisos como engranajes de un reloj mecánico prohibido. Vasallos, escribas, oficiales veteranos y la delegación de {ENEMY} se repliegan hacia las galerías, las criptas y los salones privados. Alguien bajo este techo vendió la ruta de salto de vuestro Regente. Tenéis hasta el Brindis del Réquiem antes de que los archivos del funeral se sellen para siempre.»",
        gmGuidance:
          "Abre la pestaña «Conflicto de Espionaje» y corre el escenario como un conflicto estructurado por Zonas (Grupos Sociales, Lugares Seguros y el Evento temporal). Recuerda a los jugadores que pueden alternar entre dar órdenes como Arquitecto (moviendo activos/informantes) y actuar en primera línea con sus 3 Agentes.",
        tests: [
          "Mover + Disciplina o Entender (Mover Sutil/Audaz): Infiltrar un Agente o Informante en zonas con Seguridad activa (Dif. base +1 por cada medida de seguridad).",
          "Entender + Verdad (Recabar Información): Extraer pistas de una zona donde ya exista un Agente, Informante o Dispositivo de Vigilancia.",
          "Comunicar + Poder o Justicia: Crear un Activo intangible («Sospecha Sembrada», «Favor de Veterano») o neutralizar a un informante rival."
        ],
        architectTip:
          "Si los jugadores generan Complicaciones o fallan movimientos audaces, sube +1 el Reloj de Sospecha del Espía. En Sospecha 4+, Soren Kaelis activa su plan de fuga o intenta incriminar a Lady Mirella Tavin."
      },
      {
        id: "esc-3",
        number: "Escena 3",
        title: "El Brindis del Réquiem (Evento Temporal)",
        mode: "Ventana de Oportunidad — 3 Turnos",
        readAloud:
          "«Las campanas de bronce marcan el cierre de la vigilia. Se abren las puertas de la Galería del Velo para el Brindis del Réquiem: el único momento en que todas las facciones, el nuevo heredero {HEIR}, el Legado Imperial y la Duquesa Veyra Drazin comparten copa y silencio. En un rincón junto a los cilindros de registros navales, un mensajero entrega un estuche lacrado a Soren Kaelis.»",
        gmGuidance:
          "El Evento conecta temporalmente zonas que antes estaban separadas. Es la oportunidad de oro para interceptar el último intercambio del espía, confrontar a la Duquesa Drazin con sutileza, o susurrar al oído de {HEIR} quiénes son sus verdaderos leales.",
        tests: [
          "Mover + Justicia (Dif. 2, Enfrentada vs. Entender de Soren): Interceptar el cilindro de cifrado sin que el salón note violencia.",
          "Comunicar + Deber (Dif. 2): Presentar a {HEIR} la lista verificada de aliados (Mirella, Garrick y/o Olenna) ganando +2 Favor del Regente."
        ],
        architectTip:
          "Una acusación ruidosa sin pruebas sólidas frente al Legado Imperial cuesta -2 de Favor del Regente y da a Casa Drazin un Activo político contra la Casa de los PJs."
      },
      {
        id: "esc-4",
        number: "Escena 4",
        title: "Veredicto en la Cámara de Guerra",
        mode: "Resolución y Despliegue Estratégico",
        readAloud:
          "«Cuando el último invitado abandona el Salón de los Cenotafios, el ataúd vacío es descendido a la bóveda. {HEIR} despliega el mapa estelar del Sector Corrino sobre la mesa de piedra. Cinco sistemas arden alrededor del Trono. “Mi predecesor murió porque creyó que el único enemigo estaba en el vacío”, dice con voz baja. “Decidme ahora dónde colocamos nuestras hojas.”»",
        gmGuidance:
          "Resuelve el destino de Soren Kaelis (ejecución discreta, interrogatorio para revelar vínculos de Casa Drazin en Ix/Bela Tegeuse, o conversión en agente doble). Otorga recompensas según el Favor del Regente y deja que los jugadores posicionen a sus 3 Agentes en el Mapa Galáctico para elegir qué capítulo jugarán a continuación.",
        tests: [
          "Decisión estratégica: ¿Interrogar a Soren Kaelis (revela pista hacia Ix y Bela Tegeuse) o usarlo para filtrar una ruta falsa a Casa Drazin?"
        ],
        architectTip:
          "Si el Favor del Regente alcanzó 4 o 5, entrega el Activo permanente «Sello de Mando del Regente (Calidad 2)» y reduce en -1 la Dificultad del primer despliegue de Agentes del siguiente capítulo."
      }
    ],
    rewards: {
      successSpy: "Prueba irrefutable contra la red de Casa Drazin (sin romper la Gran Convención si se maneja en secreto) + pista directa hacia los frentes de Bela Tegeuse e Ix.",
      successAllies: "Coalición interna asegurada: Lady Mirella Tavin (Activo de Inteligencia Calidad 2) y Comandante Garrick Solen (Activo Militar/Escolta Calidad 2) disponibles para el Arquitecto.",
      bonusFavor: "Favor del Regente ≥ 4: Activo de Campaña «Sello de Mando del Regente (Calidad 2)» + autoridad para elegir libremente el orden de los frentes en el Arco I con +2 Impulso inicial en la próxima sesión."
    }
  },

  chapter2: {
    id: "cap-2",
    title: "Capítulo 2: El Cuarto de Guerra",
    subtitle: "Cierre del Arco I · Consejo Estratégico en {HOMEWORLD} y Reparto de Agentes",
    location: "Cuarto de Guerra de la Ciudadela de {HOUSE} — {HOMEWORLD}",
    premise:
      "Tras el funeral del ataúd vacío en Corrino, los señores y oficiales de {HOUSE} regresan a su planeta natal, {HOMEWORLD}. Con la confirmación de que la guerra contra las Máquinas Pensantes entra en una fase decisiva —y que {ENEMY} conspira entre bastidores—, el Consejo se reúne alrededor de la mesa estelar del Cuarto de Guerra. Hay tres objetivos críticos en tres planetas distintos del sector; los jugadores deben usar sus Roles de la Casa (Modo Arquitecto) para preparar activos y repartir a sus Agentes entre los tres frentes. Cada objetivo se convertirá en una misión completa del Arco II, y con la orden de despliegue concluye el Arco I.",
    objectives: [
      {
        id: "c2-obj-brief",
        type: "Principal",
        title: "Consolidar la situación tras el funeral",
        detail:
          "Evaluar frente a {HEIR} los resultados del Capítulo 1 (aliados asegurados, estado de Soren Kaelis y el Sello de Mando del Regente) antes de comprometer los recursos de {HOUSE}."
      },
      {
        id: "c2-obj-prep",
        type: "Principal",
        title: "Preparar Activos desde los Roles de la Casa (Modo Arquitecto)",
        detail:
          "Cada jugador realiza al menos 1 acción de Arquitecto desde su Rol (Maestro de Espías, Enviado, Señor de la Guerra, Tesorero, Erudito, etc.) para dotar a las células de campo con inteligencia, equipo o salvoconductos."
      },
      {
        id: "c2-obj-deploy",
        type: "Principal",
        title: "Repartir a los Agentes en los 3 Objetivos y sellar el orden del Arco II",
        detail:
          "Asignar a los Agentes de cada jugador entre Espionaje (Ix), Asalto a Base (Bela Tegeuse) y Alianzas/Mapas Seguros (Richese), y fijar qué misión se jugará primero en el Arco II."
      }
    ],
    warRoomMissions: [
      {
        id: "mission-espionage",
        code: "OBJETIVO I · ARCO II",
        shortTitle: "Espionaje · Ix",
        title: "Siguiente Movimiento de las Máquinas Pensantes",
        systemId: "ix",
        planetLabel: "Sistema Ix (Alkalurops)",
        missionType: "Espionaje e Inteligencia",
        accent: "spice-blue",
        goal:
          "Infiltrarse en las cavernas técnicas de Ix para interceptar un repetidor de señales corrompido y descifrar qué sistema del Sector Corrino será el próximo blanco de las Máquinas Pensantes.",
        threatProfile:
          "Vigilancia tecnócrata estricta, subrutinas latentes de Omnius, agentes encubiertos de {ENEMY} y riesgo de delación ante los inquisidores butlerianos.",
        idealAgents: "Espías, infiltradores, criptógrafos, observadores, agentes de Maestro de Espías o Erudito.",
        architectPrep:
          "Entender + Verdad o Comunicar + Poder (Dif. 2): Crear Activo «Identidades de Auditor Técnico (Calidad 2)» o «Claves de Frecuencia de Mirella (Calidad 2)» para el inicio de esta misión.",
        successReward:
          "Conocer con antelación el objetivo y vector exacto del próximo ataque mecánico (−1 Dificultad en las defensas del Arco III y ventaja táctica ante el Emperador).",
        failureRisk:
          "Las Máquinas Pensantes golpean por sorpresa un mundo aliado y {ENEMY} aprovecha el caos para acusar a {HOUSE} de negligencia."
      },
      {
        id: "mission-assault",
        code: "OBJETIVO II · ARCO II",
        shortTitle: "Asalto · Bela Tegeuse",
        title: "Asalto a Base: Armamento y Naves",
        systemId: "bela-tegeuse",
        planetLabel: "Sistema Bela Tegeuse",
        missionType: "Asalto Táctico / Guerra",
        accent: "crimson",
        goal:
          "Ejecutar un golpe quirúrgico sobre el depósito orbital «Bastión Ferro-5» en disputa contra neo-cymeks para capturar fragatas operativas, baterías pesadas y perturbadores anti-máquinas.",
        threatProfile:
          "Defensas perimetrales autónomas, patrullas de neo-cymeks acorazados y ventana corta antes de que lleguen refuerzos mecánicos desde el Corredor de Ceniza.",
        idealAgents: "Veteranos de abordaje, zapadores, escoltas, asesinos tácticos, agentes de Señor de la Guerra, Maestro de Espadas o Cmdte. de Flota.",
        architectPrep:
          "Combate + Deber o Entender + Poder (Dif. 2): Crear Activo «Lanzadera de Abordaje Furtiva (Calidad 2)» o «Escuadra de Distracción de Garrick (Calidad 2)».",
        successReward:
          "La Casa incorpora una flotilla ligera y arsenales pesados anti-máquinas (+2 Calidad en conflictos de Guerra del Arco II/III y prestigio militar inmediato).",
        failureRisk:
          "La Casa entra al tramo final con escasez de naves propias y queda dependiente de contratos humillantes con otras Casas Mayores."
      },
      {
        id: "mission-alliances",
        code: "OBJETIVO III · ARCO II",
        shortTitle: "Alianzas · Richese",
        title: "Consolidación de Alianzas y Mapas Estelares Seguros",
        systemId: "richese",
        planetLabel: "Sistema Richese (Eridani A)",
        missionType: "Intriga, Alianzas y Cartografía",
        accent: "brass",
        goal:
          "Asegurar el respaldo político del Consorcio de Forjas de Richese (y enlaces de Rossak/Ginaz) y recuperar las cartas estelares verificadas que permitan brincos espaciales seguros sin riesgo de perder naves ni caer en emboscadas.",
        threatProfile:
          "Juegos de corte implacables, sabotaje diplomático de {ENEMY} y Casa Krell, y cartógrafos corrompidos que venden coordenadas falsas.",
        idealAgents: "Cortesanos, diplomáticos, navegantes, negociadores, agentes de Enviado, Consejero, Tesorero o Consorte.",
        architectPrep:
          "Comunicar + Deber o Justicia (Dif. 2): Crear Activo «Cartas de Crédito de la Casa (Calidad 2)» o «Salvoconducto del Sello del Regente (Calidad 2)».",
        successReward:
          "Alianza formal sellada + «Cartas de Salto Seguro (Calidad 3)»: elimina la penalización de pérdida de naves en saltos largos y bloquea futuras emboscadas en ruta.",
        failureRisk:
          "Los saltos de la Casa siguen siendo erráticos (riesgo de 1 entre 10 de extravío o emboscada) y {ENEMY} aísla diplomáticamente a {HOUSE}."
      }
    ],
    scenes: [
      {
        id: "c2-esc-1",
        number: "Escena 1",
        title: "Regreso a {HOMEWORLD} — El Silencio de la Ciudadela",
        mode: "Transición y Balance del Capítulo 1",
        readAloud:
          "«Los propulsores de vuestra lanzadera se apagan bajo el cielo de {HOMEWORLD}. Por primera vez desde el funeral del ataúd vacío, las puertas blindadas del Cuarto de Guerra de {HOUSE} se cierran detrás de vosotros dejando fuera a los curiosos del Landsraad. Sobre el monolito central de basalto, tres proyectores ópticos mecánicos —libres de toda mente pensante— encienden tres esferas ámbar que flotan sobre el Sector Corrino: Ix, Bela Tegeuse y Richese. {HEIR} apoya ambas manos sobre la piedra fría: “En Corrino sobrevivimos al luto. Aquí decidimos cómo ganamos la guerra.”»",
        gmGuidance:
          "Abre revisando el balance real del Capítulo 1 (ver panel de Ventajas Heredadas arriba). Si obtuvieron el Favor de {HEIR} ≥ 4, el nuevo Regente coloca el Sello de Mando sobre la mesa y otorga plena autoridad estratégica a los jugadores. Lady Mirella Tavin presenta los informes interceptados y el Comandante Garrick Solen expone el estado crítico de la flota.",
        tests: [
          "Entender + Deber (Dif. 1): Sintetizar las pistas recuperadas del espía Soren Kaelis y detectar cómo los tres planetas se conectan entre sí.",
          "Comunicar + Justicia (Dif. 2): Convencer al consejo menor de la Casa de mantener en secreto absoluto los tres despliegues para evitar nuevas filtraciones."
        ],
        architectTip:
          "Pide a cada jugador que describa su asiento y autoridad en el Cuarto de Guerra según su Rol de la Casa (Enviado, Maestro de Espías, Señor de la Guerra, etc.)."
      },
      {
        id: "c2-esc-2",
        number: "Escena 2",
        title: "Los Tres Frentes sobre la Mesa Estelar",
        mode: "Modo Arquitecto — Preparación de Activos",
        readAloud:
          "«Tres expedientes sellados descansan frente a vuestros asientos. El primero huele a ozono y tinta de Ix: sin saber dónde golpearán las Máquinas Pensantes, cada movimiento imperial será ciego. El segundo lleva una placa de acero chamuscado de Bela Tegeuse: nuestras reservas de naves y armamento pesado están al límite tras la emboscada. El tercero contiene una carta estelar incompleta de Richese: sin alianzas firmes y mapas verificados para brincos seguros, enviar tropas al vacío equivale a arrojarlas a la nada.»",
        gmGuidance:
          "Presenta los 3 Objetivos del Arco II usando el Tablero de Reparto interactivo. Antes de asignar a los agentes, permite que cada jugador haga 1 tirada de preparación en Modo Arquitecto (ver cuadro de «Preparación Arquitecto» en cada objetivo) para fabricar un Activo que sus agentes llevarán al campo en el Arco II.",
        tests: [
          "Objetivo I (Ix — Espionaje): Entender + Verdad (Dif. 2) para generar identidades de cobertura o descifrar frecuencias.",
          "Objetivo II (Bela Tegeuse — Asalto): Combate + Deber (Dif. 2) para asegurar lanzaderas de abordaje o planos de la base.",
          "Objetivo III (Richese — Alianzas/Mapas): Comunicar + Deber (Dif. 2) para preparar cartas de crédito, dotes comerciales o salvoconductos."
        ],
        architectTip:
          "Cada éxito extra genera Impulso que pueden guardar (hasta 6) o gastar en crear un segundo Activo de apoyo o un Rasgo favorable para el despliegue."
      },
      {
        id: "c2-esc-3",
        number: "Escena 3",
        title: "El Dilema del Despliegue (Reparto de Agentes)",
        mode: "Decisión Táctica e Intriga de Consejo",
        readAloud:
          "«Las cifras no mienten: cada uno de vosotros controla tres agentes de élite, pero el vacío exige sangre en tres mundos a la vez. Si concentráis vuestras mejores hojas en un solo frente, los otros quedarán expuestos a {ENEMY} y a los enjambres mecánicos. Si os dividís demasiado, ningún equipo tendrá margen de error. A través de la ventana alta, la primera fragata de transporte enciende sus anillos de carga esperando coordenadas.»",
        gmGuidance:
          "Esta es la mecánica central del capítulo: los jugadores debaten en personaje (desde sus Roles) cómo repartir a sus Agentes entre los 3 planetas usando el Tablero Interactivo de esta página. Además, deben acordar EN QUÉ ORDEN jugarán las 3 misiones en el Arco II (1.ª, 2.ª y 3.ª misión): la misión que elijan como 1.ª tendrá ventaja de sorpresa, mientras que la 3.ª reflejará el paso del tiempo y la reacción enemiga.",
        tests: [
          "Comunicar + Poder (Opcional — Enfrentada entre PJs si hay disputa de mando): Resolver con elegancia quién lidera la coordinación de una célula mixta.",
          "Disciplina + Fe (Dif. 1): Asumir el riesgo de enviar agentes sin mapas de salto completos si deciden NO jugar Richese como primera misión."
        ],
        architectTip:
          "Si el GM gasta 2 puntos de Amenaza, llega un correo urgente de Corrino: el Legado Varro Corrino exige ver resultados en un frente antes de que termine el ciclo lunar, añadiendo presión real al orden elegido."
      },
      {
        id: "c2-esc-4",
        number: "Escena 4",
        title: "El Sello del Salto — Fin del Arco I",
        mode: "Clímax Narrativo y Transición al Arco II",
        readAloud:
          "«Uno por uno, los sellos de vuestros cargos caen sobre las órdenes de misión. En los hangares subterráneos de {HOMEWORLD}, vuestros agentes revisan sus escudos, cifran sus últimas instrucciones y abordan las naves de salto hacia Ix, Bela Tegeuse y Richese. {HEIR} apaga los proyectores de la mesa estelar hasta dejar solo el brillo tenue de las globoluces. “El Imperio nos creyó heridos junto a un ataúd vacío”, pronuncia el Regente. “Que descubran ahora quiénes somos en esta guerra.”»",
        gmGuidance:
          "Pulsa «Sellar Despliegue y Cerrar Arco I» en el tablero. Confirma en voz alta qué agentes viajan a cada planeta y cuál será la primera misión con la que arrancará el Arco II en la siguiente sesión. Otorga puntos de avance/progresión de fin de Arco I según las reglas de Dune 2d20.",
        tests: [
          "Cierre del Arco I: Registrar los Activos creados en el Cuarto de Guerra y guardar/exportar el JSON de la Casa si se desea respaldar el estado exacto antes del Arco II."
        ],
        architectTip:
          "Al iniciar el Arco II, los jugadores pasarán al Modo Agente interpretando directamente a los agentes que enviaron a la misión elegida como #1, mientras sus Roles de la Casa les dan soporte a distancia como Arquitectos."
      }
    ]
  },

  espionageMap: {
    legend:
      "Reglas Dune 2d20 (pp. 177–179): Cada zona es un Grupo Social, Lugar Seguro, Persona o Evento. Para recabar información necesitas un Espía, Informante o Dispositivo en la zona. Mover un espía a una zona con Seguridad de Calidad superior exige Mover Sutil o Audaz (+1 Dif. por cada medida de seguridad).",
    zones: [
      {
        id: "zona-cripta",
        name: "Nave del Catafalco",
        shortName: "Nave del Catafalco",
        kind: "Grupo Social · Central",
        x: 420,
        y: 225,
        securityQuality: 1,
        securityAsset: "Guardia Ceremonial de la Casa (Calidad 1)",
        hidden: false,
        occupants: ["{HEIR}", "Legado Varro Corrino"],
        clues: [
          {
            dc: "Dif. 1 (Entender / Comunicar)",
            text: "El Legado Varro Corrino observa discretamente si {HEIR} controla a su propia corte; sospecha que la emboscada no fue casualidad."
          },
          {
            dc: "Dif. 2 (Entender — Enfoque: Observación)",
            text: "El blasón sobre el ataúd tiene un hilo de bordado de Richese recién añadido: los registros de navegación de la nave muerta pasaron primero por la oficina de logística naval, no por el puente."
          }
        ],
        gmNotes: "Zona de entrada natural para todos los Agentes. Ideal para establecer rasgos de cobertura («Deudo Silencioso», «Oficial de Protocolo»)."
      },
      {
        id: "zona-corte",
        name: "Círculo de Dolientes y Delegaciones",
        shortName: "Círculo de Dolientes",
        kind: "Grupo Social",
        x: 135,
        y: 165,
        securityQuality: 2,
        securityAsset: "Oídos de Casa Drazin (Informantes, Calidad 2)",
        hidden: false,
        occupants: ["Duquesa Veyra Drazin", "Escribas Menores"],
        clues: [
          {
            dc: "Dif. 1 (Comunicar)",
            text: "La Duquesa Veyra Drazin actúa con arrogancia deliberada: está atrayendo todas las miradas sobre sí como señuelo elegante."
          },
          {
            dc: "Dif. 2 (Entender / Comunicar)",
            text: "Un sirviente de la delegación Drazin admite (o deja escapar) que la Duquesa no conocía la ruta del Regente… pero recibió un informe cifrado de alguien «con tinta azul de cartógrafo» hace dos noches."
          }
        ],
        gmNotes: "Trampa clásica de Dune: muchos jugadores sospecharán primero de la Duquesa. Investigar bien aquí redirige la lupa hacia el departamento de Logística."
      },
      {
        id: "zona-guardia",
        name: "Barracón de Veteranos de Ginaz",
        shortName: "Barracón de Ginaz",
        kind: "Grupo Social / Seguro",
        x: 135,
        y: 365,
        securityQuality: 2,
        securityAsset: "Centinelas Veteranos (Calidad 2)",
        hidden: false,
        occupants: ["Comandante Garrick Solen"],
        clues: [
          {
            dc: "Dif. 1 (Comunicar o Combate)",
            text: "Garrick Solen es leal hasta la muerte a {HEIR} y al difunto Regente. Odia a los burócratas que cambiaron el vector de salto 6 horas antes del despegue."
          },
          {
            dc: "Dif. 2 (Entender — Enfoque: Táctica)",
            text: "Garrick conserva una copia en pergamino de la ruta original. Comparada con la ruta final, alguien insertó una desviación de 0.4 grados hacia una baliza en el Corredor de Ceniza."
          }
        ],
        gmNotes: "Confirma al Aliado #1 (Garrick Solen). Si los PJs demuestran respeto marcial, Garrick les presta un Activo «Escolta Silenciosa (Calidad 2)»."
      },
      {
        id: "zona-archivos",
        name: "Cámara de Cifrado y Logística Naval",
        shortName: "Cámara de Logística",
        kind: "Lugar Seguro",
        x: 705,
        y: 165,
        securityQuality: 3,
        securityAsset: "Cerradura Mecánica de Precisión + Sello de Logística (Calidad 3)",
        hidden: false,
        occupants: ["Soren Kaelis (Espía)", "Lady Mirella Tavin (en disputa por acceso)"],
        clues: [
          {
            dc: "Dif. 2 (Entender — Enfoque: Criptografía)",
            text: "El sello que autorizó el cambio de ruta de la «Lanza de Salusa» parece de Lady Mirella, pero el peso del trazo y la fecha son falsificados con punzón de Richese."
          },
          {
            dc: "Dif. 3 (Mover / Entender — Prueba Decisiva #1)",
            text: "En el doble fondo del atril de Soren Kaelis hay una tabla de claves numéricas que coincide con las frecuencias de enlace de Casa Drazin."
          }
        ],
        gmNotes: "Zona de alto valor y alta seguridad. Soren intenta culpar a Lady Mirella si siente presión. Entrar aquí con sigilo o mediante Mirella rompe el caso."
      },
      {
        id: "zona-claustro",
        name: "Claustro de las Acompañantes de Rossak",
        shortName: "Claustro de Rossak",
        kind: "Lugar Seguro / Social",
        x: 705,
        y: 365,
        securityQuality: 2,
        securityAsset: "Disciplina de Observación de Rossak (Calidad 2)",
        hidden: false,
        occupants: ["Hermana Olenna de Rossak", "Lady Mirella Tavin (reunión privada)"],
        clues: [
          {
            dc: "Dif. 1 (Comunicar)",
            text: "Lady Mirella Tavin es una aliada genuina de {HEIR}: acudió a Olenna porque sospecha que su propio sello de cifrado fue duplicado dentro de la Casa."
          },
          {
            dc: "Dif. 2 (Comunicar — Intercambio de secretos)",
            text: "La Hermana Olenna detectó el pulso acelerado y el olor a aceite de máquina refinada de Ix en Soren Kaelis durante el responso. Compartirá su testimonio si la Casa promete investigar el frente de Rossak o darle acceso a los archivos del traidor."
          }
        ],
        gmNotes: "Confirma a la Aliada #2 (Lady Mirella) y abre la alianza condicional con la Aliada #3 (Hermana Olenna)."
      },
      {
        id: "zona-boveda",
        name: "Bóveda de Comunicaciones Oculta",
        shortName: "Bóveda Oculta",
        kind: "Lugar Seguro (Oculto)",
        x: 420,
        y: 448,
        securityQuality: 3,
        securityAsset: "Trampa de Aguja Silenciosa + Contraseña Drazin (Calidad 3)",
        hidden: true,
        occupants: ["Mensajero Ciego de Casa Drazin (temporal)"],
        clues: [
          {
            dc: "Dif. 2 (Entender — Prueba Decisiva #2)",
            text: "Un micro-cilindro de pago emitido por Casa Drazin a nombre del alias «El Cartógrafo» (Soren Kaelis), prometiendo el control de las rutas de Richese tras la caída del Regente."
          },
          {
            dc: "Dif. 2 (Entender — Gancho de Campaña)",
            text: "Mención cifrada a una «célula de piezas vivas» esperando órdenes en Bela Tegeuse e Ix: prueba de que Casa Drazin no solo espió, sino que alimentó datos a las Máquinas Pensantes."
          }
        ],
        gmNotes: "Zona OCULTA al inicio. Se descubre siguiendo al sirviente desde el Círculo de Dolientes, rastreando a Soren desde Logística o durante el Brindis del Réquiem."
      },
      {
        id: "zona-brindis",
        name: "Evento: El Brindis del Réquiem",
        shortName: "Brindis del Réquiem",
        kind: "Evento (3 Turnos)",
        x: 420,
        y: 62,
        securityQuality: 2,
        securityAsset: "Escrutinio del Legado Imperial (Calidad 2)",
        hidden: true,
        occupants: ["Todas las facciones reunidas"],
        clues: [
          {
            dc: "Dif. 2 (Entender / Mover)",
            text: "Soren Kaelis realiza el último intercambio de cilindros bajo la mesa de ofrendas con un acólito de Casa Drazin. Atraparlo aquí con pruebas sella la victoria."
          }
        ],
        gmNotes: "Se activa al final de la Escena 2 (Escena 3). Conecta temporalmente todas las zonas superiores durante 3 turnos."
      }
    ],
    links: [
      { from: "zona-cripta", to: "zona-corte", label: "Salón contiguo", hidden: false, lx: 278, ly: 192 },
      { from: "zona-cripta", to: "zona-guardia", label: "Relevo de escolta", hidden: false, lx: 300, ly: 282 },
      { from: "zona-cripta", to: "zona-archivos", label: "Protocolo fúnebre", hidden: false, lx: 562, ly: 192 },
      { from: "zona-cripta", to: "zona-claustro", label: "Bendición del linaje", hidden: false, lx: 540, ly: 282 },
      { from: "zona-archivos", to: "zona-claustro", label: "Auditoría de Mirella", hidden: false, lx: 705, ly: 265 },
      { from: "zona-corte", to: "zona-boveda", label: "Sirviente mensajero", hidden: true, lx: 325, ly: 368 },
      { from: "zona-archivos", to: "zona-boveda", label: "Pasadizo secreto", hidden: true, lx: 515, ly: 368 },
      { from: "zona-brindis", to: "zona-cripta", label: "Convocatoria", hidden: true, lx: 420, ly: 140 },
      { from: "zona-brindis", to: "zona-corte", label: "Delegaciones", hidden: true, lx: 255, ly: 102 },
      { from: "zona-brindis", to: "zona-archivos", label: "Entrega manifiesto", hidden: true, lx: 585, ly: 102 }
    ]
  },

  npcs: [
    {
      id: "npc-valerius",
      name: "{HEIR}",
      title: "Nuevo Heredero y Regente de {HOUSE}",
      faction: "aliado",
      factionLabel: "Líder de la Casa",
      disposition: "Cauteloso / Receptivo",
      desire: "Consolidar la autoridad de la Casa ante el Emperador sin mostrar debilidad tras la muerte de su predecesor.",
      publicFace:
        "Joven pero templado por los informes de guerra. Mantiene una calma pétrea junto al ataúd vacío, midiendo quién de su propia corte merece su confianza.",
      secret:
        "Sabe que la nave de su predecesor cambió de ruta a última hora, pero no sabe si la traición vino de su propia inteligencia (Mirella) o de los militares (Garrick). Necesita que los PJs le den certezas reales.",
      drives: { Deber: 8, Poder: 7, Justicia: 6, Verdad: 5, Fe: 4 },
      driveStatement: "«Un Regente que duda en el funeral pierde la guerra antes del primer salto.»",
      skills: { Combate: 5, Comunicar: 7, Disciplina: 7, Mover: 4, Entender: 6 },
      focuses: "Diplomacia, Compostura, Estrategia Política",
      traits: "Heredero Reciente, Presionado por Corrino",
      talents: "Presencia de Mando (puede otorgar +1d20 a un Agente que actúe bajo su orden directa).",
      assets: "Sello de Mando del Regente (Calidad 2), Escolta Personal"
    },
    {
      id: "npc-soren",
      name: "Soren Kaelis",
      title: "Agregado de Logística Naval y Cartógrafo",
      faction: "enemigo",
      factionLabel: "ESPÍA DE {ENEMY} (SECRETO GM)",
      isSpoiler: true,
      disposition: "Amable y Servicial (Fachada) / Hostil si es acorralado",
      publicDisposition: "Amable, meticuloso y servicial",
      desire: "Encubrir su filtración de la ruta del Regente, incriminar a Lady Mirella Tavin y escapar con los planes de despliegue de la Casa.",
      publicDesire: "Mantener el orden de los manifiestos de flota y asistir a la Casa durante la transición del Regente.",
      publicFace:
        "Burócrata meticuloso de manos manchadas de tinta azul, siempre atento a los manifiestos y condolencias. Parece un servidor modesto e indispensable.",
      secret:
        "Es el topo reclutado por {ENEMY}. Alteró el vector de salto de la «Lanza de Salusa» 6 horas antes de partir y filtró el punto de salida a través de una célula vinculada a las Máquinas Pensantes en Bela Tegeuse. Si Sospecha ≥ 4, intenta deslizar una clave falsa en el bolso de Lady Mirella.",
      drives: { Poder: 8, Verdad: 6, Deber: 5, Justicia: 4, Fe: 4 },
      driveStatement: "«Los mapas deciden quién vive; quien traza la línea manda sobre los nobles.»",
      skills: { Combate: 4, Comunicar: 6, Disciplina: 6, Mover: 6, Entender: 7 },
      focuses: "Criptografía, Falsificación, Sigilo Social, Cartografía",
      traits: "Espía Encubierto de {ENEMY}, Rostro Común",
      publicTraits: "Burócrata Meticuloso, Rostro Común",
      talents: "Trazador de Sombras (puede gastar 1 Amenaza para crear un Rasgo de distracción o desviar sospechas hacia otro PNJ).",
      publicTalents: "Archivo Vivo (conoce de memoria las rutas logísticas de los cinco sistemas).",
      assets: "Tabla de Claves Drazin (Calidad 2), Micro-aguja paralizante, Pasadizo a la Bóveda",
      publicAssets: "Sellos de Logística Naval, Registros de Flota"
    },
    {
      id: "npc-mirella",
      name: "Lady Mirella Tavin",
      title: "Maestra de Cifrado y Consejera de Inteligencia",
      faction: "aliado",
      factionLabel: "Aliada Real del Heredero",
      disposition: "Desconfiada pero Leal",
      desire: "Limpiar su nombre, proteger a {HEIR} y cazar al traidor que falsificó su sello de autorización.",
      publicFace:
        "Mujer de mirada analítica formada por los primeros tutores Mentat. Su silencio glacial hace que algunos nobles sospechen erróneamente de ella.",
      secret:
        "Es completamente leal a {HEIR}. Ya detectó una discrepancia decimal en el manifiesto de salto y acudió a la Hermana Olenna para confirmar quién miente en el departamento de logística.",
      drives: { Verdad: 8, Deber: 7, Justicia: 6, Poder: 5, Fe: 4 },
      driveStatement: "«Los números nunca mienten; solo los hombres que los firman.»",
      skills: { Combate: 3, Comunicar: 5, Disciplina: 7, Mover: 4, Entender: 8 },
      focuses: "Criptografía, Deducción, Análisis de Datos",
      traits: "Mentat Incipiente, Injustamente Sospechosa",
      talents: "Cálculo Frío (una vez por escena puede confirmar automáticamente si un rumor o documento es verdadero o falso).",
      assets: "Red de Escribas Leales (Informantes Calidad 2), Archivo de Sellos"
    },
    {
      id: "npc-garrick",
      name: "Comandante Garrick Solen",
      title: "Capitán de la Guardia y Veterano de Ginaz",
      faction: "aliado",
      factionLabel: "Aliado Real del Heredero",
      disposition: "Leal y Protector",
      desire: "Vengar al anterior Regente en el campo de batalla y asegurar que ningún traidor toque a {HEIR}.",
      publicFace:
        "Veterano curtido con cicatrices de abordaje contra cymeks. Desprecia los juegos cortesanos y vigila las entradas con mano en la empuñadura.",
      secret:
        "Se culpa en secreto por no haber viajado en la «Lanza de Salusa». Guarda la copia física original de la carta de navegación sin alterar, prueba clave de que la ruta fue saboteada desde dentro.",
      drives: { Deber: 8, Justicia: 7, Fe: 6, Verdad: 5, Poder: 4 },
      driveStatement: "«Mi espada falló al viejo Regente por obediencia; no fallará al nuevo.»",
      skills: { Combate: 8, Comunicar: 4, Disciplina: 7, Mover: 6, Entender: 5 },
      focuses: "Táctica Naval, Espada Corta, Seguridad Personal",
      traits: "Veterano de la Yihad, Honor Inquebrantable",
      talents: "Muro de Acero (aumenta en +1 la Calidad de cualquier Activo de seguridad o escolta en su misma zona).",
      assets: "Escuadra de Veteranos de Ginaz (Calidad 2), Carta de Navegación Original"
    },
    {
      id: "npc-olenna",
      name: "Hermana Olenna de Rossak",
      title: "Observadora Mística y Consejera Externa",
      faction: "neutral",
      factionLabel: "Aliada Potencial (Condicional)",
      disposition: "Neutral / Pragmática",
      desire: "Garantizar que {HOUSE} apoye el frente de Rossak contra las bio-plagas de Omnius y preservar el linaje del nuevo Heredero.",
      publicFace:
        "Viste túnicas cenicientas de Rossak y permanece en el claustro lateral leyendo microexpresiones, respiraciones y tonos de voz.",
      secret:
        "Percibió el miedo contenido de Soren Kaelis y el aroma químico de un sellador de Ix en sus guantes. Entregará su respaldo total a {HEIR} si los PJs le ofrecen un pacto de cooperación futura en el Sistema Rossak.",
      drives: { Verdad: 7, Fe: 7, Poder: 6, Deber: 5, Justicia: 5 },
      driveStatement: "«El cuerpo confiesa la traición mucho antes de que los labios pronuncien una palabra.»",
      skills: { Combate: 5, Comunicar: 7, Disciplina: 8, Mover: 5, Entender: 7 },
      focuses: "Lectura Corporal, Venenos, Intriga de Corte",
      traits: "Hechicera de Rossak, Voz Persuasiva",
      talents: "Ojo de Verdad (reduce en -1 la Dificultad para detectar engaños o secretos ocultos en su zona).",
      assets: "Informante en los Corredores de Rossak (Calidad 2), Antídotos Raros"
    },
    {
      id: "npc-varro",
      name: "Legado Varro Corrino",
      title: "Observador del Trono Imperial",
      faction: "imperial",
      factionLabel: "Enviado del Emperador",
      disposition: "Frío / Evaluador",
      desire: "Comprobar si {HOUSE} sigue siendo una espada útil para el Emperador o si sus contratos deben transferirse a {ENEMY}.",
      publicFace:
        "Impecable en su túnica imperial dorada y gris. Habla poco, toma notas mentales de cada vacilación y jamás tolera un derramamiento de sangre vulgar en un rito oficial.",
      secret:
        "El Emperador desconfía en privado de la ambición de {ENEMY}, pero solo mantendrá el favor sobre {HOUSE} si {HEIR} demuestra firmeza, inteligencia y control absoluto antes de terminar el funeral.",
      drives: { Deber: 8, Poder: 7, Justicia: 6, Verdad: 6, Fe: 5 },
      driveStatement: "«El Imperio no llora a los muertos; mide el temple de los vivos.»",
      skills: { Combate: 5, Comunicar: 8, Disciplina: 8, Mover: 4, Entender: 7 },
      focuses: "Etiqueta Imperial, Evaluación Política, Intimidación",
      traits: "Voz del Trono, Impasible",
      talents: "Autoridad del León Dorado (su desaprobación puede imponer un Rasgo negativo «Bajo Escrutinio Imperial»).",
      assets: "Mandato Imperial (Calidad 3), Guardia Sardaukar Primigenia (2 escoltas)"
    },
    {
      id: "npc-veyra",
      name: "Duquesa Veyra Drazin",
      title: "Enviada de la Casa Enemiga ({ENEMY})",
      faction: "enemigo",
      factionLabel: "Casa Rival — Señuelo Político",
      disposition: "Cortésmente Hostil",
      desire: "Humillar a {HOUSE} frente al Legado Imperial y distraer a sus agentes mientras Soren Kaelis limpia su rastro.",
      publicFace:
        "Majestuosa, irónica y rodeada de séquito. Ofrece condolencias envenenadas y pregunta abiertamente si la Casa está en condiciones de sostener sus compromisos bélicos.",
      secret:
        "Ella NO conoce los detalles técnicos de la emboscada de las máquinas (su patriarca la mantuvo al margen para darle negación plausible), pero sabe que hay un «activo en logística» que debe recibir el sobre lacrado durante el Brindis.",
      drives: { Poder: 8, Deber: 6, Verdad: 5, Justicia: 4, Fe: 4 },
      driveStatement: "«La piedad es un lujo para tiempos de paz; hoy las Casas débiles alimentan a las fuertes.»",
      skills: { Combate: 4, Comunicar: 8, Disciplina: 7, Mover: 5, Entender: 6 },
      focuses: "Insinuación, Etiqueta, Guerra Psicológica",
      traits: "Noble de {ENEMY}, Negación Plausible",
      talents: "Daga de Seda (puede realizar ataques sociales sutiles en Intriga sin romper el decoro).",
      assets: "Séquito de Oídos (Calidad 2), Carta de Reclamación Comercial"
    }
  ],

  atmosphere: {
    funeral: [
      "El resplandor ámbar de las globoluces primitivas rebota sobre el basalto pulido del ataúd vacío; nadie mira la piedra, todos miran los ojos del nuevo Heredero.",
      "Un corno de bronce grave retumba por la bóveda: el saludo naval para los capitanes cuyos cuerpos jamás regresaron del espacio plegado.",
      "El estandarte de la Casa cae recto y pesado sobre el féretro sin cadáver; un recordatorio silencioso de que el vacío no devuelve lo que devora."
    ],
    jihad: [
      "En las pantallas ópticas mecánicas —libres de toda mente artificial— los puntos de los cinco frentes parpadean como brasas alrededor del Sistema Corrino.",
      "Un veterano murmura el mandamiento butleriano mientras ajusta su escudo Holtzman: «No harás una máquina a semejanza de una mente humana».",
      "Los correos del frente llegan con los ojos enrojecidos por la especia y el agotamiento; en el 80 A.G., cada salto entre estrellas sigue siendo una apuesta contra la nada."
    ],
    court: [
      "Dos cortesanos intercambian una reverencia impecable mientras sus dedos rozan el borde de un mensaje cifrado oculto en la manga.",
      "Una copa de vino especiado cambia de manos sin una sola palabra: en el Salón de los Cenotafios, el silencio dice más que cualquier discurso.",
      "El Legado de Corrino apoya dos dedos en su sello imperial. No hace falta amenaza alguna: todos saben cuánto cuesta perder el favor del Trono."
    ],
    warroom: [
      "Las tres esferas proyectadas sobre la mesa de basalto giran con un zumbido mecánico puro; cada órbita marca vidas que dependen de vuestra firma.",
      "El viento exterior de la fortaleza golpea los ventanales estrechos mientras los oficiales desplazan fichas de latón entre Ix, Bela Tegeuse y Richese.",
      "En el Cuarto de Guerra no hay vítores ni trompetas: solo el chasquido seco de los sellos de cera cerrando órdenes de salto hacia la oscuridad."
    ]
  },

  trackerWarnings: {
    suspicion: [
      "0 — Calma Engañosa: Soren Kaelis confía en su tapadera de burócrata gris y sigue operando con normalidad.",
      "1–2 — Primeras Ondas: Soren nota preguntas inusuales sobre el manifiesto de vuelo. Comprueba discretamente sus sellos y evita quedar a solas.",
      "3 — Alerta Silenciosa: El espía avisa a su mensajero de Casa Drazin para adelantar el intercambio en el Brindis y prepara pruebas falsas contra Lady Mirella.",
      "4–5 — Contramedida Activa: Soren intenta incriminar públicamente a Mirella Tavin y comienza a quemar sus tablas de cifrado en la Cámara de Logística.",
      "6 — FUGA O SABOTAJE: El espía intenta huir por la Bóveda Oculta activando una trampa paralizante; los Agentes deben interceptarlo en una escaramuza o persecución inmediata."
    ],
    favor: [
      "0–1 — Regente Aislado: {HEIR} duda de la capacidad de su propia red. El Legado Imperial toma nota de la fractura.",
      "2–3 — Respeto Cauteloso: El nuevo Regente valora la discreción de los jugadores, pero exige pruebas firmes antes de ceder iniciativa militar.",
      "4–5 — MANDATO ASEGURADO (BONUS): {HEIR} confía plenamente en el Arquitecto y sus Agentes. Otorga el «Sello de Mando del Regente (Calidad 2)» y prioridad total en el Mapa de Guerra."
    ]
  }
};
