export type CharacterId = 'tariq' | 'julian' | 'amara' | 'layla';
export type Gender = 'male' | 'female';

export type AnimationId =
  | 'idle_sway'
  | 'blink'
  | 'happy_smile'
  | 'jump_celebrate'
  | 'inspect_nails'
  | 'walk';

export type DressUpSlotCategory = 'headwear' | 'top' | 'bottom' | 'shoes' | 'accessory';

export interface BoneDefinition {
  name: string;
  parent: string | null;
  x: number;
  y: number;
  length: number;
  rotation: number;
  zIndex: number;
}

export interface SlotDefinition {
  slotName: string;
  boneName: string;
  zOrder: number;
  category:
    | 'shadow'
    | 'base_body'
    | 'face'
    | 'hair'
    | 'headwear'
    | 'top'
    | 'bottom'
    | 'shoes'
    | 'accessory';
  required: boolean;
  recommendedSize: string;
  pivotNote: string;
  artNotes: string;
}

export interface CharacterPalette {
  skin: number;
  skinShadow: number;
  hair: number;
  hairHighlight: number;
  iris: number;
  lip: number;
  brow: number;
  accent: number;
}

export interface SkinLoadout {
  headwear: string;
  top: string;
  bottom: string;
  shoes: string;
  accessory: string;
  tints: Partial<Record<DressUpSlotCategory, number | null>>;
}

export interface CharacterPreset {
  id: CharacterId;
  name: string;
  enName: string;
  gender: Gender;
  title: string;
  swatchHex: string;
  palette: CharacterPalette;
  defaultLoadout: SkinLoadout;
  hasBeard?: boolean;
  hasBeautyMark?: boolean;
  hasHijabBase?: boolean;
  hairStyle: 'tariq_wavy' | 'julian_curls' | 'amara_afro' | 'layla_covered';
}

export interface WardrobeItem {
  id: string;
  category: DressUpSlotCategory;
  label: string;
  slotAttachmentName: string;
  primaryColor: number;
  secondaryColor: number;
  trimColor: number;
  style:
    | 'none'
    | 'tariq_jacket'
    | 'julian_vest'
    | 'amara_long_vest'
    | 'layla_kaftan'
    | 'oasis_festival_cape'
    | 'tariq_cargo'
    | 'julian_slacks'
    | 'amara_leggings'
    | 'layla_skirt'
    | 'tariq_boots'
    | 'julian_boots'
    | 'amara_boots'
    | 'layla_slippers'
    | 'amara_headband'
    | 'layla_hijab'
    | 'explorer_hat'
    | 'starlight_crown'
    | 'gold_hoops_brooch'
    | 'woven_sash'
    | 'oasis_compass_badge';
}

export interface AnimationMetadata {
  id: AnimationId;
  label: string;
  englishLabel: string;
  applicabilityLabel: string;
  applicableGenders: Gender[];
  durationSec: number;
  loop: boolean;
  description: string;
  isOverlay?: boolean;
}

