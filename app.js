/**
 * DUNE: AVENTURAS EN EL IMPERIO (80 A.G.) — LÓGICA DE PANTALLA DEL MASTER
 * Soporta 1 Casa Mayor completa (House Record Sheet), hasta 15 Roles de la Casa,
 * y 3 Agentes propios por cada Jugador que ocupe un Rol.
 */
(function () {
  const DATA = window.DUNE_CAMPAIGN_DATA;
  const ARC2 = window.DUNE_ARC2_DATA;
  const ARC3 = window.DUNE_ARC3_DATA;
  const AGENTS_CATALOG = window.DUNE_AGENTS_CATALOG;
  const STORAGE_KEY = "dune_butlerian_80ag_state_v2";

  const defaultState = {
    activeTab: "tab-mapa",
    activeHouseSubtab: "house-sub-sheet",
    activeArc3Subtab: "arc3-sub-cap1",
    selectedSystemId: "corrino",
    selectedZoneId: "zona-cripta",
    npcFilter: "all",
    roleFilter: "all",
    agentCategoryFilter: "all",
    agentStatusFilter: "all",
    agentSearchQuery: "",
    hideSpoilers: false,
    revealHiddenZones: false,
    brindisActive: false,
    pools: {
      momentum: 2,
      threat: 6
    },
    clocks: {
      suspicion: 0,
      favor: 1
    },
    completedObjectives: {},
    arc1Sealed: false,
    arc2MissionOrder: {
      "mission-espionage": 1,
      "mission-assault": 2,
      "mission-alliances": 3
    },
    activeArc2ChapterId: "mission-espionage",
    arc2SelectedZoneId: {
      "mission-espionage": "ix-z1",
      "mission-assault": "bt-z1",
      "mission-alliances": "rc-z1"
    },
    arc2Clocks: {
      "mission-espionage": 0,
      "mission-assault": 0,
      "mission-alliances": 0
    },
    arc2CompletedChapters: {},
    arc3Allocations: {
      "res-seal": "theater-shield",
      "asset-omnius-matrix": "theater-orbital",
      "asset-assault-fleet": "theater-assault",
      "asset-safe-charts": "theater-orbital"
    },
    arc3Champions: {},
    arc3SelectedZoneId: "cor-z1",
    arc3VictoryClock: 0,
    arc3HouseLossClock: 0,
    arc3SelectedEnding: "victory",
    house: JSON.parse(JSON.stringify(DATA.meta.defaultHouse)),
    roles: JSON.parse(JSON.stringify(DATA.defaultHouseRoles))
  };

  let state = loadState();
  hydrateCatalogLinks();

  function hydrateCatalogLinks() {
    if (!AGENTS_CATALOG || !Array.isArray(AGENTS_CATALOG.agents)) return;
    const byName = Object.fromEntries(
      AGENTS_CATALOG.agents.map((a) => [a.name.toLowerCase(), a])
    );
    state.roles.forEach((role) => {
      if (!Array.isArray(role.agents)) return;
      role.agents.forEach((ag) => {
        if (!ag.catalogId && ag.name && byName[ag.name.toLowerCase()]) {
          ag.catalogId = byName[ag.name.toLowerCase()].id;
        }
      });
    });
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return {
        ...JSON.parse(JSON.stringify(defaultState)),
        ...parsed,
        pools: { ...defaultState.pools, ...(parsed.pools || {}) },
        clocks: { ...defaultState.clocks, ...(parsed.clocks || {}) },
        arc2MissionOrder: { ...defaultState.arc2MissionOrder, ...(parsed.arc2MissionOrder || {}) },
        arc2SelectedZoneId: { ...defaultState.arc2SelectedZoneId, ...(parsed.arc2SelectedZoneId || {}) },
        arc2Clocks: { ...defaultState.arc2Clocks, ...(parsed.arc2Clocks || {}) },
        arc2CompletedChapters: { ...(parsed.arc2CompletedChapters || {}) },
        arc3Allocations: { ...defaultState.arc3Allocations, ...(parsed.arc3Allocations || {}) },
        arc3Champions: { ...(parsed.arc3Champions || {}) },
        house: {
          ...JSON.parse(JSON.stringify(defaultState.house)),
          ...(parsed.house || {}),
          banner: { ...defaultState.house.banner, ...((parsed.house && parsed.house.banner) || {}) },
          homeworld: { ...defaultState.house.homeworld, ...((parsed.house && parsed.house.homeworld) || {}) },
          domains: {
            primary: { ...defaultState.house.domains.primary, ...((parsed.house && parsed.house.domains && parsed.house.domains.primary) || {}) },
            secondary1: { ...defaultState.house.domains.secondary1, ...((parsed.house && parsed.house.domains && parsed.house.domains.secondary1) || {}) },
            secondary2: { ...defaultState.house.domains.secondary2, ...((parsed.house && parsed.house.domains && parsed.house.domains.secondary2) || {}) }
          }
        },
        roles: Array.isArray(parsed.roles) && parsed.roles.length === 15
          ? parsed.roles
          : JSON.parse(JSON.stringify(defaultState.roles))
      };
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignorar si localStorage no está disponible
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function getPrimaryEnemyName() {
    const first = state.house.enemies && state.house.enemies[0];
    return (first && first.name && first.name.trim()) ? first.name.trim() : "Casa Drazin";
  }

  function fmt(text) {
    if (!text) return "";
    const hw = (state.house.homeworld && state.house.homeworld.name) || "Kaitain Menor";
    return String(text)
      .replaceAll("{HOUSE}", state.house.name || "Casa Vaelor")
      .replaceAll("{HEIR}", state.house.regentHeir || "Lord Valerius")
      .replaceAll("{ENEMY}", getPrimaryEnemyName())
      .replaceAll("{HOMEWORLD}", hw);
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function getPlayerRoles() {
    return state.roles.filter((r) => r.occupancy === "player");
  }

  function ensureThreeAgents(role) {
    if (!Array.isArray(role.agents)) role.agents = [];
    const defaults = [
      { suffix: "Agente 1", spec: "Infiltración / Espionaje", zone: "zona-cripta" },
      { suffix: "Agente 2", spec: "Corte / Diplomacia", zone: "zona-corte" },
      { suffix: "Agente 3", spec: "Seguridad / Campo", zone: "zona-guardia" }
    ];
    while (role.agents.length < 3) {
      const idx = role.agents.length;
      role.agents.push({
        id: `${role.id}-ag-${Date.now()}-${idx}`,
        name: `${role.shortRole} · ${defaults[idx].suffix}`,
        specialty: defaults[idx].spec,
        assignedSystem: "corrino",
        assignedZone: defaults[idx].zone
      });
    }
    if (role.agents.length > 3) {
      role.agents = role.agents.slice(0, 3);
    }
  }

  function getAllActiveAgents() {
    const list = [];
    getPlayerRoles().forEach((role) => {
      ensureThreeAgents(role);
      role.agents.forEach((agent, idx) => {
        list.push({
          roleId: role.id,
          shortRole: role.shortRole,
          playerName: role.playerName || role.shortRole,
          characterName: role.characterName || role.roleName,
          agentIndex: idx,
          agent
        });
      });
    });
    return list;
  }

  function getSystemName(id) {
    const sys = DATA.starSystems.find((s) => s.id === id);
    return sys ? sys.name.replace("Sistema ", "") : "Sin asignar";
  }

  function getZoneName(id) {
    const z = DATA.espionageMap.zones.find((item) => item.id === id);
    return z ? (z.shortName || z.name) : "Sin asignar";
  }

  /* ── ESCUDO HERÁLDICO SVG EN VIVO ────────────────────────────────────── */

  function renderCrestSvg(banner, sizePx) {
    const c1 = banner.primaryColor || "#7a231d";
    const c2 = banner.secondaryColor || "#c99b49";
    const uid = `clip-${sizePx}-${Math.random().toString(36).slice(2, 6)}`;

    let bgPattern = `<rect x="0" y="0" width="50" height="120" fill="${c1}"/><rect x="50" y="0" width="50" height="120" fill="${c2}"/>`;
    if (banner.layout === "horizontal") {
      bgPattern = `<rect x="0" y="0" width="100" height="58" fill="${c1}"/><rect x="0" y="58" width="100" height="62" fill="${c2}"/>`;
    } else if (banner.layout === "stripe") {
      bgPattern = `<rect x="0" y="0" width="100" height="120" fill="${c1}"/><rect x="34" y="0" width="32" height="120" fill="${c2}"/>`;
    }

    const emblems = {
      astrolabe: `<circle cx="50" cy="54" r="22" fill="none" stroke="#f4ead6" stroke-width="2.4"/><polygon points="50,24 55,49 80,54 55,59 50,84 45,59 20,54 45,49" fill="#f4ead6" fill-opacity="0.92"/>`,
      hawk: `<path d="M50 28 L60 44 L80 40 L64 56 L70 76 L50 66 L30 76 L36 56 L20 40 L40 44 Z" fill="#f4ead6" stroke="#140f0b" stroke-width="1.5"/>`,
      lance: `<line x1="28" y1="80" x2="72" y2="30" stroke="#f4ead6" stroke-width="4" stroke-linecap="round"/><line x1="72" y1="80" x2="28" y2="30" stroke="#f4ead6" stroke-width="4" stroke-linecap="round"/><polygon points="50,22 57,38 50,45 43,38" fill="#f4ead6"/>`,
      crown: `<path d="M22 68 L28 38 L42 52 L50 32 L58 52 L72 38 L78 68 Z" fill="#f4ead6" stroke="#140f0b" stroke-width="1.6"/><rect x="22" y="70" width="56" height="7" rx="2" fill="#f4ead6"/>`,
      scales: `<line x1="50" y1="26" x2="50" y2="80" stroke="#f4ead6" stroke-width="3"/><line x1="24" y1="38" x2="76" y2="38" stroke="#f4ead6" stroke-width="3"/><path d="M24 38 L17 58 L31 58 Z M76 38 L69 58 L83 58 Z" fill="none" stroke="#f4ead6" stroke-width="2"/><rect x="36" y="78" width="28" height="5" fill="#f4ead6"/>`,
      eye: `<path d="M18 54 Q50 26 82 54 Q50 82 18 54 Z" fill="#140f0b" fill-opacity="0.55" stroke="#f4ead6" stroke-width="2.6"/><circle cx="50" cy="54" r="11" fill="#f4ead6"/><circle cx="50" cy="54" r="5" fill="#140f0b"/>`
    };
    const emblem = emblems[banner.crest] || emblems.astrolabe;

    return `
      <svg width="${sizePx}" height="${Math.round(sizePx * 1.15)}" viewBox="0 0 100 115" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="${uid}">
            <path d="M8 8 H92 V62 C92 86 72 102 50 110 C28 102 8 86 8 62 Z"/>
          </clipPath>
        </defs>
        <g clip-path="url(#${uid})">
          ${bgPattern}
          <rect x="0" y="0" width="100" height="115" fill="rgba(12,10,8,0.22)"/>
          ${emblem}
        </g>
        <path d="M8 8 H92 V62 C92 86 72 102 50 110 C28 102 8 86 8 62 Z" fill="none" stroke="#e0b86b" stroke-width="3"/>
      </svg>
    `;
  }

  /* ── RENDER CABECERA Y ARCOS ─────────────────────────────────────────── */

  function renderHeaderAndArcs() {
    const players = getPlayerRoles();
    const totalAgents = players.length * 3;

    document.getElementById("header-house-name").textContent = state.house.name;
    document.getElementById("header-house-type").textContent =
      `${state.house.houseType} · ${players.length} ${players.length === 1 ? "Rol PJ" : "Roles PJ"}`;
    document.getElementById("header-crest-svg").innerHTML = renderCrestSvg(state.house.banner, 30);

    document.querySelectorAll(".dyn-heir").forEach((el) => {
      el.textContent = state.house.regentHeir;
    });

    const badge = document.getElementById("count-players-badge");
    if (badge) {
      badge.textContent = `${players.length} ${players.length === 1 ? "Jugador" : "Jugadores"} · ${totalAgents} Agentes`;
    }

    const unlockedCount = ARC2
      ? ARC2.chapters.filter((c) => !!state.arc2CompletedChapters[c.id]).length
      : 0;

    const strip = document.getElementById("arc-strip");
    strip.innerHTML = DATA.arcs
      .map((arc) => {
        let isActive = arc.status === "active";
        let tag = "Año 88";
        if (arc.id === "arc-1") {
          tag = state.arc1Sealed ? "Cerrado ✓" : "Año 80";
        } else if (arc.id === "arc-2") {
          isActive = true;
          tag = unlockedCount === 3 ? "3/3 Activos ✓" : `81–87 · ${unlockedCount}/3`;
        } else if (arc.id === "arc-3") {
          isActive = true;
          if (state.arc3HouseLossClock >= 6) tag = "Cenizas";
          else if (state.arc3VictoryClock >= 8) tag = "Victoria ✓";
          else tag = `Año 88 · ${unlockedCount}/3`;
        }
        return `
          <button class="arc-btn ${isActive ? "active" : "locked"}" data-arc="${arc.id}" title="${escapeHtml(fmt(arc.summary))}">
            <span class="arc-code">${arc.number}</span>
            <span>${escapeHtml(arc.title)}</span>
            <span class="status-tag">${tag}</span>
          </button>
        `;
      })
      .join("");

    strip.querySelectorAll(".arc-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.arc === "arc-1") activateTab("tab-cap1");
        if (btn.dataset.arc === "arc-2") activateTab("tab-arco2");
        if (btn.dataset.arc === "arc-3") activateTab("tab-arco3");
      });
    });
  }

  /* ── RENDER TRACKERS Y RELOJES ───────────────────────────────────────── */

  function renderTrackers() {
    document.getElementById("val-momentum").textContent = state.pools.momentum;
    document.getElementById("val-threat").textContent = state.pools.threat;

    const typeMeta = DATA.houseCatalog.houseTypes.find((t) => t.value === state.house.houseType) || DATA.houseCatalog.houseTypes[2];
    const playerCount = getPlayerRoles().length;
    const suggestedThreat = typeMeta.threatPerPlayer * playerCount;
    const hintEl = document.getElementById("threat-formula-hint");
    if (hintEl) {
      hintEl.innerHTML = `${escapeHtml(state.house.houseType)}: ${typeMeta.threatPerPlayer} Amenaza × ${playerCount} PJ = <strong>${suggestedThreat} inicial</strong>`;
    }

    // Reloj Sospecha (0..6)
    const susp = state.clocks.suspicion;
    document.getElementById("val-suspicion").textContent = susp;
    const suspPips = document.getElementById("pips-suspicion");
    suspPips.innerHTML = Array.from({ length: 6 }, (_, i) =>
      `<span class="pip ${i < susp ? "filled-danger" : ""}"></span>`
    ).join("");
    let suspIdx = 0;
    if (susp >= 1 && susp <= 2) suspIdx = 1;
    else if (susp === 3) suspIdx = 2;
    else if (susp >= 4 && susp <= 5) suspIdx = 3;
    else if (susp >= 6) suspIdx = 4;
    document.getElementById("note-suspicion").textContent = fmt(DATA.trackerWarnings.suspicion[suspIdx]);

    // Reloj Favor (0..5)
    const fav = state.clocks.favor;
    document.getElementById("val-favor").textContent = fav;
    const favPips = document.getElementById("pips-favor");
    favPips.innerHTML = Array.from({ length: 5 }, (_, i) =>
      `<span class="pip ${i < fav ? "filled-favor" : ""}"></span>`
    ).join("");
    let favIdx = 0;
    if (fav >= 2 && fav <= 3) favIdx = 1;
    else if (fav >= 4) favIdx = 2;
    document.getElementById("note-favor").textContent = fmt(DATA.trackerWarnings.favor[favIdx]);
  }

  /* ── RENDER SIDEBAR ROSTER (MULTI-JUGADOR) ───────────────────────────── */

  function renderSidebarRoster() {
    const box = document.getElementById("sidebar-roster");
    const players = getPlayerRoles();
    const heading = document.getElementById("sidebar-squad-heading");
    if (heading) {
      heading.textContent = `Roles PJ (${players.length}) · ${players.length * 3} Agentes`;
    }

    if (players.length === 0) {
      box.innerHTML = `<p class="muted" style="font-size:0.82rem;margin:0;">Aún no hay Roles asignados a Jugadores. Ve a <strong>Hoja de Casa → Los 15 Roles</strong> para activar jugadores.</p>`;
      return;
    }

    box.innerHTML = players
      .map((role) => {
        ensureThreeAgents(role);
        return `
          <div class="sidebar-player-group">
            <div class="sidebar-player-head">
              <div>
                <div class="mini-agent-name">${escapeHtml(role.shortRole)}</div>
                <div class="mini-agent-sub">${escapeHtml(role.playerName || "Jugador")} · ${escapeHtml(role.characterName || "Arquitecto")}</div>
              </div>
              <span class="mini-loc-pill">3 Ag.</span>
            </div>
            <div class="sidebar-agent-chips">
              ${role.agents
                .map(
                  (ag) => `
                  <div class="sidebar-agent-line">
                    <span>${escapeHtml(ag.name)}</span>
                    <span style="color:var(--spice-blue);font-weight:600;">${escapeHtml(getSystemName(ag.assignedSystem))}</span>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        `;
      })
      .join("");
  }

  /* ── RENDER MAPA GALÁCTICO SVG ───────────────────────────────────────── */

  function renderGalaxyMap() {
    document.getElementById("galaxy-overview").textContent = fmt(DATA.galaxyState.overview);

    const svg = document.getElementById("galaxy-svg");
    const sysById = Object.fromEntries(DATA.starSystems.map((s) => [s.id, s]));
    const allAgents = getAllActiveAgents();

    const stars = [
      [80, 62], [140, 210], [310, 74], [520, 66], [820, 88], [790, 230],
      [620, 470], [290, 480], [95, 440], [360, 145], [565, 195], [640, 270],
      [255, 275], [840, 445], [130, 505], [510, 340], [740, 485]
    ];

    const starDots = stars
      .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 === 0 ? 1.5 : 1}" fill="#e7d9bf" opacity="${0.22 + (i % 4) * 0.12}" />`)
      .join("");

    const astrolabe = `
      <g opacity="0.22" stroke="#c99b49" fill="none">
        <circle cx="450" cy="260" r="110" stroke-width="0.8" stroke-dasharray="3 5"/>
        <circle cx="450" cy="260" r="215" stroke-width="0.8"/>
        <circle cx="450" cy="260" r="320" stroke-width="0.7" stroke-dasharray="2 7"/>
        <line x1="450" y1="20" x2="450" y2="520" stroke-width="0.5"/>
        <line x1="50" y1="260" x2="850" y2="260" stroke-width="0.5"/>
      </g>
      <text x="26" y="34" fill="#c99b49" opacity="0.75" font-family="Cinzel, serif" font-size="11" letter-spacing="3">CARTOGRAFÍA IMPERIAL · SECTOR CORRINO · 80 A.G.</text>
    `;

    const routesMarkup = DATA.starRoutes
      .map((r) => {
        const a = sysById[r.from];
        const b = sysById[r.to];
        let stroke = "#7c5e2c";
        let dash = "5 5";
        let width = 1.4;
        if (r.status === "ambush") {
          stroke = "#d65548";
          dash = "7 4";
          width = 2.4;
        } else if (r.status === "critical") {
          stroke = "#b8473b";
          dash = "4 4";
          width = 1.6;
        } else if (r.status === "secure") {
          stroke = "#5b8fa6";
          dash = "none";
          width = 1.6;
        }
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 - 7;
        const ambushTag =
          r.status === "ambush"
            ? `<g transform="translate(${mx}, ${my})">
                 <rect x="-78" y="-12" width="156" height="19" rx="3" fill="#230e0c" stroke="#d65548" stroke-width="0.9"/>
                 <text x="0" y="1" text-anchor="middle" fill="#f3a69d" font-size="9.5" font-family="Inter, sans-serif" font-weight="600">✕ EMBOSCADA AL REGENTE</text>
               </g>`
            : "";
        return `
          <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${stroke}" stroke-width="${width}" stroke-dasharray="${dash}" opacity="0.78"/>
          ${ambushTag}
        `;
      })
      .join("");

    const nodesMarkup = DATA.starSystems
      .map((sys) => {
        const isSelected = sys.id === state.selectedSystemId;
        let fill = "#c99b49";
        let ring = "#e0b86b";
        if (sys.threatCode === "critical") {
          fill = "#c8463a";
          ring = "#f0867c";
        } else if (sys.threatCode === "high") {
          fill = "#c97b38";
          ring = "#e9ab6d";
        } else if (sys.threatCode === "medium") {
          fill = "#4f8ca4";
          ring = "#82bdd4";
        }

        const stationed = allAgents.filter((entry) => entry.agent.assignedSystem === sys.id);
        let agentBadgeMarkup = "";
        if (stationed.length === 1) {
          agentBadgeMarkup = `
            <g transform="translate(${sys.x}, ${sys.y + sys.radius + 48})">
              <rect x="-64" y="-12" width="128" height="18" rx="3" fill="#0d222c" stroke="#4f8ca4" stroke-width="1"/>
              <text x="0" y="0" text-anchor="middle" fill="#a8ddf2" font-size="9.5" font-family="Inter, sans-serif" font-weight="600">${escapeHtml(stationed[0].agent.name.slice(0, 18))}</text>
            </g>
          `;
        } else if (stationed.length > 1) {
          const uniqueRoles = [...new Set(stationed.map((e) => e.shortRole))];
          const label = `${stationed.length} Agentes (${uniqueRoles.length} ${uniqueRoles.length === 1 ? "Rol" : "Roles"})`;
          agentBadgeMarkup = `
            <g transform="translate(${sys.x}, ${sys.y + sys.radius + 48})">
              <rect x="-74" y="-12" width="148" height="18" rx="3" fill="#0d222c" stroke="#4f8ca4" stroke-width="1"/>
              <text x="0" y="0" text-anchor="middle" fill="#a8ddf2" font-size="9.5" font-family="Inter, sans-serif" font-weight="600">${escapeHtml(label)}</text>
            </g>
          `;
        }

        return `
          <g class="system-node" data-system-id="${sys.id}">
            ${
              isSelected
                ? `<circle cx="${sys.x}" cy="${sys.y}" r="${sys.radius + 12}" fill="none" stroke="#e0b86b" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.95"/>`
                : ""
            }
            <circle class="node-ring" cx="${sys.x}" cy="${sys.y}" r="${sys.radius + 5}" fill="${fill}" fill-opacity="0.14" stroke="${ring}" stroke-width="${isSelected ? 2 : 1.1}" opacity="${isSelected ? 1 : 0.72}"/>
            <circle cx="${sys.x}" cy="${sys.y}" r="${sys.radius}" fill="#17120e" stroke="${fill}" stroke-width="2.2"/>
            <circle cx="${sys.x}" cy="${sys.y}" r="${sys.id === "corrino" ? 7 : 4.5}" fill="${fill}"/>
            <text x="${sys.x}" y="${sys.y + sys.radius + 19}" text-anchor="middle" fill="#ece2cf" font-family="Cinzel, serif" font-size="${sys.id === "corrino" ? 13 : 11.5}" font-weight="700" letter-spacing="1">${escapeHtml(sys.name.toUpperCase())}</text>
            <text x="${sys.x}" y="${sys.y + sys.radius + 32}" text-anchor="middle" fill="#b8aa92" font-family="Inter, sans-serif" font-size="9.5">${escapeHtml(sys.role.split(" ")[0] === "Centro" ? "Trono Imperial" : sys.threatLevel.split("—")[0].trim())}</text>
            ${agentBadgeMarkup}
          </g>
        `;
      })
      .join("");

    svg.innerHTML = `${astrolabe}${starDots}${routesMarkup}${nodesMarkup}`;

    svg.querySelectorAll(".system-node").forEach((node) => {
      node.addEventListener("click", () => {
        state.selectedSystemId = node.dataset.systemId;
        saveState();
        renderGalaxyMap();
        renderSystemDossier();
      });
    });

    const facGrid = document.getElementById("factions-grid");
    facGrid.innerHTML = DATA.galaxyState.factions
      .map(
        (f) => `
        <div class="faction-card">
          <h4>${escapeHtml(fmt(f.name))}</h4>
          <div class="faction-stance">${escapeHtml(f.stance)}</div>
          <p>${escapeHtml(fmt(f.detail))}</p>
        </div>
      `
      )
      .join("");
  }

  function renderSystemDossier() {
    const sys = DATA.starSystems.find((s) => s.id === state.selectedSystemId) || DATA.starSystems[0];
    const box = document.getElementById("system-dossier");
    const players = getPlayerRoles();

    const deployMarkup = players.length
      ? players
          .map((role) => {
            ensureThreeAgents(role);
            return `
              <div class="deploy-group-block">
                <div class="deploy-group-title">${escapeHtml(role.shortRole)} (${escapeHtml(role.playerName || "Jugador")})</div>
                <div style="display:flex;flex-wrap:wrap;gap:5px;">
                  ${role.agents
                    .map((ag, idx) => {
                      const here = ag.assignedSystem === sys.id;
                      return `
                        <button class="btn btn-sm ${here ? "btn-brass" : ""}" data-deploy-role="${role.id}" data-deploy-idx="${idx}" data-target-system="${sys.id}">
                          ${here ? "✓ " : ""}${escapeHtml(ag.name)}
                        </button>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            `;
          })
          .join("")
      : `<p class="muted" style="font-size:0.82rem;margin:0;">Activa al menos un Rol de Jugador en la pestaña 4 para desplegar agentes.</p>`;

    const arc2Badge = sys.arc2Objective
      ? `<div class="rule-pill-note" style="margin:0 0 12px;border-left-color:var(--spice-blue);"><strong>${escapeHtml(sys.arc2Objective)}</strong> · Objetivo configurable en Cap. 2: Cuarto de Guerra.</div>`
      : "";

    box.innerHTML = `
      <span class="dossier-badge badge-${sys.threatCode}">${escapeHtml(sys.threatLevel)}</span>
      <h3>${escapeHtml(sys.name)}</h3>
      <p class="sub">${escapeHtml(sys.subtitle)}</p>
      ${arc2Badge}

      <div class="dossier-meta">
        <div class="dossier-field">
          <strong>Fuerza Dominante</strong>
          ${escapeHtml(sys.controllingForce)}
        </div>
        <div class="dossier-field">
          <strong>Estado del Frente</strong>
          ${escapeHtml(fmt(sys.warStatus))}
        </div>
        <div class="dossier-field">
          <strong>Actividad de Máquinas Pensantes</strong>
          ${escapeHtml(sys.machineActivity)}
        </div>
        <div class="dossier-field">
          <strong>Valor Estratégico</strong>
          ${escapeHtml(fmt(sys.strategicValue))}
        </div>
      </div>

      <div style="margin-bottom:14px;">
        <strong style="font-size:0.74rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--brass);">Ganchos de Aventura</strong>
        <ul class="hook-list">
          ${sys.hooks.map((h) => `<li>${escapeHtml(fmt(h))}</li>`).join("")}
        </ul>
      </div>

      <div style="border-top:1px solid var(--border-subtle);padding-top:12px;">
        <strong style="display:block;font-size:0.74rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--spice-blue);margin-bottom:8px;">
          Posicionar Agentes en ${escapeHtml(sys.name)}
        </strong>
        ${deployMarkup}
      </div>
    `;

    box.querySelectorAll("[data-deploy-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const role = state.roles.find((r) => r.id === btn.dataset.deployRole);
        const idx = parseInt(btn.dataset.deployIdx, 10);
        if (!role || !role.agents[idx]) return;
        role.agents[idx].assignedSystem = btn.dataset.targetSystem;
        saveState();
        renderGalaxyMap();
        renderSystemDossier();
        renderSidebarRoster();
        renderRolesGrid();
        renderChapter2();
        showToast(`${role.agents[idx].name} (${role.shortRole}) posicionado en ${sys.name}.`);
      });
    });
  }

  /* ── RENDER CAPÍTULO 1 ───────────────────────────────────────────────── */

  function renderChapter1() {
    const ch = DATA.chapter1;
    document.getElementById("cap1-premise").textContent = fmt(ch.premise);

    const objBox = document.getElementById("cap1-objectives");
    objBox.innerHTML = ch.objectives
      .map((obj) => {
        const done = !!state.completedObjectives[obj.id];
        return `
          <div class="objective-card ${done ? "completed" : ""} ${obj.type === "Bonus" ? "bonus" : ""}" data-obj-id="${obj.id}">
            <div class="obj-check">${done ? "✓" : ""}</div>
            <div>
              <div class="obj-type">Objetivo ${escapeHtml(obj.type)}</div>
              <div class="obj-title">${escapeHtml(fmt(obj.title))}</div>
              <p class="obj-desc">${escapeHtml(fmt(obj.detail))}</p>
            </div>
          </div>
        `;
      })
      .join("");

    objBox.querySelectorAll(".objective-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.dataset.objId;
        state.completedObjectives[id] = !state.completedObjectives[id];
        saveState();
        renderChapter1();
        renderChapter2();
      });
    });

    const scenesBox = document.getElementById("cap1-scenes");
    scenesBox.innerHTML = ch.scenes
      .map(
        (sc, idx) => `
        <article class="scene-item ${idx === 0 ? "open" : ""}">
          <button class="scene-trigger" type="button">
            <div class="scene-trigger-left">
              <span class="scene-num">${escapeHtml(sc.number)}</span>
              <span class="scene-title">${escapeHtml(sc.title)}</span>
              <span class="scene-mode">· ${escapeHtml(sc.mode)}</span>
            </div>
            <span class="scene-chevron" style="color:var(--brass);">▾</span>
          </button>
          <div class="scene-body">
            <div class="read-aloud">${escapeHtml(fmt(sc.readAloud))}</div>
            <p style="font-size:0.9rem;color:var(--sand-muted);margin:0 0 10px;"><strong style="color:var(--sand);">Guía del Master:</strong> ${escapeHtml(fmt(sc.gmGuidance))}</p>
            <div class="gm-box">
              <h4>Pruebas 2d20 Sugeridas</h4>
              <ul>
                ${sc.tests.map((t) => `<li>${escapeHtml(fmt(t))}</li>`).join("")}
              </ul>
            </div>
            <div class="gm-box" style="border-left:2px solid var(--spice-blue);">
              <h4>Clave Arquitecto / Agentes</h4>
              <p style="margin:0;color:var(--sand-muted);">${escapeHtml(fmt(sc.architectTip))}</p>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    scenesBox.querySelectorAll(".scene-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.parentElement.classList.toggle("open");
      });
    });

    document.getElementById("cap1-rewards").innerHTML = `
      <li><strong>Descubrir al Espía:</strong> ${escapeHtml(fmt(ch.rewards.successSpy))}</li>
      <li><strong>Asegurar Aliados:</strong> ${escapeHtml(fmt(ch.rewards.successAllies))}</li>
      <li><strong>Bonus (Favor del Regente):</strong> ${escapeHtml(fmt(ch.rewards.bonusFavor))}</li>
    `;
  }

  /* ── RENDER CAPÍTULO 2: EL CUARTO DE GUERRA (CIERRE ARCO I) ──────────── */

  function renderChapter2() {
    const ch = DATA.chapter2;
    if (!ch) return;

    document.getElementById("cap2-kicker").textContent =
      `ARCO I · CAPÍTULO 2 · ${fmt("{HOMEWORLD}").toUpperCase()} · CIERRE DEL ARCO I`;
    document.getElementById("cap2-premise").textContent = fmt(ch.premise);

    // 1. Balance heredado del Capítulo 1
    const allAgents = getAllActiveAgents();
    const deployedToArc2 = allAgents.filter((e) => ["ix", "bela-tegeuse", "richese"].includes(e.agent.assignedSystem)).length;
    const hasBonusSeal = state.clocks.favor >= 4;
    const spySolved = !!state.completedObjectives["obj-spy"];
    const alliesSolved = !!state.completedObjectives["obj-allies"];

    document.getElementById("cap2-inherited-summary").innerHTML = `
      <div class="inherited-pill ${spySolved ? "earned" : ""}">
        <strong>Inteligencia Cap. 1 (Espía)</strong>
        ${spySolved ? "✓ Soren Kaelis desenmascarado: pistas directas hacia Ix y Bela Tegeuse." : "Pendiente en Cap. 1: el rastro de la filtración aún no está cerrado."}
      </div>
      <div class="inherited-pill ${alliesSolved ? "earned" : ""}">
        <strong>Coalición Interna (Aliados)</strong>
        ${alliesSolved ? "✓ Lady Mirella y Cmdte. Garrick asesoran en el Cuarto de Guerra." : "Pendiente en Cap. 1: desconfianza residual en el consejo menor."}
      </div>
      <div class="inherited-pill ${hasBonusSeal ? "earned" : ""}">
        <strong>Bonus · Favor de ${escapeHtml(fmt("{HEIR}"))}</strong>
        ${hasBonusSeal ? "✓ Sello de Mando del Regente (Calidad 2) activo para el despliegue." : `Favor actual: ${state.clocks.favor}/5 (se requiere 4+ para el Sello de Mando).`}
      </div>
      <div class="inherited-pill ${deployedToArc2 === allAgents.length && allAgents.length > 0 ? "earned" : ""}">
        <strong>Cobertura de Despliegue</strong>
        ${deployedToArc2} de ${allAgents.length} Agentes asignados a los 3 planetas del Arco II.
      </div>
    `;

    // 2. Objetivos del Capítulo 2
    const objBox = document.getElementById("cap2-objectives");
    objBox.innerHTML = ch.objectives
      .map((obj) => {
        const done = !!state.completedObjectives[obj.id];
        return `
          <div class="objective-card ${done ? "completed" : ""}" data-c2-obj="${obj.id}">
            <div class="obj-check">${done ? "✓" : ""}</div>
            <div>
              <div class="obj-type">Objetivo ${escapeHtml(obj.type)}</div>
              <div class="obj-title">${escapeHtml(fmt(obj.title))}</div>
              <p class="obj-desc">${escapeHtml(fmt(obj.detail))}</p>
            </div>
          </div>
        `;
      })
      .join("");

    objBox.querySelectorAll("[data-c2-obj]").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.dataset.c2Obj;
        state.completedObjectives[id] = !state.completedObjectives[id];
        saveState();
        renderChapter2();
      });
    });

    // 3. Los 3 Objetivos Planetarios del Arco II
    const missionsGrid = document.getElementById("warroom-missions-grid");
    missionsGrid.innerHTML = ch.warRoomMissions
      .map((m) => {
        const orderVal = state.arc2MissionOrder[m.id] || 1;
        const assigned = allAgents.filter((e) => e.agent.assignedSystem === m.systemId);
        let coverageLabel = "Sin cobertura";
        let coverageColor = "#ef9186";
        if (assigned.length >= 1 && assigned.length <= 2) {
          coverageLabel = "Célula mínima";
          coverageColor = "#e9ab6d";
        } else if (assigned.length >= 3 && assigned.length <= 4) {
          coverageLabel = "Fuerza sólida";
          coverageColor = "#95cc9f";
        } else if (assigned.length >= 5) {
          coverageLabel = "Operación reforzada";
          coverageColor = "#a8ddf2";
        }

        return `
          <article class="warroom-mission-card accent-${m.accent}">
            <div class="mission-card-top">
              <span class="agent-tag">${escapeHtml(m.code)}</span>
              <select class="mission-order-select" data-mission-order="${m.id}" title="Orden de juego en el Arco II">
                <option value="1" ${orderVal === 1 ? "selected" : ""}>1.ª Misión Arco II</option>
                <option value="2" ${orderVal === 2 ? "selected" : ""}>2.ª Misión Arco II</option>
                <option value="3" ${orderVal === 3 ? "selected" : ""}>3.ª Misión Arco II</option>
              </select>
            </div>

            <div>
              <div class="mission-planet-line">${escapeHtml(m.planetLabel)} · ${escapeHtml(m.missionType)}</div>
              <h4>${escapeHtml(m.title)}</h4>
            </div>

            <div class="mission-coverage-bar">
              <span><strong>${assigned.length}</strong> ${assigned.length === 1 ? "Agente asignado" : "Agentes asignados"}</span>
              <span style="color:${coverageColor};font-weight:600;">${coverageLabel}</span>
            </div>

            <div class="mission-assigned-list">
              ${
                assigned.length > 0
                  ? assigned
                      .map((e) => `<span class="assigned-agent-tag">${escapeHtml(e.agent.name)} · ${escapeHtml(e.shortRole)}</span>`)
                      .join("")
                  : `<span class="muted" style="font-size:0.76rem;font-style:italic;">Ningún agente asignado aún a este planeta.</span>`
              }
            </div>

            <div class="mission-detail-block">
              <strong>Objetivo:</strong> ${escapeHtml(fmt(m.goal))}
            </div>
            <div class="mission-detail-block">
              <strong>Perfil Ideal:</strong> ${escapeHtml(m.idealAgents)}
            </div>
            <div class="mission-detail-block">
              <strong>Preparación Arquitecto (2d20):</strong> ${escapeHtml(fmt(m.architectPrep))}
            </div>
            <div class="mission-detail-block">
              <strong>Éxito:</strong> ${escapeHtml(fmt(m.successReward))}<br>
              <strong>Riesgo si falla / se retrasa:</strong> ${escapeHtml(fmt(m.failureRisk))}
            </div>
          </article>
        `;
      })
      .join("");

    missionsGrid.querySelectorAll("[data-mission-order]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const targetId = sel.dataset.missionOrder;
        const newOrder = parseInt(sel.value, 10);
        const oldOrder = state.arc2MissionOrder[targetId];
        // Intercambiar con la misión que tenía ese número para mantener 1, 2, 3 únicos
        Object.keys(state.arc2MissionOrder).forEach((k) => {
          if (k !== targetId && state.arc2MissionOrder[k] === newOrder) {
            state.arc2MissionOrder[k] = oldOrder;
          }
        });
        state.arc2MissionOrder[targetId] = newOrder;
        saveState();
        renderChapter2();
        renderArc2();
        renderRolesGrid();
        showToast("Orden de misiones del Arco II actualizado.");
      });
    });

    // 4. Mesa de Reparto Rápido por Jugador
    const dispatchBox = document.getElementById("warroom-dispatch-board");
    const players = getPlayerRoles();
    if (players.length === 0) {
      dispatchBox.innerHTML = `<p class="muted" style="font-size:0.86rem;">Activa al menos un Rol de Jugador en la pestaña 6 (Hoja de Casa → Los 15 Roles) para repartir agentes.</p>`;
    } else {
      dispatchBox.innerHTML = players
        .map((role) => {
          ensureThreeAgents(role);
          return `
            <div class="dispatch-role-card">
              <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;">
                <div>
                  <strong style="font-family:var(--font-display);font-size:0.95rem;color:var(--sand);">${escapeHtml(role.shortRole)}</strong>
                  <span class="muted" style="font-size:0.78rem;"> · ${escapeHtml(role.playerName || "Jugador")} (${escapeHtml(role.characterName || "Arquitecto")})</span>
                </div>
                <span class="mini-loc-pill">3 Agentes</span>
              </div>
              ${role.agents
                .map((ag, idx) => {
                  const s = ag.assignedSystem;
                  return `
                    <div class="dispatch-agent-item">
                      <div class="dispatch-agent-meta">
                        <strong style="color:var(--sand);">${escapeHtml(ag.name)}</strong>
                        <span class="muted" style="font-size:0.74rem;">${escapeHtml(ag.specialty || "Agente de campo")}</span>
                      </div>
                      <div class="dispatch-btn-row">
                        <button type="button" class="dispatch-btn ${s === "ix" ? "active-ix" : ""}" data-wr-role="${role.id}" data-wr-idx="${idx}" data-wr-sys="ix">Espionaje (Ix)</button>
                        <button type="button" class="dispatch-btn ${s === "bela-tegeuse" ? "active-bela" : ""}" data-wr-role="${role.id}" data-wr-idx="${idx}" data-wr-sys="bela-tegeuse">Asalto (Bela T.)</button>
                        <button type="button" class="dispatch-btn ${s === "richese" ? "active-richese" : ""}" data-wr-role="${role.id}" data-wr-idx="${idx}" data-wr-sys="richese">Alianzas (Richese)</button>
                        <button type="button" class="dispatch-btn ${s === "corrino" ? "active-corrino" : ""}" data-wr-role="${role.id}" data-wr-idx="${idx}" data-wr-sys="corrino">Reserva (Corrino)</button>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `;
        })
        .join("");

      dispatchBox.querySelectorAll("[data-wr-role]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const role = state.roles.find((r) => r.id === btn.dataset.wrRole);
          const idx = parseInt(btn.dataset.wrIdx, 10);
          if (!role || !role.agents[idx]) return;
          role.agents[idx].assignedSystem = btn.dataset.wrSys;
          saveState();
          renderChapter2();
          renderArc2();
          renderGalaxyMap();
          renderSystemDossier();
          renderSidebarRoster();
          renderRolesGrid();
          showToast(`${role.agents[idx].name} asignado a ${getSystemName(btn.dataset.wrSys)}.`);
        });
      });
    }

    // 5. Panel de Sello / Cierre del Arco I
    const orderedMissions = [...ch.warRoomMissions].sort(
      (a, b) => (state.arc2MissionOrder[a.id] || 9) - (state.arc2MissionOrder[b.id] || 9)
    );
    const sequenceStr = orderedMissions
      .map((m, i) => `<strong>${i + 1}.º</strong> ${escapeHtml(m.shortTitle)}`)
      .join(" → ");

    const sealBox = document.getElementById("warroom-seal-box");
    sealBox.classList.toggle("sealed", !!state.arc1Sealed);
    sealBox.innerHTML = `
      <div>
        <div class="agent-tag" style="color:${state.arc1Sealed ? "#95cc9f" : "var(--brass)"};">
          ${state.arc1Sealed ? "✓ ARCO I CERRADO — ÓRDENES DE SALTO SELLADAS" : "CIERRE DEL ARCO I · ORDEN DE MISIONES DEL ARCO II"}
        </div>
        <div style="font-size:0.9rem;color:var(--sand);margin-top:4px;">Secuencia elegida para el Arco II: ${sequenceStr}</div>
        <div class="muted" style="font-size:0.8rem;margin-top:2px;">
          ${state.arc1Sealed
            ? "Los agentes han partido hacia los tres frentes. El Arco I queda concluido y el Arco II listo para comenzar."
            : "Cuando los jugadores confirmen el reparto de sus agentes y el orden, sella el despliegue para concluir el Arco I."}
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <button type="button" class="btn ${state.arc1Sealed ? "" : "btn-brass"}" id="btn-seal-arc1">
          ${state.arc1Sealed ? "Reabrir Consejo de Guerra" : "Sellar Despliegue y Cerrar Arco I"}
        </button>
        ${state.arc1Sealed ? `<button type="button" class="btn btn-brass" id="btn-goto-arc2-now">Ir al Arco II →</button>` : ""}
      </div>
    `;

    document.getElementById("btn-seal-arc1").addEventListener("click", () => {
      state.arc1Sealed = !state.arc1Sealed;
      if (state.arc1Sealed) {
        state.completedObjectives["c2-obj-deploy"] = true;
      }
      saveState();
      renderHeaderAndArcs();
      renderChapter2();
      renderArc2();
      renderRolesGrid();
      showToast(state.arc1Sealed ? "Arco I concluido. ¡Despliegue hacia el Arco II sellado!" : "Consejo de Guerra reabierto para ajustes.");
    });

    const btnGotoArc2 = document.getElementById("btn-goto-arc2-now");
    if (btnGotoArc2) {
      btnGotoArc2.addEventListener("click", () => activateTab("tab-arco2"));
    }

    // 6. Guión por Escenas del Capítulo 2
    const scenesBox = document.getElementById("cap2-scenes");
    scenesBox.innerHTML = ch.scenes
      .map(
        (sc, idx) => `
        <article class="scene-item ${idx === 0 ? "open" : ""}">
          <button class="scene-trigger" type="button">
            <div class="scene-trigger-left">
              <span class="scene-num">${escapeHtml(sc.number)}</span>
              <span class="scene-title">${escapeHtml(fmt(sc.title))}</span>
              <span class="scene-mode">· ${escapeHtml(sc.mode)}</span>
            </div>
            <span class="scene-chevron" style="color:var(--brass);">▾</span>
          </button>
          <div class="scene-body">
            <div class="read-aloud">${escapeHtml(fmt(sc.readAloud))}</div>
            <p style="font-size:0.9rem;color:var(--sand-muted);margin:0 0 10px;"><strong style="color:var(--sand);">Guía del Master:</strong> ${escapeHtml(fmt(sc.gmGuidance))}</p>
            <div class="gm-box">
              <h4>Pruebas 2d20 Sugeridas</h4>
              <ul>
                ${sc.tests.map((t) => `<li>${escapeHtml(fmt(t))}</li>`).join("")}
              </ul>
            </div>
            <div class="gm-box" style="border-left:2px solid var(--spice-blue);">
              <h4>Clave Arquitecto / Roles de la Casa</h4>
              <p style="margin:0;color:var(--sand-muted);">${escapeHtml(fmt(sc.architectTip))}</p>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    scenesBox.querySelectorAll(".scene-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.parentElement.classList.toggle("open");
      });
    });
  }

  /* ── RENDER ARCO II: LOS TRES FRENTES (AÑOS 81–87) ───────────────────── */

  function renderArc2() {
    if (!ARC2 || !Array.isArray(ARC2.chapters)) return;

    const allAgents = getAllActiveAgents();
    const orderedChapters = [...ARC2.chapters].sort(
      (a, b) => (state.arc2MissionOrder[a.id] || 9) - (state.arc2MissionOrder[b.id] || 9)
    );
    const unlockedCount = ARC2.chapters.filter((c) => !!state.arc2CompletedChapters[c.id]).length;

    // 1. Línea Temporal de 8 años (Año 80 -> Año 88)
    const tlBox = document.getElementById("arc2-timeline");
    if (tlBox) {
      tlBox.innerHTML = ARC2.timeline
        .map((node) => {
          if (node.role === "arc1") {
            return `
              <div class="timeline-node ${state.arc1Sealed ? "done" : "current"}">
                <span class="timeline-year">${escapeHtml(node.years)}</span>
                <span class="timeline-title">${escapeHtml(node.label)}</span>
                <span class="timeline-sub">${state.arc1Sealed ? "✓ Arco I Cerrado" : "En curso"}</span>
              </div>
            `;
          }
          if (node.role === "arc3") {
            return `
              <div class="timeline-node finale ${unlockedCount === 3 ? "done" : ""}">
                <span class="timeline-year">${escapeHtml(node.years)}</span>
                <span class="timeline-title">${escapeHtml(node.label)}</span>
                <span class="timeline-sub">${unlockedCount === 3 ? "✓ Listo con 3/3 Activos" : `Preparación: ${unlockedCount}/3 Activos`}</span>
              </div>
            `;
          }
          const ch = orderedChapters[node.slotIndex - 1];
          const done = ch && !!state.arc2CompletedChapters[ch.id];
          const isSelected = ch && ch.id === state.activeArc2ChapterId;
          return `
            <div class="timeline-node ${done ? "done" : isSelected ? "current" : ""}" style="cursor:pointer;" data-tl-ch="${ch ? ch.id : ""}">
              <span class="timeline-year">${escapeHtml(node.years)}</span>
              <span class="timeline-title">${ch ? escapeHtml(ch.title) : escapeHtml(node.label)}</span>
              <span class="timeline-sub">${done ? "✓ Activo asegurado" : ch ? escapeHtml(getSystemName(ch.systemId)) : ""}</span>
            </div>
          `;
        })
        .join("");

      tlBox.querySelectorAll("[data-tl-ch]").forEach((el) => {
        el.addEventListener("click", () => {
          if (!el.dataset.tlCh) return;
          state.activeArc2ChapterId = el.dataset.tlCh;
          saveState();
          renderArc2();
        });
      });
    }

    // 2. Bóveda de Activos Estratégicos para el Arco III
    const readyBadge = document.getElementById("arc3-readiness-badge");
    if (readyBadge) {
      readyBadge.textContent = `${unlockedCount} / 3 Activos para Arco III`;
    }

    const vaultBox = document.getElementById("arc2-assets-vault");
    if (vaultBox) {
      vaultBox.innerHTML = orderedChapters
        .map((ch) => {
          const unlocked = !!state.arc2CompletedChapters[ch.id];
          const a = ch.warAsset;
          return `
            <div class="vault-asset-card ${unlocked ? "unlocked" : ""}">
              <div class="vault-asset-head">
                <span class="vault-asset-cat">${escapeHtml(a.category)}</span>
                <span class="faction-pill ${unlocked ? "pill-aliado" : "pill-neutral"}">${unlocked ? "✓ Desbloqueado" : "Pendiente"}</span>
              </div>
              <div class="vault-asset-name">${escapeHtml(a.name)}</div>
              <div style="font-size:0.8rem;color:var(--sand-muted);">${escapeHtml(fmt(a.summary))}</div>
              <div style="font-size:0.77rem;color:var(--brass-bright);border-top:1px solid rgba(255,255,255,0.06);padding-top:6px;">
                ${escapeHtml(fmt(a.arc3Effect))}
              </div>
            </div>
          `;
        })
        .join("");
    }

    // 3. Selector de Capítulos del Arco II (Orden elegido, clicables en cualquier orden)
    const tabsBox = document.getElementById("arc2-chapter-tabs");
    if (tabsBox) {
      tabsBox.innerHTML = orderedChapters
        .map((ch) => {
          const orderNum = state.arc2MissionOrder[ch.id] || 1;
          const active = ch.id === state.activeArc2ChapterId;
          const done = !!state.arc2CompletedChapters[ch.id];
          const assignedCount = allAgents.filter((e) => e.agent.assignedSystem === ch.systemId).length;
          return `
            <button type="button" class="arc2-ch-btn ${active ? "active" : ""}" data-arc2-ch="${ch.id}">
              <div class="ch-top">
                <span class="agent-tag">${orderNum}.ª Misión · ${escapeHtml(getSystemName(ch.systemId))}</span>
                <span class="mini-loc-pill">${done ? "✓ Completado" : `${assignedCount} Ag.`}</span>
              </div>
              <span class="ch-name">${escapeHtml(ch.title)}</span>
              <span style="font-size:0.76rem;color:var(--sand-muted);">${escapeHtml(ch.orderScaling[orderNum].years)}</span>
            </button>
          `;
        })
        .join("");

      tabsBox.querySelectorAll("[data-arc2-ch]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeArc2ChapterId = btn.dataset.arc2Ch;
          saveState();
          renderArc2();
        });
      });
    }

    // 4. Detalle completo del Capítulo seleccionado
    const ch = ARC2.chapters.find((c) => c.id === state.activeArc2ChapterId) || ARC2.chapters[0];
    const orderNum = state.arc2MissionOrder[ch.id] || 1;
    const scaling = ch.orderScaling[orderNum] || ch.orderScaling[1];
    const done = !!state.arc2CompletedChapters[ch.id];
    const clockVal = state.arc2Clocks[ch.id] || 0;
    const assigned = allAgents.filter((e) => e.agent.assignedSystem === ch.systemId);
    const selZoneId = state.arc2SelectedZoneId[ch.id] || ch.tacticalMap.zones[0].id;
    const selZone = ch.tacticalMap.zones.find((z) => z.id === selZoneId) || ch.tacticalMap.zones[0];

    let stageIdx = 0;
    if (clockVal >= 1 && clockVal <= 2) stageIdx = 1;
    else if (clockVal === 3) stageIdx = 2;
    else if (clockVal >= 4 && clockVal <= 5) stageIdx = 3;
    else if (clockVal >= 6) stageIdx = 4;

    // SVG del Mapa Táctico del Capítulo
    const zById = Object.fromEntries(ch.tacticalMap.zones.map((z) => [z.id, z]));
    const linesSvg = ch.tacticalMap.links
      .map((lk) => {
        const a = zById[lk.from];
        const b = zById[lk.to];
        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#8b6d38" stroke-width="1.6" opacity="0.78"/>`;
      })
      .join("");

    const labelsSvg = ch.tacticalMap.links
      .map((lk) => {
        const w = Math.max(94, lk.label.length * 6.2 + 16);
        return `
          <g transform="translate(${lk.lx}, ${lk.ly})">
            <rect x="${-w / 2}" y="-10" width="${w}" height="19" rx="3" fill="#110d0a" stroke="rgba(201,155,73,0.38)" stroke-width="0.9"/>
            <text x="0" y="3" text-anchor="middle" fill="#d3c6af" font-size="9.5" font-family="Inter, sans-serif">${escapeHtml(lk.label)}</text>
          </g>
        `;
      })
      .join("");

    const nodesSvg = ch.tacticalMap.zones
      .map((z) => {
        const isSel = z.id === selZone.id;
        const stroke = z.security >= 3 ? "#c8463a" : z.security === 2 ? "#c99b49" : "#4f8ca4";
        const bg = z.security >= 3 ? "#211210" : "#1b1611";
        return `
          <g class="zone-node" data-a2-zone="${z.id}">
            ${isSel ? `<rect x="${z.x - 104}" y="${z.y - 31}" width="208" height="62" rx="7" fill="none" stroke="#e0b86b" stroke-width="2" stroke-dasharray="4 3"/>` : ""}
            <rect x="${z.x - 98}" y="${z.y - 26}" width="196" height="52" rx="5" fill="${bg}" stroke="${stroke}" stroke-width="${isSel ? 2 : 1.4}"/>
            <text x="${z.x}" y="${z.y - 5}" text-anchor="middle" fill="#ece2cf" font-family="Cinzel, serif" font-size="11" font-weight="700">${escapeHtml(z.shortName)}</text>
            <text x="${z.x}" y="${z.y + 13}" text-anchor="middle" fill="#b8aa92" font-family="Inter, sans-serif" font-size="9.5">${escapeHtml(z.kind)} · Seg. ${z.security}</text>
          </g>
        `;
      })
      .join("");

    const detailBox = document.getElementById("arc2-chapter-detail");
    detailBox.innerHTML = `
      <div class="chapter-hero">
        <img src="${escapeHtml(ch.bannerImage)}" alt="${escapeHtml(ch.title)}">
        <div class="chapter-hero-content">
          <div class="kicker">${escapeHtml(ch.code)} · ${escapeHtml(scaling.years.toUpperCase())} · ${escapeHtml(ch.planetLabel.toUpperCase())}</div>
          <h2>${escapeHtml(ch.title)} — ${escapeHtml(ch.conflictSystem)}</h2>
          <p>${escapeHtml(fmt(ch.premise))}</p>
        </div>
      </div>

      <!-- 3 Cajas Tácticas: Escala Temporal, Agentes Desplegados, Reloj del Capítulo -->
      <div class="arc2-meta-grid">
        <div class="arc2-meta-box" style="border-top:2px solid var(--brass);">
          <h4>Escala Temporal (${orderNum}.ª Misión · ${escapeHtml(scaling.years)})</h4>
          <div style="font-size:0.78rem;color:var(--brass-bright);font-weight:600;margin-bottom:4px;">${escapeHtml(scaling.tag)}</div>
          <p class="muted" style="font-size:0.82rem;margin:0;">${escapeHtml(fmt(scaling.effect))}</p>
        </div>

        <div class="arc2-meta-box" style="border-top:2px solid var(--spice-blue);">
          <h4>Agentes Desplegados en ${escapeHtml(getSystemName(ch.systemId))} (${assigned.length})</h4>
          <div class="mission-assigned-list" style="margin-bottom:8px;">
            ${
              assigned.length > 0
                ? assigned.map((e) => `<span class="assigned-agent-tag">${escapeHtml(e.agent.name)} · ${escapeHtml(e.shortRole)}</span>`).join("")
                : `<span class="muted" style="font-size:0.8rem;font-style:italic;">Sin agentes asignados aún. Asigna desde el Cuarto de Guerra.</span>`
            }
          </div>
          <button type="button" class="btn btn-sm" id="btn-a2-goto-warroom">Ajustar Reparto en Cuarto de Guerra</button>
        </div>

        <div class="arc2-meta-box" style="border-top:2px solid var(--crimson);">
          <div class="clock-header">
            <h4 style="margin:0;">${escapeHtml(ch.clockName)}</h4>
            <span class="clock-score">${clockVal} / 6</span>
          </div>
          <div class="clock-pips">
            ${Array.from({ length: 6 }, (_, i) => `<span class="pip ${i < clockVal ? "filled-danger" : ""}"></span>`).join("")}
          </div>
          <div class="pool-actions" style="justify-content:flex-start;">
            <button type="button" class="btn btn-sm" data-a2-clock="-1">− 1</button>
            <button type="button" class="btn btn-sm btn-crimson" data-a2-clock="1">+ 1 Presión</button>
          </div>
          <div class="clock-note">${escapeHtml(fmt(ch.clockStages[stageIdx]))}</div>
        </div>
      </div>

      <!-- Objetivos del Capítulo -->
      <h3 class="panel-heading">
        <span>Objetivos de «${escapeHtml(ch.title)}»</span>
        <span style="font-size:0.74rem;color:var(--ash);font-family:var(--font-sans);">Haz clic para marcar progreso</span>
      </h3>
      <div class="objectives-grid">
        ${ch.objectives
          .map((obj) => {
            const oDone = !!state.completedObjectives[obj.id];
            return `
              <div class="objective-card ${oDone ? "completed" : ""} ${obj.type === "Bonus" ? "bonus" : ""}" data-a2-obj="${obj.id}">
                <div class="obj-check">${oDone ? "✓" : ""}</div>
                <div>
                  <div class="obj-type">Objetivo ${escapeHtml(obj.type)}</div>
                  <div class="obj-title">${escapeHtml(fmt(obj.title))}</div>
                  <p class="obj-desc">${escapeHtml(fmt(obj.detail))}</p>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>

      <!-- Mapa Táctico del Conflicto del Capítulo -->
      <h3 class="panel-heading"><span>Mapa Táctico del Conflicto — ${escapeHtml(ch.planetLabel)}</span></h3>
      <div class="map-layout" style="margin-bottom:18px;">
        <div class="starmap-frame">
          <svg class="espionage-svg" viewBox="0 0 840 420" role="img" aria-label="${escapeHtml(ch.tacticalMap.title)}">
            <text x="18" y="24" fill="#c99b49" opacity="0.75" font-family="Cinzel, serif" font-size="11" letter-spacing="2">${escapeHtml(ch.tacticalMap.title)}</text>
            ${linesSvg}
            ${labelsSvg}
            ${nodesSvg}
          </svg>
        </div>

        <div class="system-dossier">
          <span class="dossier-badge ${selZone.security >= 3 ? "badge-critical" : "badge-hub"}">Seguridad / Defensa: Calidad ${selZone.security}</span>
          <h3>${escapeHtml(selZone.name)}</h3>
          <p class="sub">${escapeHtml(selZone.kind)}</p>
          <div class="dossier-meta">
            <div class="dossier-field">
              <strong>Activo de Seguridad / Defensa</strong>
              ${escapeHtml(fmt(selZone.asset))}
            </div>
            <div class="dossier-field">
              <strong>Ocupantes / Presencia</strong>
              ${escapeHtml(fmt(selZone.occupants))}
            </div>
          </div>
          <div class="clue-card">
            <div class="clue-dc">Claves Tácticas y Pruebas 2d20</div>
            <div>${escapeHtml(fmt(selZone.clues))}</div>
          </div>
        </div>
      </div>

      <!-- Desbloqueo del Activo Estratégico para el Arco III -->
      <div class="arc2-complete-bar ${done ? "completed" : ""}">
        <div>
          <div class="agent-tag" style="color:${done ? "#95cc9f" : "var(--brass)"};">
            ${done ? "✓ ACTIVO ESTRATÉGICO ASEGURADO PARA EL ARCO III" : "RECOMPENSA DE CAMPAÑA PARA EL ARCO III (AÑO 88)"}
          </div>
          <div style="font-family:var(--font-display);font-size:1.02rem;color:var(--sand);margin-top:2px;">${escapeHtml(ch.warAsset.name)} (${escapeHtml(ch.warAsset.category)})</div>
          <div class="muted" style="font-size:0.82rem;margin-top:2px;">${escapeHtml(fmt(ch.warAsset.arc3Effect))}</div>
        </div>
        <button type="button" class="btn ${done ? "" : "btn-brass"}" id="btn-toggle-arc2-complete">
          ${done ? "Marcar como Pendiente" : "Completar Capítulo y Desbloquear Activo"}
        </button>
      </div>

      <!-- Guión por Escenas (4 Escenas) -->
      <h3 class="panel-heading"><span>Guión por Escenas — ${escapeHtml(ch.title)}</span></h3>
      <div class="scene-list" id="arc2-scenes-list">
        ${ch.scenes
          .map(
            (sc, idx) => `
            <article class="scene-item ${idx === 0 ? "open" : ""}">
              <button class="scene-trigger" type="button">
                <div class="scene-trigger-left">
                  <span class="scene-num">${escapeHtml(sc.number)}</span>
                  <span class="scene-title">${escapeHtml(fmt(sc.title))}</span>
                  <span class="scene-mode">· ${escapeHtml(sc.mode)}</span>
                </div>
                <span class="scene-chevron" style="color:var(--brass);">▾</span>
              </button>
              <div class="scene-body">
                <div class="read-aloud">${escapeHtml(fmt(sc.readAloud))}</div>
                <p style="font-size:0.9rem;color:var(--sand-muted);margin:0 0 10px;"><strong style="color:var(--sand);">Guía del Master:</strong> ${escapeHtml(fmt(sc.gmGuidance))}</p>
                <div class="gm-box">
                  <h4>Pruebas 2d20 Sugeridas</h4>
                  <ul>${sc.tests.map((t) => `<li>${escapeHtml(fmt(t))}</li>`).join("")}</ul>
                </div>
                <div class="gm-box" style="border-left:2px solid var(--spice-blue);">
                  <h4>Apoyo desde Modo Arquitecto</h4>
                  <p style="margin:0;color:var(--sand-muted);">${escapeHtml(fmt(sc.architectTip))}</p>
                </div>
              </div>
            </article>
          `
          )
          .join("")}
      </div>

      <!-- PNJs y Adversarios del Capítulo -->
      <h3 class="panel-heading" style="margin-top:22px;"><span>PNJs y Adversarios — ${escapeHtml(ch.planetLabel)}</span></h3>
      <div class="npc-grid">
        ${ch.npcs
          .map((n) => {
            const dHtml = Object.entries(n.drives)
              .map(([k, v]) => `<div class="stat-cell"><span class="k">${k}</span><span class="v">${v}</span></div>`)
              .join("");
            const sHtml = Object.entries(n.skills)
              .map(([k, v]) => `<div class="stat-cell"><span class="k">${k}</span><span class="v">${v}</span></div>`)
              .join("");
            return `
              <article class="npc-card faction-${n.faction}">
                <div class="npc-header">
                  <div>
                    <h3>${escapeHtml(fmt(n.name))}</h3>
                    <div class="npc-title">${escapeHtml(fmt(n.role))}</div>
                  </div>
                  <span class="faction-pill pill-${n.faction}">${escapeHtml(n.faction)}</span>
                </div>
                <div class="drive-quote">${escapeHtml(fmt(n.driveStatement))}</div>
                <div>
                  <div style="font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--brass);margin-bottom:4px;">Impulsos</div>
                  <div class="stat-strip">${dHtml}</div>
                </div>
                <div>
                  <div style="font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--spice-blue);margin-bottom:4px;">Habilidades</div>
                  <div class="stat-strip">${sHtml}</div>
                </div>
                <div style="font-size:0.81rem;color:var(--sand-muted);line-height:1.5;">
                  <strong>Enfoques:</strong> ${escapeHtml(n.focuses)}<br>
                  <strong>Talento:</strong> ${escapeHtml(fmt(n.talent))}
                </div>
                <div class="secret-box ${state.hideSpoilers ? "blurred" : ""}" title="Haz clic para mostrar u ocultar secreto">
                  <strong style="font-size:0.72rem;letter-spacing:0.1em;text-transform:uppercase;color:#f09c92;display:block;margin-bottom:3px;">Secreto del GM</strong>
                  <span class="secret-text">${escapeHtml(fmt(n.secret))}</span>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;

    // Listeners internos del Capítulo de Arco II
    document.getElementById("btn-a2-goto-warroom").addEventListener("click", () => activateTab("tab-cap2"));

    detailBox.querySelectorAll("[data-a2-clock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const delta = parseInt(btn.dataset.a2Clock, 10);
        state.arc2Clocks[ch.id] = Math.max(0, Math.min(6, (state.arc2Clocks[ch.id] || 0) + delta));
        saveState();
        renderArc2();
      });
    });

    detailBox.querySelectorAll("[data-a2-obj]").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.dataset.a2Obj;
        state.completedObjectives[id] = !state.completedObjectives[id];
        saveState();
        renderArc2();
      });
    });

    detailBox.querySelectorAll("[data-a2-zone]").forEach((node) => {
      node.addEventListener("click", () => {
        state.arc2SelectedZoneId[ch.id] = node.dataset.a2Zone;
        saveState();
        renderArc2();
      });
    });

    document.getElementById("btn-toggle-arc2-complete").addEventListener("click", () => {
      state.arc2CompletedChapters[ch.id] = !state.arc2CompletedChapters[ch.id];
      saveState();
      renderHeaderAndArcs();
      renderArc2();
      renderArc3();
      renderRolesGrid();
      showToast(
        state.arc2CompletedChapters[ch.id]
          ? `¡Activo «${ch.warAsset.name}» desbloqueado para el Arco III!`
          : `Capítulo «${ch.title}» marcado como pendiente.`
      );
    });

    detailBox.querySelectorAll(".scene-trigger").forEach((btn) => {
      btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
    });

    detailBox.querySelectorAll(".secret-box").forEach((box) => {
      box.addEventListener("click", () => box.classList.toggle("blurred"));
    });
  }

  /* ── RENDER ARCO III: EL JUICIO DE CORRIN (AÑO 88) ───────────────────── */

  function getArc3ChampionNames() {
    const players = getPlayerRoles();
    if (players.length === 0) return "los campeones de la Casa";
    const names = players.map((role) => {
      ensureThreeAgents(role);
      const idx = state.arc3Champions[role.id] != null ? state.arc3Champions[role.id] : 0;
      const ag = role.agents[idx] || role.agents[0];
      return ag ? `${ag.name} (${role.shortRole})` : role.shortRole;
    });
    return names.join(", ");
  }

  function renderArc3() {
    if (!ARC3) return;

    const players = getPlayerRoles();

    // Construir lista de recursos asignables (Activos Arco I/II + Roles de Jugadores)
    const resources = [
      {
        id: "res-seal",
        name: "Sello de Mando del Regente",
        shortName: "Sello del Regente",
        source: "Bonus Arco I (Favor ≥ 4)",
        power: 2,
        unlocked: state.clocks.favor >= 4
      }
    ];

    const shortAssetNames = {
      "asset-omnius-matrix": "Matriz de Omnius",
      "asset-assault-fleet": "Flotilla de Asalto",
      "asset-safe-charts": "Cartas de Salto"
    };

    if (ARC2 && Array.isArray(ARC2.chapters)) {
      ARC2.chapters.forEach((c) => {
        resources.push({
          id: c.warAsset.id,
          name: c.warAsset.name,
          shortName: shortAssetNames[c.warAsset.id] || c.warAsset.name,
          source: `Arco II · ${getSystemName(c.systemId)}`,
          power: 4,
          unlocked: !!state.arc2CompletedChapters[c.id]
        });
      });
    }

    players.forEach((role) => {
      resources.push({
        id: `res-role-${role.id}`,
        name: `${role.shortRole} — ${role.characterName || role.playerName || "Arquitecto"}`,
        shortName: role.shortRole,
        source: `Rol de la Casa (${role.playerName || "Jugador"})`,
        power: 2,
        unlocked: true
      });
      if (!state.arc3Allocations[`res-role-${role.id}`]) {
        state.arc3Allocations[`res-role-${role.id}`] = "theater-assault";
      }
    });

    // ── SUB A: CAP. III-1 CONSEJO DE ARQUITECTOS (DESTINAR RECURSOS) ──
    const cap1 = ARC3.chapter1;
    const theaterTotals = {};
    ARC3.theaters.forEach((t) => {
      theaterTotals[t.id] = { power: 0, items: [] };
    });
    resources.forEach((res) => {
      if (!res.unlocked) return;
      const assignedTheater = state.arc3Allocations[res.id] || "theater-orbital";
      if (theaterTotals[assignedTheater]) {
        theaterTotals[assignedTheater].power += res.power;
        theaterTotals[assignedTheater].items.push(res);
      }
    });

    const sub1 = document.getElementById("arc3-sub-cap1");
    sub1.innerHTML = `
      <div class="chapter-hero">
        <img src="${escapeHtml(cap1.bannerImage)}" alt="${escapeHtml(cap1.title)}">
        <div class="chapter-hero-content">
          <div class="kicker">${escapeHtml(cap1.code)} · MODO ARQUITECTO · AÑO 88</div>
          <h2>${escapeHtml(cap1.title)} — Destinación de Recursos</h2>
          <p>${escapeHtml(fmt(cap1.premise))}</p>
        </div>
      </div>

      <!-- 3 Teatros de la Gran Batalla Galáctica -->
      <h3 class="panel-heading">
        <span>Balance de los 3 Teatros de la Batalla de Corrin</span>
        <span style="font-size:0.74rem;color:var(--ash);font-family:var(--font-sans);">Calculado en vivo según los recursos asignados</span>
      </h3>
      <div class="theaters-grid">
        ${ARC3.theaters
          .map((t) => {
            const info = theaterTotals[t.id];
            let statusTxt = "Vulnerable";
            let statusCol = "#ef9186";
            if (info.power >= 2 && info.power <= 5) {
              statusTxt = "Sostenible";
              statusCol = "#e9ab6d";
            } else if (info.power >= 6) {
              statusTxt = "Superioridad Táctica";
              statusCol = "#95cc9f";
            }
            return `
              <article class="theater-card accent-${t.accent}">
                <h4 style="margin:0;font-family:var(--font-display);font-size:0.96rem;color:var(--sand);">${escapeHtml(t.name)}</h4>
                <div class="theater-power-pill">
                  <span>Fuerza Comprometida: <strong>+${info.power}</strong></span>
                  <span style="color:${statusCol};font-weight:600;">${statusTxt}</span>
                </div>
                <div class="mission-assigned-list">
                  ${
                    info.items.length
                      ? info.items.map((it) => `<span class="assigned-agent-tag">${escapeHtml(it.shortName)} (+${it.power})</span>`).join("")
                      : `<span class="muted" style="font-size:0.76rem;font-style:italic;">Sin recursos destinados todavía.</span>`
                  }
                </div>
                <p class="muted" style="font-size:0.8rem;margin:2px 0 0;">${escapeHtml(fmt(t.role))}</p>
                <div style="font-size:0.77rem;color:var(--brass-bright);border-top:1px solid rgba(255,255,255,0.06);padding-top:6px;">
                  ${escapeHtml(fmt(t.benefit))}
                </div>
              </article>
            `;
          })
          .join("")}
      </div>

      <!-- Asignador Interactivo de Activos y Roles -->
      <h3 class="panel-heading">
        <span>Tablero de Destinación de Recursos (Activos Arco I/II + Roles de la Casa)</span>
        <button type="button" class="btn btn-sm" id="btn-a3-goto-arc2">Revisar Activos en Arco II</button>
      </h3>
      <div class="resource-allocator-list">
        ${resources
          .map((res) => {
            const sel = state.arc3Allocations[res.id] || "theater-orbital";
            return `
              <div class="resource-row-card ${res.unlocked ? "" : "locked-res"}">
                <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;">
                  <strong style="font-size:0.88rem;color:var(--sand);">${escapeHtml(res.name)}</strong>
                  <span class="mini-loc-pill">${res.unlocked ? `Fuerza +${res.power}` : "No desbloqueado"}</span>
                </div>
                <div class="muted" style="font-size:0.76rem;">${escapeHtml(res.source)}</div>
                ${
                  res.unlocked
                    ? `<div class="resource-btn-row">
                         <button type="button" class="dispatch-btn ${sel === "theater-orbital" ? "active-ix" : ""}" data-alloc-id="${res.id}" data-alloc-th="theater-orbital">Bloqueo Orbital</button>
                         <button type="button" class="dispatch-btn ${sel === "theater-assault" ? "active-bela" : ""}" data-alloc-id="${res.id}" data-alloc-th="theater-assault">Asalto al Núcleo</button>
                         <button type="button" class="dispatch-btn ${sel === "theater-shield" ? "active-richese" : ""}" data-alloc-id="${res.id}" data-alloc-th="theater-shield">Escudo de Casa</button>
                       </div>`
                    : `<div class="muted" style="font-size:0.75rem;font-style:italic;">Complétalo en su arco anterior para destinarlo aquí.</div>`
                }
              </div>
            `;
          })
          .join("")}
      </div>

      <!-- Objetivos del Cap. III-1 -->
      <h3 class="panel-heading"><span>Objetivos del Capítulo III-1</span></h3>
      <div class="objectives-grid">
        ${cap1.objectives
          .map((obj) => {
            const oDone = !!state.completedObjectives[obj.id];
            return `
              <div class="objective-card ${oDone ? "completed" : ""} ${obj.type === "Bonus" ? "bonus" : ""}" data-a3-obj="${obj.id}">
                <div class="obj-check">${oDone ? "✓" : ""}</div>
                <div>
                  <div class="obj-type">Objetivo ${escapeHtml(obj.type)}</div>
                  <div class="obj-title">${escapeHtml(fmt(obj.title))}</div>
                  <p class="obj-desc">${escapeHtml(fmt(obj.detail))}</p>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>

      <!-- Escenas del Cap. III-1 -->
      <h3 class="panel-heading">
        <span>Guión por Escenas — Consejo de los Arquitectos</span>
        <button type="button" class="btn btn-sm btn-brass" id="btn-a3-next-cap2">Pasar al Cap. III-2: El Calor de la Batalla →</button>
      </h3>
      <div class="scene-list">
        ${cap1.scenes
          .map(
            (sc, idx) => `
            <article class="scene-item ${idx === 0 ? "open" : ""}">
              <button class="scene-trigger" type="button">
                <div class="scene-trigger-left">
                  <span class="scene-num">${escapeHtml(sc.number)}</span>
                  <span class="scene-title">${escapeHtml(fmt(sc.title))}</span>
                  <span class="scene-mode">· ${escapeHtml(sc.mode)}</span>
                </div>
                <span class="scene-chevron" style="color:var(--brass);">▾</span>
              </button>
              <div class="scene-body">
                <div class="read-aloud">${escapeHtml(fmt(sc.readAloud))}</div>
                <p style="font-size:0.9rem;color:var(--sand-muted);margin:0 0 10px;"><strong style="color:var(--sand);">Guía del Master:</strong> ${escapeHtml(fmt(sc.gmGuidance))}</p>
                <div class="gm-box">
                  <h4>Pruebas 2d20 Sugeridas</h4>
                  <ul>${sc.tests.map((t) => `<li>${escapeHtml(fmt(t))}</li>`).join("")}</ul>
                </div>
                <div class="gm-box" style="border-left:2px solid var(--spice-blue);">
                  <h4>Clave de Arquitectos</h4>
                  <p style="margin:0;color:var(--sand-muted);">${escapeHtml(fmt(sc.architectTip))}</p>
                </div>
              </div>
            </article>
          `
          )
          .join("")}
      </div>
    `;

    // Listeners Sub A
    document.getElementById("btn-a3-goto-arc2").addEventListener("click", () => activateTab("tab-arco2"));
    document.getElementById("btn-a3-next-cap2").addEventListener("click", () => activateArc3Subtab("arc3-sub-cap2"));

    sub1.querySelectorAll("[data-alloc-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.arc3Allocations[btn.dataset.allocId] = btn.dataset.allocTh;
        saveState();
        renderArc3();
        showToast("Recurso destinado en el Consejo de Arquitectos.");
      });
    });

    sub1.querySelectorAll("[data-a3-obj]").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.dataset.a3Obj;
        state.completedObjectives[id] = !state.completedObjectives[id];
        saveState();
        renderArc3();
      });
    });

    sub1.querySelectorAll(".scene-trigger").forEach((btn) => {
      btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
    });

    // ── SUB B: CAP. III-2 EL CALOR DE LA BATALLA (1 AGENTE / JUGADOR) ──
    const cap2 = ARC3.chapter2;
    const vVal = state.arc3VictoryClock || 0;
    const lVal = state.arc3HouseLossClock || 0;

    let vStage = 0;
    if (vVal >= 2 && vVal <= 3) vStage = 1;
    else if (vVal >= 4 && vVal <= 5) vStage = 2;
    else if (vVal >= 6 && vVal <= 7) vStage = 3;
    else if (vVal >= 8) vStage = 4;

    let lStage = 0;
    if (lVal >= 2 && lVal <= 3) lStage = 1;
    else if (lVal >= 4 && lVal <= 5) lStage = 2;
    else if (lVal >= 6) lStage = 3;

    const selZone = cap2.tacticalMap.zones.find((z) => z.id === state.arc3SelectedZoneId) || cap2.tacticalMap.zones[0];
    const zById = Object.fromEntries(cap2.tacticalMap.zones.map((z) => [z.id, z]));
    const linesSvg = cap2.tacticalMap.links
      .map((lk) => {
        const a = zById[lk.from];
        const b = zById[lk.to];
        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#8b6d38" stroke-width="1.6" opacity="0.78"/>`;
      })
      .join("");
    const labelsSvg = cap2.tacticalMap.links
      .map((lk) => {
        const w = Math.max(94, lk.label.length * 6.2 + 16);
        return `
          <g transform="translate(${lk.lx}, ${lk.ly})">
            <rect x="${-w / 2}" y="-10" width="${w}" height="19" rx="3" fill="#110d0a" stroke="rgba(201,155,73,0.38)" stroke-width="0.9"/>
            <text x="0" y="3" text-anchor="middle" fill="#d3c6af" font-size="9.5" font-family="Inter, sans-serif">${escapeHtml(lk.label)}</text>
          </g>
        `;
      })
      .join("");
    const nodesSvg = cap2.tacticalMap.zones
      .map((z) => {
        const isSel = z.id === selZone.id;
        const stroke = z.security >= 4 ? "#e05344" : z.security === 3 ? "#c99b49" : "#4f8ca4";
        const bg = z.security >= 3 ? "#221210" : "#1b1611";
        return `
          <g class="zone-node" data-a3-zone="${z.id}">
            ${isSel ? `<rect x="${z.x - 104}" y="${z.y - 31}" width="208" height="62" rx="7" fill="none" stroke="#e0b86b" stroke-width="2" stroke-dasharray="4 3"/>` : ""}
            <rect x="${z.x - 98}" y="${z.y - 26}" width="196" height="52" rx="5" fill="${bg}" stroke="${stroke}" stroke-width="${isSel ? 2 : 1.4}"/>
            <text x="${z.x}" y="${z.y - 5}" text-anchor="middle" fill="#ece2cf" font-family="Cinzel, serif" font-size="11" font-weight="700">${escapeHtml(z.shortName)}</text>
            <text x="${z.x}" y="${z.y + 13}" text-anchor="middle" fill="#b8aa92" font-family="Inter, sans-serif" font-size="9.5">${escapeHtml(z.kind)} · Def. ${z.security}</text>
          </g>
        `;
      })
      .join("");

    const sub2 = document.getElementById("arc3-sub-cap2");
    sub2.innerHTML = `
      <div class="chapter-hero">
        <img src="${escapeHtml(cap2.bannerImage)}" alt="${escapeHtml(cap2.title)}">
        <div class="chapter-hero-content">
          <div class="kicker">${escapeHtml(cap2.code)} · MODO AGENTE EN PRIMERA LÍNEA · BATALLA DE CORRIN</div>
          <h2>${escapeHtml(cap2.title)} — La Caída de las Máquinas</h2>
          <p>${escapeHtml(fmt(cap2.premise))}</p>
        </div>
      </div>

      <!-- Selector de 1 Agente por Jugador para el Frente de Batalla -->
      <h3 class="panel-heading">
        <span>Vanguardia de ${escapeHtml(state.house.name)} — Selecciona 1 Agente por Jugador</span>
        <span class="mini-loc-pill">${players.length} ${players.length === 1 ? "Agente en Frente" : "Agentes en Frente"}</span>
      </h3>
      <p class="muted" style="font-size:0.84rem;margin:0 0 12px;">Cada jugador elige <strong>1 único Agente</strong> de su célula para interpretarlo directamente en el calor de la Batalla de Corrin. Los otros 2 permanecen en retaguardia/escolta.</p>

      <div class="champion-selector-grid">
        ${
          players.length
            ? players
                .map((role) => {
                  ensureThreeAgents(role);
                  const chosenIdx = state.arc3Champions[role.id] != null ? state.arc3Champions[role.id] : 0;
                  return `
                    <div class="champion-player-card">
                      <div>
                        <strong style="font-family:var(--font-display);font-size:0.94rem;color:var(--sand);">${escapeHtml(role.playerName || "Jugador")}</strong>
                        <span class="muted" style="font-size:0.78rem;"> · ${escapeHtml(role.shortRole)}</span>
                      </div>
                      ${role.agents
                        .map((ag, idx) => {
                          const isChosen = idx === chosenIdx;
                          return `
                            <div style="display:flex;gap:5px;align-items:stretch;">
                              <button type="button" class="champion-option-btn ${isChosen ? "selected" : ""}" data-champ-role="${role.id}" data-champ-idx="${idx}" style="flex:1;">
                                <div>
                                  <div style="font-weight:600;font-size:0.84rem;">${escapeHtml(ag.name)}</div>
                                  <div style="font-size:0.73rem;color:var(--ash);">${escapeHtml(ag.specialty || "Agente de campo")}</div>
                                </div>
                                <span style="font-size:0.72rem;font-weight:700;color:${isChosen ? "var(--brass-bright)" : "var(--ash)"};white-space:nowrap;">
                                  ${isChosen ? "★ FRENTE" : "Retaguardia"}
                                </span>
                              </button>
                              ${ag.catalogId ? `<button type="button" class="btn btn-sm" data-a3-view-stat="${ag.catalogId}" title="Ver ficha 2d20">Ficha</button>` : ""}
                            </div>
                          `;
                        })
                        .join("")}
                    </div>
                  `;
                })
                .join("")
            : `<p class="muted">Activa Roles de Jugador en la pestaña 7 (Hoja de Casa) para seleccionar a los agentes del frente.</p>`
        }
      </div>

      <!-- Dos Relojes Contrapuestos de Batalla Épica -->
      <h3 class="panel-heading"><span>Relojes Contrapuestos de la Batalla de Corrin</span></h3>
      <div class="battle-clocks-grid">
        <div class="clock-box" style="margin-bottom:0;border-top:3px solid var(--emerald-ally);">
          <div class="clock-header">
            <span class="clock-title">Avance hacia la Victoria Imperial</span>
            <span class="clock-score">${vVal} / 8</span>
          </div>
          <div class="clock-pips">
            ${Array.from({ length: 8 }, (_, i) => `<span class="pip ${i < vVal ? "filled-favor" : ""}"></span>`).join("")}
          </div>
          <div class="pool-actions" style="justify-content:flex-start;">
            <button type="button" class="btn btn-sm" data-a3-vclock="-1">− 1</button>
            <button type="button" class="btn btn-sm btn-brass" data-a3-vclock="1">+ 1 Victoria</button>
          </div>
          <div class="clock-note">${escapeHtml(fmt(cap2.victoryClockStages[vStage]))}</div>
        </div>

        <div class="clock-box" style="margin-bottom:0;border-top:3px solid var(--crimson);">
          <div class="clock-header">
            <span class="clock-title">Desgaste y Supervivencia de ${escapeHtml(state.house.name)}</span>
            <span class="clock-score" style="color:${lVal >= 6 ? "#ef7467" : "var(--brass)"};">${lVal} / 6</span>
          </div>
          <div class="clock-pips">
            ${Array.from({ length: 6 }, (_, i) => `<span class="pip ${i < lVal ? "filled-danger" : ""}"></span>`).join("")}
          </div>
          <div class="pool-actions" style="justify-content:flex-start;">
            <button type="button" class="btn btn-sm" data-a3-lclock="-1">− 1</button>
            <button type="button" class="btn btn-sm btn-crimson" data-a3-lclock="1">+ 1 Desgaste Casa</button>
          </div>
          <div class="clock-note">${escapeHtml(fmt(cap2.houseLossClockStages[lStage]))}</div>
        </div>
      </div>

      <!-- Mapa Táctico de la Batalla de Corrin -->
      <h3 class="panel-heading"><span>Mapa Táctico — La Batalla de Corrin (Año 88)</span></h3>
      <div class="map-layout" style="margin-bottom:18px;">
        <div class="starmap-frame">
          <svg class="espionage-svg" viewBox="0 0 840 420" role="img" aria-label="${escapeHtml(cap2.tacticalMap.title)}">
            <text x="18" y="24" fill="#c99b49" opacity="0.75" font-family="Cinzel, serif" font-size="11" letter-spacing="2">${escapeHtml(cap2.tacticalMap.title)}</text>
            ${linesSvg}
            ${labelsSvg}
            ${nodesSvg}
          </svg>
        </div>

        <div class="system-dossier">
          <span class="dossier-badge ${selZone.security >= 4 ? "badge-critical" : "badge-hub"}">Defensa Hostil: Calidad ${selZone.security}</span>
          <h3>${escapeHtml(selZone.name)}</h3>
          <p class="sub">${escapeHtml(selZone.kind)}</p>
          <div class="dossier-meta">
            <div class="dossier-field">
              <strong>Fuerza Enemiga en Zona</strong>
              ${escapeHtml(fmt(selZone.asset))}
            </div>
            <div class="dossier-field">
              <strong>Presencia</strong>
              ${escapeHtml(fmt(selZone.occupants))}
            </div>
          </div>
          <div class="clue-card">
            <div class="clue-dc">Reglas Tácticas y Efecto de Activos</div>
            <div>${escapeHtml(fmt(selZone.clues))}</div>
          </div>
        </div>
      </div>

      <!-- Escenas de la Batalla Épica -->
      <h3 class="panel-heading">
        <span>Guión por Escenas — El Calor de la Batalla</span>
        <button type="button" class="btn btn-sm btn-brass" id="btn-a3-goto-ending">Ir al Cierre de Campaña (2 Vertientes) →</button>
      </h3>
      <div class="scene-list">
        ${cap2.scenes
          .map(
            (sc, idx) => `
            <article class="scene-item ${idx === 0 ? "open" : ""}">
              <button class="scene-trigger" type="button">
                <div class="scene-trigger-left">
                  <span class="scene-num">${escapeHtml(sc.number)}</span>
                  <span class="scene-title">${escapeHtml(fmt(sc.title))}</span>
                  <span class="scene-mode">· ${escapeHtml(sc.mode)}</span>
                </div>
                <span class="scene-chevron" style="color:var(--brass);">▾</span>
              </button>
              <div class="scene-body">
                <div class="read-aloud">${escapeHtml(fmt(sc.readAloud))}</div>
                <p style="font-size:0.9rem;color:var(--sand-muted);margin:0 0 10px;"><strong style="color:var(--sand);">Guía del Master:</strong> ${escapeHtml(fmt(sc.gmGuidance))}</p>
                <div class="gm-box">
                  <h4>Pruebas 2d20 Sugeridas</h4>
                  <ul>${sc.tests.map((t) => `<li>${escapeHtml(fmt(t))}</li>`).join("")}</ul>
                </div>
                <div class="gm-box" style="border-left:2px solid var(--spice-blue);">
                  <h4>Clave Dramática</h4>
                  <p style="margin:0;color:var(--sand-muted);">${escapeHtml(fmt(sc.architectTip))}</p>
                </div>
              </div>
            </article>
          `
          )
          .join("")}
      </div>

      <!-- Adversarios Finales de Corrin -->
      <h3 class="panel-heading" style="margin-top:22px;"><span>Adversarios Finales — Batalla de Corrin</span></h3>
      <div class="npc-grid">
        ${cap2.npcs
          .map((n) => {
            const dHtml = Object.entries(n.drives)
              .map(([k, v]) => `<div class="stat-cell"><span class="k">${k}</span><span class="v">${v}</span></div>`)
              .join("");
            const sHtml = Object.entries(n.skills)
              .map(([k, v]) => `<div class="stat-cell"><span class="k">${k}</span><span class="v">${v}</span></div>`)
              .join("");
            return `
              <article class="npc-card faction-${n.faction}">
                <div class="npc-header">
                  <div>
                    <h3>${escapeHtml(fmt(n.name))}</h3>
                    <div class="npc-title">${escapeHtml(fmt(n.role))}</div>
                  </div>
                  <span class="faction-pill pill-${n.faction}">Jefe Final</span>
                </div>
                <div class="drive-quote">${escapeHtml(fmt(n.driveStatement))}</div>
                <div>
                  <div style="font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--brass);margin-bottom:4px;">Impulsos</div>
                  <div class="stat-strip">${dHtml}</div>
                </div>
                <div>
                  <div style="font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--spice-blue);margin-bottom:4px;">Habilidades</div>
                  <div class="stat-strip">${sHtml}</div>
                </div>
                <div style="font-size:0.81rem;color:var(--sand-muted);line-height:1.5;">
                  <strong>Enfoques:</strong> ${escapeHtml(n.focuses)}<br>
                  <strong>Talento:</strong> ${escapeHtml(fmt(n.talent))}
                </div>
                <div class="secret-box ${state.hideSpoilers ? "blurred" : ""}" title="Haz clic para mostrar u ocultar secreto">
                  <strong style="font-size:0.72rem;letter-spacing:0.1em;text-transform:uppercase;color:#f09c92;display:block;margin-bottom:3px;">Secreto / Regla del GM</strong>
                  <span class="secret-text">${escapeHtml(fmt(n.secret))}</span>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;

    // Listeners Sub B
    sub2.querySelectorAll("[data-champ-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.arc3Champions[btn.dataset.champRole] = parseInt(btn.dataset.champIdx, 10);
        saveState();
        renderArc3();
        showToast("Agente Campeón asignado al frente de la Batalla de Corrin.");
      });
    });

    sub2.querySelectorAll("[data-a3-view-stat]").forEach((btn) => {
      btn.addEventListener("click", () => openAgentStatModal(btn.dataset.a3ViewStat));
    });

    sub2.querySelectorAll("[data-a3-vclock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.arc3VictoryClock = Math.max(0, Math.min(8, (state.arc3VictoryClock || 0) + parseInt(btn.dataset.a3Vclock, 10)));
        if (state.arc3VictoryClock >= 8 && state.arc3HouseLossClock < 6) {
          state.arc3SelectedEnding = "victory";
        }
        saveState();
        renderHeaderAndArcs();
        renderArc3();
      });
    });

    sub2.querySelectorAll("[data-a3-lclock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.arc3HouseLossClock = Math.max(0, Math.min(6, (state.arc3HouseLossClock || 0) + parseInt(btn.dataset.a3Lclock, 10)));
        if (state.arc3HouseLossClock >= 6) {
          state.arc3SelectedEnding = "destruction";
          showToast(`¡Desgaste crítico (6/6)! Vertiente B activada: Destrucción de ${state.house.name}.`);
        }
        saveState();
        renderHeaderAndArcs();
        renderArc3();
      });
    });

    sub2.querySelectorAll("[data-a3-zone]").forEach((node) => {
      node.addEventListener("click", () => {
        state.arc3SelectedZoneId = node.dataset.a3Zone;
        saveState();
        renderArc3();
      });
    });

    document.getElementById("btn-a3-goto-ending").addEventListener("click", () => activateArc3Subtab("arc3-sub-ending"));
    sub2.querySelectorAll(".scene-trigger").forEach((btn) => {
      btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
    });
    sub2.querySelectorAll(".secret-box").forEach((box) => {
      box.addEventListener("click", () => box.classList.toggle("blurred"));
    });

    // ── SUB C: CIERRE DE CAMPAÑA (2 VERTIENTES) ──
    const vic = ARC3.endings.victory;
    const des = ARC3.endings.destruction;
    const activeEnd = state.arc3SelectedEnding === "destruction" ? des : vic;
    const championsStr = getArc3ChampionNames();
    const fmtEnd = (txt) => fmt(txt).replaceAll("{CHAMPIONS}", championsStr);

    let verdictBanner = `Estado actual de la Batalla de Corrin: <strong>Victoria ${vVal}/8</strong> · <strong>Desgaste de ${escapeHtml(state.house.name)} ${lVal}/6</strong>. Selecciona la vertiente resultante para leer el epílogo oficial.`;
    if (lVal >= 6) {
      verdictBanner = `<strong>Veredicto de Batalla:</strong> El Desgaste alcanzó 6/6 — <strong>Vertiente B (Destrucción de ${escapeHtml(state.house.name)})</strong>. El canon original de Dune continúa sin la Casa.`;
    } else if (vVal >= 8) {
      verdictBanner = `<strong>Veredicto de Batalla:</strong> Victoria Imperial alcanzada (8/8) con la Casa en pie — <strong>Vertiente A (Victoria y Ascenso de ${escapeHtml(state.house.name)})</strong>.`;
    }

    const sub3 = document.getElementById("arc3-sub-ending");
    sub3.innerHTML = `
      <div class="rule-pill-note" style="margin:0 0 16px;padding:10px 14px;font-size:0.86rem;">
        ${verdictBanner}
      </div>

      <div class="endings-selector-grid">
        <article class="ending-choice-card victory-card ${state.arc3SelectedEnding !== "destruction" ? "active" : ""}" data-select-ending="victory">
          <span class="agent-tag" style="color:#95cc9f;">${escapeHtml(vic.badge)}</span>
          <h3 style="margin:0;font-family:var(--font-display);font-size:1.08rem;color:var(--sand);">${escapeHtml(fmtEnd(vic.title))}</h3>
          <p class="muted" style="font-size:0.84rem;margin:0;">${escapeHtml(fmtEnd(vic.summary))}</p>
        </article>

        <article class="ending-choice-card destruction-card ${state.arc3SelectedEnding === "destruction" ? "active" : ""}" data-select-ending="destruction">
          <span class="agent-tag" style="color:#ef9186;">${escapeHtml(des.badge)}</span>
          <h3 style="margin:0;font-family:var(--font-display);font-size:1.08rem;color:var(--sand);">${escapeHtml(fmtEnd(des.title))}</h3>
          <p class="muted" style="font-size:0.84rem;margin:0;">${escapeHtml(fmtEnd(des.summary))}</p>
        </article>
      </div>

      <div class="epilogue-panel">
        <div class="agent-tag" style="color:${activeEnd.id === "destruction" ? "#ef9186" : "#95cc9f"};margin-bottom:6px;">
          EPÍLOGO FINAL · ${escapeHtml(activeEnd.badge)}
        </div>
        <h3 style="margin:0 0 10px;font-family:var(--font-display);font-size:1.3rem;color:var(--sand);">${escapeHtml(fmtEnd(activeEnd.title))}</h3>
        <div class="read-aloud" style="font-size:1.1rem;">${escapeHtml(fmtEnd(activeEnd.readAloud))}</div>

        <div class="gm-box" style="margin-top:14px;">
          <h4>Empalme con la Historia Canon de Dune</h4>
          <ul>
            ${activeEnd.canonNotes.map((note) => `<li>${escapeHtml(fmtEnd(note))}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;

    sub3.querySelectorAll("[data-select-ending]").forEach((card) => {
      card.addEventListener("click", () => {
        state.arc3SelectedEnding = card.dataset.selectEnding;
        saveState();
        renderArc3();
      });
    });
  }

  /* ── RENDER CONFLICTO DE ESPIONAJE ───────────────────────────────────── */

  function renderEspionageMap() {
    document.getElementById("espionage-legend").textContent = DATA.espionageMap.legend;

    const btnHidden = document.getElementById("btn-toggle-hidden");
    btnHidden.textContent = state.revealHiddenZones
      ? "Ocultar Zonas Secretas"
      : "Revelar Zonas y Vínculos Ocultos";

    const btnBrindis = document.getElementById("btn-trigger-brindis");
    btnBrindis.textContent = state.brindisActive
      ? "✓ Evento Brindis Activo"
      : "Activar Evento: Brindis del Réquiem";

    const svg = document.getElementById("espionage-svg");
    const zoneById = Object.fromEntries(DATA.espionageMap.zones.map((z) => [z.id, z]));
    const allAgents = getAllActiveAgents();

    const isZoneVisible = (z) => {
      if (!z.hidden) return true;
      if (z.id === "zona-brindis") return state.brindisActive || state.revealHiddenZones;
      return state.revealHiddenZones;
    };

    const visibleLinks = DATA.espionageMap.links.filter((lk) => {
      const a = zoneById[lk.from];
      const b = zoneById[lk.to];
      if (!isZoneVisible(a) || !isZoneVisible(b)) return false;
      if (lk.hidden && !state.revealHiddenZones && !(lk.from === "zona-brindis" && state.brindisActive)) {
        return false;
      }
      return true;
    });

    const linkLinesMarkup = visibleLinks
      .map((lk) => {
        const a = zoneById[lk.from];
        const b = zoneById[lk.to];
        const stroke = lk.hidden ? "#d65548" : "#8b6d38";
        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${stroke}" stroke-width="${lk.hidden ? 1.8 : 1.5}" stroke-dasharray="${lk.hidden ? "6 4" : "none"}" opacity="0.78"/>`;
      })
      .join("");

    const linkLabelsMarkup = visibleLinks
      .map((lk) => {
        const a = zoneById[lk.from];
        const b = zoneById[lk.to];
        const mx = lk.lx != null ? lk.lx : (a.x + b.x) / 2;
        const my = lk.ly != null ? lk.ly : (a.y + b.y) / 2;
        const w = Math.max(96, lk.label.length * 6.3 + 16);
        const border = lk.hidden ? "rgba(214,85,72,0.55)" : "rgba(201,155,73,0.35)";
        return `
          <g transform="translate(${mx}, ${my})">
            <rect x="${-w / 2}" y="-10" width="${w}" height="19" rx="3" fill="#110d0a" stroke="${border}" stroke-width="0.9"/>
            <text x="0" y="3" text-anchor="middle" fill="${lk.hidden ? "#f2aba2" : "#d3c6af"}" font-size="9.5" font-family="Inter, sans-serif" font-weight="500">${escapeHtml(lk.label)}</text>
          </g>
        `;
      })
      .join("");

    const zonesMarkup = DATA.espionageMap.zones
      .map((z) => {
        if (!isZoneVisible(z)) return "";
        const selected = z.id === state.selectedZoneId;
        let stroke = "#c99b49";
        let bg = "#1c1610";
        if (z.id === "zona-brindis") {
          stroke = "#4f8ca4";
          bg = "#101b21";
        } else if (z.securityQuality >= 3 || z.hidden) {
          stroke = "#c8463a";
          bg = "#201210";
        }

        const agentsHere = allAgents.filter((e) => e.agent.assignedZone === z.id);
        let agentBadge = "";
        if (agentsHere.length > 0) {
          const text =
            agentsHere.length <= 2
              ? agentsHere.map((e) => e.agent.name).join(" · ")
              : `${agentsHere.length} Agentes en zona`;
          const bw = Math.min(186, Math.max(118, text.length * 6.2 + 18));
          agentBadge = `
            <g transform="translate(${z.x}, ${z.y - 38})">
              <rect x="${-bw / 2}" y="-12" width="${bw}" height="18" rx="3" fill="#0d222c" stroke="#4f8ca4" stroke-width="1"/>
              <text x="0" y="0" text-anchor="middle" fill="#a8ddf2" font-size="9.5" font-family="Inter, sans-serif" font-weight="600">${escapeHtml(text.slice(0, 28))}</text>
            </g>
          `;
        }

        return `
          <g class="zone-node" data-zone-id="${z.id}">
            ${selected ? `<rect x="${z.x - 104}" y="${z.y - 31}" width="208" height="62" rx="7" fill="none" stroke="#e0b86b" stroke-width="2" stroke-dasharray="4 3"/>` : ""}
            <rect x="${z.x - 98}" y="${z.y - 26}" width="196" height="52" rx="5" fill="${bg}" stroke="${stroke}" stroke-width="${selected ? 2 : 1.4}"/>
            <text x="${z.x}" y="${z.y - 5}" text-anchor="middle" fill="#ece2cf" font-family="Cinzel, serif" font-size="11" font-weight="700">${escapeHtml(z.shortName || z.name)}</text>
            <text x="${z.x}" y="${z.y + 13}" text-anchor="middle" fill="#b8aa92" font-family="Inter, sans-serif" font-size="9.5">${escapeHtml(z.kind)} · Seg. ${z.securityQuality}</text>
            ${agentBadge}
          </g>
        `;
      })
      .join("");

    svg.innerHTML = `
      <text x="18" y="24" fill="#c99b49" opacity="0.75" font-family="Cinzel, serif" font-size="11" letter-spacing="2">SALÓN DE LOS CENOTAFIOS · MAPA DE ESPIONAJE</text>
      ${linkLinesMarkup}
      ${linkLabelsMarkup}
      ${zonesMarkup}
    `;

    svg.querySelectorAll(".zone-node").forEach((n) => {
      n.addEventListener("click", () => {
        state.selectedZoneId = n.dataset.zoneId;
        saveState();
        renderEspionageMap();
        renderZoneDossier();
      });
    });
  }

  function renderZoneDossier() {
    const z = DATA.espionageMap.zones.find((item) => item.id === state.selectedZoneId) || DATA.espionageMap.zones[0];
    const box = document.getElementById("zone-dossier");
    const players = getPlayerRoles();

    const agentControls = players.length
      ? players
          .map((role) => {
            ensureThreeAgents(role);
            return `
              <div class="deploy-group-block">
                <div class="deploy-group-title">${escapeHtml(role.shortRole)} (${escapeHtml(role.playerName || "Jugador")})</div>
                <div style="display:flex;flex-wrap:wrap;gap:5px;">
                  ${role.agents
                    .map((ag, idx) => {
                      const here = ag.assignedZone === z.id;
                      return `
                        <button class="btn btn-sm ${here ? "btn-brass" : ""}" data-move-role="${role.id}" data-move-idx="${idx}" data-target-zone="${z.id}">
                          ${here ? "✓ " : ""}${escapeHtml(ag.name)}
                        </button>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            `;
          })
          .join("")
      : `<p class="muted" style="font-size:0.82rem;margin:0;">Activa al menos un Rol de Jugador en la pestaña 4 para mover agentes.</p>`;

    box.innerHTML = `
      <span class="dossier-badge ${z.securityQuality >= 3 ? "badge-critical" : "badge-hub"}">Seguridad: Calidad ${z.securityQuality}</span>
      <h3>${escapeHtml(z.name)}</h3>
      <p class="sub">${escapeHtml(z.kind)}</p>

      <div class="dossier-meta">
        <div class="dossier-field">
          <strong>Medida de Seguridad Activa</strong>
          ${escapeHtml(z.securityAsset)}
        </div>
        <div class="dossier-field">
          <strong>Ocupantes / Presencia</strong>
          ${escapeHtml(fmt(z.occupants.join(" · ")))}
        </div>
      </div>

      <div style="margin-bottom:12px;">
        <strong style="display:block;font-size:0.74rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--spice-blue);margin-bottom:7px;">
          Pistas Recabables (Requiere Agente/Informante en Zona)
        </strong>
        ${z.clues
          .map(
            (c) => `
            <div class="clue-card">
              <div class="clue-dc">${escapeHtml(c.dc)}</div>
              <div>${escapeHtml(fmt(c.text))}</div>
            </div>
          `
          )
          .join("")}
      </div>

      <p style="font-size:0.83rem;color:var(--sand-muted);margin:0 0 12px;">
        <strong style="color:var(--brass);">Nota GM:</strong> ${escapeHtml(fmt(z.gmNotes))}
      </p>

      <div style="border-top:1px solid var(--border-subtle);padding-top:12px;">
        <strong style="display:block;font-size:0.74rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--brass);margin-bottom:8px;">
          Mover Agentes a esta Zona
        </strong>
        ${agentControls}
      </div>
    `;

    box.querySelectorAll("[data-move-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const role = state.roles.find((r) => r.id === btn.dataset.moveRole);
        const idx = parseInt(btn.dataset.moveIdx, 10);
        if (!role || !role.agents[idx]) return;
        role.agents[idx].assignedZone = btn.dataset.targetZone;
        saveState();
        renderEspionageMap();
        renderZoneDossier();
        renderRolesGrid();
        showToast(`${role.agents[idx].name} infiltrado en ${z.shortName || z.name}.`);
      });
    });
  }

  /* ── RENDER HOJA COMPLETA DE LA CASA (TAB 4 - SUB A) ─────────────────── */

  function renderHouseSheet() {
    const h = state.house;
    const cat = DATA.houseCatalog;

    // Selectores del catálogo
    const typeSel = document.getElementById("input-house-type");
    typeSel.innerHTML = cat.houseTypes
      .map((t) => `<option value="${escapeHtml(t.value)}" ${t.value === h.houseType ? "selected" : ""}>${escapeHtml(t.value)}</option>`)
      .join("");

    const crestSel = document.getElementById("input-banner-crest");
    crestSel.innerHTML = cat.crestOptions
      .map((c) => `<option value="${escapeHtml(c.value)}" ${c.value === h.banner.crest ? "selected" : ""}>${escapeHtml(c.label)}</option>`)
      .join("");

    // Valores de identidad y heráldica
    document.getElementById("input-house-name").value = h.name || "";
    document.getElementById("input-house-heir").value = h.regentHeir || "";
    document.getElementById("input-house-motto").value = h.motto || "";
    document.getElementById("input-banner-c1").value = h.banner.primaryColor || "#7a231d";
    document.getElementById("input-banner-c2").value = h.banner.secondaryColor || "#c99b49";
    document.getElementById("input-banner-layout").value = h.banner.layout || "vertical";
    document.getElementById("input-banner-label").value = h.banner.crestLabel || "";

    document.getElementById("house-crest-preview").innerHTML = renderCrestSvg(h.banner, 72);

    const typeMeta = cat.houseTypes.find((t) => t.value === h.houseType) || cat.houseTypes[2];
    document.getElementById("house-type-rule").innerHTML =
      `<strong>Regla ${escapeHtml(typeMeta.value)}:</strong> ${escapeHtml(typeMeta.domainsRule)} · Amenaza inicial: <strong>${typeMeta.threatPerPlayer} por jugador</strong>.`;

    // Mundo Natal
    document.getElementById("input-hw-name").value = h.homeworld.name || "";
    document.getElementById("input-hw-climate").value = h.homeworld.climate || "";
    document.getElementById("input-hw-hab").value = h.homeworld.habitation || "";
    document.getElementById("input-hw-crime").value = h.homeworld.crimeAndLaw || "";
    document.getElementById("input-hw-mood").value = h.homeworld.peopleMood || "";
    document.getElementById("input-hw-wealth").value = h.homeworld.wealthUse || "";

    // Dominios (1 Primario + 2 Secundarios)
    const domainSpecs = [
      { key: "primary", label: "Dominio Primario (Monopolio)", cls: "primary" },
      { key: "secondary1", label: "Dominio Secundario #1", cls: "secondary" },
      { key: "secondary2", label: "Dominio Secundario #2", cls: "secondary" }
    ];

    const domBox = document.getElementById("domains-editor");
    domBox.innerHTML = domainSpecs
      .map((spec) => {
        const d = h.domains[spec.key];
        return `
          <div class="domain-box ${spec.cls}">
            <div class="agent-tag" style="margin-bottom:8px;">${spec.label}</div>
            <div class="form-grid" style="gap:8px;">
              <div class="two-input-row">
                <div class="field-group">
                  <label>Área</label>
                  <select data-dom-key="${spec.key}" data-dom-field="area">
                    ${cat.domainAreas.map((a) => `<option value="${a}" ${a === d.area ? "selected" : ""}>${a}</option>`).join("")}
                  </select>
                </div>
                <div class="field-group">
                  <label>Tipo</label>
                  <select data-dom-key="${spec.key}" data-dom-field="category">
                    ${cat.domainCategories.map((c) => `<option value="${c}" ${c === d.category ? "selected" : ""}>${c}</option>`).join("")}
                  </select>
                </div>
              </div>
              <div class="field-group">
                <label>Detalle / Producción</label>
                <input type="text" data-dom-key="${spec.key}" data-dom-field="detail" value="${escapeHtml(d.detail)}">
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    domBox.querySelectorAll("[data-dom-key]").forEach((el) => {
      el.addEventListener("change", () => {
        state.house.domains[el.dataset.domKey][el.dataset.domField] = el.value;
        saveState();
      });
    });

    // Rasgos de la Casa
    const traitsBox = document.getElementById("house-traits-list");
    traitsBox.innerHTML = (h.traits || [])
      .map(
        (tr, i) => `
        <span class="trait-chip">
          <span>${escapeHtml(tr)}</span>
          <button type="button" data-remove-trait="${i}" title="Eliminar rasgo">×</button>
        </span>
      `
      )
      .join("");

    traitsBox.querySelectorAll("[data-remove-trait]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = parseInt(btn.dataset.removeTrait, 10);
        state.house.traits.splice(i, 1);
        saveState();
        renderHouseSheet();
      });
    });

    // Enemigos de la Casa
    const enemiesBox = document.getElementById("house-enemies-list");
    enemiesBox.innerHTML = (h.enemies || [])
      .map(
        (en, idx) => `
        <div class="enemy-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="agent-tag" style="color:#f09c92;">Enemigo #${idx + 1}${idx === 0 ? " (Casa Rival Principal)" : ""}</span>
            ${idx > 0 ? `<button type="button" class="btn btn-sm btn-crimson" data-del-enemy="${idx}" style="padding:2px 8px;font-size:0.72rem;">Eliminar</button>` : ""}
          </div>
          <div class="two-input-row">
            <div class="field-group">
              <label>Nombre</label>
              <input type="text" data-en-idx="${idx}" data-en-field="name" value="${escapeHtml(en.name)}">
            </div>
            <div class="field-group">
              <label>Tipo</label>
              <select data-en-idx="${idx}" data-en-field="type">
                ${["Casa Menor", "Casa Mayor", "Gran Casa", "Facción Imperial"].map((t) => `<option value="${t}" ${t === en.type ? "selected" : ""}>${t}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="two-input-row">
            <div class="field-group">
              <label>Nivel de Odio (Hatred)</label>
              <select data-en-idx="${idx}" data-en-field="hatred">
                ${cat.hatredLevels.map((hl) => `<option value="${hl}" ${hl === en.hatred ? "selected" : ""}>${hl}</option>`).join("")}
              </select>
            </div>
            <div class="field-group">
              <label>Motivo (Reason)</label>
              <select data-en-idx="${idx}" data-en-field="reason">
                ${cat.enemyReasons.map((rs) => `<option value="${rs}" ${rs === en.reason ? "selected" : ""}>${rs}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="field-group">
            <label>Notas / Tramas</label>
            <textarea rows="2" data-en-idx="${idx}" data-en-field="notes">${escapeHtml(en.notes)}</textarea>
          </div>
        </div>
      `
      )
      .join("");

    enemiesBox.querySelectorAll("[data-en-idx]").forEach((el) => {
      el.addEventListener("change", () => {
        const idx = parseInt(el.dataset.enIdx, 10);
        state.house.enemies[idx][el.dataset.enField] = el.value;
        saveState();
        if (idx === 0 && el.dataset.enField === "name") {
          renderChapter1();
          renderNpcs();
          renderGalaxyMap();
          renderZoneDossier();
        }
      });
    });

    enemiesBox.querySelectorAll("[data-del-enemy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.delEnemy, 10);
        state.house.enemies.splice(idx, 1);
        saveState();
        renderHouseSheet();
      });
    });
  }

  /* ── CATÁLOGO DE 40 AGENTES: HELPERS Y MODAL 2D20 ────────────────────── */

  function getCatalogAgentById(id) {
    if (!id || !AGENTS_CATALOG) return null;
    return AGENTS_CATALOG.agents.find((a) => a.id === id) || null;
  }

  function getCategoryLabel(catId) {
    if (!AGENTS_CATALOG) return "";
    const c = AGENTS_CATALOG.categories.find((item) => item.id === catId);
    return c ? c.label : catId;
  }

  function findAgentLink(catalogId) {
    if (!catalogId) return null;
    const players = getPlayerRoles();
    for (const role of players) {
      ensureThreeAgents(role);
      const slotIdx = role.agents.findIndex((ag) => ag.catalogId === catalogId);
      if (slotIdx !== -1) {
        return { role, slotIdx };
      }
    }
    return null;
  }

  function linkCatalogAgentToRole(catalogId, targetRoleId, slotIdx) {
    const catAg = getCatalogAgentById(catalogId);
    const targetRole = state.roles.find((r) => r.id === targetRoleId && r.occupancy === "player");
    if (!catAg || !targetRole) return;
    ensureThreeAgents(targetRole);

    // Si este agente ya estaba vinculado en otro rol/ranura, desvincularlo primero
    state.roles.forEach((r) => {
      if (!Array.isArray(r.agents)) return;
      r.agents.forEach((ag, i) => {
        if (ag.catalogId === catalogId && !(r.id === targetRoleId && i === slotIdx)) {
          delete ag.catalogId;
          ag.name = `${r.shortRole} · Agente ${i + 1}`;
          ag.specialty = "Sin asignar del catálogo";
        }
      });
    });

    const slot = targetRole.agents[slotIdx];
    slot.catalogId = catAg.id;
    slot.name = catAg.name;
    slot.specialty = catAg.specialty;

    saveState();
    renderAll();
    showToast(`${catAg.name} vinculado a ${targetRole.shortRole} (Ranura #${slotIdx + 1}).`);
  }

  function unlinkCatalogAgent(catalogId) {
    const link = findAgentLink(catalogId);
    if (!link) return;
    const ag = link.role.agents[link.slotIdx];
    const oldName = ag.name;
    delete ag.catalogId;
    ag.name = `${link.role.shortRole} · Agente ${link.slotIdx + 1}`;
    ag.specialty = "Disponible para elegir del catálogo";
    saveState();
    renderAll();
    showToast(`${oldName} desvinculado de ${link.role.shortRole}.`);
  }

  function openAgentStatModal(catalogId) {
    const ag = getCatalogAgentById(catalogId);
    if (!ag) return;
    const modal = document.getElementById("agent-stat-modal");
    const link = findAgentLink(catalogId);

    document.getElementById("modal-agent-category").textContent =
      `${getCategoryLabel(ag.category).toUpperCase()} · ${ag.recommendedMission.toUpperCase()}`;
    document.getElementById("modal-agent-name").textContent = ag.name;
    document.getElementById("modal-agent-sub").textContent =
      `${ag.archetype} — ${ag.specialty}${link ? ` · Vinculado a ${link.role.shortRole} (${link.role.playerName || "Jugador"})` : " · Disponible en catálogo"}`;

    const dHtml = Object.entries(ag.drives)
      .map(([k, v]) => `<div class="stat-cell"><span class="k">${k}</span><span class="v">${v}</span></div>`)
      .join("");
    const sHtml = Object.entries(ag.skills)
      .map(([k, v]) => `<div class="stat-cell"><span class="k">${k}</span><span class="v">${v}</span></div>`)
      .join("");

    document.getElementById("modal-agent-body").innerHTML = `
      <div class="drive-quote" style="margin-bottom:12px;">${escapeHtml(ag.driveStatement)}</div>
      <div style="margin-bottom:10px;">
        <div style="font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--brass);margin-bottom:4px;">Impulsos</div>
        <div class="stat-strip">${dHtml}</div>
      </div>
      <div style="margin-bottom:12px;">
        <div style="font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--spice-blue);margin-bottom:4px;">Habilidades</div>
        <div class="stat-strip">${sHtml}</div>
      </div>
      <div class="gm-box" style="margin-top:0;">
        <h4>Detalles Mecánicos (Dune 2d20)</h4>
        <div style="font-size:0.85rem;color:var(--sand-muted);line-height:1.58;">
          <strong style="color:var(--sand);">Enfoques:</strong> ${escapeHtml(ag.focuses)}<br>
          <strong style="color:var(--sand);">Rasgos:</strong> ${escapeHtml(ag.traits)}<br>
          <strong style="color:var(--sand);">Talento:</strong> ${escapeHtml(ag.talent)}<br>
          <strong style="color:var(--sand);">Activos Iniciales:</strong> ${escapeHtml(ag.assets)}<br>
          <strong style="color:var(--sand);">Misión Recomendada:</strong> ${escapeHtml(ag.recommendedMission)}
        </div>
      </div>
    `;

    modal.hidden = false;
  }

  function closeAgentStatModal() {
    const modal = document.getElementById("agent-stat-modal");
    if (modal) modal.hidden = true;
  }

  /* ── RENDER CATÁLOGO DE 40 AGENTES (TAB 8) ───────────────────────────── */

  function renderAgentsCatalog() {
    if (!AGENTS_CATALOG || !Array.isArray(AGENTS_CATALOG.agents)) return;

    const players = getPlayerRoles();
    const linkedMap = {};
    players.forEach((role) => {
      ensureThreeAgents(role);
      role.agents.forEach((ag, idx) => {
        if (ag.catalogId) {
          linkedMap[ag.catalogId] = { role, slotIdx: idx };
        }
      });
    });

    const totalLinked = Object.keys(linkedMap).length;
    const summaryEl = document.getElementById("agents-catalog-summary");
    if (summaryEl) {
      summaryEl.textContent = `${totalLinked} / ${AGENTS_CATALOG.agents.length} Vinculados`;
    }

    // Filtros de categoría
    const catBox = document.getElementById("agent-category-filters");
    if (catBox) {
      const catButtons = [
        `<button type="button" class="btn btn-sm ${state.agentCategoryFilter === "all" ? "btn-brass" : ""}" data-ag-cat="all">Todas (${AGENTS_CATALOG.agents.length})</button>`
      ].concat(
        AGENTS_CATALOG.categories.map((cat) => {
          const cnt = AGENTS_CATALOG.agents.filter((a) => a.category === cat.id).length;
          return `<button type="button" class="btn btn-sm ${state.agentCategoryFilter === cat.id ? "btn-brass" : ""}" data-ag-cat="${cat.id}">${escapeHtml(cat.label)} (${cnt})</button>`;
        })
      );
      catBox.innerHTML = catButtons.join("");

      catBox.querySelectorAll("[data-ag-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.agentCategoryFilter = btn.dataset.agCat;
          renderAgentsCatalog();
        });
      });
    }

    // Filtrar agentes
    const q = (state.agentSearchQuery || "").trim().toLowerCase();
    const filtered = AGENTS_CATALOG.agents.filter((ag) => {
      if (state.agentCategoryFilter !== "all" && ag.category !== state.agentCategoryFilter) return false;
      const isLinked = !!linkedMap[ag.id];
      if (state.agentStatusFilter === "available" && isLinked) return false;
      if (state.agentStatusFilter === "linked" && !isLinked) return false;
      if (q) {
        const hay = `${ag.name} ${ag.archetype} ${ag.specialty} ${ag.focuses} ${ag.traits} ${ag.talent} ${ag.assets} ${ag.recommendedMission} ${getCategoryLabel(ag.category)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const grid = document.getElementById("agents-catalog-grid");
    if (!grid) return;

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="muted" style="grid-column:1/-1;padding:18px;background:var(--bg-inset);border-radius:6px;">No hay agentes que coincidan con los filtros actuales.</p>`;
      return;
    }

    const roleOptionsHtml = (selectedRoleId) =>
      players
        .map(
          (r) => `<option value="${r.id}" ${r.id === selectedRoleId ? "selected" : ""}>${escapeHtml(r.shortRole)} (${escapeHtml(r.playerName || "PJ")})</option>`
        )
        .join("");

    grid.innerHTML = filtered
      .map((ag) => {
        const link = linkedMap[ag.id];
        const dHtml = Object.entries(ag.drives)
          .map(([k, v]) => `<div class="stat-cell"><span class="k">${k}</span><span class="v">${v}</span></div>`)
          .join("");
        const sHtml = Object.entries(ag.skills)
          .map(([k, v]) => `<div class="stat-cell"><span class="k">${k}</span><span class="v">${v}</span></div>`)
          .join("");

        const defaultRoleId = link ? link.role.id : players[0] ? players[0].id : "";
        const defaultSlot = link ? link.slotIdx : 0;

        const linkControls = players.length
          ? `
            ${
              link
                ? `<div class="linked-banner">
                     <span>✓ <strong>${escapeHtml(link.role.shortRole)}</strong> (${escapeHtml(link.role.playerName || "PJ")}) · Agente #${link.slotIdx + 1}</span>
                     <button type="button" class="btn btn-sm btn-crimson" data-unlink-cat="${ag.id}" style="padding:2px 7px;font-size:0.72rem;">Desvincular</button>
                   </div>`
                : ""
            }
            <div class="catalog-link-controls">
              <select data-link-role-for="${ag.id}" title="Rol de Jugador destino">
                ${roleOptionsHtml(defaultRoleId)}
              </select>
              <select data-link-slot-for="${ag.id}" title="Ranura de Agente (1–3)">
                <option value="0" ${defaultSlot === 0 ? "selected" : ""}>Ranura #1</option>
                <option value="1" ${defaultSlot === 1 ? "selected" : ""}>Ranura #2</option>
                <option value="2" ${defaultSlot === 2 ? "selected" : ""}>Ranura #3</option>
              </select>
              <button type="button" class="btn btn-sm ${link ? "" : "btn-brass"}" data-do-link="${ag.id}">${link ? "Mover" : "Vincular"}</button>
            </div>
          `
          : `<div class="muted" style="font-size:0.76rem;">Activa al menos 1 Rol como Jugador en la pestaña 7 para vincular agentes.</div>`;

        return `
          <article class="catalog-agent-card ${link ? "is-linked" : ""}">
            <div class="npc-header">
              <div>
                <h3>${escapeHtml(ag.name)}</h3>
                <div class="npc-title">${escapeHtml(ag.archetype)} · ${escapeHtml(ag.specialty)}</div>
              </div>
              <span class="faction-pill ${link ? "pill-aliado" : "pill-neutral"}">${escapeHtml(getCategoryLabel(ag.category).split(" ")[0])}</span>
            </div>

            <div class="drive-quote">${escapeHtml(ag.driveStatement)}</div>

            <div>
              <div style="font-size:0.66rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--brass);margin-bottom:3px;">Impulsos</div>
              <div class="stat-strip">${dHtml}</div>
            </div>

            <div>
              <div style="font-size:0.66rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--spice-blue);margin-bottom:3px;">Habilidades</div>
              <div class="stat-strip">${sHtml}</div>
            </div>

            <div style="font-size:0.79rem;color:var(--sand-muted);line-height:1.48;">
              <strong style="color:var(--sand);">Enfoques:</strong> ${escapeHtml(ag.focuses)}<br>
              <strong style="color:var(--sand);">Rasgos:</strong> ${escapeHtml(ag.traits)}<br>
              <strong style="color:var(--sand);">Talento:</strong> ${escapeHtml(ag.talent)}<br>
              <strong style="color:var(--sand);">Activos:</strong> ${escapeHtml(ag.assets)}<br>
              <strong style="color:var(--brass);">Ideal para:</strong> ${escapeHtml(ag.recommendedMission)}
            </div>

            <div class="catalog-link-bar">
              ${linkControls}
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-do-link]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const catId = btn.dataset.doLink;
        const roleSel = grid.querySelector(`[data-link-role-for="${catId}"]`);
        const slotSel = grid.querySelector(`[data-link-slot-for="${catId}"]`);
        if (!roleSel || !slotSel) return;
        linkCatalogAgentToRole(catId, roleSel.value, parseInt(slotSel.value, 10));
      });
    });

    grid.querySelectorAll("[data-unlink-cat]").forEach((btn) => {
      btn.addEventListener("click", () => unlinkCatalogAgent(btn.dataset.unlinkCat));
    });
  }

  /* ── RENDER LOS 15 ROLES DE LA CASA (TAB 7 - SUB B) ──────────────────── */

  function renderRolesGrid() {
    const grid = document.getElementById("roles-grid");
    const systemOptions = (sel) =>
      DATA.starSystems.map((s) => `<option value="${s.id}" ${s.id === sel ? "selected" : ""}>${escapeHtml(s.name.replace("Sistema ", ""))}</option>`).join("");
    const zoneOptions = (sel) =>
      DATA.espionageMap.zones.map((z) => `<option value="${z.id}" ${z.id === sel ? "selected" : ""}>${escapeHtml(z.shortName || z.name)}</option>`).join("");

    // Mapa de agentes del catálogo ya vinculados
    const linkedByCatId = {};
    getPlayerRoles().forEach((r) => {
      ensureThreeAgents(r);
      r.agents.forEach((a, i) => {
        if (a.catalogId) linkedByCatId[a.catalogId] = `${r.shortRole} #${i + 1}`;
      });
    });

    const catalogPickerOptions = (currentCatId) => {
      if (!AGENTS_CATALOG) return `<option value="">— Personalizado —</option>`;
      const groups = AGENTS_CATALOG.categories
        .map((cat) => {
          const items = AGENTS_CATALOG.agents
            .filter((a) => a.category === cat.id)
            .map((a) => {
              const taken = linkedByCatId[a.id] && a.id !== currentCatId ? ` [En uso: ${linkedByCatId[a.id]}]` : "";
              return `<option value="${a.id}" ${a.id === currentCatId ? "selected" : ""}>${escapeHtml(a.name)} — ${escapeHtml(a.specialty)}${escapeHtml(taken)}</option>`;
            })
            .join("");
          return `<optgroup label="${escapeHtml(cat.label)}">${items}</optgroup>`;
        })
        .join("");
      return `<option value="">— Elegir del Catálogo (40) o editar manual —</option>${groups}`;
    };

    const filtered = state.roles.filter((r) => {
      if (state.roleFilter === "all") return true;
      return r.occupancy === state.roleFilter;
    });

    grid.innerHTML = filtered
      .map((role) => {
        const isPlayer = role.occupancy === "player";
        if (isPlayer) ensureThreeAgents(role);

        const agentsSection = isPlayer
          ? `
            <div class="role-agents-box">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="agent-tag" style="color:var(--spice-blue);">Escuadra de 3 Agentes de ${escapeHtml(role.playerName || role.shortRole)}</span>
              </div>
              ${role.agents
                .map(
                  (ag, idx) => `
                  <div class="role-agent-row">
                    <div class="role-agent-catalog-bar">
                      <select title="Vincular desde el Catálogo de 40 Agentes" data-pick-cat-role="${role.id}" data-pick-cat-idx="${idx}">
                        ${catalogPickerOptions(ag.catalogId || "")}
                      </select>
                      ${
                        ag.catalogId
                          ? `<button type="button" class="btn btn-sm btn-brass" data-view-agent-stat="${ag.catalogId}" style="padding:4px 8px;font-size:0.72rem;white-space:nowrap;">Ficha 2d20</button>`
                          : ""
                      }
                    </div>
                    <div class="role-agent-top">
                      <input type="text" placeholder="Nombre Agente ${idx + 1}" data-role-id="${role.id}" data-ag-idx="${idx}" data-ag-field="name" value="${escapeHtml(ag.name)}">
                      <input type="text" placeholder="Especialidad" data-role-id="${role.id}" data-ag-idx="${idx}" data-ag-field="specialty" value="${escapeHtml(ag.specialty || "")}">
                    </div>
                    <div class="role-agent-bottom">
                      <select title="Sistema Galáctico" data-role-id="${role.id}" data-ag-idx="${idx}" data-ag-field="assignedSystem">${systemOptions(ag.assignedSystem)}</select>
                      <select title="Zona Espionaje Cap. 1" data-role-id="${role.id}" data-ag-idx="${idx}" data-ag-field="assignedZone">${zoneOptions(ag.assignedZone)}</select>
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>
          `
          : "";

        return `
          <article class="role-card occ-${role.occupancy}">
            <div class="role-card-head">
              <div>
                <h4>${escapeHtml(role.roleName)}</h4>
              </div>
              <select data-role-occ="${role.id}" style="background:var(--bg-obsidian);border:1px solid var(--border-strong);color:var(--sand);border-radius:3px;padding:4px 7px;font-size:0.78rem;">
                <option value="vacant" ${role.occupancy === "vacant" ? "selected" : ""}>Vacante</option>
                <option value="npc" ${role.occupancy === "npc" ? "selected" : ""}>PNJ de la Casa</option>
                <option value="player" ${role.occupancy === "player" ? "selected" : ""}>Jugador (+3 Agentes)</option>
              </select>
            </div>
            <p class="role-rights">${escapeHtml(role.rights)}</p>

            ${
              role.occupancy !== "vacant"
                ? `
                <div class="two-input-row">
                  ${
                    isPlayer
                      ? `<div class="field-group">
                           <label>Jugador</label>
                           <input type="text" data-role-field="playerName" data-role-id="${role.id}" value="${escapeHtml(role.playerName || "")}" placeholder="Nombre del jugador">
                         </div>`
                      : `<div class="field-group">
                           <label>Tipo</label>
                           <input type="text" value="PNJ de la Casa" disabled style="opacity:0.65;">
                         </div>`
                  }
                  <div class="field-group">
                    <label>Personaje</label>
                    <input type="text" data-role-field="characterName" data-role-id="${role.id}" value="${escapeHtml(role.characterName || "")}" placeholder="Nombre del personaje">
                  </div>
                </div>
                <div class="field-group">
                  <label>Rasgos / Notas del Rol</label>
                  <input type="text" data-role-field="traits" data-role-id="${role.id}" value="${escapeHtml(role.traits || "")}" placeholder="Ej. Mentat, Diplomático, Estratega...">
                </div>
              `
                : ""
            }

            ${agentsSection}
          </article>
        `;
      })
      .join("");

    // Eventos de los 15 Roles
    grid.querySelectorAll("[data-pick-cat-role]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const roleId = sel.dataset.pickCatRole;
        const idx = parseInt(sel.dataset.pickCatIdx, 10);
        if (!sel.value) {
          const role = state.roles.find((r) => r.id === roleId);
          if (role && role.agents[idx]) {
            delete role.agents[idx].catalogId;
            saveState();
            renderRolesGrid();
            renderAgentsCatalog();
            renderArc3();
          }
          return;
        }
        linkCatalogAgentToRole(sel.value, roleId, idx);
      });
    });

    grid.querySelectorAll("[data-view-agent-stat]").forEach((btn) => {
      btn.addEventListener("click", () => openAgentStatModal(btn.dataset.viewAgentStat));
    });

    grid.querySelectorAll("[data-role-occ]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const role = state.roles.find((r) => r.id === sel.dataset.roleOcc);
        if (!role) return;
        role.occupancy = sel.value;
        if (role.occupancy === "player") {
          if (!role.playerName) {
            role.playerName = `Jugador ${getPlayerRoles().length}`;
          }
          ensureThreeAgents(role);
          showToast(`${role.shortRole} asignado a Jugador con 3 Agentes listos.`);
        }
        saveState();
        renderAll();
      });
    });

    grid.querySelectorAll("[data-role-field]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const role = state.roles.find((r) => r.id === inp.dataset.roleId);
        if (!role) return;
        role[inp.dataset.roleField] = inp.value;
        saveState();
        renderSidebarRoster();
        renderSystemDossier();
        renderZoneDossier();
        renderChapter2();
        renderArc3();
        renderAgentsCatalog();
      });
    });

    grid.querySelectorAll("[data-ag-idx]").forEach((el) => {
      el.addEventListener("change", () => {
        const role = state.roles.find((r) => r.id === el.dataset.roleId);
        const idx = parseInt(el.dataset.agIdx, 10);
        if (!role || !role.agents[idx]) return;
        role.agents[idx][el.dataset.agField] = el.value;
        saveState();
        renderSidebarRoster();
        renderGalaxyMap();
        renderSystemDossier();
        renderEspionageMap();
        renderZoneDossier();
        renderChapter2();
        renderArc2();
        renderArc3();
        renderAgentsCatalog();
      });
    });

    // Roadmap de capítulos del Arco I
    const roadmap = document.getElementById("chapters-roadmap");
    if (roadmap) {
      roadmap.innerHTML = DATA.arcs[0].chapters
        .map(
          (ch) => `
          <div class="chapter-tile ${ch.status}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="agent-tag">${escapeHtml(ch.code)}</span>
              <span class="mini-loc-pill">${escapeHtml(ch.id === "cap-2" ? fmt("{HOMEWORLD}").slice(0, 18) : getSystemName(ch.systemId))}</span>
            </div>
            <strong style="font-family:var(--font-display);font-size:0.96rem;color:var(--sand);">${escapeHtml(ch.title)}</strong>
            <div style="font-size:0.76rem;color:var(--brass);">${escapeHtml(ch.conflictType)} · ${escapeHtml(ch.recommendedOrder)}</div>
            <p class="muted" style="font-size:0.82rem;margin:2px 0 0;">${escapeHtml(fmt(ch.summary))}</p>
          </div>
        `
        )
        .join("");
    }

    // Roadmap de las 3 Misiones del Arco II ordenadas según el Cuarto de Guerra
    const arc2Roadmap = document.getElementById("arc2-roadmap");
    if (arc2Roadmap && DATA.chapter2) {
      const allAgents = getAllActiveAgents();
      const ordered = [...DATA.chapter2.warRoomMissions].sort(
        (a, b) => (state.arc2MissionOrder[a.id] || 9) - (state.arc2MissionOrder[b.id] || 9)
      );
      arc2Roadmap.innerHTML = ordered
        .map((m, idx) => {
          const count = allAgents.filter((e) => e.agent.assignedSystem === m.systemId).length;
          return `
            <div class="chapter-tile ${state.arc1Sealed ? "available" : "planned"}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="agent-tag">ARCO II · MISIÓN #${idx + 1}</span>
                <span class="mini-loc-pill">${escapeHtml(getSystemName(m.systemId))} · ${count} Ag.</span>
              </div>
              <strong style="font-family:var(--font-display);font-size:0.96rem;color:var(--sand);">${escapeHtml(m.title)}</strong>
              <div style="font-size:0.76rem;color:var(--brass);">${escapeHtml(m.missionType)}</div>
              <p class="muted" style="font-size:0.82rem;margin:2px 0 0;">${escapeHtml(fmt(m.goal))}</p>
            </div>
          `;
        })
        .join("");
    }
  }

  /* ── RENDER DRAMATIS PERSONAE (PNJS) ─────────────────────────────────── */

  function renderNpcs() {
    const grid = document.getElementById("npc-grid");
    const list = DATA.npcs.filter((n) => {
      if (state.npcFilter === "all") return true;
      if (state.npcFilter === "neutral") return n.faction === "neutral" || n.faction === "imperial";
      return n.faction === state.npcFilter;
    });

    const btnSpoilers = document.getElementById("btn-toggle-spoilers");
    btnSpoilers.textContent = state.hideSpoilers ? "Mostrar Secretos GM" : "Ocultar Secretos GM";

    grid.innerHTML = list
      .map((n) => {
        const cloak = !!(n.isSpoiler && state.hideSpoilers);
        const visualFaction = cloak ? "neutral" : n.faction;
        const displayBadge = cloak ? "Logística de la Casa" : fmt(n.factionLabel);
        const displayDisposition = cloak && n.publicDisposition ? n.publicDisposition : n.disposition;
        const displayDesire = cloak && n.publicDesire ? n.publicDesire : n.desire;
        const displayTraits = cloak && n.publicTraits ? n.publicTraits : n.traits;
        const displayTalents = cloak && n.publicTalents ? n.publicTalents : n.talents;
        const displayAssets = cloak && n.publicAssets ? n.publicAssets : n.assets;

        const drivesHtml = Object.entries(n.drives)
          .slice(0, 5)
          .map(([k, v]) => `<div class="stat-cell"><span class="k">${k}</span><span class="v">${v}</span></div>`)
          .join("");
        const skillsHtml = Object.entries(n.skills)
          .map(([k, v]) => `<div class="stat-cell"><span class="k">${k}</span><span class="v">${v}</span></div>`)
          .join("");

        return `
          <article class="npc-card faction-${visualFaction}">
            <div class="npc-header">
              <div>
                <h3>${escapeHtml(fmt(n.name))}</h3>
                <div class="npc-title">${escapeHtml(fmt(n.title))}</div>
              </div>
              <span class="faction-pill pill-${visualFaction}">${escapeHtml(displayBadge)}</span>
            </div>

            <div class="drive-quote">${escapeHtml(fmt(n.driveStatement))}</div>

            <div style="font-size:0.83rem;color:var(--sand-muted);">
              <strong style="color:var(--sand);">Disposición:</strong> ${escapeHtml(displayDisposition)}<br>
              <strong style="color:var(--sand);">Deseo:</strong> ${escapeHtml(fmt(displayDesire))}
            </div>

            <div>
              <div style="font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--brass);margin-bottom:4px;">Impulsos</div>
              <div class="stat-strip">${drivesHtml}</div>
            </div>

            <div>
              <div style="font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--spice-blue);margin-bottom:4px;">Habilidades</div>
              <div class="stat-strip">${skillsHtml}</div>
            </div>

            <div style="font-size:0.81rem;color:var(--sand-muted);line-height:1.5;">
              <strong>Enfoques:</strong> ${escapeHtml(n.focuses)}<br>
              <strong>Rasgos:</strong> ${escapeHtml(fmt(displayTraits))}<br>
              <strong>Talento:</strong> ${escapeHtml(fmt(displayTalents))}<br>
              <strong>Activos:</strong> ${escapeHtml(fmt(displayAssets))}
            </div>

            <div class="secret-box ${state.hideSpoilers ? "blurred" : ""}" title="Haz clic para mostrar u ocultar este secreto">
              <strong style="font-size:0.72rem;letter-spacing:0.1em;text-transform:uppercase;color:#f09c92;display:block;margin-bottom:3px;">Secreto del GM</strong>
              <span class="secret-text">${escapeHtml(fmt(n.secret))}</span>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".secret-box").forEach((box) => {
      box.addEventListener("click", () => box.classList.toggle("blurred"));
    });
  }

  /* ── PESTAÑAS Y EVENTOS GLOBALES ─────────────────────────────────────── */

  function activateTab(tabId) {
    state.activeTab = tabId;
    saveState();
    document.querySelectorAll(".nav-tab").forEach((b) => {
      const active = b.dataset.tab === tabId;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".tab-pane").forEach((p) => {
      p.classList.toggle("active", p.id === tabId);
    });
  }

  function activateHouseSubtab(subId) {
    state.activeHouseSubtab = subId;
    saveState();
    document.querySelectorAll("[data-subtab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.subtab === subId);
    });
    document.querySelectorAll("#tab-casa .subtab-pane").forEach((p) => {
      p.classList.toggle("active", p.id === subId);
    });
  }

  function activateArc3Subtab(subId) {
    state.activeArc3Subtab = subId;
    saveState();
    document.querySelectorAll("[data-arc3-subtab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.arc3Subtab === subId);
    });
    document.querySelectorAll("#tab-arco3 .subtab-pane").forEach((p) => {
      p.classList.toggle("active", p.id === subId);
    });
  }

  function syncBannerPreviewLive() {
    state.house.banner.primaryColor = document.getElementById("input-banner-c1").value;
    state.house.banner.secondaryColor = document.getElementById("input-banner-c2").value;
    state.house.banner.layout = document.getElementById("input-banner-layout").value;
    state.house.banner.crest = document.getElementById("input-banner-crest").value;
    state.house.banner.crestLabel = document.getElementById("input-banner-label").value;
    document.getElementById("house-crest-preview").innerHTML = renderCrestSvg(state.house.banner, 72);
    document.getElementById("header-crest-svg").innerHTML = renderCrestSvg(state.house.banner, 30);
    saveState();
  }

  function bindEvents() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.tab));
    });

    document.querySelectorAll("[data-subtab]").forEach((btn) => {
      btn.addEventListener("click", () => activateHouseSubtab(btn.dataset.subtab));
    });

    document.querySelectorAll("[data-arc3-subtab]").forEach((btn) => {
      btn.addEventListener("click", () => activateArc3Subtab(btn.dataset.arc3Subtab));
    });

    document.getElementById("btn-jump-house").addEventListener("click", () => {
      activateTab("tab-casa");
      activateHouseSubtab("house-sub-sheet");
    });
    document.getElementById("btn-edit-squad").addEventListener("click", () => {
      activateTab("tab-casa");
      activateHouseSubtab("house-sub-roles");
    });
    document.getElementById("btn-open-espionage").addEventListener("click", () => activateTab("tab-espionaje"));
    document.getElementById("btn-jump-roles-from-warroom").addEventListener("click", () => {
      activateTab("tab-casa");
      activateHouseSubtab("house-sub-roles");
    });
    document.getElementById("btn-view-starmap-from-warroom").addEventListener("click", () => activateTab("tab-mapa"));

    // Heráldica en vivo
    ["input-banner-c1", "input-banner-c2", "input-banner-layout", "input-banner-crest", "input-banner-label"].forEach((id) => {
      document.getElementById(id).addEventListener("input", syncBannerPreviewLive);
      document.getElementById(id).addEventListener("change", syncBannerPreviewLive);
    });

    document.getElementById("input-house-type").addEventListener("change", (e) => {
      state.house.houseType = e.target.value;
      saveState();
      renderHeaderAndArcs();
      renderTrackers();
      renderHouseSheet();
    });

    // Añadir Rasgo
    document.getElementById("btn-add-trait").addEventListener("click", () => {
      const inp = document.getElementById("input-new-trait");
      const val = inp.value.trim();
      if (!val) return;
      state.house.traits.push(val);
      inp.value = "";
      saveState();
      renderHouseSheet();
      showToast(`Rasgo «${val}» añadido a la Casa.`);
    });

    // Añadir Enemigo
    document.getElementById("btn-add-enemy").addEventListener("click", () => {
      state.house.enemies.push({
        id: `enemy-${Date.now()}`,
        name: "Nueva Casa Rival",
        type: "Casa Menor",
        hatred: "Rival",
        reason: "Competencia",
        notes: ""
      });
      saveState();
      renderHouseSheet();
      showToast("Nuevo enemigo añadido a la Hoja de la Casa.");
    });

    // Guardar Hoja completa de la Casa
    document.getElementById("btn-save-house").addEventListener("click", () => {
      state.house.name = document.getElementById("input-house-name").value.trim() || "Casa Vaelor";
      state.house.houseType = document.getElementById("input-house-type").value;
      state.house.regentHeir = document.getElementById("input-house-heir").value.trim() || "Lord Valerius";
      state.house.motto = document.getElementById("input-house-motto").value.trim();
      state.house.homeworld.name = document.getElementById("input-hw-name").value.trim();
      state.house.homeworld.climate = document.getElementById("input-hw-climate").value.trim();
      state.house.homeworld.habitation = document.getElementById("input-hw-hab").value.trim();
      state.house.homeworld.crimeAndLaw = document.getElementById("input-hw-crime").value.trim();
      state.house.homeworld.peopleMood = document.getElementById("input-hw-mood").value.trim();
      state.house.homeworld.wealthUse = document.getElementById("input-hw-wealth").value.trim();
      syncBannerPreviewLive();
      saveState();
      renderAll();
      showToast(`Hoja de ${state.house.name} guardada y sincronizada.`);
    });

    // Exportar / Importar JSON
    document.getElementById("btn-export-house").addEventListener("click", () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        house: state.house,
        roles: state.roles,
        arc1Sealed: state.arc1Sealed,
        arc2MissionOrder: state.arc2MissionOrder,
        arc2CompletedChapters: state.arc2CompletedChapters,
        arc3Allocations: state.arc3Allocations,
        arc3Champions: state.arc3Champions,
        arc3VictoryClock: state.arc3VictoryClock,
        arc3HouseLossClock: state.arc3HouseLossClock,
        arc3SelectedEnding: state.arc3SelectedEnding
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${(state.house.name || "casa-dune").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-80ag.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Archivo JSON de la Casa y progreso descargado.");
    });

    document.getElementById("input-import-house").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed.house) state.house = parsed.house;
          if (Array.isArray(parsed.roles) && parsed.roles.length === 15) state.roles = parsed.roles;
          if (typeof parsed.arc1Sealed === "boolean") state.arc1Sealed = parsed.arc1Sealed;
          if (parsed.arc2MissionOrder) state.arc2MissionOrder = { ...state.arc2MissionOrder, ...parsed.arc2MissionOrder };
          if (parsed.arc2CompletedChapters) state.arc2CompletedChapters = parsed.arc2CompletedChapters;
          if (parsed.arc3Allocations) state.arc3Allocations = { ...state.arc3Allocations, ...parsed.arc3Allocations };
          if (parsed.arc3Champions) state.arc3Champions = parsed.arc3Champions;
          if (typeof parsed.arc3VictoryClock === "number") state.arc3VictoryClock = parsed.arc3VictoryClock;
          if (typeof parsed.arc3HouseLossClock === "number") state.arc3HouseLossClock = parsed.arc3HouseLossClock;
          if (parsed.arc3SelectedEnding) state.arc3SelectedEnding = parsed.arc3SelectedEnding;
          saveState();
          renderAll();
          showToast(`Casa ${state.house.name} importada correctamente.`);
        } catch (err) {
          showToast("Error: archivo JSON no válido.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // Filtros Roles (15)
    document.querySelectorAll("[data-role-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.roleFilter = btn.dataset.roleFilter;
        document.querySelectorAll("[data-role-filter]").forEach((b) => b.classList.remove("btn-brass"));
        btn.classList.add("btn-brass");
        renderRolesGrid();
      });
    });

    // Pools 2d20
    document.querySelectorAll("[data-pool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.pool;
        const delta = parseInt(btn.dataset.delta, 10);
        const max = key === "momentum" ? 6 : 30;
        state.pools[key] = Math.max(0, Math.min(max, state.pools[key] + delta));
        saveState();
        renderTrackers();
      });
    });

    // Relojes
    document.querySelectorAll("[data-clock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.clock;
        const delta = parseInt(btn.dataset.delta, 10);
        const max = key === "suspicion" ? 6 : 5;
        state.clocks[key] = Math.max(0, Math.min(max, state.clocks[key] + delta));
        saveState();
        renderTrackers();
        renderChapter2();
        renderArc3();
      });
    });

    // Generador de Atmósfera
    document.querySelectorAll("[data-atmo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const list = DATA.atmosphere[btn.dataset.atmo] || [];
        const pick = list[Math.floor(Math.random() * list.length)];
        document.getElementById("atmo-display").textContent = `«${pick}»`;
      });
    });

    // Controles de Espionaje
    document.getElementById("btn-toggle-hidden").addEventListener("click", () => {
      state.revealHiddenZones = !state.revealHiddenZones;
      saveState();
      renderEspionageMap();
    });

    document.getElementById("btn-trigger-brindis").addEventListener("click", () => {
      state.brindisActive = !state.brindisActive;
      if (state.brindisActive) state.selectedZoneId = "zona-brindis";
      saveState();
      renderEspionageMap();
      renderZoneDossier();
      showToast(state.brindisActive ? "Evento activado: El Brindis del Réquiem (3 Turnos)." : "Evento Brindis desactivado.");
    });

    // Filtros PNJs
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.npcFilter = btn.dataset.filter;
        document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("btn-brass"));
        btn.classList.add("btn-brass");
        renderNpcs();
      });
    });

    document.getElementById("btn-toggle-spoilers").addEventListener("click", () => {
      state.hideSpoilers = !state.hideSpoilers;
      saveState();
      renderNpcs();
    });

    // Catálogo de 40 Agentes: búsqueda, filtros y modal de ficha 2d20
    const agSearch = document.getElementById("input-agent-search");
    if (agSearch) {
      agSearch.addEventListener("input", (e) => {
        state.agentSearchQuery = e.target.value;
        renderAgentsCatalog();
      });
    }

    document.querySelectorAll("[data-ag-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.agentStatusFilter = btn.dataset.agStatus;
        document.querySelectorAll("[data-ag-status]").forEach((b) => b.classList.remove("btn-brass"));
        btn.classList.add("btn-brass");
        renderAgentsCatalog();
      });
    });

    const btnCatRoles = document.getElementById("btn-catalog-goto-roles");
    if (btnCatRoles) {
      btnCatRoles.addEventListener("click", () => {
        activateTab("tab-casa");
        activateHouseSubtab("house-sub-roles");
      });
    }

    const btnCloseModal = document.getElementById("btn-close-agent-modal");
    if (btnCloseModal) {
      btnCloseModal.addEventListener("click", closeAgentStatModal);
    }
    const modalBackdrop = document.getElementById("agent-stat-modal");
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeAgentStatModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAgentStatModal();
    });

    // Reiniciar Contadores
    document.getElementById("btn-reset-session").addEventListener("click", () => {
      const typeMeta = DATA.houseCatalog.houseTypes.find((t) => t.value === state.house.houseType) || DATA.houseCatalog.houseTypes[2];
      state.pools = { momentum: 2, threat: typeMeta.threatPerPlayer * getPlayerRoles().length };
      state.clocks = { ...defaultState.clocks };
      state.arc2Clocks = { ...defaultState.arc2Clocks };
      state.completedObjectives = {};
      state.arc1Sealed = false;
      state.arc2CompletedChapters = {};
      state.arc3VictoryClock = 0;
      state.arc3HouseLossClock = 0;
      state.arc3SelectedEnding = "victory";
      state.revealHiddenZones = false;
      state.brindisActive = false;
      saveState();
      renderAll();
      showToast("Contadores de sesión reiniciados según tipo de Casa y jugadores.");
    });
  }

  function renderAll() {
    renderHeaderAndArcs();
    renderTrackers();
    renderSidebarRoster();
    renderGalaxyMap();
    renderSystemDossier();
    renderChapter1();
    renderChapter2();
    renderArc2();
    renderArc3();
    renderEspionageMap();
    renderZoneDossier();
    renderHouseSheet();
    renderRolesGrid();
    renderAgentsCatalog();
    renderNpcs();
    activateTab(state.activeTab);
    activateHouseSubtab(state.activeHouseSubtab);
    activateArc3Subtab(state.activeArc3Subtab);
  }

  bindEvents();
  renderAll();
})();
