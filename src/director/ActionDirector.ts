import { AnimationId, CharacterId } from '../rig/oasisSkeletonSpec';
import { OasisRigInstance } from '../rig/OasisRigInstance';

export interface DirectorLogEntry {
  timeLabel: string;
  message: string;
  highlight?: boolean;
}

export interface DirectorScriptConfig {
  actorACharacter: CharacterId;
  actorBCharacter: CharacterId;
  offsetX: number; // e.g. -120 means 120px to the left of Actor B
  actorAAnim: AnimationId;
  actorBAnim: AnimationId;
  moveSpeedPxPerSec?: number;
}

export interface DirectorStateSnapshot {
  running: boolean;
  phaseLabel: string;
  progress: number;
  distancePx: number;
  logs: DirectorLogEntry[];
}

export interface PresetInteractionScenario {
  id: string;
  title: string;
  description: string;
  config: DirectorScriptConfig;
}

export const PRESET_SCENARIOS: PresetInteractionScenario[] = [
  {
    id: 'approach_120_celebrate',
    title: '左侧 120px 汇合 · 双人同步跳跃庆祝',
    description: '角色 A 走至角色 B 左侧 120px 处停稳，双方同步「跳跃庆祝」，结束后恢复待机晃动。',
    config: {
      actorACharacter: 'tariq',
      actorBCharacter: 'julian',
      offsetX: -120,
      actorAAnim: 'jump_celebrate',
      actorBAnim: 'jump_celebrate',
      moveSpeedPxPerSec: 170,
    },
  },
  {
    id: 'approach_120_smile_nails',
    title: '左侧 120px 贴近 · 微笑赞美与查看指甲',
    description: '尤里安走至阿玛拉左侧 120px 处微笑致意，阿玛拉同步触发「低头查看指甲」，随后恢复待机。',
    config: {
      actorACharacter: 'julian',
      actorBCharacter: 'amara',
      offsetX: -120,
      actorAAnim: 'happy_smile',
      actorBAnim: 'inspect_nails',
      moveSpeedPxPerSec: 160,
    },
  },
  {
    id: 'sisters_oasis_greet',
    title: '双女主绿洲重逢 · 微笑 + 共同欢呼',
    description: '莱拉移动至阿玛拉左侧 120px 处，双方同步触发「高兴、微笑」，播毕恢复待机呼吸晃动。',
    config: {
      actorACharacter: 'layla',
      actorBCharacter: 'amara',
      offsetX: -120,
      actorAAnim: 'happy_smile',
      actorBAnim: 'happy_smile',
      moveSpeedPxPerSec: 165,
    },
  },
];

export class ActionDirector {
  private readonly actors = new Map<string, OasisRigInstance>();
  private running = false;
  private phaseLabel = '待命中 · 双人处于自然晃动与随机眨眼状态';
  private progress = 0;
  private elapsedSec = 0;
  private logs: DirectorLogEntry[] = [];
  private onStateChange?: (state: DirectorStateSnapshot) => void;
  private runToken = 0;

  private activeMove?: {
    actor: OasisRigInstance;
    startX: number;
    targetX: number;
    faceTargetX: number;
    durationSec: number;
    elapsedSec: number;
    resolve: () => void;
  };

  public registerActor(id: string, rig: OasisRigInstance) {
    this.actors.set(id, rig);
  }

  public getActor(id: string): OasisRigInstance | undefined {
    return this.actors.get(id);
  }

  public setOnStateChange(cb: (state: DirectorStateSnapshot) => void) {
    this.onStateChange = cb;
    this.emitState();
  }

  public resetPositions(stageWidth: number) {
    this.cancelCurrent();
    const a = this.actors.get('actorA');
    const b = this.actors.get('actorB');
    const center = stageWidth / 2;
    if (a) {
      a.x = Math.max(95, center - 220);
      a.setFacing(1);
      a.playAnimation('idle_sway', { loop: true });
    }
    if (b) {
      b.x = Math.min(stageWidth - 95, center + 140);
      b.setFacing(-1);
      b.playAnimation('idle_sway', { loop: true });
    }
    this.phaseLabel = '已复位双人初始站位 · 待机晃动中';
    this.progress = 0;
    this.elapsedSec = 0;
    this.logs = [];
    this.pushLog('舞台已重置：角色 A 与角色 B 进入待机呼吸晃动。');
    this.emitState();
  }

  public cancelCurrent() {
    this.runToken++;
    if (this.activeMove) {
      this.activeMove = undefined;
    }
    this.running = false;
  }

  private pushLog(message: string, highlight = false) {
    const mins = Math.floor(this.elapsedSec / 60)
      .toString()
      .padStart(2, '0');
    const secs = (this.elapsedSec % 60).toFixed(1).padStart(4, '0');
    this.logs = [{ timeLabel: `${mins}:${secs}`, message, highlight }, ...this.logs].slice(0, 18);
  }

  public getDistanceBetweenActors(): number {
    const a = this.actors.get('actorA');
    const b = this.actors.get('actorB');
    if (!a || !b) return 0;
    return Math.round(Math.abs(b.x - a.x));
  }

  private emitState() {
    this.onStateChange?.({
      running: this.running,
      phaseLabel: this.phaseLabel,
      progress: this.progress,
      distancePx: this.getDistanceBetweenActors(),
      logs: this.logs,
    });
  }