export const BONE_DEFINITIONS: BoneDefinition[] = [
  { name: 'root', parent: null, x: 0, y: 0, length: 24, rotation: 0, zIndex: 0 },
  { name: 'pelvis', parent: 'root', x: 0, y: -116, length: 26, rotation: 0, zIndex: 5 },
  { name: 'torso', parent: 'pelvis', x: 0, y: -10, length: 68, rotation: 0, zIndex: 12 },
  { name: 'sash_tail', parent: 'pelvis', x: 10, y: 4, length: 42, rotation: 8, zIndex: 14 },
  { name: 'neck', parent: 'torso', x: 0, y: -66, length: 16, rotation: 0, zIndex: 15 },
  { name: 'head', parent: 'neck', x: 0, y: -12, length: 58, rotation: 0, zIndex: 16 },
  { name: 'hair_back', parent: 'head', x: 0, y: -26, length: 30, rotation: 0, zIndex: 1 },
  { name: 'eye_l', parent: 'head', x: -12, y: -25, length: 10, rotation: 0, zIndex: 17 },
  { name: 'eye_r', parent: 'head', x: 12, y: -25, length: 10, rotation: 0, zIndex: 18 },
  { name: 'mouth', parent: 'head', x: 0, y: -9, length: 12, rotation: 0, zIndex: 19 },
  { name: 'hair_front', parent: 'head', x: 0, y: -38, length: 24, rotation: 0, zIndex: 20 },
  { name: 'arm_l_upper', parent: 'torso', x: -26, y: -56, length: 42, rotation: 8, zIndex: 23 },
  { name: 'arm_l_lower', parent: 'arm_l_upper', x: 0, y: 40, length: 38, rotation: -6, zIndex: 24 },
  { name: 'hand_l', parent: 'arm_l_lower', x: 0, y: 36, length: 18, rotation: 0, zIndex: 25 },
  { name: 'arm_r_upper', parent: 'torso', x: 26, y: -56, length: 42, rotation: -8, zIndex: 2 },
  { name: 'arm_r_lower', parent: 'arm_r_upper', x: 0, y: 40, length: 38, rotation: 6, zIndex: 3 },
  { name: 'hand_r', parent: 'arm_r_lower', x: 0, y: 36, length: 18, rotation: 0, zIndex: 4 },
  { name: 'leg_l_upper', parent: 'pelvis', x: -13, y: 2, length: 52, rotation: 2, zIndex: 8 },
  { name: 'leg_l_lower', parent: 'leg_l_upper', x: 0, y: 49, length: 48, rotation: -2, zIndex: 9 },
  { name: 'foot_l', parent: 'leg_l_lower', x: 0, y: 46, length: 20, rotation: 0, zIndex: 10 },
  { name: 'leg_r_upper', parent: 'pelvis', x: 13, y: 2, length: 52, rotation: -2, zIndex: 5 },
  { name: 'leg_r_lower', parent: 'leg_r_upper', x: 0, y: 49, length: 48, rotation: 2, zIndex: 6 },
  { name: 'foot_r', parent: 'leg_r_lower', x: 0, y: 46, length: 20, rotation: 0, zIndex: 7 },
];

