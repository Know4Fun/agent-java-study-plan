const STORAGE_KEY = "agent-java-study-arcade-v1";
const tracks = {
  agent: { firstRank: "新秀", nextRank: "工具回传" },
  java: { firstRank: "起步", nextRank: "用户限流" }
};

let progress = loadProgress();
let activeTrack = null;
let lastOutcome = null;

function emptyProgress() {
  return {
    trialStartedAt: null,
    trialCheckIn: null,
    agent: { unlocked: false, wantsNext: false },
    java: { unlocked: false, wantsNext: false }
  };
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return emptyProgress();
    const defaults = emptyProgress();
    return {
      trialStartedAt: Number.isFinite(saved.trialStartedAt) ? saved.trialStartedAt : null,
      trialCheckIn: saved.trialCheckIn === "yes" || saved.trialCheckIn === "no" ? saved.trialCheckIn : null,
      agent: { ...defaults.agent, ...(saved.agent || {}) },
      java: { ...defaults.java, ...(saved.java || {}) }
    };
  } catch {
    return emptyProgress();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    showTrialMessage("浏览器没有保存段位的权限。本次对局仍可正常进行。");
  }
}

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function updateTrackCards() {
  for (const track of Object.keys(tracks)) {
    const unlocked = progress[track].unlocked;
    document.getElementById(track + "-rank").textContent =
      unlocked ? tracks[track].nextRank : tracks[track].firstRank;
    document.getElementById(track + "-stage").textContent = unlocked
      ? "已晋级 · 下一局待解锁"
      : "首胜晋级：" + tracks[track].nextRank;
  }
}

function updateTrialBanner() {
  const banner = document.getElementById("trial-banner");
  if (!progress.trialStartedAt) {
    banner.hidden = true;
    return;
  }

  const elapsedDays = Math.floor((Date.now() - progress.trialStartedAt) / 86400000);
  if (elapsedDays < 7) {
    banner.hidden = true;
    return;
  }

  banner.hidden = false;
  if (progress.trialCheckIn) {
    banner.innerHTML = progress.trialCheckIn === "yes"
      ? "七天试行已记录：你想再回来挑战一局。"
      : "七天试行已记录：当前玩法还没有让你想回来再打一局。";
    return;
  }

  banner.innerHTML =
    '<strong>七天试行复盘</strong>　赢过一局后，你有想回来挑战下一关吗？ ' +
    '<button class="small-button" type="button" data-check-in="yes">有，想再来</button> ' +
    '<button class="small-button" type="button" data-check-in="no">暂时没有</button>';
}

function showTrialMessage(message) {
  const banner = document.getElementById("trial-banner");
  banner.hidden = false;
  banner.textContent = message;
}