  public async runInteractionScript(config: DirectorScriptConfig, stageWidth: number) {
    const actorA = this.actors.get('actorA');
    const actorB = this.actors.get('actorB');
    if (!actorA || !actorB) return;

    this.cancelCurrent();
    const myToken = ++this.runToken;
    this.running = true;
    this.elapsedSec = 0;
    this.progress = 0;
    this.logs = [];

    // Ensure requested characters are loaded
    if (actorA.characterPreset.id !== config.actorACharacter) {
      actorA.setCharacter(config.actorACharacter);
    }
    if (actorB.characterPreset.id !== config.actorBCharacter) {
      actorB.setCharacter(config.actorBCharacter);
    }

    // Place Actor A far enough left if currently overlapping target so walk is clearly visible
    const desiredX = Math.max(85, Math.min(stageWidth - 85, actorB.x + config.offsetX));
    if (Math.abs(actorA.x - desiredX) < 35) {
      actorA.x = Math.max(80, actorB.x + config.offsetX - 180);
    }

    actorB.setFacing(actorB.x >= actorA.x ? -1 : 1);
    actorB.playAnimation('idle_sway', { loop: true });

    const speed = config.moveSpeedPxPerSec ?? 165;
    this.phaseLabel = `阶段 1/3：${actorA.characterPreset.name} 正在走向 ${actorB.characterPreset.name} 左侧 ${Math.abs(config.offsetX)}px`;
    this.pushLog(
      `调度开始：${actorA.characterPreset.name} 目标坐标 = ${actorB.characterPreset.name}.x ${config.offsetX >= 0 ? '+' : ''}${config.offsetX}px`,
      true
    );
    this.emitState();

    await this.moveActorTo(actorA, desiredX, actorB.x, speed, myToken);
    if (myToken !== this.runToken) return;

    // Face each other cleanly
    actorA.setFacing(actorB.x >= actorA.x ? 1 : -1);
    actorB.setFacing(actorA.x <= actorB.x ? -1 : 1);
    this.progress = 0.45;
    this.phaseLabel = `阶段 2/3：已就位（间距 ${this.getDistanceBetweenActors()}px），同步触发双人动作`;
    this.pushLog(
      `到位完成（实际间距 ${this.getDistanceBetweenActors()}px）→ 同步播放 ${actorA.characterPreset.name}[${config.actorAAnim}] & ${actorB.characterPreset.name}[${config.actorBAnim}]`,
      true
    );
    this.emitState();

    await Promise.all([
      this.playSingleAction(actorA, config.actorAAnim, myToken),
      this.playSingleAction(actorB, config.actorBAnim, myToken),
    ]);
    if (myToken !== this.runToken) return;

    // Restore idle breathing & sway
    actorA.playAnimation('idle_sway', { loop: true });
    actorB.playAnimation('idle_sway', { loop: true });
    this.progress = 1;
    this.running = false;
    this.phaseLabel = '阶段 3/3：互动播毕，双人已自动恢复待机晃动';
    this.pushLog('同步动作播放完成，双方平滑过渡回 idle_sway（站立身体晃动 + 自动眨眼）。', true);
    this.emitState();
  }

  private moveActorTo(
    actor: OasisRigInstance,
    targetX: number,
    faceTargetX: number,
    speedPxPerSec: number,
    token: number
  ): Promise<void> {
    return new Promise((resolve) => {
      const dist = Math.abs(targetX - actor.x);
      if (dist < 2) {
        actor.x = targetX;
        actor.setFacing(faceTargetX >= actor.x ? 1 : -1);
        resolve();
        return;
      }

      actor.setFacing(targetX >= actor.x ? 1 : -1);
      actor.playAnimation('walk', { loop: true });

      const durationSec = Math.max(0.45, dist / speedPxPerSec);
      this.activeMove = {
        actor,
        startX: actor.x,
        targetX,
        faceTargetX,
        durationSec,
        elapsedSec: 0,
        resolve: () => {
          if (token === this.runToken) {
            actor.setFacing(faceTargetX >= actor.x ? 1 : -1);
          }
          resolve();
        },
      };
    });
  }

  private playSingleAction(
    actor: OasisRigInstance,
    anim: AnimationId,
    token: number
  ): Promise<void> {
    return new Promise((resolve) => {
      actor.playAnimation(anim, {
        loop: false,
        onComplete: () => {
          if (token === this.runToken) {
            resolve();
          }
        },
      });
    });
  }

  public update(dtSec: number) {
    if (this.running) {
      this.elapsedSec += dtSec;
    }

    if (this.activeMove) {
      const m = this.activeMove;
      m.elapsedSec += dtSec;
      const t = Math.min(1, m.elapsedSec / m.durationSec);
      // Smooth step easing for natural start/stop stride
      const eased = t * t * (3 - 2 * t);
      m.actor.x = m.startX + (m.targetX - m.startX) * eased;
      this.progress = Math.min(0.44, t * 0.44);
      this.emitState();

      if (t >= 1) {
        m.actor.x = m.targetX;
        this.activeMove = undefined;
        m.resolve();
      }
    } else if (this.running && this.progress < 0.98) {
      this.progress = Math.min(0.96, this.progress + dtSec * 0.22);
      this.emitState();
    }
  }
}