export const SLOT_DEFINITIONS: SlotDefinition[] = [
  {
    slotName: 'ground_shadow',
    boneName: 'root',
    zOrder: 0,
    category: 'shadow',
    required: true,
    recommendedSize: '180 x 44 px',
    pivotNote: '锚点居中 (0.5, 0.5) 对齐地面原点',
    artNotes: '半透明柔和椭圆阴影，跳跃庆祝时随高度自动缩放',
  },
  {
    slotName: 'hair_back',
    boneName: 'hair_back',
    zOrder: 1,
    category: 'hair',
    required: false,
    recommendedSize: '180 x 200 px',
    pivotNote: '锚点在头顶中心下方，避免转头露白',
    artNotes: '后脑勺发丝或长袍后摆底片，置于躯干之后',
  },
  {
    slotName: 'arm_r_upper_sleeve',
    boneName: 'arm_r_upper',
    zOrder: 2,
    category: 'top',
    required: true,
    recommendedSize: '72 x 96 px',
    pivotNote: '旋转轴在肩关节中心 (0.5, 0.16)',
    artNotes: '右大臂（含外衣袖管），关节端需留 12px 圆角重叠',
  },
  {
    slotName: 'arm_r_lower_sleeve',
    boneName: 'arm_r_lower',
    zOrder: 3,
    category: 'top',
    required: true,
    recommendedSize: '72 x 92 px',
    pivotNote: '旋转轴在肘关节中心 (0.5, 0.15)',
    artNotes: '右小臂（灯笼袖/袖口单独拆层，防止弯折穿帮）',
  },
  {
    slotName: 'hand_r',
    boneName: 'hand_r',
    zOrder: 4,
    category: 'base_body',
    required: true,
    recommendedSize: '56 x 64 px',
    pivotNote: '旋转轴在腕关节 (0.5, 0.18)',
    artNotes: '右手掌需清晰绘制手指与指甲轮廓，支持女性「低头查看指甲」特写姿态',
  },
  {
    slotName: 'leg_r_upper',
    boneName: 'leg_r_upper',
    zOrder: 5,
    category: 'bottom',
    required: true,
    recommendedSize: '76 x 110 px',
    pivotNote: '旋转轴在髋关节 (0.5, 0.14)',
    artNotes: '右大腿裤管/打底裤/长裙右侧片',
  },
  {
    slotName: 'leg_r_lower',
    boneName: 'leg_r_lower',
    zOrder: 6,
    category: 'bottom',
    required: true,
    recommendedSize: '70 x 104 px',
    pivotNote: '旋转轴在膝关节 (0.5, 0.14)',
    artNotes: '右小腿裤管',
  },
  {
    slotName: 'shoes_r',
    boneName: 'foot_r',
    zOrder: 7,
    category: 'shoes',
    required: true,
    recommendedSize: '72 x 56 px',
    pivotNote: '旋转轴在脚踝 (0.45, 0.25)',
    artNotes: '右鞋靴附件，脚底贴合 root Y=0 基准线',
  },
  {
    slotName: 'leg_l_upper',
    boneName: 'leg_l_upper',
    zOrder: 8,
    category: 'bottom',
    required: true,
    recommendedSize: '76 x 110 px',
    pivotNote: '旋转轴在髋关节 (0.5, 0.14)',
    artNotes: '左大腿裤管/长裙左侧片',
  },
  {
    slotName: 'leg_l_lower',
    boneName: 'leg_l_lower',
    zOrder: 9,
    category: 'bottom',
    required: true,
    recommendedSize: '70 x 104 px',
    pivotNote: '旋转轴在膝关节 (0.5, 0.14)',
    artNotes: '左小腿裤管',
  },
  {
    slotName: 'shoes_l',
    boneName: 'foot_l',
    zOrder: 10,
    category: 'shoes',
    required: true,
    recommendedSize: '72 x 56 px',
    pivotNote: '旋转轴在脚踝 (0.45, 0.25)',
    artNotes: '左鞋靴附件',
  },
  {
    slotName: 'bottom_skirt_drape',
    boneName: 'pelvis',
    zOrder: 11,
    category: 'bottom',
    required: false,
    recommendedSize: '150 x 170 px',
    pivotNote: '锚点在腰臀中心 (0.5, 0.08)',
    artNotes: '长裙/开襟长马甲下摆遮挡片，可覆盖双腿上段',
  },
  {
    slotName: 'torso_inner',
    boneName: 'torso',
    zOrder: 12,
    category: 'base_body',
    required: true,
    recommendedSize: '110 x 140 px',
    pivotNote: '锚点在腰部连接处 (0.5, 0.88)',
    artNotes: '基础躯干与内搭衬衣/长裙上身',
  },
  {
    slotName: 'top_outerwear',
    boneName: 'torso',
    zOrder: 13,
    category: 'top',
    required: true,
    recommendedSize: '132 x 164 px',
    pivotNote: '锚点与 torso_inner 完全一致',
    artNotes: '可替换外衣（酒红夹克、青碧刺绣马甲、陶土长马甲、象牙长袍）',
  },
  {
    slotName: 'accessory_waist',
    boneName: 'sash_tail',
    zOrder: 14,
    category: 'accessory',
    required: false,
    recommendedSize: '110 x 110 px',
    pivotNote: '锚点在腰带打结处 (0.35, 0.15)',
    artNotes: '腰带流苏、探险指南针挂件或星海徽章，随身体晃动产生次级摆动',
  },
  {
    slotName: 'neck_base',
    boneName: 'neck',
    zOrder: 15,
    category: 'base_body',
    required: true,
    recommendedSize: '56 x 56 px',
    pivotNote: '锚点在锁骨中心 (0.5, 0.78)',
    artNotes: '颈部素体，向上延伸至下颌内部以防止仰头露缝',
  },
  {
    slotName: 'head_base',
    boneName: 'head',
    zOrder: 16,
    category: 'base_body',
    required: true,
    recommendedSize: '136 x 154 px',
    pivotNote: '旋转轴在枕骨/颈部交界 (0.5, 0.82)',
    artNotes: '无五官、无头发的干净素头（含耳朵与肤色立体阴影）',
  },
  {
    slotName: 'face_eye_l',
    boneName: 'eye_l',
    zOrder: 17,
    category: 'face',
    required: true,
    recommendedSize: '42 x 36 px',
    pivotNote: '锚点在左眼瞳孔中心 (0.5, 0.5)',
    artNotes: '含眼白、虹膜与闭眼眼睑状态，支持自然眨眼动画',
  },
  {
    slotName: 'face_eye_r',
    boneName: 'eye_r',
    zOrder: 18,
    category: 'face',
    required: true,
    recommendedSize: '42 x 36 px',
    pivotNote: '锚点在右眼瞳孔中心 (0.5, 0.5)',
    artNotes: '含眼白、虹膜与闭眼眼睑状态，支持自然眨眼动画',
  },
  {
    slotName: 'face_mouth',
    boneName: 'mouth',
    zOrder: 19,
    category: 'face',
    required: true,
    recommendedSize: '54 x 36 px',
    pivotNote: '锚点在唇线中心 (0.5, 0.5)',
    artNotes: '含 3 套表情附件：neutral(微笑待机)、happy_smile(露齿大笑)、admire(浅笑)',
  },
  {
    slotName: 'hair_front',
    boneName: 'hair_front',
    zOrder: 20,
    category: 'hair',
    required: false,
    recommendedSize: '150 x 140 px',
    pivotNote: '锚点在头顶中心 (0.5, 0.55)',
    artNotes: '前刘海/卷发鬓角与男士络腮胡',
  },
  {
    slotName: 'headwear',
    boneName: 'head',
    zOrder: 21,
    category: 'headwear',
    required: false,
    recommendedSize: '180 x 186 px',
    pivotNote: '锚点与 head_base 对齐，覆盖头顶/帽檐/头巾',
    artNotes: '可换装插槽：探险帽、钴蓝头巾、陶土发带、星海王冠或隐藏',
  },
  {
    slotName: 'accessory_chest',
    boneName: 'head',
    zOrder: 22,
    category: 'accessory',
    required: false,
    recommendedSize: '140 x 140 px',
    pivotNote: '锚点与 head/neck 对齐',
    artNotes: '金色耳环、琥珀胸针等精致配饰',
  },
  {
    slotName: 'arm_l_upper_sleeve',
    boneName: 'arm_l_upper',
    zOrder: 23,
    category: 'top',
    required: true,
    recommendedSize: '72 x 96 px',
    pivotNote: '旋转轴在左肩关节中心 (0.5, 0.16)',
    artNotes: '左大臂及袖管',
  },
  {
    slotName: 'arm_l_lower_sleeve',
    boneName: 'arm_l_lower',
    zOrder: 24,
    category: 'top',
    required: true,
    recommendedSize: '72 x 92 px',
    pivotNote: '旋转轴在左肘关节中心 (0.5, 0.15)',
    artNotes: '左小臂及灯笼袖/袖口',
  },
  {
    slotName: 'hand_l',
    boneName: 'hand_l',
    zOrder: 25,
    category: 'base_body',
    required: true,
    recommendedSize: '56 x 64 px',
    pivotNote: '旋转轴在左腕关节 (0.5, 0.18)',
    artNotes: '左手掌基础素体',
  },
];

