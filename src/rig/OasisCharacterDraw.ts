import { Container, Graphics } from 'pixi.js';
import {
  CharacterPreset,
  DressUpSlotCategory,
  SkinLoadout,
  WardrobeItem,
  getWardrobeItem,
} from './oasisSkeletonSpec';

export type FaceExpression = 'neutral' | 'happy_smile' | 'admire';

export function shadeColor(hex: number, factor: number): number {
  const r = Math.min(255, Math.max(0, Math.round(((hex >> 16) & 0xff) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(((hex >> 8) & 0xff) * factor)));
  const b = Math.min(255, Math.max(0, Math.round((hex & 0xff) * factor)));
  return (r << 16) | (g << 8) | b;
}

export function mixColor(base: number, target: number, ratio: number): number {
  const br = (base >> 16) & 0xff;
  const bg = (base >> 8) & 0xff;
  const bb = base & 0xff;
  const tr = (target >> 16) & 0xff;
  const tg = (target >> 8) & 0xff;
  const tb = target & 0xff;
  const r = Math.round(br + (tr - br) * ratio);
  const g = Math.round(bg + (tg - bg) * ratio);
  const b = Math.round(bb + (tb - bb) * ratio);
  return (r << 16) | (g << 8) | b;
}

function resolveGarmentColors(item: WardrobeItem, tint: number | null | undefined) {
  if (!tint) {
    return {
      primary: item.primaryColor,
      secondary: item.secondaryColor,
      trim: item.trimColor,
      dark: shadeColor(item.primaryColor, 0.72),
      light: mixColor(item.primaryColor, 0xffffff, 0.2),
    };
  }
  const primary = tint;
  return {
    primary,
    secondary: item.secondaryColor,
    trim: mixColor(item.trimColor, 0xf2d28b, 0.35),
    dark: shadeColor(primary, 0.72),
    light: mixColor(primary, 0xffffff, 0.22),
  };
}

export interface SlotGraphicsRefs {
  shadow: Graphics;
  eyeL: { root: Container; lid: Graphics; iris: Graphics; brow: Graphics; blush: Graphics };
  eyeR: { root: Container; lid: Graphics; iris: Graphics; brow: Graphics; blush: Graphics };
  mouth: { root: Container; neutral: Graphics; smile: Graphics; admire: Graphics };
  handR: { normal: Graphics; inspectNails: Graphics };
}

export function populateSlotVisuals(
  slots: Map<string, Container>,
  preset: CharacterPreset,
  loadout: SkinLoadout
): SlotGraphicsRefs {
  for (const container of slots.values()) {
    container.removeChildren();
  }

  const getItem = (cat: DressUpSlotCategory): WardrobeItem => {
    const found = getWardrobeItem(loadout[cat]);
    if (found) return found;
    return getWardrobeItem(preset.defaultLoadout[cat])!;
  };

  const headwearItem = getItem('headwear');
  const topItem = getItem('top');
  const bottomItem = getItem('bottom');
  const shoesItem = getItem('shoes');
  const accessoryItem = getItem('accessory');

  const topColors = resolveGarmentColors(topItem, loadout.tints.top);
  const bottomColors = resolveGarmentColors(bottomItem, loadout.tints.bottom);
  const shoesColors = resolveGarmentColors(shoesItem, loadout.tints.shoes);
  const headwearColors = resolveGarmentColors(headwearItem, loadout.tints.headwear);
  const accColors = resolveGarmentColors(accessoryItem, loadout.tints.accessory);

  const p = preset.palette;
  const isFemale = preset.gender === 'female';
  const shoulderHalf = isFemale ? 24 : 29;
  const waistHalf = isFemale ? 16 : 21;

  // 1. Ground Shadow
  const shadow = new Graphics();
  shadow.ellipse(0, 2, 54, 13).fill({ color: 0x3b2f21, alpha: 0.2 });
  shadow.ellipse(0, 2, 34, 7).fill({ color: 0x2a2016, alpha: 0.16 });
  slots.get('ground_shadow')?.addChild(shadow);

  // 2. Hair Back / Hijab Back Drape
  const hairBack = new Graphics();
  if (headwearItem.style === 'layla_hijab') {
    hairBack
      .roundRect(-34, -22, 68, 72, 26)
      .fill(headwearColors.primary)
      .roundRect(-28, -14, 56, 60, 20)
      .fill(headwearColors.dark);
  } else if (preset.hairStyle === 'amara_afro') {
    const puffs = [
      [-26, -12, 16],
      [26, -12, 16],
      [-28, 4, 15],
      [28, 4, 15],
      [-18, -24, 16],
      [18, -24, 16],
      [0, -28, 17],
    ];
    for (const [cx, cy, r] of puffs) {
      hairBack.circle(cx, cy, r).fill(p.hair);
    }
  } else if (preset.hairStyle === 'julian_curls') {
    hairBack
      .ellipse(-20, 6, 13, 18)
      .fill(p.hair)
      .ellipse(20, 6, 13, 18)
      .fill(p.hair)
      .ellipse(0, -14, 28, 22)
      .fill(p.hair);
  } else if (preset.hairStyle === 'tariq_wavy') {
    hairBack.ellipse(0, -12, 26, 20).fill(p.hair);
  }
  slots.get('hair_back')?.addChild(hairBack);

  // 3. Arms & Hands (Helper draws upper + lower sleeves + hand)
  const drawUpperArm = (targetSlot: string, side: -1 | 1) => {
    const g = new Graphics();
    const isPuff =
      topItem.style === 'julian_vest' ||
      topItem.style === 'amara_long_vest' ||
      topItem.style === 'layla_kaftan';
    const sleeveColor =
      topItem.style === 'tariq_jacket' || topItem.style === 'oasis_festival_cape'
        ? topColors.primary
        : topItem.style === 'layla_kaftan'
          ? topColors.primary
          : topColors.secondary;

    g.roundRect(-11, -10, 22, 52, 11).fill(sleeveColor);
    if (isPuff) {
      g.ellipse(0, 20, 13.5, 21).fill(sleeveColor);
      g.ellipse(side * 2, 20, 9, 17).fill({ color: 0xffffff, alpha: 0.1 });
    }
    if (topItem.style === 'tariq_jacket') {
      g.rect(-11, -2, 22, 6).fill(topColors.trim);
    }
    slots.get(targetSlot)?.addChild(g);
  };

  const drawLowerArm = (targetSlot: string) => {
    const g = new Graphics();
    const isPuff =
      topItem.style === 'julian_vest' ||
      topItem.style === 'amara_long_vest' ||
      topItem.style === 'layla_kaftan';
    const sleeveColor =
      topItem.style === 'tariq_jacket' || topItem.style === 'oasis_festival_cape'
        ? topColors.primary
        : topItem.style === 'layla_kaftan'
          ? topColors.primary
          : topColors.secondary;

    if (isPuff) {
      g.roundRect(-12, -5, 24, 34, 11).fill(sleeveColor);
      g.roundRect(-9, 25, 18, 11, 4).fill(
        topItem.style === 'layla_kaftan' ? topColors.trim : topColors.primary
      );
      if (topItem.style === 'layla_kaftan') {
        g.rect(-9, 27, 18, 3).fill(topColors.primary);
      }
    } else {
      g.roundRect(-9.5, -5, 19, 41, 9).fill(sleeveColor);
      g.roundRect(-10, 28, 20, 8, 3).fill(topColors.secondary);
    }
    slots.get(targetSlot)?.addChild(g);
  };

  drawUpperArm('arm_r_upper_sleeve', 1);
  drawLowerArm('arm_r_lower_sleeve');
  drawUpperArm('arm_l_upper_sleeve', -1);
  drawLowerArm('arm_l_lower_sleeve');

  // Left hand
  const handL = new Graphics();
  handL.roundRect(-7, -3, 14, 17, 6).fill(p.skin);
  handL.roundRect(-7.5, 9, 4.5, 7, 2).fill(p.skinShadow);
  handL.roundRect(-2.5, 10, 4.5, 8, 2).fill(p.skin);
  handL.roundRect(2.5, 9, 4.5, 7, 2).fill(p.skin);
  slots.get('hand_l')?.addChild(handL);

  // Right hand (two sub-states: normal relaxed vs spread fingers showing nails for inspect_nails!)
  const handRNormal = new Graphics();
  handRNormal.roundRect(-7, -3, 14, 17, 6).fill(p.skin);
  handRNormal.roundRect(-7, 9, 4.5, 7, 2).fill(p.skin);
  handRNormal.roundRect(-2, 10, 4.5, 8, 2).fill(p.skin);
  handRNormal.roundRect(3, 9, 4.5, 7, 2).fill(p.skinShadow);

  const handRInspect = new Graphics();
  handRInspect.visible = false;
  handRInspect.roundRect(-8, -4, 16, 15, 7).fill(p.skin);
  const nailColor = isFemale ? 0xf6c5c0 : 0xf4dfd2;
  const fingerPositions = [
    [-7.5, -13, 3.6, 11],
    [-3.2, -16, 3.6, 13],
    [1.1, -15, 3.6, 12],
    [5.2, -12, 3.4, 10],
  ];
  for (const [fx, fy, fw, fh] of fingerPositions) {
    handRInspect.roundRect(fx, fy, fw, fh, 1.8).fill(p.skin);
    handRInspect.roundRect(fx + 0.5, fy + 0.6, fw - 1, 3.2, 1).fill(nailColor);
  }
  // Thumb out
  handRInspect.roundRect(-12, -3, 5, 9, 2.5).fill(p.skinShadow);
  slots.get('hand_r')?.addChild(handRNormal, handRInspect);

  // 4. Legs & Shoes
  const drawLegUpper = (targetSlot: string) => {
    const g = new Graphics();
    const width = bottomItem.style === 'tariq_cargo' ? 25 : 21;
    g.roundRect(-width / 2, -6, width, 58, 10).fill(bottomColors.primary);
    if (bottomItem.style === 'tariq_cargo') {
      g.roundRect(-width / 2 - 1, 24, 7, 17, 3).fill(bottomColors.secondary);
    } else if (bottomItem.style === 'layla_skirt') {
      g.rect(-3, -4, 3, 52).fill(bottomColors.secondary);
    }
    slots.get(targetSlot)?.addChild(g);
  };

  const drawLegLower = (targetSlot: string) => {
    const g = new Graphics();
    const width = bottomItem.style === 'tariq_cargo' ? 22 : 18;
    g.roundRect(-width / 2, -6, width, 54, 9).fill(bottomColors.primary);
    if (bottomItem.style === 'amara_leggings') {
      g.rect(-width / 2, 38, width, 4).fill(bottomColors.trim);
    }
    slots.get(targetSlot)?.addChild(g);
  };

  const drawShoe = (targetSlot: string, facingRight: boolean) => {
    const g = new Graphics();
    const dir = facingRight ? 1 : -1;
    if (shoesItem.style === 'layla_slippers') {
      g.roundRect(-11, -3, 25, 13, 6).fill(shoesColors.primary);
      g.roundRect(-10, 7, 24, 4, 2).fill(shoesColors.secondary);
      g.ellipse(dir * 5, 1, 6, 3).fill(shoesColors.trim);
    } else {
      // Boots
      g.roundRect(-11, -13, 22, 18, 5).fill(shoesColors.primary);
      g.roundRect(-11, -13, 22, 5, 2).fill(shoesColors.trim);
      g.roundRect(-12, 1, 28, 12, 5).fill(shoesColors.primary);
      g.roundRect(-12, 10, 28, 4, 2).fill(shoesColors.secondary);
      if (shoesItem.style === 'tariq_boots') {
        for (let i = -7; i <= 0; i += 4) {
          g.rect(-3, i, 6, 1.8).fill(shoesColors.trim);
        }
      }
    }
    slots.get(targetSlot)?.addChild(g);
  };

  drawLegUpper('leg_r_upper');
  drawLegLower('leg_r_lower');
  drawShoe('shoes_r', true);
  drawLegUpper('leg_l_upper');
  drawLegLower('leg_l_lower');
  drawShoe('shoes_l', true);

  // 5. Pelvis / Hip Bridge + Long Skirt / Kaftan / Long Vest Drape
  const skirtDrape = new Graphics();
  // Seamless hip bridge connecting legs and torso
  skirtDrape.roundRect(-23, -14, 46, 28, 10).fill(bottomColors.primary);
  skirtDrape.rect(-23, -14, 46, 6).fill(bottomColors.secondary);

  if (bottomItem.style === 'layla_skirt' || topItem.style === 'layla_kaftan') {
    if (bottomItem.style === 'layla_skirt') {
      skirtDrape
        .moveTo(-22, -8)
        .lineTo(22, -8)
        .lineTo(34, 96)
        .lineTo(-34, 96)
        .closePath()
        .fill(bottomColors.primary);
      for (const px of [-16, -5, 6, 17]) {
        skirtDrape
          .moveTo(px * 0.7, -4)
          .lineTo(px * 1.25, 95)
          .stroke({ width: 2, color: bottomColors.secondary, alpha: 0.45 });
      }
    }
    if (topItem.style === 'layla_kaftan') {
      // Open cream embroidered coat sides
      skirtDrape
        .moveTo(-24, -8)
        .lineTo(-10, -8)
        .lineTo(-16, 98)
        .lineTo(-40, 96)
        .closePath()
        .fill(topColors.primary);
      skirtDrape
        .moveTo(10, -8)
        .lineTo(24, -8)
        .lineTo(40, 96)
        .lineTo(16, 98)
        .closePath()
        .fill(topColors.primary);
      skirtDrape
        .rect(-38, 86, 22, 6)
        .fill(topColors.trim)
        .rect(16, 86, 22, 6)
        .fill(topColors.trim);
    }
  } else if (topItem.style === 'amara_long_vest') {
    skirtDrape
      .moveTo(-22, -6)
      .lineTo(-8, -6)
      .lineTo(-14, 52)
      .lineTo(-32, 42)
      .closePath()
      .fill(topColors.primary);
    skirtDrape
      .moveTo(8, -6)
      .lineTo(22, -6)
      .lineTo(32, 42)
      .lineTo(14, 52)
      .closePath()
      .fill(topColors.primary);
    skirtDrape
      .rect(-28, 34, 15, 4)
      .fill(topColors.trim)
      .rect(13, 34, 15, 4)
      .fill(topColors.trim);
  }
  slots.get('bottom_skirt_drape')?.addChild(skirtDrape);

  // 6. Torso Inner + Top Outerwear (extends to y:+13 to overlap pelvis seamlessly)
  const torsoInner = new Graphics();
  torsoInner
    .moveTo(-shoulderHalf, -64)
    .lineTo(shoulderHalf, -64)
    .lineTo(waistHalf + 1, 13)
    .lineTo(-waistHalf - 1, 13)
    .closePath()
    .fill(topColors.secondary);
  // Subtle V/collar shadow
  torsoInner
    .moveTo(-8, -64)
    .lineTo(8, -64)
    .lineTo(0, -46)
    .closePath()
    .fill(shadeColor(topColors.secondary, 0.9));
  slots.get('torso_inner')?.addChild(torsoInner);

  const topOuter = new Graphics();
  if (topItem.style === 'tariq_jacket') {
    topOuter
      .moveTo(-shoulderHalf - 2, -65)
      .lineTo(-6, -65)
      .lineTo(-6, 5)
      .lineTo(-waistHalf - 2, 5)
      .closePath()
      .fill(topColors.primary);
    topOuter
      .moveTo(6, -65)
      .lineTo(shoulderHalf + 2, -65)
      .lineTo(waistHalf + 2, 5)
      .lineTo(6, 5)
      .closePath()
      .fill(topColors.primary);
    // Stand collar
    topOuter.roundRect(-16, -73, 32, 13, 4).fill(topColors.dark);
    // Diagonal overlap + gold shoulder trim + brass buttons
    topOuter
      .moveTo(-10, -64)
      .lineTo(12, -64)
      .lineTo(8, -10)
      .lineTo(-10, -10)
      .closePath()
      .fill(topColors.primary);
    topOuter.rect(-shoulderHalf, -63, 14, 5).fill(topColors.trim);
    topOuter.rect(shoulderHalf - 14, -63, 14, 5).fill(topColors.trim);
    topOuter.circle(-5, -42, 2.6).fill(topColors.trim);
    topOuter.circle(-5, -24, 2.6).fill(topColors.trim);
  } else if (topItem.style === 'julian_vest') {
    topOuter
      .moveTo(-shoulderHalf, -65)
      .lineTo(-5, -65)
      .lineTo(-4, 6)
      .lineTo(-waistHalf - 1, 6)
      .closePath()
      .fill(topColors.primary);
    topOuter
      .moveTo(5, -65)
      .lineTo(shoulderHalf, -65)
      .lineTo(waistHalf + 1, 6)
      .lineTo(4, 6)
      .closePath()
      .fill(topColors.primary);
    topOuter.roundRect(-15, -72, 30, 11, 4).fill(topColors.dark);
    // Gold embroidery strips
    topOuter.rect(-14, -58, 4, 54).fill(topColors.trim);
    topOuter.rect(10, -58, 4, 54).fill(topColors.trim);
    for (let y = -52; y <= -16; y += 14) {
      topOuter.circle(-20, y, 2.2).fill(topColors.trim);
      topOuter.circle(20, y, 2.2).fill(topColors.trim);
    }
  } else if (topItem.style === 'amara_long_vest') {
    topOuter
      .moveTo(-shoulderHalf, -65)
      .lineTo(-7, -65)
      .lineTo(-8, 6)
      .lineTo(-waistHalf - 2, 6)
      .closePath()
      .fill(topColors.primary);
    topOuter
      .moveTo(7, -65)
      .lineTo(shoulderHalf, -65)
      .lineTo(waistHalf + 2, 6)
      .lineTo(8, 6)
      .closePath()
      .fill(topColors.primary);
    topOuter.rect(-12, -62, 3.5, 64).fill(topColors.trim);
    topOuter.rect(8.5, -62, 3.5, 64).fill(topColors.trim);
  } else if (topItem.style === 'layla_kaftan') {
    topOuter
      .moveTo(-shoulderHalf, -65)
      .lineTo(-6, -65)
      .lineTo(-7, 6)
      .lineTo(-waistHalf - 2, 6)
      .closePath()
      .fill(topColors.primary);
    topOuter
      .moveTo(6, -65)
      .lineTo(shoulderHalf, -65)
      .lineTo(waistHalf + 2, 6)
      .lineTo(7, 6)
      .closePath()
      .fill(topColors.primary);
    topOuter.rect(-11, -63, 4.5, 66).fill(topColors.trim);
    topOuter.rect(6.5, -63, 4.5, 66).fill(topColors.trim);
  } else if (topItem.style === 'oasis_festival_cape') {
    topOuter
      .moveTo(-shoulderHalf - 4, -66)
      .lineTo(shoulderHalf + 4, -66)
      .lineTo(waistHalf + 6, 8)
      .lineTo(-waistHalf - 6, 8)
      .closePath()
      .fill(topColors.primary);
    topOuter
      .moveTo(-12, -66)
      .lineTo(12, -66)
      .lineTo(0, -34)
      .closePath()
      .fill(topColors.secondary);
    topOuter.rect(-waistHalf - 5, 1, (waistHalf + 5) * 2, 6).fill(topColors.trim);
    topOuter.circle(0, -34, 4.5).fill(topColors.trim);
  }
  slots.get('top_outerwear')?.addChild(topOuter);

  // 7. Waist Accessory (Sash Tail or Compass Badge)
  const accWaist = new Graphics();
  if (accessoryItem.style === 'woven_sash') {
    accWaist.roundRect(-29, -11, 42, 11, 4).fill(accColors.primary);
    accWaist.rect(-28, -8, 40, 3).fill(accColors.trim);
    accWaist
      .moveTo(-3, -4)
      .lineTo(9, -4)
      .lineTo(14, 34)
      .lineTo(0, 36)
      .closePath()
      .fill(accColors.primary);
    for (let x = 2; x <= 12; x += 3) {
      accWaist.rect(x, 36, 1.5, 6).fill(accColors.secondary);
    }
  } else if (accessoryItem.style === 'oasis_compass_badge') {
    accWaist.roundRect(-28, -9, 38, 7, 3).fill(accColors.secondary);
    accWaist.circle(6, 6, 9).fill(accColors.primary);
    accWaist.circle(6, 6, 6).fill(accColors.trim);
    accWaist.circle(6, 6, 2.5).fill(accColors.secondary);
  } else if (topItem.style === 'amara_long_vest') {
    accWaist.roundRect(-27, -9, 36, 8, 3).fill(0xd98c5e);
    accWaist.rect(-1, -4, 9, 28).fill(0xd98c5e);
  }
  slots.get('accessory_waist')?.addChild(accWaist);

  // 8. Neck & Head Base
  const neck = new Graphics();
  neck.roundRect(-10, -24, 20, 32, 8).fill(p.skinShadow);
  neck.roundRect(-9, -22, 18, 22, 7).fill(p.skin);
  slots.get('neck_base')?.addChild(neck);

  const head = new Graphics();
  // Ears
  head.ellipse(-28, -22, 5.5, 9).fill(p.skinShadow);
  head.ellipse(28, -22, 5.5, 9).fill(p.skinShadow);
  // Head oval with gentle chin taper
  head
    .moveTo(-26, -34)
    .bezierCurveTo(-26, -60, 26, -60, 26, -34)
    .bezierCurveTo(26, -12, 17, 2, 0, 3)
    .bezierCurveTo(-17, 2, -26, -12, -26, -34)
    .closePath()
    .fill(p.skin);
  // Soft jawline shadow
  head.ellipse(0, -4, 15, 5).fill({ color: p.skinShadow, alpha: 0.25 });
  // Nose bridge + tip
  head
    .moveTo(-1, -29)
    .lineTo(-2.5, -17)
    .lineTo(2.5, -16)
    .stroke({ width: 1.8, color: p.skinShadow, alpha: 0.7 });
  // Subtle beauty mark for Layla
  if (preset.hasBeautyMark) {
    head.circle(13, -15, 1.4).fill(0x47281e);
  }
  slots.get('head_base')?.addChild(head);

  // 9. Eyes (with animated eyelid & brow + subtle happy blush)
  const buildEye = (slotName: string, side: -1 | 1) => {
    const root = new Container();
    const blush = new Graphics();
    blush.ellipse(side * 4, 9, 7, 3.6).fill({ color: 0xe87b6b, alpha: 0 });

    const sclera = new Graphics();
    sclera.ellipse(0, 0, 6.8, 4.8).fill(0xfdfbf7);

    const iris = new Graphics();
    iris.circle(0, 0.2, 3.7).fill(p.iris);
    iris.circle(0, 0.2, 1.8).fill(0x161110);
    iris.circle(-1.2, -1.1, 1.1).fill(0xffffff);

    const lashLine = new Graphics();
    lashLine
      .moveTo(-7, -1)
      .quadraticCurveTo(0, -6.2, 7, -1)
      .stroke({ width: isFemale ? 2.2 : 1.7, color: 0x241916 });

    const lid = new Graphics();
    lid.ellipse(0, 0, 7.4, 5.2).fill(p.skin);
    lid.moveTo(-7, 2).quadraticCurveTo(0, 5.2, 7, 2).stroke({ width: 1.6, color: 0x2b1d18 });
    lid.scale.y = 0;

    const brow = new Graphics();
    brow
      .moveTo(-7.5, -9)
      .quadraticCurveTo(0, -12, 7.5, -9)
      .stroke({ width: isFemale ? 2.3 : 3.2, color: p.brow, cap: 'round' });

    root.addChild(blush, sclera, iris, lashLine, lid, brow);
    slots.get(slotName)?.addChild(root);
    return { root, lid, iris, brow, blush };
  };

  const eyeL = buildEye('face_eye_l', -1);
  const eyeR = buildEye('face_eye_r', 1);

  // 10. Mouth expressions
  const mouthRoot = new Container();
  const mouthNeutral = new Graphics();
  mouthNeutral
    .moveTo(-7, 0)
    .quadraticCurveTo(0, 3.4, 7, 0)
    .stroke({ width: 2.1, color: p.lip, cap: 'round' });

  const mouthSmile = new Graphics();
  mouthSmile.visible = false;
  mouthSmile
    .moveTo(-9, -1)
    .quadraticCurveTo(0, 9.5, 9, -1)
    .quadraticCurveTo(0, 1.5, -9, -1)
    .closePath()
    .fill(0xfcf8f2)
    .stroke({ width: 1.8, color: p.lip });

  const mouthAdmire = new Graphics();
  mouthAdmire.visible = false;
  mouthAdmire
    .moveTo(-6, 0)
    .quadraticCurveTo(1, 3.8, 7.5, -1)
    .stroke({ width: 2.2, color: p.lip, cap: 'round' });

  mouthRoot.addChild(mouthNeutral, mouthSmile, mouthAdmire);
  slots.get('face_mouth')?.addChild(mouthRoot);

  // 11. Hair Front & Beard (bone hair_front is at y:-38 relative to head)
  const hairFront = new Graphics();
  if (preset.hasBeard) {
    // Tariq sculpted beard & mustache aligned to jaw/chin (+38 from hair_front)
    hairFront
      .moveTo(-25, 19)
      .bezierCurveTo(-24, 41, -11, 45, 0, 45)
      .bezierCurveTo(11, 45, 24, 41, 25, 19)
      .lineTo(22, 19)
      .bezierCurveTo(20, 32, 11, 35, 0, 35)
      .bezierCurveTo(-11, 35, -20, 32, -22, 19)
      .closePath()
      .fill(p.hair);
    // Chin soul patch & clean mustache above mouth (mouth is at y:+29)
    hairFront.roundRect(-4, 34, 8, 6, 3).fill(p.hair);
    hairFront
      .moveTo(-11, 26)
      .quadraticCurveTo(0, 21, 11, 26)
      .quadraticCurveTo(0, 25, -11, 26)
      .fill(p.hair);
  }

  if (headwearItem.style !== 'layla_hijab') {
    if (preset.hairStyle === 'tariq_wavy') {
      hairFront
        .moveTo(-27, -2)
        .bezierCurveTo(-30, -24, -12, -32, 0, -30)
        .bezierCurveTo(14, -32, 30, -22, 27, -2)
        .bezierCurveTo(22, -12, 8, -14, 0, -11)
        .bezierCurveTo(-10, -14, -22, -12, -27, -2)
        .closePath()
        .fill(p.hair);
      hairFront.ellipse(-5, -22, 11, 4).fill({ color: p.hairHighlight, alpha: 0.45 });
    } else if (preset.hairStyle === 'julian_curls') {
      hairFront
        .moveTo(-29, 0)
        .bezierCurveTo(-32, -26, -12, -33, 2, -29)
        .bezierCurveTo(16, -34, 32, -24, 29, 0)
        .bezierCurveTo(22, -11, 10, -14, 1, -8)
        .bezierCurveTo(-9, -14, -22, -10, -29, 0)
        .closePath()
        .fill(p.hair);
      hairFront.ellipse(7, -21, 10, 4).fill({ color: p.hairHighlight, alpha: 0.45 });
    } else if (preset.hairStyle === 'amara_afro') {
      for (const [cx, cy, r] of [
        [-20, -16, 10],
        [-10, -22, 11],
        [0, -24, 11],
        [10, -22, 11],
        [20, -16, 10],
      ]) {
        hairFront.circle(cx, cy, r).fill(p.hair);
      }
    } else if (preset.hairStyle === 'layla_covered') {
      // Neat parted dark hair when hijab is removed
      hairFront
        .moveTo(-26, 2)
        .bezierCurveTo(-27, -22, -10, -28, 0, -26)
        .bezierCurveTo(12, -28, 27, -22, 26, 2)
        .bezierCurveTo(18, -10, 6, -12, 0, -8)
        .bezierCurveTo(-8, -12, -18, -10, -26, 2)
        .closePath()
        .fill(p.hair);
    }
  }
  slots.get('hair_front')?.addChild(hairFront);

  // 12. Headwear Slot
  const hw = new Graphics();
  if (headwearItem.style === 'amara_headband') {
    hw.moveTo(-27, -34)
      .quadraticCurveTo(0, -49, 27, -34)
      .lineTo(25, -42)
      .quadraticCurveTo(0, -56, -25, -42)
      .closePath()
      .fill(headwearColors.primary);
    hw.moveTo(-24, -37)
      .quadraticCurveTo(0, -51, 24, -37)
      .stroke({ width: 2, color: headwearColors.secondary });
  } else if (headwearItem.style === 'layla_hijab') {
    // Draped royal blue hijab constructed from open arch + side drapes + throat wrap (face stays open)
    hw.moveTo(-31, -24)
      .bezierCurveTo(-32, -65, 32, -65, 31, -24)
      .lineTo(22, -24)
      .bezierCurveTo(21, -46, -21, -46, -22, -24)
      .closePath()
      .fill(headwearColors.primary);
    // Left drape
    hw.moveTo(-31, -26)
      .lineTo(-22, -26)
      .bezierCurveTo(-22, -8, -15, 1, -4, 3)
      .lineTo(-4, 14)
      .bezierCurveTo(-22, 12, -31, -2, -31, -26)
      .closePath()
      .fill(headwearColors.primary);
    // Right drape
    hw.moveTo(31, -26)
      .lineTo(22, -26)
      .bezierCurveTo(22, -8, 15, 1, 4, 3)
      .lineTo(4, 14)
      .bezierCurveTo(22, 12, 31, -2, 31, -26)
      .closePath()
      .fill(headwearColors.primary);
    // Throat wrap connecting drapes
    hw.roundRect(-14, 2, 28, 13, 6).fill(headwearColors.primary);
    // Inner fold shadow & top arch highlight
    hw.moveTo(-22, -34)
      .quadraticCurveTo(0, -50, 22, -34)
      .stroke({ width: 3, color: headwearColors.dark });
    // Brooch clasp
    hw.circle(0, 9, 5.5).fill(headwearColors.trim);
    hw.circle(0, 9, 3).fill(0xf3c37a);
  } else if (headwearItem.style === 'explorer_hat') {
    hw.ellipse(0, -44, 42, 9).fill(headwearColors.secondary);
    hw.ellipse(0, -46, 42, 8).fill(headwearColors.primary);
    hw.roundRect(-22, -68, 44, 24, 9).fill(headwearColors.primary);
    hw.rect(-22, -52, 44, 6).fill(headwearColors.trim);
  } else if (headwearItem.style === 'starlight_crown') {
    hw.moveTo(-24, -44)
      .lineTo(-16, -60)
      .lineTo(-7, -49)
      .lineTo(0, -64)
      .lineTo(7, -49)
      .lineTo(16, -60)
      .lineTo(24, -44)
      .closePath()
      .fill(headwearColors.primary);
    hw.circle(0, -54, 3.2).fill(headwearColors.trim);
  }
  slots.get('headwear')?.addChild(hw);

  // 13. Chest/Ear Accessories
  const accChest = new Graphics();
  if (accessoryItem.style === 'gold_hoops_brooch') {
    if (headwearItem.style !== 'layla_hijab') {
      accChest
        .circle(-28, -14, 5)
        .stroke({ width: 2.2, color: accColors.primary })
        .circle(28, -14, 5)
        .stroke({ width: 2.2, color: accColors.primary });
    }
    accChest.circle(0, 12, 5).fill(accColors.secondary);
    accChest.circle(0, 12, 2.7).fill(accColors.primary);
  } else if (accessoryItem.style === 'oasis_compass_badge') {
    accChest.circle(-12, 16, 4.5).fill(accColors.primary);
    accChest.circle(-12, 16, 2.2).fill(accColors.secondary);
  }
  slots.get('accessory_chest')?.addChild(accChest);

  return {
    shadow,
    eyeL,
    eyeR,
    mouth: {
      root: mouthRoot,
      neutral: mouthNeutral,
      smile: mouthSmile,
      admire: mouthAdmire,
    },
    handR: {
      normal: handRNormal,
      inspectNails: handRInspect,
    },
  };
}
