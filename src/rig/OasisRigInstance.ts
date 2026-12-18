import { Container, Graphics, Text, TextStyle } from 'pixi.js';
import {
  AnimationId,
  BONE_DEFINITIONS,
  CharacterId,
  CharacterPreset,
  DressUpSlotCategory,
  SLOT_DEFINITIONS,
  SkinLoadout,
  getCharacterPreset,
} from './oasisSkeletonSpec';
import { FaceExpression, SlotGraphicsRefs, populateSlotVisuals } from './OasisCharacterDraw';

interface BonePose {
  x: number;
  y: number;
  rotationDeg: number;
  scaleX: number;
  scaleY: number;
}

const DEG2RAD = Math.PI / 180;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export class OasisRigInstance extends Container {
  public readonly actorId: string;
  public characterPreset: CharacterPreset;
  public loadout: SkinLoadout;

  private readonly bones = new Map<string, Container>();
  private readonly slots = new Map<string, Container>();
  private readonly baseBoneTransforms = new Map<string, BonePose>();
  private readonly currentPose = new Map<string, BonePose>();
  private slotRefs!: SlotGraphicsRefs;

  private readonly debugLayer = new Container();
  private debugEnabled = false;
  private readonly nameBadge: Text;

  // Animation tracks (Track 0 = body, Track 1 = blink overlay)
  private currentAnim: AnimationId = 'idle_sway';
  private animTime = 0;
  private animLoop = true;
  private animDuration = 2.6;
  private onAnimComplete?: (anim: AnimationId) => void;

  private blinkTimer = 0;
  private nextBlinkInterval = 3.1;
  private isBlinking = false;
  private blinkElapsed = 0;
  private autoBlinkEnabled = true;

  private facing: 1 | -1 = 1;
  private readonly flipRoot = new Container();

  constructor(actorId: string, characterId: CharacterId) {
    super();
    this.actorId = actorId;
    this.characterPreset = getCharacterPreset(characterId);
    this.loadout = {
      ...this.characterPreset.defaultLoadout,
      tints: { ...this.characterPreset.defaultLoadout.tints },
    };

    this.addChild(this.flipRoot);

    this.buildBoneHierarchy();
    this.buildSlotContainers();

    this.debugLayer.visible = false;
    this.flipRoot.addChild(this.debugLayer);

    this.nameBadge = new Text({
      text: `${this.characterPreset.name} · ${this.characterPreset.enName}`,
      style: new TextStyle({
        fontFamily: 'Plus Jakarta Sans, Noto Sans SC, sans-serif',
        fontSize: 12,
        fontWeight: '700',
        fill: '#233138',
      }),
    });
    this.nameBadge.anchor.set(0.5, 1);
    this.nameBadge.y = -296;
    this.nameBadge.visible = false;
    this.addChild(this.nameBadge);

    this.rebuildVisuals();
  }

  private buildBoneHierarchy() {
    for (const def of BONE_DEFINITIONS) {
      const bone = new Container();
      bone.label = `bone:${def.name}`;
      bone.x = def.x;
      bone.y = def.y;
      bone.rotation = def.rotation * DEG2RAD;
      bone.zIndex = def.zIndex;
      bone.sortableChildren = true;
      this.bones.set(def.name, bone);

      const basePose: BonePose = {
        x: def.x,
        y: def.y,
        rotationDeg: def.rotation,
        scaleX: 1,
        scaleY: 1,
      };
      this.baseBoneTransforms.set(def.name, basePose);
      this.currentPose.set(def.name, { ...basePose });
    }

    this.flipRoot.sortableChildren = true;
    for (const def of BONE_DEFINITIONS) {
      const bone = this.bones.get(def.name)!;
      if (def.parent === null) {
        this.flipRoot.addChild(bone);
      } else {
        const parent = this.bones.get(def.parent);
        parent?.addChild(bone);
      }
    }
  }

  private buildSlotContainers() {
    const sorted = [...SLOT_DEFINITIONS].sort((a, b) => a.zOrder - b.zOrder);
    for (const slotDef of sorted) {
      const slot = new Container();
      slot.label = `slot:${slotDef.slotName}`;
      slot.zIndex = slotDef.zOrder;
      const bone = this.bones.get(slotDef.boneName);
      if (bone) {
        bone.sortableChildren = true;
        bone.addChild(slot);
      }
      this.slots.set(slotDef.slotName, slot);
    }
  }

  public rebuildVisuals() {
    this.slotRefs = populateSlotVisuals(this.slots, this.characterPreset, this.loadout);
    if (this.nameBadge) {
      this.nameBadge.text = `${this.characterPreset.name} · ${this.characterPreset.enName}`;
    }
  }

  public setCharacter(characterId: CharacterId, preserveDressUp = false) {
    this.characterPreset = getCharacterPreset(characterId);
    if (!preserveDressUp) {
      this.loadout = {
        ...this.characterPreset.defaultLoadout,
        tints: { ...this.characterPreset.defaultLoadout.tints },
      };
    }
    this.rebuildVisuals();
    if (this.currentAnim === 'inspect_nails' && this.characterPreset.gender !== 'female') {
      this.playAnimation('idle_sway');
    }
  }

  public setSlotItem(category: DressUpSlotCategory, itemId: string) {
    this.loadout[category] = itemId;
    this.rebuildVisuals();
  }

  public setSlotTint(category: DressUpSlotCategory, tintHex: number | null) {
    this.loadout.tints[category] = tintHex;
    this.rebuildVisuals();
  }

  public resetDressUp() {
    this.loadout = {
      ...this.characterPreset.defaultLoadout,
      tints: { ...this.characterPreset.defaultLoadout.tints },
    };
    this.rebuildVisuals();
  }

  public setFacing(dir: 1 | -1) {
    this.facing = dir;
    this.flipRoot.scale.x = dir;
  }

  public getFacing(): 1 | -1 {
    return this.facing;
  }

  public setDebugOverlay(enabled: boolean) {
    this.debugEnabled = enabled;
    this.debugLayer.visible = enabled;
    if (enabled) {
      this.redrawDebugOverlay();
    }
  }

  public setShowNameBadge(visible: boolean) {
    this.nameBadge.visible = visible;
  }

  public setAutoBlink(enabled: boolean) {
    this.autoBlinkEnabled = enabled;
  }

  public getCurrentAnimation(): AnimationId {
    return this.currentAnim;
  }

  public triggerBlink() {
    this.isBlinking = true;
    this.blinkElapsed = 0;
  }

  public playAnimation(
    anim: AnimationId,
    options?: { loop?: boolean; onComplete?: (anim: AnimationId) => void }
  ) {
    if (anim === 'blink') {
      this.triggerBlink();
      if (options?.onComplete) {
        window.setTimeout(() => options.onComplete?.('blink'), 340);
      }
      return;
    }

    this.currentAnim = anim;
    this.animTime = 0;
    this.onAnimComplete = options?.onComplete;

    switch (anim) {
      case 'idle_sway':
        this.animDuration = 2.6;
        this.animLoop = options?.loop ?? true;
        break;
      case 'walk':
        this.animDuration = 0.72;
        this.animLoop = options?.loop ?? true;
        break;
      case 'happy_smile':
        this.animDuration = 1.85;
        this.animLoop = options?.loop ?? false;
        break;
      case 'jump_celebrate':
        this.animDuration = 1.35;
        this.animLoop = options?.loop ?? false;
        break;
      case 'inspect_nails':
        this.animDuration = 2.4;
        this.animLoop = options?.loop ?? false;
        break;
    }
  }

  public update(dtSec: number) {
    const clampedDt = Math.min(dtSec, 0.05);
    this.animTime += clampedDt;

    if (!this.animLoop && this.animTime >= this.animDuration) {
      const finished = this.currentAnim;
      const cb = this.onAnimComplete;
      this.onAnimComplete = undefined;
      this.playAnimation('idle_sway', { loop: true });
      cb?.(finished);
    }

    // Track 1: Auto & Manual Blink
    if (this.autoBlinkEnabled && !this.isBlinking) {
      this.blinkTimer += clampedDt;
      if (this.blinkTimer >= this.nextBlinkInterval) {
        this.blinkTimer = 0;
        this.nextBlinkInterval = 2.5 + Math.random() * 2.2;
        this.triggerBlink();
      }
    }

    let blinkAmount = 0;
    if (this.isBlinking) {
      this.blinkElapsed += clampedDt;
      const dur = 0.34;
      if (this.blinkElapsed >= dur) {
        this.isBlinking = false;
        blinkAmount = 0;
      } else {
        const p = this.blinkElapsed / dur;
        blinkAmount = p < 0.42 ? easeOutCubic(p / 0.42) : 1 - easeOutCubic((p - 0.42) / 0.58);
      }
    }

    this.applyPoseForTime(blinkAmount);

    if (this.debugEnabled) {
      this.redrawDebugOverlay();
    }
  }

  private setExpression(expr: FaceExpression, blushAlpha: number, browOffsetY: number) {
    this.slotRefs.mouth.neutral.visible = expr === 'neutral';
    this.slotRefs.mouth.smile.visible = expr === 'happy_smile';
    this.slotRefs.mouth.admire.visible = expr === 'admire';
    this.slotRefs.eyeL.blush.alpha = blushAlpha;
    this.slotRefs.eyeR.blush.alpha = blushAlpha;
    this.slotRefs.eyeL.brow.y = browOffsetY;
    this.slotRefs.eyeR.brow.y = browOffsetY;
  }

  private applyPoseForTime(blinkAmount: number) {
    // Reset to base pose
    const target = new Map<string, BonePose>();
    for (const [name, base] of this.baseBoneTransforms.entries()) {
      target.set(name, { ...base });
    }

    const offset = (boneName: string, dx: number, dy: number, dRot: number, sx = 1, sy = 1) => {
      const p = target.get(boneName);
      if (!p) return;
      p.x += dx;
      p.y += dy;
      p.rotationDeg += dRot;
      p.scaleX *= sx;
      p.scaleY *= sy;
    };

    const t = this.animTime;
    const progress = (t % this.animDuration) / this.animDuration;
    const rad = progress * Math.PI * 2;

    let shadowScale = 1;
    let handInspectVisible = false;
    let expression: FaceExpression = 'neutral';
    let blushAlpha = 0;
    let browOffset = 0;
    let eyeLookY = 0;

    if (this.currentAnim === 'idle_sway') {
      const sway = Math.sin(rad);
      const breath = Math.sin(rad * 2);
      offset('pelvis', sway * 3.5, breath * 1.8, sway * 1.6);
      offset('torso', 0, -breath * 1.4, sway * 2.2, 1 + breath * 0.012, 1 - breath * 0.01);
      offset('head', 0, breath * 0.8, -sway * 2.1);
      offset('arm_l_upper', 0, 0, 4 + Math.sin(rad - 0.5) * 3.5);
      offset('arm_l_lower', 0, 0, -5 + Math.sin(rad - 0.8) * 3.2);
      offset('arm_r_upper', 0, 0, -4 + Math.sin(rad - 0.5) * 3.5);
      offset('arm_r_lower', 0, 0, 5 + Math.sin(rad - 0.8) * 3.2);
      offset('sash_tail', 0, 0, sway * 6.5);
    } else if (this.currentAnim === 'walk') {
      const stride = Math.sin(rad);
      const bounce = Math.abs(Math.cos(rad));
      offset('pelvis', 0, -bounce * 6, stride * 2.5);
      offset('torso', 0, -bounce * 2, 5 + stride * 3);
      offset('head', 0, bounce * 1.5, -3 - stride * 2);
      offset('leg_l_upper', 0, 0, stride * 26);
      offset('leg_l_lower', 0, 0, Math.max(0, -stride) * 24);
      offset('leg_r_upper', 0, 0, -stride * 26);
      offset('leg_r_lower', 0, 0, Math.max(0, stride) * 24);
      offset('arm_l_upper', 0, 0, -stride * 24);
      offset('arm_l_lower', 0, 0, -14);
      offset('arm_r_upper', 0, 0, stride * 24);
      offset('arm_r_lower', 0, 0, -12);
      offset('sash_tail', 0, 0, -10 + stride * 9);
      shadowScale = 1 - bounce * 0.08;
    } else if (this.currentAnim === 'happy_smile') {
      expression = 'happy_smile';
      const env = Math.sin(Math.min(1, progress) * Math.PI);
      const bob = Math.sin(progress * Math.PI * 4) * env;
      blushAlpha = 0.32 * env;
      browOffset = -2.2 * env;
      offset('pelvis', 0, -Math.abs(bob) * 4, bob * 2);
      offset('torso', 0, -2 * env, -4 * env + bob * 3);
      offset('head', 0, -1 * env, -8 * env + Math.sin(progress * Math.PI * 3) * 5 * env);
      // Friendly wave outward-up with left arm
      offset('arm_l_upper', 0, 0, (112 + Math.sin(progress * Math.PI * 6) * 16) * env);
      offset('arm_l_lower', 0, 0, 32 * env);
      offset('arm_r_upper', 0, 0, -12 * env);
      offset('arm_r_lower', 0, 0, -16 * env);
      offset('sash_tail', 0, 0, bob * 9);
    } else if (this.currentAnim === 'jump_celebrate') {
      expression = 'happy_smile';
      blushAlpha = 0.25;
      browOffset = -2.4;
      let jumpY = 0;
      let crouch = 0;
      let armLift = 0;
      if (progress < 0.18) {
        // Anticipation crouch
        const p = progress / 0.18;
        crouch = Math.sin(p * Math.PI * 0.5);
        jumpY = crouch * 14;
      } else if (progress < 0.72) {
        // Airborne arc
        const p = (progress - 0.18) / 0.54;
        jumpY = -Math.sin(p * Math.PI) * 74;
        armLift = Math.sin(p * Math.PI);
      } else {
        // Landing squash recovery
        const p = (progress - 0.72) / 0.28;
        crouch = Math.sin(p * Math.PI) * 0.65;
        jumpY = crouch * 11;
      }

      const stretchY = jumpY < -10 ? 1.06 : 1 - crouch * 0.08;
      const stretchX = 1 / stretchY;
      offset('pelvis', 0, jumpY, 0, stretchX, stretchY);
      offset('torso', 0, -crouch * 4, armLift * -4);
      offset('head', 0, crouch * 2, armLift * -8);
      // Outward V-pose celebration arms
      offset('arm_l_upper', 0, 0, 134 * armLift - crouch * 18);
      offset('arm_l_lower', 0, 0, 18 * armLift);
      offset('arm_r_upper', 0, 0, -134 * armLift + crouch * 18);
      offset('arm_r_lower', 0, 0, -18 * armLift);
      offset('leg_l_upper', 0, 0, 22 * crouch - 14 * armLift);
      offset('leg_l_lower', 0, 0, -38 * crouch - 22 * armLift);
      offset('leg_r_upper', 0, 0, -22 * crouch + 14 * armLift);
      offset('leg_r_lower', 0, 0, 38 * crouch - 22 * armLift);
      offset('sash_tail', 0, 0, armLift * 24);
      shadowScale = Math.max(0.45, 1 + jumpY / 140);
    } else if (this.currentAnim === 'inspect_nails') {
      // Raise right hand cleanly in front of chest/face, tilt head down & admire nails!
      const rise =
        progress < 0.22
          ? easeOutCubic(progress / 0.22)
          : progress > 0.8
            ? 1 - easeOutCubic((progress - 0.8) / 0.2)
            : 1;
      const wristInspect = Math.sin(Math.max(0, progress - 0.22) * Math.PI * 3.2) * rise;
      expression = 'admire';
      blushAlpha = 0.22 * rise;
      eyeLookY = 2.0 * rise;
      handInspectVisible = rise > 0.3;

      offset('pelvis', -4 * rise, 0, -2.5 * rise);
      offset('torso', 0, 0, -3 * rise);
      offset('neck', 0, 0, -5 * rise);
      offset('head', 2 * rise, 3 * rise, -14 * rise);
      // Right arm swings slightly inward (+24) and forearm bends up (+112) in front of face
      offset('arm_r_upper', 0, 0, 24 * rise);
      offset('arm_r_lower', 0, 0, 114 * rise);
      offset('hand_r', 0, 0, -140 * rise + wristInspect * 14);
      // Left arm rests delicately at hip
      offset('arm_l_upper', 0, 0, 18 * rise);
      offset('arm_l_lower', 0, 0, -34 * rise);
      offset('sash_tail', 0, 0, -4 * rise);
    }

    // Smooth blend into currentPose
    const blend = 0.32;
    for (const [name, tgt] of target.entries()) {
      const cur = this.currentPose.get(name)!;
      cur.x = lerp(cur.x, tgt.x, blend);
      cur.y = lerp(cur.y, tgt.y, blend);
      cur.rotationDeg = lerp(cur.rotationDeg, tgt.rotationDeg, blend);
      cur.scaleX = lerp(cur.scaleX, tgt.scaleX, blend);
      cur.scaleY = lerp(cur.scaleY, tgt.scaleY, blend);

      const bone = this.bones.get(name);
      if (bone) {
        bone.x = cur.x;
        bone.y = cur.y;
        bone.rotation = cur.rotationDeg * DEG2RAD;
        bone.scale.set(cur.scaleX, cur.scaleY);
      }
    }

    // Apply non-bone slot states (shadow, blink eyelid, iris look, expression, nails)
    this.slotRefs.shadow.scale.set(shadowScale, shadowScale);
    // Keep ground shadow grounded even when pelvis rises
    const pelvisDeltaY = (this.currentPose.get('pelvis')?.y ?? -116) - -116;
    this.slotRefs.shadow.alpha = Math.max(0.2, 1 - Math.abs(pelvisDeltaY) / 140);

    this.slotRefs.eyeL.lid.scale.y = blinkAmount;
    this.slotRefs.eyeR.lid.scale.y = blinkAmount;
    this.slotRefs.eyeL.iris.y = eyeLookY;
    this.slotRefs.eyeR.iris.y = eyeLookY;
    this.setExpression(expression, blushAlpha, browOffset);

    this.slotRefs.handR.normal.visible = !handInspectVisible;
    this.slotRefs.handR.inspectNails.visible = handInspectVisible;
  }

  private redrawDebugOverlay() {
    this.debugLayer.removeChildren();
    const g = new Graphics();

    const getLocalToFlipRoot = (bone: Container): { x: number; y: number } => {
      let x = 0;
      let y = 0;
      let cur: Container | null = bone;
      while (cur && cur !== this.flipRoot) {
        const cos = Math.cos(cur.rotation);
        const sin = Math.sin(cur.rotation);
        const sx = cur.scale.x;
        const sy = cur.scale.y;
        const nx = x * sx * cos - y * sy * sin + cur.x;
        const ny = x * sx * sin + y * sy * cos + cur.y;
        x = nx;
        y = ny;
        cur = cur.parent;
      }
      return { x, y };
    };

    for (const def of BONE_DEFINITIONS) {
      const bone = this.bones.get(def.name);
      if (!bone) continue;
      const pos = getLocalToFlipRoot(bone);

      if (def.parent) {
        const parentBone = this.bones.get(def.parent);
        if (parentBone) {
          const pPos = getLocalToFlipRoot(parentBone);
          g.moveTo(pPos.x, pPos.y)
            .lineTo(pos.x, pos.y)
            .stroke({ width: 1.5, color: 0x246664, alpha: 0.78 });
        }
      }
      g.circle(pos.x, pos.y, def.name === 'root' ? 5 : 3.2).fill(
        def.name === 'root' ? 0xb95732 : 0x246664
      );
      g.circle(pos.x, pos.y, 1.4).fill(0xffffff);
    }
    this.debugLayer.addChild(g);
  }
}