export const WARDROBE_CATALOG: WardrobeItem[] = [
  // Headwear
  {
    id: 'hw_none',
    category: 'headwear',
    label: '原生发型',
    slotAttachmentName: 'none',
    primaryColor: 0x000000,
    secondaryColor: 0x000000,
    trimColor: 0x000000,
    style: 'none',
  },
  {
    id: 'hw_amara_headband',
    category: 'headwear',
    label: '陶土织纹发带',
    slotAttachmentName: 'headwear/amara_headband',
    primaryColor: 0xc96d42,
    secondaryColor: 0xf1d3b3,
    trimColor: 0x8f4022,
    style: 'amara_headband',
  },
  {
    id: 'hw_layla_hijab',
    category: 'headwear',
    label: '钴蓝垂褶头巾',
    slotAttachmentName: 'headwear/layla_hijab',
    primaryColor: 0x26408b,
    secondaryColor: 0x1a2d66,
    trimColor: 0xc57327,
    style: 'layla_hijab',
  },
  {
    id: 'hw_explorer_hat',
    category: 'headwear',
    label: '绿洲探险帽',
    slotAttachmentName: 'headwear/explorer_hat',
    primaryColor: 0xb98a55,
    secondaryColor: 0x80562d,
    trimColor: 0x2a6966,
    style: 'explorer_hat',
  },
  {
    id: 'hw_starlight_crown',
    category: 'headwear',
    label: '星海金冠发箍',
    slotAttachmentName: 'headwear/starlight_crown',
    primaryColor: 0xd9ad56,
    secondaryColor: 0xfff2cc,
    trimColor: 0x2e7573,
    style: 'starlight_crown',
  },

  // Tops
  {
    id: 'top_tariq_jacket',
    category: 'top',
    label: '酒红机能夹克',
    slotAttachmentName: 'top/tariq_jacket',
    primaryColor: 0x6d3248,
    secondaryColor: 0xf0e4d2,
    trimColor: 0xd4a45a,
    style: 'tariq_jacket',
  },
  {
    id: 'top_julian_vest',
    category: 'top',
    label: '青碧刺绣马甲',
    slotAttachmentName: 'top/julian_vest',
    primaryColor: 0x2e6b6b,
    secondaryColor: 0xf4ead8,
    trimColor: 0xd1a85e,
    style: 'julian_vest',
  },
  {
    id: 'top_amara_vest',
    category: 'top',
    label: '陶土长款马甲',
    slotAttachmentName: 'top/amara_vest',
    primaryColor: 0xc15f35,
    secondaryColor: 0x3b324a,
    trimColor: 0xf0d6b8,
    style: 'amara_long_vest',
  },
  {
    id: 'top_layla_kaftan',
    category: 'top',
    label: '象牙蓝纹长袍',
    slotAttachmentName: 'top/layla_kaftan',
    primaryColor: 0xf1e6d6,
    secondaryColor: 0x7b8ec2,
    trimColor: 0x5571a8,
    style: 'layla_kaftan',
  },
  {
    id: 'top_oasis_cape',
    category: 'top',
    label: '星海庆典短袍',
    slotAttachmentName: 'top/oasis_cape',
    primaryColor: 0x1f525c,
    secondaryColor: 0xf6ebd8,
    trimColor: 0xdfb15b,
    style: 'oasis_festival_cape',
  },

  // Bottoms
  {
    id: 'bot_tariq_cargo',
    category: 'bottom',
    label: '炭灰工装长裤',
    slotAttachmentName: 'bottom/tariq_cargo',
    primaryColor: 0x4c4348,
    secondaryColor: 0x393236,
    trimColor: 0x6c6066,
    style: 'tariq_cargo',
  },
  {
    id: 'bot_julian_slacks',
    category: 'bottom',
    label: '岩灰修身西裤',
    slotAttachmentName: 'bottom/julian_slacks',
    primaryColor: 0x5b5d66,
    secondaryColor: 0x45474f,
    trimColor: 0x7d808c,
    style: 'julian_slacks',
  },
  {
    id: 'bot_amara_leggings',
    category: 'bottom',
    label: '深紫束腿长裤',
    slotAttachmentName: 'bottom/amara_leggings',
    primaryColor: 0x383047,
    secondaryColor: 0x2a2336,
    trimColor: 0xc15f35,
    style: 'amara_leggings',
  },
  {
    id: 'bot_layla_skirt',
    category: 'bottom',
    label: '矢车菊百褶长裙',
    slotAttachmentName: 'bottom/layla_skirt',
    primaryColor: 0x7b8ec2,
    secondaryColor: 0x596d9f,
    trimColor: 0xf1e6d6,
    style: 'layla_skirt',
  },

  // Shoes
  {
    id: 'shoe_tariq_boots',
    category: 'shoes',
    label: '焦糖系带皮靴',
    slotAttachmentName: 'shoes/tariq_boots',
    primaryColor: 0x734227,
    secondaryColor: 0x4d2a17,
    trimColor: 0xc99c6b,
    style: 'tariq_boots',
  },
  {
    id: 'shoe_julian_boots',
    category: 'shoes',
    label: '青碧高帮短靴',
    slotAttachmentName: 'shoes/julian_boots',
    primaryColor: 0x376767,
    secondaryColor: 0x244747,
    trimColor: 0xd1a85e,
    style: 'julian_boots',
  },
  {
    id: 'shoe_amara_boots',
    category: 'shoes',
    label: '沙色翻领软靴',
    slotAttachmentName: 'shoes/amara_boots',
    primaryColor: 0xd19d6a,
    secondaryColor: 0xa67445,
    trimColor: 0xe6be93,
    style: 'amara_boots',
  },
  {
    id: 'shoe_layla_slippers',
    category: 'shoes',
    label: '驼色平底软鞋',
    slotAttachmentName: 'shoes/layla_slippers',
    primaryColor: 0xba8b60,
    secondaryColor: 0x8f6640,
    trimColor: 0xf1e6d6,
    style: 'layla_slippers',
  },

  // Accessories
  {
    id: 'acc_none',
    category: 'accessory',
    label: '无配饰',
    slotAttachmentName: 'none',
    primaryColor: 0x000000,
    secondaryColor: 0x000000,
    trimColor: 0x000000,
    style: 'none',
  },
  {
    id: 'acc_woven_sash',
    category: 'accessory',
    label: '流苏编织腰带',
    slotAttachmentName: 'accessory/woven_sash',
    primaryColor: 0x3a7370,
    secondaryColor: 0xd49d5e,
    trimColor: 0xf2dfc2,
    style: 'woven_sash',
  },
  {
    id: 'acc_gold_hoops_brooch',
    category: 'accessory',
    label: '鎏金耳环与胸针',
    slotAttachmentName: 'accessory/gold_hoops_brooch',
    primaryColor: 0xe0ad4e,
    secondaryColor: 0xb85d19,
    trimColor: 0xfff0c2,
    style: 'gold_hoops_brooch',
  },
  {
    id: 'acc_compass_badge',
    category: 'accessory',
    label: '星海罗盘挂饰',
    slotAttachmentName: 'accessory/compass_badge',
    primaryColor: 0xc89b4f,
    secondaryColor: 0x246664,
    trimColor: 0xf7eedb,
    style: 'oasis_compass_badge',
  },
];

