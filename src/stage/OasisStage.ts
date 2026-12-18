import { Application, Container, Graphics, Text, TextStyle } from 'pixi.js';
import { ActionDirector } from '../director/ActionDirector';
import { AnimationId, CharacterId, DressUpSlotCategory } from '../rig/oasisSkeletonSpec';
import { OasisRigInstance } from '../rig/OasisRigInstance';

export type StageMode = 'single' | 'director';

export class OasisStage {
  private app!: Application;
  private readonly host: HTMLElement;
  private readonly backdropLayer = new Container();
  private readonly charactersLayer = new Container();
  private readonly overlayLayer = new Container();

  public readonly singleRig: OasisRigInstance;
  public readonly actorA: OasisRigInstance;
  public readonly actorB: OasisRigInstance;
  public readonly director = new ActionDirector();

  private mode: StageMode = 'single';
  private showRuler = true;
  private debugOverlay = false;
  private autoBlink = true;

  private rulerGraphics = new Graphics();
  private rulerLabel: Text;
  private resizeObserver?: ResizeObserver;
  private stageWidth = 760;
  private stageHeight = 620;

  constructor(host: HTMLElement) {
    this.host = host;

    this.singleRig = new OasisRigInstance('hero', 'tariq');
    this.actorA = new OasisRigInstance('actorA', 'tariq');
    this.actorB = new OasisRigInstance('actorB', 'julian');

    this.actorA.setShowNameBadge(true);
    this.actorB.setShowNameBadge(true);

    this.director.registerActor('actorA', this.actorA);
    this.director.registerActor('actorB', this.actorB);

    this.rulerLabel = new Text({
      text: '120 px',
      style: new TextStyle({
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 11,
        fontWeight: '700',
        fill: '#246664',
      }),
    });
    this.rulerLabel.anchor.set(0.5, 1);
  }

