import './styles/main.css';
import {
  DirectorScriptConfig,
  DirectorStateSnapshot,
  PRESET_SCENARIOS,
} from './director/ActionDirector';
import {
  generateArtLayerSpecMarkdown,
  generatePhotoshopExportScript,
  generateToolchainMarkdown,
} from './docs/artPipelineGenerators';
import {
  ANIMATION_CATALOG,
  AnimationId,
  BONE_DEFINITIONS,
  CHARACTER_PRESETS,
  CharacterId,
  DRESSUP_SWATCHES,
  DressUpSlotCategory,
  SLOT_DEFINITIONS,
  WARDROBE_CATALOG,
  buildSkeletonJsonExport,
  getCharacterPreset,
} from './rig/oasisSkeletonSpec';
import { OasisStage } from './stage/OasisStage';

type AppTab = 'single' | 'director' | 'spec';
type SpecDocTab = 'art_spec' | 'ps_script' | 'skeleton_json' | 'toolchain';

const CATEGORY_LABELS: Record<DressUpSlotCategory, { label: string; slotCode: string }> = {
  headwear: { label: '头饰 / 帽子 / 头巾', slotCode: 'slot:headwear' },
  top: { label: '上衣 / 外套', slotCode: 'slot:top_outerwear + sleeves' },
  bottom: { label: '下装 / 裤裙', slotCode: 'slot:leg_* + bottom_skirt_drape' },
  shoes: { label: '鞋靴', slotCode: 'slot:shoes_l / shoes_r' },
  accessory: { label: '配饰 / 腰带', slotCode: 'slot:accessory_waist / chest' },
};

interface AppState {
  activeTab: AppTab;
  specDocTab: SpecDocTab;
  selectedChar: CharacterId;
  activeAnim: AnimationId;
  femaleOnlyNotice: boolean;
  debugBones: boolean;
  autoBlink: boolean;
  showRuler: boolean;
  directorConfig: DirectorScriptConfig;
  directorSnapshot: DirectorStateSnapshot;
}

const state: AppState = {
  activeTab: 'single',
  specDocTab: 'art_spec',
  selectedChar: 'tariq',
  activeAnim: 'idle_sway',
  femaleOnlyNotice: false,
  debugBones: false,
  autoBlink: true,
  showRuler: true,
  directorConfig: { ...PRESET_SCENARIOS[0].config },
  directorSnapshot: {
    running: false,
    phaseLabel: '待命中 · 双人处于自然晃动与随机眨眼状态',
    progress: 0,
    distancePx: 360,
    logs: [],
  },
};

const appRoot = document.querySelector<HTMLDivElement>('#app')!;
let stage: OasisStage | null = null;
let stageHostEl: HTMLDivElement | null = null;

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function getSpecDocumentPayload(): {
  title: string;
  filename: string;
  content: string;
  subtitle: string;
} {
  if (state.specDocTab === 'art_spec') {
    return {
      title: '美术切图图层规范文档 (ART_LAYER_SPEC.md)',
      filename: 'ART_LAYER_SPEC.md',
      subtitle: `自动同步代码中的 ${BONE_DEFINITIONS.length} 根骨骼与 ${SLOT_DEFINITIONS.length} 个插槽定义`,
      content: generateArtLayerSpecMarkdown(),
    };
  }
  if (state.specDocTab === 'ps_script') {
    return {
      title: 'Photoshop 自动导出脚本 (ExportOasisSpineLayers.jsx)',
      filename: 'ExportOasisSpineLayers.jsx',
      subtitle: '在 Adobe Photoshop 中通过「文件 -> 脚本 -> 浏览」运行，一键输出 PNG 与坐标 JSON',
      content: generatePhotoshopExportScript(),
    };
  }
  if (state.specDocTab === 'skeleton_json') {
    const loadout = stage?.singleRig.loadout ?? getCharacterPreset(state.selectedChar).defaultLoadout;
    return {
      title: `实时骨骼 JSON (${state.selectedChar})`,
      filename: `oasis_${state.selectedChar}_skeleton.json`,
      subtitle: 'Spine-compatible JSON 结构：包含 bones、slots、当前混搭 skins 与 animations',
      content: JSON.stringify(buildSkeletonJsonExport(state.selectedChar, loadout), null, 2),
    };
  }
  return {
    title: '免费 / 开源替代工具链清单',
    filename: 'TOOLCHAIN_ALTERNATIVES.md',
    subtitle: 'DragonBones Pro / Oasis JSON Runtime / Rive 与 Spine 平滑升级路径',
    content: generateToolchainMarkdown(),
  };
}