export const DRESSUP_SWATCHES: Array<{ name: string; hex: number | null }> = [
  { name: '原画默认', hex: null },
  { name: '星海青', hex: 0x266a69 },
  { name: '陶土橙', hex: 0xc35f36 },
  { name: '酒红莓', hex: 0x733249 },
  { name: '深海蓝', hex: 0x2b498c },
  { name: '金沙棕', hex: 0xb98548 },
];

export const CHARACTER_PRESETS: CharacterPreset[] = [
  {
    id: 'tariq',
    name: '塔里克',
    enName: 'Tariq',
    gender: 'male',
    title: '酒红夹克 · 络腮胡旅人',
    swatchHex: '#6D3248',
    hairStyle: 'tariq_wavy',
    hasBeard: true,
    palette: {
      skin: 0xc88a65,
      skinShadow: 0xa76b48,
      hair: 0x262022,
      hairHighlight: 0x453b3e,
      iris: 0x6e3e22,
      lip: 0x9c5a44,
      brow: 0x1e191a,
      accent: 0xd4a45a,
    },
    defaultLoadout: {
      headwear: 'hw_none',
      top: 'top_tariq_jacket',
      bottom: 'bot_tariq_cargo',
      shoes: 'shoe_tariq_boots',
      accessory: 'acc_none',
      tints: {},
    },
  },
  {
    id: 'julian',
    name: '尤里安',
    enName: 'Julian',
    gender: 'male',
    title: '青碧刺绣马甲 · 绿洲学者',
    swatchHex: '#2E6B6B',
    hairStyle: 'julian_curls',
    palette: {
      skin: 0xe5af8a,
      skinShadow: 0xc68b66,
      hair: 0x5d3a28,
      hairHighlight: 0x7c513b,
      iris: 0x6a422b,
      lip: 0xb8745b,
      brow: 0x4b2e20,
      accent: 0xc9a462,
    },
    defaultLoadout: {
      headwear: 'hw_none',
      top: 'top_julian_vest',
      bottom: 'bot_julian_slacks',
      shoes: 'shoe_julian_boots',
      accessory: 'acc_woven_sash',
      tints: {},
    },
  },
  {
    id: 'amara',
    name: '阿玛拉',
    enName: 'Amara',
    gender: 'female',
    title: '陶土长马甲 · 卷发女匠人',
    swatchHex: '#C15F35',
    hairStyle: 'amara_afro',
    palette: {
      skin: 0x6e3e27,
      skinShadow: 0x522b19,
      hair: 0x1f1817,
      hairHighlight: 0x3b2f2d,
      iris: 0x3d2014,
      lip: 0x5c2b22,
      brow: 0x1a1312,
      accent: 0xe0ad4e,
    },
    defaultLoadout: {
      headwear: 'hw_amara_headband',
      top: 'top_amara_vest',
      bottom: 'bot_amara_leggings',
      shoes: 'shoe_amara_boots',
      accessory: 'acc_gold_hoops_brooch',
      tints: {},
    },
  },
  {
    id: 'layla',
    name: '莱拉',
    enName: 'Layla',
    gender: 'female',
    title: '钴蓝头巾长袍 · 星海吟游者',
    swatchHex: '#26408B',
    hairStyle: 'layla_covered',
    hasBeautyMark: true,
    hasHijabBase: true,
    palette: {
      skin: 0xdda885,
      skinShadow: 0xbc8462,
      hair: 0x262022,
      hairHighlight: 0x3d3437,
      iris: 0x3b2518,
      lip: 0xab5e50,
      brow: 0x281e1c,
      accent: 0xb85d19,
    },
    defaultLoadout: {
      headwear: 'hw_layla_hijab',
      top: 'top_layla_kaftan',
      bottom: 'bot_layla_skirt',
      shoes: 'shoe_layla_slippers',
      accessory: 'acc_gold_hoops_brooch',
      tints: {},
    },
  },
];