  public async init() {
    const rect = this.host.getBoundingClientRect();
    this.stageWidth = Math.max(420, Math.round(rect.width) || 760);
    this.stageHeight = Math.max(440, Math.round(rect.height) || 620);

    this.app = new Application();
    const initOpts = {
      width: this.stageWidth,
      height: this.stageHeight,
      antialias: true,
      resolution: Math.min(window.devicePixelRatio || 1, 2),
      autoDensity: true,
      backgroundColor: 0xf1e8d6,
    };
    try {
      await this.app.init({ ...initOpts, preference: 'webgl' });
    } catch {
      await this.app.init({ ...initOpts, preference: 'canvas' });
    }

    this.host.innerHTML = '';
    this.host.appendChild(this.app.canvas);

    this.app.stage.addChild(this.backdropLayer, this.charactersLayer, this.overlayLayer);
    this.overlayLayer.addChild(this.rulerGraphics, this.rulerLabel);

    this.charactersLayer.addChild(this.singleRig, this.actorA, this.actorB);

    this.drawBackdrop();
    this.layoutActors();
    this.setMode('single');

    // Click on stage in Director mode to reposition Actor B smoothly
    this.app.stage.eventMode = 'static';
    this.app.stage.hitArea = this.app.screen;
    this.app.stage.on('pointerdown', (e) => {
      if (this.mode !== 'director' || e.global.y < this.stageHeight * 0.45) return;
      const targetX = Math.max(180, Math.min(this.stageWidth - 90, e.global.x));
      this.actorB.x = targetX;
      this.actorB.setFacing(this.actorA.x <= this.actorB.x ? -1 : 1);
    });

    this.app.ticker.add((ticker) => {
      const dtSec = ticker.deltaMS / 1000;
      this.singleRig.update(dtSec);
      this.actorA.update(dtSec);
      this.actorB.update(dtSec);
      this.director.update(dtSec);
      this.updateRulerOverlay();
    });

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.host);
  }

  private handleResize() {
    if (!this.app) return;
    const rect = this.host.getBoundingClientRect();
    const w = Math.max(360, Math.round(rect.width));
    const h = Math.max(420, Math.round(rect.height));
    if (Math.abs(w - this.stageWidth) < 2 && Math.abs(h - this.stageHeight) < 2) return;

    this.stageWidth = w;
    this.stageHeight = h;
    this.app.renderer.resize(w, h);
    this.app.stage.hitArea = this.app.screen;
    this.drawBackdrop();
    this.layoutActors();
  }

  private drawBackdrop() {
    this.backdropLayer.removeChildren();
    const w = this.stageWidth;
    const h = this.stageHeight;
    const groundY = h * 0.78;

    const g = new Graphics();

    // Warm desert oasis sky bands
    g.rect(0, 0, w, groundY).fill(0xebe3d3);
    g.rect(0, 0, w, groundY * 0.56).fill(0xdfe7e5);
    g.ellipse(w * 0.78, h * 0.22, 54, 54).fill({ color: 0xfbf3df, alpha: 0.9 });
    g.ellipse(w * 0.78, h * 0.22, 86, 86).fill({ color: 0xfaf0d7, alpha: 0.28 });

    // Distant dunes
    g.moveTo(0, groundY - 26)
      .bezierCurveTo(w * 0.22, groundY - 96, w * 0.48, groundY - 76, w * 0.72, groundY - 38)
      .bezierCurveTo(w * 0.86, groundY - 18, w * 0.95, groundY - 52, w, groundY - 40)
      .lineTo(w, groundY)
      .lineTo(0, groundY)
      .closePath()
      .fill(0xe1d3bc);

    // Mid-ground oasis water strip
    g.rect(0, groundY - 24, w, 24).fill(0x7ca7a4);
    g.rect(0, groundY - 24, w, 4).fill(0x9ec4c0);

    // Stone Oasis Courtyard Platform
    g.rect(0, groundY, w, h - groundY).fill(0xdfd3be);
    g.rect(0, groundY, w, 5).fill(0xcab99d);

    // Subtle courtyard perspective stone tiles
    const tileCenter = w * 0.5;
    for (let i = -5; i <= 5; i++) {
      const topX = tileCenter + i * 74;
      const bottomX = tileCenter + i * 112;
      g.moveTo(topX, groundY + 5)
        .lineTo(bottomX, h)
        .stroke({ width: 1, color: 0xc8b79b, alpha: 0.55 });
    }
    g.moveTo(0, groundY + 46)
      .lineTo(w, groundY + 46)
      .stroke({ width: 1, color: 0xc8b79b, alpha: 0.5 });

    // Subtle Oasis palm silhouette on left edge
    const px = 44;
    const py = groundY;
    g.moveTo(px - 6, py)
      .quadraticCurveTo(px + 8, py - 95, px + 18, py - 182)
      .lineTo(px + 26, py - 180)
      .quadraticCurveTo(px + 15, py - 95, px + 5, py)
      .closePath()
      .fill({ color: 0x8d826f, alpha: 0.4 });
    for (const ang of [-2.6, -1.9, -0.9, -0.2, 0.5]) {
      g.moveTo(px + 22, py - 181)
        .quadraticCurveTo(
          px + 22 + Math.cos(ang) * 42,
          py - 181 + Math.sin(ang) * 26 - 12,
          px + 22 + Math.cos(ang) * 70,
          py - 181 + Math.sin(ang) * 48
        )
        .stroke({ width: 6, color: 0x5c7f7a, alpha: 0.42, cap: 'round' });
    }

    this.backdropLayer.addChild(g);
  }

  private layoutActors() {
    const groundY = this.stageHeight * 0.78 + 26;
    this.singleRig.x = this.stageWidth * 0.5;
    this.singleRig.y = groundY + 6;
    this.singleRig.scale.set(1.42);

    this.actorA.y = groundY;
    this.actorB.y = groundY;
    this.actorA.scale.set(1.16);
    this.actorB.scale.set(1.16);

    if (this.actorA.x === 0 && this.actorB.x === 0) {
      this.director.resetPositions(this.stageWidth);
    }
  }

  public setMode(mode: StageMode) {
    this.mode = mode;
    const isSingle = mode === 'single';
    this.singleRig.visible = isSingle;
    this.actorA.visible = !isSingle;
    this.actorB.visible = !isSingle;
    this.overlayLayer.visible = !isSingle && this.showRuler;

    if (!isSingle) {
      this.director.resetPositions(this.stageWidth);
    }
  }

  public setShowRuler(show: boolean) {
    this.showRuler = show;
    this.overlayLayer.visible = this.mode === 'director' && show;
  }

  public setDebugOverlay(enabled: boolean) {
    this.debugOverlay = enabled;
    this.singleRig.setDebugOverlay(enabled);
    this.actorA.setDebugOverlay(enabled);
    this.actorB.setDebugOverlay(enabled);
  }

  public isDebugOverlay(): boolean {
    return this.debugOverlay;
  }

  public setAutoBlink(enabled: boolean) {
    this.autoBlink = enabled;
    this.singleRig.setAutoBlink(enabled);
    this.actorA.setAutoBlink(enabled);
    this.actorB.setAutoBlink(enabled);
  }

  public isAutoBlink(): boolean {
    return this.autoBlink;
  }

  public selectSingleCharacter(id: CharacterId) {
    this.singleRig.setCharacter(id);
  }

  public playSingleAnimation(anim: AnimationId) {
    this.singleRig.playAnimation(anim);
  }

  public setSingleSlotItem(cat: DressUpSlotCategory, itemId: string) {
    this.singleRig.setSlotItem(cat, itemId);
  }

  public setSingleSlotTint(cat: DressUpSlotCategory, tintHex: number | null) {
    this.singleRig.setSlotTint(cat, tintHex);
  }

  public getStageWidth(): number {
    return this.stageWidth;
  }

  private updateRulerOverlay() {
    if (this.mode !== 'director' || !this.showRuler) return;
    this.rulerGraphics.clear();

    const ax = this.actorA.x;
    const bx = this.actorB.x;
    const y = this.actorA.y + 30;
    const dist = Math.round(Math.abs(bx - ax));
    const midX = (ax + bx) / 2;
    const isNear120 = Math.abs(dist - 120) <= 6;
    const color = isNear120 ? 0xb95732 : 0x246664;

    this.rulerGraphics
      .moveTo(ax, y - 6)
      .lineTo(ax, y + 6)
      .moveTo(bx, y - 6)
      .lineTo(bx, y + 6)
      .moveTo(ax, y)
      .lineTo(bx, y)
      .stroke({ width: 2, color, alpha: 0.9 });

    this.rulerLabel.text = isNear120 ? `间距 ${dist} px (已就位)` : `间距 ${dist} px`;
    this.rulerLabel.style.fill = isNear120 ? '#B95732' : '#246664';
    this.rulerLabel.anchor.set(0.5, 0.5);
    this.rulerLabel.x = midX;
    this.rulerLabel.y = y + 18;

    const pillW = Math.max(96, this.rulerLabel.width + 18);
    this.rulerGraphics
      .roundRect(midX - pillW / 2, y + 8, pillW, 20, 10)
      .fill({ color: 0xfbf8f1, alpha: 0.92 })
      .stroke({ width: 1, color, alpha: 0.45 });
  }

  public destroy() {
    this.resizeObserver?.disconnect();
    this.app?.destroy(true);
  }
}