function buildShell() {
  appRoot.innerHTML = `
    <div class="oasis-shell">
      <header class="oasis-header">
        <div class="brand-block">
          <div class="brand-emblem">OA</div>
          <div>
            <h1 class="brand-title">Oasis · 星海绿洲群岛</h1>
            <p class="brand-subtitle">2D 骨骼换装、五项角色动作与双人 ActionDirector 交互原型</p>
          </div>
        </div>

        <nav class="mode-tabs" aria-label="工作模式切换">
          <button type="button" class="mode-tab is-active" data-tab="single" id="tab-single">
            单人骨骼与换装
          </button>
          <button type="button" class="mode-tab" data-tab="director" id="tab-director">
            双人互动 ActionDirector
          </button>
          <button type="button" class="mode-tab" data-tab="spec" id="tab-spec">
            美术规范与 PS 脚本
          </button>
        </nav>

        <div class="header-actions">
          <button type="button" class="toggle-chip" id="btn-toggle-debug">
            <span class="dot-indicator"></span>
            骨骼视图
          </button>
          <button type="button" class="toggle-chip is-on" id="btn-toggle-blink">
            <span class="dot-indicator"></span>
            自动眨眼
          </button>
        </div>
      </header>

      <main class="oasis-main" id="oasis-main">
        <section class="panel-col panel-col-left" id="panel-left"></section>

        <section class="stage-wrapper" id="stage-wrapper">
          <div class="stage-card">
            <div id="pixi-stage-host"></div>
            <div class="stage-hud-top">
              <div class="hud-pill" id="hud-left"></div>
              <div class="hud-pill hud-mono" id="hud-right"></div>
            </div>
            <div class="stage-hud-bottom">
              <div class="stage-hint" id="stage-hint"></div>
            </div>
          </div>
        </section>

        <section class="panel-col panel-col-right" id="panel-right"></section>
        <section class="spec-workspace" id="spec-workspace" style="display:none;"></section>
      </main>
    </div>
  `;

  stageHostEl = document.querySelector<HTMLDivElement>('#pixi-stage-host')!;

  document.querySelectorAll<HTMLButtonElement>('.mode-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.tab as AppTab;
      switchTab(next);
    });
  });

  document.querySelector<HTMLButtonElement>('#btn-toggle-debug')?.addEventListener('click', () => {
    state.debugBones = !state.debugBones;
    stage?.setDebugOverlay(state.debugBones);
    syncHeaderButtons();
  });

  document.querySelector<HTMLButtonElement>('#btn-toggle-blink')?.addEventListener('click', () => {
    state.autoBlink = !state.autoBlink;
    stage?.setAutoBlink(state.autoBlink);
    syncHeaderButtons();
  });
}

function syncHeaderButtons() {
  document.querySelectorAll<HTMLButtonElement>('.mode-tab').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === state.activeTab);
  });
  document
    .querySelector<HTMLButtonElement>('#btn-toggle-debug')
    ?.classList.toggle('is-on', state.debugBones);
  document
    .querySelector<HTMLButtonElement>('#btn-toggle-blink')
    ?.classList.toggle('is-on', state.autoBlink);
}

function switchTab(tab: AppTab) {
  state.activeTab = tab;
  syncHeaderButtons();

  const mainEl = document.querySelector<HTMLElement>('#oasis-main')!;
  const leftEl = document.querySelector<HTMLElement>('#panel-left')!;
  const stageEl = document.querySelector<HTMLElement>('#stage-wrapper')!;
  const rightEl = document.querySelector<HTMLElement>('#panel-right')!;
  const specEl = document.querySelector<HTMLElement>('#spec-workspace')!;

  if (tab === 'spec') {
    mainEl.classList.add('is-spec-mode');
    leftEl.style.display = 'none';
    stageEl.style.display = 'none';
    rightEl.style.display = 'none';
    specEl.style.display = 'grid';
    renderSpecWorkspace();
    return;
  }

  mainEl.classList.remove('is-spec-mode');
  leftEl.style.display = 'flex';
  stageEl.style.display = 'flex';
  rightEl.style.display = 'flex';
  specEl.style.display = 'none';

  stage?.setMode(tab === 'single' ? 'single' : 'director');

  if (tab === 'single') {
    renderSinglePanels();
  } else {
    renderDirectorPanels();
  }
  updateStageHud();
}