export const ANIMATION_CATALOG: AnimationMetadata[] = [
  {
    id: 'idle_sway',
    label: '站立身体晃动',
    englishLabel: 'Idle Sway',
    applicabilityLabel: '4 人通用',
    applicableGenders: ['male', 'female'],
    durationSec: 2.6,
    loop: true,
    description: '自然呼吸胸腔起伏、重心左右轻晃、手臂与腰带柔和垂摆',
  },
  {
    id: 'blink',
    label: '自然眨眼',
    englishLabel: 'Natural Blink',
    applicabilityLabel: '4 人通用',
    applicableGenders: ['male', 'female'],
    durationSec: 0.34,
    loop: false,
    isOverlay: true,
    description: '独立眼睑叠加轨道，可随时手动触发或周期性自动眨眼',
  },
  {
    id: 'happy_smile',
    label: '高兴、微笑',
    englishLabel: 'Happy Smile',
    applicabilityLabel: '4 人通用',
    applicableGenders: ['male', 'female'],
    durationSec: 1.8,
    loop: false,
    description: '切换露齿笑脸附件、挑眉微红晕，配合愉悦点头与胸前挥手动作',
  },
  {
    id: 'jump_celebrate',
    label: '跳跃庆祝',
    englishLabel: 'Jump Celebrate',
    applicabilityLabel: '4 人通用',
    applicableGenders: ['male', 'female'],
    durationSec: 1.35,
    loop: false,
    description: '蓄力下蹲 -> 腾空高举双臂欢呼 -> 地面阴影缩放与弹性落地缓冲',
  },
  {
    id: 'inspect_nails',
    label: '低头查看指甲',
    englishLabel: 'Inspect Nails',
    applicabilityLabel: '2 位女性',
    applicableGenders: ['female'],
    durationSec: 2.4,
    loop: false,
    description: '仅限女性角色（阿玛拉、莱拉）：抬起右手、轻转腕部并低头端详指尖',
  },
];