function startGame(track) {
  activeTrack = track;
  lastOutcome = null;
  const panel = document.getElementById("battle-panel");
  panel.hidden = false;
  panel.innerHTML = track === "agent" ? agentGameMarkup() : javaGameMarkup();
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function agentGameMarkup() {
  return [
    '<div class="battle-head"><div><p class="battle-kicker">AGENT DEVELOPMENT · 晋级赛 01</p>',
    '<h2 id="battle-title">工具结果去哪了？</h2></div>',
    '<button class="small-button" type="button" data-close>收起</button></div>',
    '<div class="battle-body">',
    '<div class="battle-situation"><div class="situation-copy"><strong>局面</strong>',
    '<span>库存工具已经查到 3 件。模型收到结果后，准备继续行动。</span></div>',
    '<div class="inventory-token"><span>TOOL RESULT</span>3 件</div></div>',
    '<p class="choice-label">你来决定下一步</p>',
    '<div class="choice-grid">',
    '<button class="choice-button agent-choice" type="button" data-choice="return-result"><span class="choice-index">A</span>把「3 件」交回模型</button>',
    '<button class="choice-button agent-choice" type="button" data-choice="query-again"><span class="choice-index">B</span>再调用一次库存工具</button>',
    '<button class="choice-button agent-choice" type="button" data-choice="stop-now"><span class="choice-index">C</span>结束回合，不给答案</button>',
    '</div><div id="result-area" aria-live="polite"></div></div>'
  ].join("");
}

function javaGameMarkup() {
  return [
    '<div class="battle-head"><div><p class="battle-kicker">JAVA BACKEND · 晋级赛 01</p>',
    '<h2 id="battle-title">谁该被限流？</h2></div>',
    '<button class="small-button" type="button" data-close>收起</button></div>',
    '<div class="battle-body">',
    '<div class="battle-situation"><div class="situation-copy"><strong>局面</strong>',
    '<span>同一窗口内收到 A、A、B 三个请求。每个用户各有 1 次额度。</span></div>',
    '<div class="inventory-token"><span>REQUESTS</span>A → A → B</div></div>',
    '<p class="choice-label">选择额度按什么范围统计</p>',
    '<div class="choice-grid">',
    '<button class="choice-button java-choice" type="button" data-choice="global"><span class="choice-index">A</span>全局共享 1 次</button>',
    '<button class="choice-button java-choice" type="button" data-choice="per-user"><span class="choice-index">B</span>每位用户各 1 次</button>',
    '<button class="choice-button java-choice" type="button" data-choice="unlimited"><span class="choice-index">C</span>暂时不设额度</button>',
    '</div><div id="result-area" aria-live="polite"></div></div>'
  ].join("");
}

async function play(choice) {
  const track = activeTrack;
  if (!progress.trialStartedAt) {
    progress.trialStartedAt = Date.now();
    saveProgress();
  }

  const buttons = document.querySelectorAll("#battle-panel [data-choice]");
  buttons.forEach(button => { button.disabled = true; });

  try {
    const response = await fetch("/api/" + track + "/play", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: new URLSearchParams({ choice })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "本局运行失败");
    lastOutcome = result;

    if (result.won) {
      progress[track].unlocked = true;
      saveProgress();
      updateTrackCards();
    }
    renderOutcome(track, result);
    updateTrialBanner();
  } catch (error) {
    renderError(error.message);
  } finally {
    document.querySelectorAll("#battle-panel [data-choice]")
      .forEach(button => { button.disabled = false; });
  }
}

function renderOutcome(track, result) {
  const area = document.getElementById("result-area");
  if (track === "agent") {
    area.innerHTML = agentOutcomeMarkup(result);
  } else {
    area.innerHTML = javaOutcomeMarkup(result);
  }
}

function agentOutcomeMarkup(result) {
  const trace = result.trace.map((step, index) =>
    '<li class="trace-row"><span class="trace-number">' +
    String(index + 1).padStart(2, "0") + '</span><span>' + escapeText(step) + '</span></li>'
  ).join("");
  const rankMessage = result.won
    ? "晋级成功 · 已解锁「工具回传」"
    : "本局未晋级 · 看看哪一步让 Agent 提前结束或多用了工具";
  return [
    '<div class="round-replay"><h3>对局回放</h3><ol class="trace-list">', trace, '</ol></div>',
    '<div class="outcome-card ', result.won ? "win" : "loss", '"><span class="outcome-icon">',
    result.won ? "↑" : "↻", '</span><div class="outcome-copy"><strong>', rankMessage,
    '</strong><span>工具请求 ', result.toolAttempts, ' 次 · 实际执行 ', result.toolCalls,
    ' 次 · 回答「', escapeText(result.answer),
    '」· ', escapeText(result.endReason), '</span></div></div>',
    result.won ? nextStepMarkup("agent") : retryMarkup()
  ].join("");
}

function javaOutcomeMarkup(result) {
  const requests = result.requests.map((request, index) =>
    '<li class="request-row"><span class="trace-number">' +
    String(index + 1).padStart(2, "0") + '</span><span class="request-status ' +
    (request.allowed ? "" : "denied") + '">' + (request.allowed ? "放行" : "拦截") +
    '</span><span>用户 ' + escapeText(request.user) + " · " +
    escapeText(request.explanation) + "</span></li>"
  ).join("");
  const rankMessage = result.won
    ? "晋级成功 · 已解锁「用户限流」"
    : "本局未晋级 · 看看配额范围影响了谁";
  return [
    '<div class="round-replay"><h3>请求回放 · ', escapeText(result.scope),
    '</h3><ol class="request-list">', requests, '</ol></div>',
    '<div class="outcome-card ', result.won ? "win" : "loss", '"><span class="outcome-icon">',
    result.won ? "↑" : "↻", '</span><div class="outcome-copy"><strong>', rankMessage,
    '</strong><span>胜利条件：A 第一次放行，A 第二次拦截，B 放行。</span></div></div>',
    result.won ? nextStepMarkup("java") : retryMarkup()
  ].join("");
}

function nextStepMarkup(track) {
  const nextTitle = track === "agent" ? "处理排队消息与自然退出" : "重复请求与 SET NX 过期";
  const nextButtonClass = track === "java" ? "secondary-button java-secondary" : "secondary-button";
  const interested = progress[track].wantsNext;
  return [
    '<div class="next-step"><button class="', nextButtonClass,
    '" type="button" data-wants-next="', track, '">',
    interested ? "✓ 已记下：想回来挑战下一关" : "记下：我想回来挑战下一关",
    '</button><span class="next-note">下次对局预告：', nextTitle,
    '</span><button class="small-button" type="button" data-close>今天收工</button></div>'
  ].join("");
}

function retryMarkup() {
  return '<div class="next-step"><span class="next-note">想再试一次？换个选择，重新跑同一局。</span>' +
    '<button class="small-button" type="button" data-retry>再开一局</button></div>';
}

function renderError(message) {
  document.getElementById("result-area").innerHTML =
    '<div class="outcome-card loss"><span class="outcome-icon">!</span>' +
    '<div class="outcome-copy"><strong>这局没有跑起来</strong><span>' +
    escapeText(message) + '</span></div></div>';
}

document.addEventListener("click", event => {
  const startButton = event.target.closest("[data-start]");
  if (startButton) {
    startGame(startButton.dataset.start);
    return;
  }

  const choiceButton = event.target.closest("#battle-panel [data-choice]");
  if (choiceButton) {
    play(choiceButton.dataset.choice);
    return;
  }

  const closeButton = event.target.closest("[data-close]");
  if (closeButton) {
    document.getElementById("battle-panel").hidden = true;
    activeTrack = null;
    return;
  }

  const retryButton = event.target.closest("[data-retry]");
  if (retryButton && activeTrack) {
    startGame(activeTrack);
    return;
  }

  const interestButton = event.target.closest("[data-wants-next]");
  if (interestButton) {
    const track = interestButton.dataset.wantsNext;
    progress[track].wantsNext = true;
    saveProgress();
    renderOutcome(track, lastOutcome);
    return;
  }

  const checkInButton = event.target.closest("[data-check-in]");
  if (checkInButton) {
    progress.trialCheckIn = checkInButton.dataset.checkIn;
    saveProgress();
    updateTrialBanner();
  }
});

updateTrackCards();
updateTrialBanner();