function updateStageHud() {
  const hudLeft = document.querySelector<HTMLElement>('#hud-left');
  const hudRight = document.querySelector<HTMLElement>('#hud-right');
  const hint = document.querySelector<HTMLElement>('#stage-hint');
  if (!hudLeft || !hudRight || !hint) return;

  if (state.activeTab === 'single') {
    const preset = getCharacterPreset(state.selectedChar);
    const animMeta = ANIMATION_CATALOG.find((a) => a.id === state.activeAnim);
    hudLeft.textContent = `${preset.name} (${preset.enName}) · ${preset.gender === 'female' ? '女性角色' : '男性角色'}`;
    hudRight.textContent = `动作: ${animMeta?.label ?? state.activeAnim} · ${BONE_DEFINITIONS.length} Bones / ${SLOT_DEFINITIONS.length} Slots`;
    hint.textContent = '切换左侧动作与右侧服装插槽，实时预览骨骼分层与换装染色效果';
  } else {
    const aName = stage?.actorA.characterPreset.name ?? '塔里克';
    const bName = stage?.actorB.characterPreset.name ?? '尤里安';
    hudLeft.textContent = `双人同台：${aName} (A)  ↔  ${bName} (B)`;
    hudRight.textContent = `当前水平间距: ${state.directorSnapshot.distancePx} px`;
    hint.textContent = '提示：点击右侧舞台地面任意位置，可重设角色 B 坐标并重新运行「左侧 120px」剧本';
  }
}