export function getCharacterPreset(id: CharacterId): CharacterPreset {
  return CHARACTER_PRESETS.find((c) => c.id === id) ?? CHARACTER_PRESETS[0];
}

export function getWardrobeItem(id: string): WardrobeItem | undefined {
  return WARDROBE_CATALOG.find((item) => item.id === id);
}

export function buildSkeletonJsonExport(characterId: CharacterId, loadout: SkinLoadout) {
  const character = getCharacterPreset(characterId);
  const skinAttachments: Record<string, Record<string, { name: string; tint?: string }>> = {};

  const slotToCategory: Array<{ slot: string; cat: DressUpSlotCategory }> = [
    { slot: 'headwear', cat: 'headwear' },
    { slot: 'top_outerwear', cat: 'top' },
    { slot: 'arm_l_upper_sleeve', cat: 'top' },
    { slot: 'arm_l_lower_sleeve', cat: 'top' },
    { slot: 'arm_r_upper_sleeve', cat: 'top' },
    { slot: 'arm_r_lower_sleeve', cat: 'top' },
    { slot: 'leg_l_upper', cat: 'bottom' },
    { slot: 'leg_l_lower', cat: 'bottom' },
    { slot: 'leg_r_upper', cat: 'bottom' },
    { slot: 'leg_r_lower', cat: 'bottom' },
    { slot: 'bottom_skirt_drape', cat: 'bottom' },
    { slot: 'shoes_l', cat: 'shoes' },
    { slot: 'shoes_r', cat: 'shoes' },
    { slot: 'accessory_waist', cat: 'accessory' },
    { slot: 'accessory_chest', cat: 'accessory' },
  ];

  for (const mapping of slotToCategory) {
    const item = getWardrobeItem(loadout[mapping.cat]);
    if (item && item.slotAttachmentName !== 'none') {
      const tint = loadout.tints[mapping.cat];
      skinAttachments[mapping.slot] = {
        [item.slotAttachmentName]: {
          name: item.slotAttachmentName,
          ...(tint ? { tint: `#${tint.toString(16).padStart(6, '0').toUpperCase()}` } : {}),
        },
      };
    }
  }

  return {
    skeleton: {
      spine: '4.1-oasis-compatible',
      characterId: character.id,
      characterName: character.name,
      gender: character.gender,
      width: 240,
      height: 320,
      fps: 60,
    },
    bones: BONE_DEFINITIONS.map((b) => ({
      name: b.name,
      ...(b.parent ? { parent: b.parent } : {}),
      x: b.x,
      y: b.y,
      length: b.length,
      rotation: b.rotation,
    })),
    slots: SLOT_DEFINITIONS.map((s) => ({
      name: s.slotName,
      bone: s.boneName,
      attachment: `${character.id}/${s.slotName}`,
    })),
    skins: [
      {
        name: `custom_${character.id}`,
        attachments: skinAttachments,
      },
    ],
    animations: Object.fromEntries(
      [...ANIMATION_CATALOG, { id: 'walk', durationSec: 0.72, loop: true }].map((anim) => [
        anim.id,
        {
          duration: anim.durationSec,
          loop: anim.loop,
          tracks: anim.id === 'blink' ? ['eyelid_l', 'eyelid_r'] : ['pelvis', 'torso', 'head', 'arms', 'legs'],
        },
      ])
    ),
  };
}
