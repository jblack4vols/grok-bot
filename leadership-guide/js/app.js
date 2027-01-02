(() => {
  const data = window.GROKBOT_PLAYBOOK;
  const roleButtons = document.querySelector("#role-switch");
  const rolePanel = document.querySelector("#role-panel");
  const searchInput = document.querySelector("#bot-search");
  const laneFilters = document.querySelector("#lane-filters");
  const botGrid = document.querySelector("#bot-grid");
  const countEl = document.querySelector("#bot-count");
  const scenarioSwitch = document.querySelector("#scenario-switch");
  const scenarioPanel = document.querySelector("#scenario-panel");
  const promptGrid = document.querySelector("#prompt-grid");
  const weekGrid = document.querySelector("#week-grid");
  const toast = document.querySelector("#toast");

  let activeRole = data.roles[0].id;
  let activeLane = "All";
  let activeScenario = data.scenarios[0].id;
  let toastTimer;

  const PIN_STORAGE_KEY = "grokbot.pinnedBots";
  const todayKey = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `grokbot.cadence.${y}-${m}-${day}`;
  };

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch {
      // Ignore storage errors in private browsing.
    }
  }

  const pinnedBots = loadSet(PIN_STORAGE_KEY);
  const doneCadence = loadSet(todayKey());

  const lanes = ["All", "Pinned", ...Array.from(new Set(data.bots.map((b) => b.lane)))];

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 1400);
  }

  async function copyText(text, triggerButton) {
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      showToast("Copied to clipboard");
      if (triggerButton) {
        const prev = triggerButton.textContent;
        triggerButton.textContent = "Copied";
        triggerButton.classList.add("copy-btn--copied");
        setTimeout(() => {
          triggerButton.textContent = prev;
          triggerButton.classList.remove("copy-btn--copied");
        }, 1200);
      }
    } else {
      showToast("Copy failed — select the text instead");
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function renderRole(roleId) {
    const role = data.roles.find((r) => r.id === roleId) || data.roles[0];
    activeRole = role.id;

    roleButtons.querySelectorAll("button").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.role === activeRole));
    });

    rolePanel.innerHTML = `
      <div>
        <h3>${escapeHtml(role.title)}</h3>
        <p>${escapeHtml(role.summary)}</p>
        <div class="pill-row">
          ${role.startHere.map((name) => `<span class="pill">${escapeHtml(name)}</span>`).join("")}
        </div>
      </div>
      <div class="role-card__asks">
        ${role.asks
          .map(
            (ask) => `
          <div class="ask">
            <strong>${escapeHtml(ask.title)}</strong>
            <button class="copy-btn" type="button" data-copy="${escapeHtml(ask.text)}">Copy</button>
            <span>${escapeHtml(ask.text)}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderScenario(scenarioId) {
    const scenario =
      data.scenarios.find((item) => item.id === scenarioId) || data.scenarios[0];
    activeScenario = scenario.id;

    scenarioSwitch.querySelectorAll("button").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.scenario === activeScenario));
    });

    scenarioPanel.innerHTML = `
      <div class="scenario-panel__head">
        <div class="scenario-panel__tag">${escapeHtml(scenario.tag)}</div>
        <h3>${escapeHtml(scenario.title)}</h3>
        <p class="scenario-panel__situation">${escapeHtml(scenario.situation)}</p>
        <div class="scenario-meta">
          <span class="pill">${escapeHtml(scenario.bot)}</span>
          <button class="copy-btn" type="button" data-copy="${escapeHtml(scenario.steps[0].text)}">
            Copy opening ask
          </button>
        </div>
      </div>
      <div class="thread">
        ${scenario.steps
          .map((step) => {
            const isYou = step.who === "You";
            return `
              <article class="bubble ${isYou ? "bubble--you" : ""}">
                <div class="bubble__who">
                  <span>${escapeHtml(step.who)}</span>
                  ${
                    isYou
                      ? `<button class="copy-btn" type="button" data-copy="${escapeHtml(step.text)}">Copy</button>`
                      : ""
                  }
                </div>
                <p>${escapeHtml(step.text)}</p>
              </article>
            `;
          })
          .join("")}
      </div>
      <div class="scenario-why">
        <strong>Why this works</strong>
        <p>${escapeHtml(scenario.why)}</p>
      </div>
    `;
  }

  function renderLaneFilters() {
    laneFilters.innerHTML = lanes
      .map((lane) => {
        const label = lane === "Pinned" ? `Pinned (${pinnedBots.size})` : lane;
        return `
      <button type="button" data-lane="${escapeHtml(lane)}" aria-pressed="${lane === activeLane}">
        ${escapeHtml(label)}
      </button>
    `;
      })
      .join("");
  }

  function renderBots() {
    const query = (searchInput.value || "").trim().toLowerCase();
    const filtered = data.bots.filter((bot) => {
      const laneOk =
        activeLane === "All" ||
        (activeLane === "Pinned" ? pinnedBots.has(bot.name) : bot.lane === activeLane);
      const hay = `${bot.name} ${bot.purpose} ${bot.example} ${bot.copy} ${bot.audience} ${bot.lane}`.toLowerCase();
      const queryOk = !query || hay.includes(query);
      return laneOk && queryOk;
    });

    countEl.textContent = `${filtered.length} bot${filtered.length === 1 ? "" : "s"}`;

    if (!filtered.length) {
      botGrid.innerHTML =
        activeLane === "Pinned"
          ? `<div class="empty">No pinned bots yet. Tap “Pin” on your go-to bots to keep them here.</div>`
          : `<div class="empty">No bots match that search. Try “denial”, “owner”, or “social”.</div>`;
      return;
    }

    botGrid.innerHTML = filtered
      .map((bot) => {
        const isPinned = pinnedBots.has(bot.name);
        return `
      <article class="bot-card">
        <div class="bot-card__meta">
          <span class="bot-card__lane">${escapeHtml(bot.lane)}</span>
          <button class="pin-btn" type="button" data-pin="${escapeHtml(bot.name)}" aria-pressed="${isPinned}">
            ${isPinned ? "Pinned" : "Pin"}
          </button>
        </div>
        <h3>${escapeHtml(bot.name)}</h3>
        <p>${escapeHtml(bot.purpose)}</p>
        <div class="bot-card__actions">
          <div class="bot-card__example"><strong>Ask:</strong> ${escapeHtml(bot.example)}</div>
          <button class="copy-btn" type="button" data-copy="${escapeHtml(bot.copy || bot.example)}">Copy ask</button>
        </div>
      </article>
    `;
      })
      .join("");
  }

  function renderPrompts() {
    promptGrid.innerHTML = data.promptBank
      .map(
        (item) => `
      <article class="prompt-card">
        <div class="prompt-side prompt-side--bad">
          <div class="prompt-side__label"><span>Not this</span></div>
          <p>${escapeHtml(item.bad)}</p>
        </div>
        <div class="prompt-side prompt-side--good">
          <div class="prompt-side__label">
            <span>Say this</span>
            <button class="copy-btn" type="button" data-copy="${escapeHtml(item.good)}">Copy</button>
          </div>
          <p>${escapeHtml(item.good)}</p>
        </div>
        <div class="prompt-tip">${escapeHtml(item.tip)}</div>
      </article>
    `
      )
      .join("");
  }

  roleButtons.innerHTML = data.roles
    .map(
      (role) => `
    <button type="button" data-role="${escapeHtml(role.id)}" aria-pressed="${role.id === activeRole}">
      ${escapeHtml(role.label)}
    </button>
  `
    )
    .join("");

  scenarioSwitch.innerHTML = data.scenarios
    .map(
      (scenario) => `
    <button type="button" data-scenario="${escapeHtml(scenario.id)}" aria-pressed="${
      scenario.id === activeScenario
    }">
      ${escapeHtml(scenario.title)}
    </button>
  `
    )
    .join("");

  roleButtons.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-role]");
    if (!button) return;
    renderRole(button.dataset.role);
  });

  scenarioSwitch.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-scenario]");
    if (!button) return;
    renderScenario(button.dataset.scenario);
  });

  laneFilters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-lane]");
    if (!button) return;
    activeLane = button.dataset.lane;
    renderLaneFilters();
    renderBots();
  });

  searchInput.addEventListener("input", renderBots);

  document.addEventListener("click", (event) => {
    const pinButton = event.target.closest("[data-pin]");
    if (pinButton) {
      const name = pinButton.getAttribute("data-pin");
      if (pinnedBots.has(name)) {
        pinnedBots.delete(name);
      } else {
        pinnedBots.add(name);
      }
      saveSet(PIN_STORAGE_KEY, pinnedBots);
      renderLaneFilters();
      renderBots();
      return;
    }

    const button = event.target.closest("[data-copy]");
    if (!button) return;
    copyText(button.getAttribute("data-copy"), button);
  });

  const navMenu = document.querySelector(".nav-menu");
  if (navMenu) {
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.removeAttribute("open");
      });
    });
  }

  const cadence = document.querySelector("#cadence");
  const cadenceProgress = document.querySelector("#cadence-progress");
  const cadenceReset = document.querySelector("#cadence-reset");

  function renderCadence() {
    cadence.innerHTML = data.cadence
      .map((item, index) => {
        const key = String(index);
        const isDone = doneCadence.has(key);
        return `
    <article class="cadence-item ${isDone ? "cadence-item--done" : ""}" data-cadence-idx="${key}" role="checkbox" aria-checked="${isDone}" tabindex="0">
      <div class="cadence-item__time">${escapeHtml(item.time)}</div>
      <div>
        <div class="cadence-check">${isDone ? "Done today" : "Tap to check off"}</div>
        <strong>${escapeHtml(item.title)}</strong>
        <p>${escapeHtml(item.detail)}</p>
        ${
          item.example
            ? `<div class="cadence-item__example"><strong>Example:</strong> ${escapeHtml(item.example)}</div>`
            : ""
        }
      </div>
    </article>
  `;
      })
      .join("");
    if (cadenceProgress) {
      cadenceProgress.textContent = `${doneCadence.size} / ${data.cadence.length} done today`;
    }
  }

  function toggleCadence(idx) {
    if (doneCadence.has(idx)) {
      doneCadence.delete(idx);
    } else {
      doneCadence.add(idx);
    }
    saveSet(todayKey(), doneCadence);
    renderCadence();
  }

  cadence.addEventListener("click", (event) => {
    const item = event.target.closest("[data-cadence-idx]");
    if (!item) return;
    toggleCadence(item.getAttribute("data-cadence-idx"));
  });

  cadence.addEventListener("keydown", (event) => {
    if (event.key !== " " && event.key !== "Enter") return;
    const item = event.target.closest("[data-cadence-idx]");
    if (!item) return;
    event.preventDefault();
    toggleCadence(item.getAttribute("data-cadence-idx"));
  });

  if (cadenceReset) {
    cadenceReset.addEventListener("click", () => {
      doneCadence.clear();
      saveSet(todayKey(), doneCadence);
      renderCadence();
      showToast("Morning checklist reset");
    });
  }

  function initAskBuilder() {
    const botSelect = document.querySelector("#builder-bot");
    const topicInput = document.querySelector("#builder-topic");
    const presetsEl = document.querySelector("#builder-presets");
    const verbsEl = document.querySelector("#builder-verbs");
    const guardsEl = document.querySelector("#builder-guards");
    const previewEl = document.querySelector("#builder-preview");
    const copyBtn = document.querySelector("#builder-copy");
    if (!botSelect || !previewEl) return;

    const presets = [
      "What needs a human yes before 9am?",
      "Thursday appeals over $1k from Wednesday AR scan",
      "Cash, labor ratio, DSCR, and top denial shift this week",
      "Draft 3 clinic posts for Monday review",
      "Unsigned POC backlog that could stall next week's visits",
    ];
    const verbs = [
      { id: "brief", label: "Brief me first", line: "Brief me with the top 3 items and recommended next step." },
      { id: "green", label: "Green-light draft", line: "Green-light the draft path." },
      { id: "hold", label: "Hold", line: "Hold on action until I approve." },
      { id: "route", label: "Route to CoS", line: "Route to Chief of Staff for triage." },
      { id: "skip", label: "Skip / stop nagging", line: "Mark handled and stop re-asking on this item." },
    ];
    const guards = [
      { id: "draft", label: "Draft only — do not send", text: "Draft only — do not send or publish externally." },
      { id: "phi", label: "No PHI", text: "Keep patient identifiers (PHI) out of the summary." },
      { id: "sent", label: "Check Sent first", text: "Check Sent before treating any email as still owed." },
      { id: "pms", label: "No Prompt/PMS writes", text: "Do not post to Prompt or write off balances." },
      { id: "sticky", label: "No sticky re-asks", text: "Skip already-decided sticky items." },
    ];

    let activeVerb = verbs[0].id;
    const activeGuards = new Set(["draft", "phi"]);

    botSelect.innerHTML = data.bots
      .map((bot) => `<option value="${escapeHtml(bot.name)}">${escapeHtml(bot.name)} (${escapeHtml(bot.lane)})</option>`)
      .join("");

    presetsEl.innerHTML = presets
      .map((p) => `<button type="button" data-preset="${escapeHtml(p)}">${escapeHtml(p)}</button>`)
      .join("");

    function renderVerbs() {
      verbsEl.innerHTML = verbs
        .map(
          (v) =>
            `<button type="button" data-verb="${v.id}" aria-pressed="${v.id === activeVerb}">${escapeHtml(v.label)}</button>`
        )
        .join("");
    }

    function renderGuards() {
      guardsEl.innerHTML = guards
        .map(
          (g) =>
            `<button type="button" data-guard="${g.id}" aria-pressed="${activeGuards.has(g.id)}">${escapeHtml(g.label)}</button>`
        )
        .join("");
    }

    function updatePreview() {
      const botName = botSelect.value;
      const rawTopic = (topicInput.value || "").trim() || "What needs a human yes before 9am?";
      const topic = /[.!?]$/.test(rawTopic) ? rawTopic : `${rawTopic}.`;
      const verb = verbs.find((v) => v.id === activeVerb) || verbs[0];
      const guardLines = guards.filter((g) => activeGuards.has(g.id)).map((g) => g.text);
      const assembled = [`@${botName}: ${topic}`, verb.line, ...guardLines].join(" ");
      previewEl.textContent = assembled;
      copyBtn.setAttribute("data-copy", assembled);
    }

    botSelect.addEventListener("change", updatePreview);
    topicInput.addEventListener("input", updatePreview);
    presetsEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-preset]");
      if (!btn) return;
      topicInput.value = btn.getAttribute("data-preset");
      updatePreview();
    });
    verbsEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-verb]");
      if (!btn) return;
      activeVerb = btn.getAttribute("data-verb");
      renderVerbs();
      updatePreview();
    });
    guardsEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-guard]");
      if (!btn) return;
      const id = btn.getAttribute("data-guard");
      if (activeGuards.has(id)) {
        activeGuards.delete(id);
      } else {
        activeGuards.add(id);
      }
      renderGuards();
      updatePreview();
    });

    renderVerbs();
    renderGuards();
    updatePreview();
  }

  renderCadence();
  initAskBuilder();

  weekGrid.innerHTML = data.weekPlan
    .map(
      (day) => `
    <article class="week-card">
      <h3>${escapeHtml(day.day)}</h3>
      <ul>
        ${day.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </article>
  `
    )
    .join("");

  const principles = document.querySelector("#principles");
  principles.innerHTML = data.principles
    .map(
      (item) => `
    <article class="principle">
      <div class="principle__num">${escapeHtml(item.num)}</div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.body)}</p>
    </article>
  `
    )
    .join("");

  const antipatterns = document.querySelector("#antipatterns");
  antipatterns.innerHTML = data.antipatterns
    .map(
      (item) => `
    <article class="anti-card">
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.body)}</p>
      ${
        item.example
          ? `<div class="anti-card__example">${escapeHtml(item.example)}</div>`
          : ""
      }
    </article>
  `
    )
    .join("");

  renderRole(activeRole);
  renderScenario(activeScenario);
  renderPrompts();
  renderLaneFilters();
  renderBots();
})();