function renderSinglePanels() {
  const leftEl = document.querySelector<HTMLElement>('#panel-left')!;
  const rightEl = document.querySelector<HTMLElement>('#panel-right')!;
  const activePreset = getCharacterPreset(state.selectedChar);

  leftEl.innerHTML = `
    <div class="studio-card">
      <div class="card-head">
        <h2 class="card-title">绿洲角色阵容</h2>
        <span class="card-meta">4 位预设角色</span>
      </div>
      <div class="char-grid">
        ${CHARACTER_PRESETS.map(
          (c) => `
          <button
            type="button"
            class="char-btn ${c.id === state.selectedChar ? 'is-active' : ''}"
            data-char-id="${c.id}"
            id="char-btn-${c.id}"
          >
            <div class="char-row-top">
              <span class="char-name">${c.name}</span>
              <span class="char-swatch" style="background:${c.swatchHex};"></span>
            </div>
            <div class="char-row-top">
              <span class="char-role">${c.enName}</span>
              <span class="gender-pill">${c.gender === 'female' ? '女' : '男'}</span>
            </div>
          </button>
        `
        ).join('')}
      </div>
    </div>

    <div class="studio-card">
      <div class="card-head">
        <h2 class="card-title">骨骼动作验证</h2>
        <span class="card-meta">5 项指定动作</span>
      </div>
      <div class="anim-list">
        ${ANIMATION_CATALOG.map((anim) => {
          const allowed = anim.applicableGenders.includes(activePreset.gender);
          const isCurrent = state.activeAnim === anim.id;
          return `
            <button
              type="button"
              class="anim-btn ${isCurrent ? 'is-active' : ''} ${!allowed ? 'is-restricted' : ''}"
              data-anim-id="${anim.id}"
              id="anim-btn-${anim.id}"
              title="${anim.description}"
            >
              <div class="anim-main">
                <span class="anim-label">${anim.label}</span>
                <span class="anim-sub">${anim.englishLabel} · ${anim.description.slice(0, 20)}…</span>
              </div>
              <span class="anim-badge ${anim.applicableGenders.length === 1 ? 'is-female-only' : ''}">
                ${anim.applicabilityLabel}
              </span>
            </button>
          `;
        }).join('')}
      </div>
      ${
        state.femaleOnlyNotice
          ? `
        <div class="notice-banner" role="status">
          <span>「低头查看指甲」为 2 位女性专属动作</span>
          <button type="button" class="mini-link-btn" id="btn-switch-amara">切到阿玛拉</button>
        </div>
      `
          : ''
      }
    </div>
  `;

  const loadout = stage?.singleRig.loadout ?? activePreset.defaultLoadout;
  const categories: DressUpSlotCategory[] = ['headwear', 'top', 'bottom', 'shoes', 'accessory'];

  rightEl.innerHTML = `
    <div class="studio-card">
      <div class="card-head">
        <h2 class="card-title">多插槽局部换装</h2>
        <button type="button" class="mini-link-btn" id="btn-reset-dressup">恢复默认</button>
      </div>
      ${categories
        .map((cat) => {
          const meta = CATEGORY_LABELS[cat];
          const items = WARDROBE_CATALOG.filter((w) => w.category === cat);
          const activeItemId = loadout[cat];
          const activeTint = loadout.tints[cat] ?? null;
          return `
            <div class="slot-group">
              <div class="slot-header">
                <span class="slot-name">${meta.label}</span>
                <span class="slot-code">${meta.slotCode}</span>
              </div>
              <div class="option-pills">
                ${items
                  .map(
                    (item) => `
                  <button
                    type="button"
                    class="option-pill ${activeItemId === item.id ? 'is-active' : ''}"
                    data-cat="${cat}"
                    data-item-id="${item.id}"
                  >${item.label}</button>
                `
                  )
                  .join('')}
              </div>
              ${
                activeItemId !== 'hw_none' && activeItemId !== 'acc_none'
                  ? `
                <div class="swatch-row">
                  <span class="swatch-label">染色:</span>
                  ${DRESSUP_SWATCHES.map(
                    (sw) => `
                    <button
                      type="button"
                      class="color-dot ${sw.hex === null ? 'is-reset' : ''} ${activeTint === sw.hex ? 'is-active' : ''}"
                      style="${sw.hex !== null ? `background:#${sw.hex.toString(16).padStart(6, '0')};` : ''}"
                      title="${sw.name}"
                      data-tint-cat="${cat}"
                      data-tint-hex="${sw.hex === null ? 'null' : sw.hex}"
                    ></button>
                  `
                  ).join('')}
                </div>
              `
                  : ''
              }
            </div>
          `;
        })
        .join('')}
    </div>
  `;

  // Bind Character events
  leftEl.querySelectorAll<HTMLButtonElement>('[data-char-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.charId as CharacterId;
      state.selectedChar = id;
      state.femaleOnlyNotice = false;
      state.activeAnim = 'idle_sway';
      stage?.selectSingleCharacter(id);
      stage?.playSingleAnimation('idle_sway');
      renderSinglePanels();
      updateStageHud();
    });
  });

  // Bind Animation events
  leftEl.querySelectorAll<HTMLButtonElement>('[data-anim-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const animId = btn.dataset.animId as AnimationId;
      const meta = ANIMATION_CATALOG.find((a) => a.id === animId)!;
      const preset = getCharacterPreset(state.selectedChar);
      if (!meta.applicableGenders.includes(preset.gender)) {
        state.femaleOnlyNotice = true;
        renderSinglePanels();
        return;
      }
      state.femaleOnlyNotice = false;
      if (animId !== 'blink') {
        state.activeAnim = animId;
      }
      stage?.playSingleAnimation(animId);
      renderSinglePanels();
      updateStageHud();
    });
  });

  leftEl.querySelector<HTMLButtonElement>('#btn-switch-amara')?.addEventListener('click', () => {
    state.selectedChar = 'amara';
    state.femaleOnlyNotice = false;
    state.activeAnim = 'inspect_nails';
    stage?.selectSingleCharacter('amara');
    stage?.playSingleAnimation('inspect_nails');
    renderSinglePanels();
    updateStageHud();
  });

  // Bind Dress-Up slot item events
  rightEl.querySelectorAll<HTMLButtonElement>('[data-item-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat as DressUpSlotCategory;
      const itemId = btn.dataset.itemId!;
      stage?.setSingleSlotItem(cat, itemId);
      renderSinglePanels();
    });
  });

  // Bind Tint swatches
  rightEl.querySelectorAll<HTMLButtonElement>('[data-tint-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.tintCat as DressUpSlotCategory;
      const raw = btn.dataset.tintHex!;
      const hex = raw === 'null' ? null : Number(raw);
      stage?.setSingleSlotTint(cat, hex);
      renderSinglePanels();
    });
  });

  rightEl.querySelector<HTMLButtonElement>('#btn-reset-dressup')?.addEventListener('click', () => {
    stage?.singleRig.resetDressUp();
    renderSinglePanels();
  });
}

