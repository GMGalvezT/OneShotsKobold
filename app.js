/**
 * DUNE: AVENTURAS EN EL IMPERIO (80 A.G.) — LÓGICA DE PANTALLA DEL MASTER
 */
(function () {
  const DATA = window.DUNE_CAMPAIGN_DATA;
  const STORAGE_KEY = "dune_butlerian_80ag_state_v1";

  const defaultState = {
    activeTab: "tab-mapa",
    selectedSystemId: "corrino",
    selectedZoneId: "zona-cripta",
    npcFilter: "all",
    hideSpoilers: false,
    revealHiddenZones: false,
    brindisActive: false,
    pools: {
      momentum: 2,
      threat: 4
    },
    clocks: {
      suspicion: 0,
      favor: 1
    },
    completedObjectives: {},
    house: { ...DATA.meta.defaultHouse },
    roster: JSON.parse(JSON.stringify(DATA.defaultRoster))
  };

  let state = loadState();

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
        house: { ...defaultState.house, ...(parsed.house || {}) },
        roster: parsed.roster && parsed.roster.agents ? parsed.roster : JSON.parse(JSON.stringify(defaultState.roster))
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
    showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function fmt(text) {
    if (!text) return "";
    return String(text)
      .replaceAll("{HOUSE}", state.house.name || "Casa Vaelor")
      .replaceAll("{HEIR}", state.house.regentHeir || "Lord Valerius")
      .replaceAll("{ENEMY}", state.house.enemyHouse || "Casa Drazin");
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  /* ── RENDER CABECERA Y ARCOS ─────────────────────────────────────────── */

  function renderHeaderAndArcs() {
    document.getElementById("header-house-name").textContent = state.house.name;
    document.querySelectorAll(".dyn-heir").forEach((el) => {
      el.textContent = state.house.regentHeir;
    });

    const strip = document.getElementById("arc-strip");
    strip.innerHTML = DATA.arcs
      .map((arc) => {
        const isActive = arc.status === "active";
        const tag = isActive ? "En Curso" : "Próximamente";
        return `
          <button class="arc-btn ${isActive ? "active" : "locked"}" data-arc="${arc.id}" ${isActive ? "" : "disabled"} title="${escapeHtml(arc.summary)}">
            <span class="arc-code">${arc.number}</span>
            <span>${escapeHtml(arc.title)}</span>
            <span class="status-tag">${tag}</span>
          </button>
        `;
      })
      .join("");
  }

  /* ── RENDER TRACKERS Y RELOJES ───────────────────────────────────────── */

  function renderTrackers() {
    document.getElementById("val-momentum").textContent = state.pools.momentum;
    document.getElementById("val-threat").textContent = state.pools.threat;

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

  /* ── RENDER SIDEBAR ROSTER ───────────────────────────────────────────── */

  function getSystemName(id) {
    const sys = DATA.starSystems.find((s) => s.id === id);
    return sys ? sys.name.replace("Sistema ", "") : "Sin asignar";
  }

  function getZoneName(id) {
    const z = DATA.espionageMap.zones.find((item) => item.id === id);
    return z ? (z.shortName || z.name) : "Sin asignar";
  }

  function renderSidebarRoster() {
    const box = document.getElementById("sidebar-roster");
    const arch = state.roster.architect;
    const rows = [
      `
        <div class="mini-agent-row" style="border-left:2px solid var(--brass);">
          <div>
            <div class="mini-agent-name">${escapeHtml(arch.name)}</div>
            <div class="mini-agent-sub">Arquitecto · ${escapeHtml(arch.archetype)}</div>
          </div>
          <span class="mini-loc-pill">Mando</span>
        </div>
      `
    ];

    state.roster.agents.forEach((ag, idx) => {
      rows.push(`
        <div class="mini-agent-row" style="border-left:2px solid var(--spice-blue);">
          <div>
            <div class="mini-agent-name">${escapeHtml(ag.name)}</div>
            <div class="mini-agent-sub">Agente ${idx + 1} · ${escapeHtml(ag.role)}</div>
          </div>
          <span class="mini-loc-pill" title="Sistema asignado">${escapeHtml(getSystemName(ag.assignedSystem))}</span>
        </div>
      `);
    });

    box.innerHTML = rows.join("");
  }

  /* ── RENDER MAPA GALÁCTICO SVG ───────────────────────────────────────── */

  function renderGalaxyMap() {
    document.getElementById("galaxy-overview").textContent = fmt(DATA.galaxyState.overview);

    const svg = document.getElementById("galaxy-svg");
    const sysById = Object.fromEntries(DATA.starSystems.map((s) => [s.id, s]));

    // Fondo de astrolabio imperial y estrellas sutiles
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

    // Rutas espaciales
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

    // Nodos de sistemas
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

        const stationed = state.roster.agents.filter((ag) => ag.assignedSystem === sys.id);
        const agentPills = stationed
          .map(
            (ag, i) => `
              <g transform="translate(${sys.x}, ${sys.y + sys.radius + 48 + i * 20})">
                <rect x="-52" y="-12" width="104" height="17" rx="3" fill="#0d222c" stroke="#4f8ca4" stroke-width="1"/>
                <text x="0" y="0" text-anchor="middle" fill="#a8ddf2" font-size="9.5" font-family="Inter, sans-serif" font-weight="600">${escapeHtml(ag.name.slice(0, 15))}</text>
              </g>
            `
          )
          .join("");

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
            ${agentPills}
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

    // Facciones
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

    const agentAssignControls = state.roster.agents
      .map((ag, idx) => {
        const here = ag.assignedSystem === sys.id;
        return `
          <button class="btn btn-sm ${here ? "btn-brass" : ""}" data-deploy-agent="${idx}" data-target-system="${sys.id}">
            ${here ? "✓ " : ""}${escapeHtml(ag.name)}
          </button>
        `;
      })
      .join("");

    box.innerHTML = `
      <span class="dossier-badge badge-${sys.threatCode}">${escapeHtml(sys.threatLevel)}</span>
      <h3>${escapeHtml(sys.name)}</h3>
      <p class="sub">${escapeHtml(sys.subtitle)}</p>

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
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${agentAssignControls}
        </div>
      </div>
    `;

    box.querySelectorAll("[data-deploy-agent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.deployAgent, 10);
        state.roster.agents[idx].assignedSystem = btn.dataset.targetSystem;
        saveState();
        renderGalaxyMap();
        renderSystemDossier();
        renderSidebarRoster();
        renderRosterEditor();
        showToast(`${state.roster.agents[idx].name} posicionado en ${sys.name}.`);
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

    const isZoneVisible = (z) => {
      if (!z.hidden) return true;
      if (z.id === "zona-brindis") return state.brindisActive || state.revealHiddenZones;
      return state.revealHiddenZones;
    };

    // Vínculos (líneas primero, etiquetas después para que ninguna línea cruce un texto)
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

    // Nodos de Zonas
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

        const agentsHere = state.roster.agents.filter((ag) => ag.assignedZone === z.id);
        const agentBadge =
          agentsHere.length > 0
            ? `<g transform="translate(${z.x}, ${z.y - 38})">
                 <rect x="-72" y="-12" width="144" height="18" rx="3" fill="#0d222c" stroke="#4f8ca4" stroke-width="1"/>
                 <text x="0" y="0" text-anchor="middle" fill="#a8ddf2" font-size="9.5" font-family="Inter, sans-serif" font-weight="600">${escapeHtml(agentsHere.map((a) => a.name).join(" · "))}</text>
               </g>`
            : "";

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

    const agentControls = state.roster.agents
      .map((ag, idx) => {
        const here = ag.assignedZone === z.id;
        return `
          <button class="btn btn-sm ${here ? "btn-brass" : ""}" data-move-agent="${idx}" data-target-zone="${z.id}">
            ${here ? "✓ " : ""}${escapeHtml(ag.name)}
          </button>
        `;
      })
      .join("");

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
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${agentControls}
        </div>
      </div>
    `;

    box.querySelectorAll("[data-move-agent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.moveAgent, 10);
        state.roster.agents[idx].assignedZone = btn.dataset.targetZone;
        saveState();
        renderEspionageMap();
        renderZoneDossier();
        showToast(`${state.roster.agents[idx].name} infiltrado en ${z.name}.`);
      });
    });
  }

  /* ── RENDER CASA, ARQUITECTO Y 3 AGENTES ─────────────────────────────── */

  function renderHouseForm() {
    document.getElementById("input-house-name").value = state.house.name;
    document.getElementById("input-house-heir").value = state.house.regentHeir;
    document.getElementById("input-house-enemy").value = state.house.enemyHouse;
    document.getElementById("input-house-world").value = state.house.homeworld;
    document.getElementById("input-house-motto").value = state.house.motto;
    document.getElementById("input-house-domains").value = `${state.house.primaryDomain} / ${state.house.secondaryDomain}`;
  }

  function renderRosterEditor() {
    const box = document.getElementById("roster-editor");
    const arch = state.roster.architect;

    const systemOptions = (selected) =>
      DATA.starSystems
        .map((s) => `<option value="${s.id}" ${s.id === selected ? "selected" : ""}>${escapeHtml(s.name)}</option>`)
        .join("");

    const agentsHtml = state.roster.agents
      .map(
        (ag, i) => `
        <div class="agent-card field-agent">
          <div class="agent-card-head">
            <span class="agent-tag">Agente de Campo #${i + 1}</span>
            <span class="mini-loc-pill">Cap. 1: ${escapeHtml(getZoneName(ag.assignedZone))}</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="field-group">
              <label>Nombre</label>
              <input type="text" data-agent-field="name" data-idx="${i}" value="${escapeHtml(ag.name)}">
            </div>
            <div class="field-group">
              <label>Rol / Especialidad</label>
              <input type="text" data-agent-field="role" data-idx="${i}" value="${escapeHtml(ag.role)}">
            </div>
          </div>
          <div class="field-group" style="margin-top:8px;">
            <label>Sistema Asignado en el Mapa Galáctico</label>
            <select data-agent-field="assignedSystem" data-idx="${i}">
              ${systemOptions(ag.assignedSystem)}
            </select>
          </div>
        </div>
      `
      )
      .join("");

    box.innerHTML = `
      <div class="agent-card architect-card">
        <div class="agent-card-head">
          <span class="agent-tag">Miembro de la Casa — Modo Arquitecto</span>
          <span class="mini-loc-pill">Mando Estratégico</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <div class="field-group">
            <label>Nombre del Arquitecto</label>
            <input type="text" id="input-arch-name" value="${escapeHtml(arch.name)}">
          </div>
          <div class="field-group">
            <label>Arquetipo</label>
            <input type="text" id="input-arch-type" value="${escapeHtml(arch.archetype)}">
          </div>
        </div>
      </div>
      ${agentsHtml}
    `;

    document.getElementById("input-arch-name").addEventListener("input", (e) => {
      state.roster.architect.name = e.target.value;
      saveState();
      renderSidebarRoster();
    });
    document.getElementById("input-arch-type").addEventListener("input", (e) => {
      state.roster.architect.archetype = e.target.value;
      saveState();
      renderSidebarRoster();
    });

    box.querySelectorAll("[data-agent-field]").forEach((el) => {
      el.addEventListener("change", () => {
        const idx = parseInt(el.dataset.idx, 10);
        const field = el.dataset.agentField;
        state.roster.agents[idx][field] = el.value;
        saveState();
        renderSidebarRoster();
        renderGalaxyMap();
        renderSystemDossier();
        renderEspionageMap();
      });
    });

    // Roadmap de capítulos del Arco I
    const roadmap = document.getElementById("chapters-roadmap");
    roadmap.innerHTML = DATA.arcs[0].chapters
      .map(
        (ch) => `
        <div class="chapter-tile ${ch.status}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="agent-tag">${escapeHtml(ch.code)}</span>
            <span class="mini-loc-pill">${escapeHtml(getSystemName(ch.systemId))}</span>
          </div>
          <strong style="font-family:var(--font-display);font-size:0.96rem;color:var(--sand);">${escapeHtml(ch.title)}</strong>
          <div style="font-size:0.76rem;color:var(--brass);">${escapeHtml(ch.conflictType)} · ${escapeHtml(ch.recommendedOrder)}</div>
          <p class="muted" style="font-size:0.82rem;margin:2px 0 0;">${escapeHtml(fmt(ch.summary))}</p>
        </div>
      `
      )
      .join("");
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

  function bindEvents() {
    // Tabs
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.tab));
    });

    document.getElementById("btn-jump-house").addEventListener("click", () => activateTab("tab-casa"));
    document.getElementById("btn-edit-squad").addEventListener("click", () => activateTab("tab-casa"));
    document.getElementById("btn-open-espionage").addEventListener("click", () => activateTab("tab-espionaje"));

    // Pools 2d20
    document.querySelectorAll("[data-pool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.pool;
        const delta = parseInt(btn.dataset.delta, 10);
        const max = key === "momentum" ? 6 : 20;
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

    // Guardar Casa
    document.getElementById("btn-save-house").addEventListener("click", () => {
      state.house.name = document.getElementById("input-house-name").value.trim() || "Casa Vaelor";
      state.house.regentHeir = document.getElementById("input-house-heir").value.trim() || "Lord Valerius";
      state.house.enemyHouse = document.getElementById("input-house-enemy").value.trim() || "Casa Drazin";
      state.house.homeworld = document.getElementById("input-house-world").value.trim();
      state.house.motto = document.getElementById("input-house-motto").value.trim();
      const domains = document.getElementById("input-house-domains").value.split("/");
      state.house.primaryDomain = (domains[0] || "").trim();
      state.house.secondaryDomain = (domains[1] || "").trim();
      saveState();
      renderAll();
      showToast(`Datos de ${state.house.name} actualizados en toda la campaña.`);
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

    // Reiniciar Contadores
    document.getElementById("btn-reset-session").addEventListener("click", () => {
      state.pools = { ...defaultState.pools };
      state.clocks = { ...defaultState.clocks };
      state.completedObjectives = {};
      state.revealHiddenZones = false;
      state.brindisActive = false;
      saveState();
      renderAll();
      showToast("Contadores de sesión reiniciados.");
    });
  }

  function renderAll() {
    renderHeaderAndArcs();
    renderTrackers();
    renderSidebarRoster();
    renderGalaxyMap();
    renderSystemDossier();
    renderChapter1();
    renderEspionageMap();
    renderZoneDossier();
    renderHouseForm();
    renderRosterEditor();
    renderNpcs();
    activateTab(state.activeTab);
  }

  bindEvents();
  renderAll();
})();