function renderDirectorPanels() {
  const leftEl = document.querySelector<HTMLElement>('#panel-left')!;
  const rightEl = document.querySelector<HTMLElement>('#panel-right')!;
  const cfg = state.directorConfig;

  const animOptions = ANIMATION_CATALOG.filter((a) => a.id !== 'blink');

  leftEl.innerHTML = `
    <div class="studio-card">
      <div class="card-head">
        <h2 class="card-title">推荐双人剧本预设</h2>
        <span class="card-meta">一键演练</span>
      </div>
      <div class="preset-script-list">
        ${PRESET_SCENARIOS.map(
          (sc) => `
          <button type="button" class="preset-script-btn" data-scenario-id="${sc.id}" id="preset-${sc.id}">
            <span class="preset-script-title">${sc.title}</span>
            <span class="preset-script-desc">${sc.description}</span>
          </button>
        `
        ).join('')}
      </div>
    </div>

    <div class="studio-card">
      <div class="card-head">
        <h2 class="card-title">ActionDirector 自定义编排</h2>
        <span class="card-meta">精准偏移</span>
      </div>

      <div class="form-grid-2">
        <div class="form-row">
          <label class="form-label" for="dir-char-a">角色 A（主动移动）</label>
          <select class="studio-select" id="dir-char-a">
            ${CHARACTER_PRESETS.map(
              (c) =>
                `<option value="${c.id}" ${c.id === cfg.actorACharacter ? 'selected' : ''}>${c.name}</option>`
            ).join('')}
          </select>
        </div>
        <div class="form-row">
          <label class="form-label" for="dir-char-b">角色 B（基准锚点）</label>
          <select class="studio-select" id="dir-char-b">
            ${CHARACTER_PRESETS.map(
              (c) =>
                `<option value="${c.id}" ${c.id === cfg.actorBCharacter ? 'selected' : ''}>${c.name}</option>`
            ).join('')}
          </select>
        </div>
      </div>

      <div class="form-row">
        <label class="form-label" for="dir-offset-x">相对角色 B 水平偏移 (px，负值代表左侧)</label>
        <input
          class="studio-input"
          type="number"
          id="dir-offset-x"
          value="${cfg.offsetX}"
          min="-300"
          max="300"
          step="10"
        />
      </div>

      <div class="form-grid-2">
        <div class="form-row">
          <label class="form-label" for="dir-anim-a">角色 A 同步动作</label>
          <select class="studio-select" id="dir-anim-a">
            ${animOptions
              .map(
                (a) =>
                  `<option value="${a.id}" ${a.id === cfg.actorAAnim ? 'selected' : ''}>${a.label}</option>`
              )
              .join('')}
          </select>
        </div>
        <div class="form-row">
          <label class="form-label" for="dir-anim-b">角色 B 同步动作</label>
          <select class="studio-select" id="dir-anim-b">
            ${animOptions
              .map(
                (a) =>
                  `<option value="${a.id}" ${a.id === cfg.actorBAnim ? 'selected' : ''}>${a.label}</option>`
              )
              .join('')}
          </select>
        </div>
      </div>

      <div style="display:flex; gap:8px; margin-top:6px;">
        <button type="button" class="primary-btn" id="btn-run-director" ${
          state.directorSnapshot.running ? 'disabled' : ''
        }>
          ${state.directorSnapshot.running ? '剧本执行中…' : '执行双人互动剧本'}
        </button>
        <button type="button" class="secondary-btn" id="btn-reset-director">复位</button>
      </div>
    </div>
  `;

  rightEl.innerHTML = `
    <div class="studio-card">
      <div class="card-head">
        <h2 class="card-title">调度器状态与时间轴</h2>
        <button type="button" class="mini-link-btn" id="btn-toggle-ruler">
          ${state.showRuler ? '隐藏间距标尺' : '显示间距标尺'}
        </button>
      </div>

      <div class="timeline-box">
        <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:700;">
          <span id="dir-phase-text">${state.directorSnapshot.phaseLabel}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" id="dir-progress-fill" style="width:${Math.round(
            state.directorSnapshot.progress * 100
          )}%;"></div>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-secondary);">
          <span>目标间距：${Math.abs(cfg.offsetX)} px</span>
          <span id="dir-dist-readout">当前实际间距：${state.directorSnapshot.distancePx} px</span>
        </div>
      </div>

      <div class="card-head" style="margin-top:14px; margin-bottom:6px;">
        <h3 class="card-title">ActionDirector 执行日志</h3>
        <span class="card-meta">实时流</span>
      </div>
      <div class="director-log" id="dir-log-list">
        ${
          state.directorSnapshot.logs.length > 0
            ? state.directorSnapshot.logs
                .map(
                  (l) =>
                    `<div class="log-line ${l.highlight ? 'is-highlight' : ''}">[${l.timeLabel}] ${l.message}</div>`
                )
                .join('')
            : '<div class="log-line">点击左侧预设或「执行双人互动剧本」启动调度演示</div>'
        }
      </div>
    </div>
  `;

  // Bind preset buttons
  leftEl.querySelectorAll<HTMLButtonElement>('[data-scenario-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const scenario = PRESET_SCENARIOS.find((s) => s.id === btn.dataset.scenarioId);
      if (!scenario || !stage) return;
      state.directorConfig = { ...scenario.config };
      renderDirectorPanels();
      stage.director.runInteractionScript(state.directorConfig, stage.getStageWidth());
    });
  });

  // Form bindings
  leftEl.querySelector<HTMLSelectElement>('#dir-char-a')?.addEventListener('change', (e) => {
    const val = (e.target as HTMLSelectElement).value as CharacterId;
    state.directorConfig.actorACharacter = val;
    stage?.actorA.setCharacter(val);
    updateStageHud();
  });

  leftEl.querySelector<HTMLSelectElement>('#dir-char-b')?.addEventListener('change', (e) => {
    const val = (e.target as HTMLSelectElement).value as CharacterId;
    state.directorConfig.actorBCharacter = val;
    stage?.actorB.setCharacter(val);
    updateStageHud();
  });

  leftEl.querySelector<HTMLInputElement>('#dir-offset-x')?.addEventListener('change', (e) => {
    const num = Number((e.target as HTMLInputElement).value);
    state.directorConfig.offsetX = Number.isFinite(num) ? num : -120;
  });

  leftEl.querySelector<HTMLSelectElement>('#dir-anim-a')?.addEventListener('change', (e) => {
    state.directorConfig.actorAAnim = (e.target as HTMLSelectElement).value as AnimationId;
  });

  leftEl.querySelector<HTMLSelectElement>('#dir-anim-b')?.addEventListener('change', (e) => {
    state.directorConfig.actorBAnim = (e.target as HTMLSelectElement).value as AnimationId;
  });

  leftEl.querySelector<HTMLButtonElement>('#btn-run-director')?.addEventListener('click', () => {
    if (!stage) return;
    stage.director.runInteractionScript(state.directorConfig, stage.getStageWidth());
  });

  leftEl.querySelector<HTMLButtonElement>('#btn-reset-director')?.addEventListener('click', () => {
    if (!stage) return;
    stage.director.resetPositions(stage.getStageWidth());
  });

  rightEl.querySelector<HTMLButtonElement>('#btn-toggle-ruler')?.addEventListener('click', () => {
    state.showRuler = !state.showRuler;
    stage?.setShowRuler(state.showRuler);
    renderDirectorPanels();
  });
}

function updateDirectorSnapshotUI(snap: DirectorStateSnapshot) {
  state.directorSnapshot = snap;
  if (state.activeTab !== 'director') return;

  const phaseEl = document.querySelector<HTMLElement>('#dir-phase-text');
  const fillEl = document.querySelector<HTMLElement>('#dir-progress-fill');
  const distEl = document.querySelector<HTMLElement>('#dir-dist-readout');
  const logEl = document.querySelector<HTMLElement>('#dir-log-list');
  const runBtn = document.querySelector<HTMLButtonElement>('#btn-run-director');

  if (phaseEl) phaseEl.textContent = snap.phaseLabel;
  if (fillEl) fillEl.style.width = `${Math.round(snap.progress * 100)}%`;
  if (distEl) distEl.textContent = `当前实际间距：${snap.distancePx} px`;
  if (runBtn) {
    runBtn.disabled = snap.running;
    runBtn.textContent = snap.running ? '剧本执行中…' : '执行双人互动剧本';
  }
  if (logEl) {
    logEl.innerHTML =
      snap.logs.length > 0
        ? snap.logs
            .map(
              (l) =>
                `<div class="log-line ${l.highlight ? 'is-highlight' : ''}">[${l.timeLabel}] ${l.message}</div>`
            )
            .join('')
        : '<div class="log-line">点击左侧预设或「执行双人互动剧本」启动调度演示</div>';
  }
  updateStageHud();
}

function renderSpecWorkspace() {
  const specEl = document.querySelector<HTMLElement>('#spec-workspace')!;
  const doc = getSpecDocumentPayload();

  specEl.innerHTML = `
    <div class="spec-nav">
      <button type="button" class="spec-nav-btn ${state.specDocTab === 'art_spec' ? 'is-active' : ''}" data-spec-tab="art_spec">
        <span class="card-title">1. 美术切图图层规范</span>
        <span class="card-meta">ART_LAYER_SPEC.md · ${SLOT_DEFINITIONS.length} 插槽</span>
      </button>
      <button type="button" class="spec-nav-btn ${state.specDocTab === 'ps_script' ? 'is-active' : ''}" data-spec-tab="ps_script">
        <span class="card-title">2. Photoshop 自动导出脚本</span>
        <span class="card-meta">ExportOasisSpineLayers.jsx</span>
      </button>
      <button type="button" class="spec-nav-btn ${state.specDocTab === 'skeleton_json' ? 'is-active' : ''}" data-spec-tab="skeleton_json">
        <span class="card-title">3. 实时骨骼 JSON 数据</span>
        <span class="card-meta">Spine-compatible JSON</span>
      </button>
      <button type="button" class="spec-nav-btn ${state.specDocTab === 'toolchain' ? 'is-active' : ''}" data-spec-tab="toolchain">
        <span class="card-title">4. 免费开源替代工具链</span>
        <span class="card-meta">DragonBones / Rive / 迁移指南</span>
      </button>
    </div>

    <div class="spec-viewer-card">
      <div class="spec-toolbar">
        <div>
          <h2 class="card-title" style="font-size:15px;">${doc.title}</h2>
          <p class="brand-subtitle">${doc.subtitle}</p>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="secondary-btn" id="btn-copy-spec">复制全文</button>
          <button type="button" class="primary-btn" style="width:auto;" id="btn-download-spec">下载 ${doc.filename}</button>
        </div>
      </div>

      ${
        state.specDocTab === 'art_spec'
          ? `
        <div class="spec-table-wrap">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Z</th>
                <th>插槽名 (PSD 图层后缀)</th>
                <th>绑定骨骼</th>
                <th>建议尺寸 (@1x)</th>
                <th>锚点与美术制作要点</th>
              </tr>
            </thead>
            <tbody>
              ${SLOT_DEFINITIONS.map(
                (s) => `
                <tr>
                  <td>${s.zOrder}</td>
                  <td><code>#slot_${s.slotName}</code></td>
                  <td><code>${s.boneName}</code></td>
                  <td>${s.recommendedSize}</td>
                  <td><strong>${s.pivotNote}</strong> — ${s.artNotes}</td>
                </tr>
              `
              ).join('')}
            </tbody>
          </table>
        </div>
      `
          : ''
      }

      <pre class="code-preview" id="spec-code-preview"></pre>
    </div>
  `;

  const preEl = specEl.querySelector<HTMLPreElement>('#spec-code-preview');
  if (preEl) preEl.textContent = doc.content;

  specEl.querySelectorAll<HTMLButtonElement>('[data-spec-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.specDocTab = btn.dataset.specTab as SpecDocTab;
      renderSpecWorkspace();
    });
  });

  specEl.querySelector<HTMLButtonElement>('#btn-copy-spec')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    try {
      await navigator.clipboard.writeText(doc.content);
      btn.textContent = '已复制到剪贴板';
      window.setTimeout(() => {
        btn.textContent = '复制全文';
      }, 1800);
    } catch {
      btn.textContent = '请使用下载按钮';
    }
  });

  specEl.querySelector<HTMLButtonElement>('#btn-download-spec')?.addEventListener('click', () => {
    downloadTextFile(doc.filename, doc.content);
  });
}

async function bootstrap() {
  buildShell();
  renderSinglePanels();
  updateStageHud();

  stage = new OasisStage(stageHostEl!);
  await stage.init();
  stage.director.setOnStateChange((snap) => updateDirectorSnapshotUI(snap));
  updateStageHud();
}

bootstrap().catch((err) => {
  console.error('Oasis bootstrap failed:', err);
});
