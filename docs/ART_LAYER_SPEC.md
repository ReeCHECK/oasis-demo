# Oasis · 星海绿洲群岛 美术切图图层规范文档

> 本规范由 `oasisSkeletonSpec.ts` 中的骨骼与插槽定义自动反向生成，确保 PSD 图层命名、锚点基准、画布尺寸与前端 PixiJS / Spine 运行时 **100% 严格对齐**。

---

## 1. 画布与通用制图标准

- **基准角色画布尺寸**：`1024 x 1280 px`（72 DPI，sRGB 色彩空间，透明背景），对应运行时 2x 缩放。
- **角色站立基准原点（`root`）**：画布水平居中 `x = 512 px`，脚底落地线 `y = 1160 px`（留 120 px 下边距容纳 `ground_shadow` 与跳跃缓冲）。
- **关节圆角重叠法则**：所有父子旋转关节（肩、肘、髋、膝、腕、颈）在拆分图层时，子图层末端需向父图层内侧延伸 **12–16 px 圆角重叠区**，严禁平齐一刀切，防止动画旋转时出现缝隙露底。
- **PSD 图层命名规则**：
  - 公共素体或基础组件直接命名为：`#slot_<slotName>`（例如 `#slot_head_base`、`#slot_hand_r`）
  - 皮肤/换装变体放在皮肤分组 `[skin:<characterId_or_outfitId>]` 下，图层名同样以 `#slot_<slotName>` 开头（例如 `[skin:tariq]/#slot_top_outerwear`）。
  - 同一插槽若包含多状态附件（如 `face_mouth`、`hand_r`），使用后缀区分：`#slot_face_mouth__neutral`、`#slot_face_mouth__happy_smile`、`#slot_hand_r__inspect_nails`。

---

## 2. 4 位绿洲角色资产索引

| 角色 ID | 名称 | 性别 | 造型定位 | 动作覆盖范围 |
| :--- | :--- | :--- | :--- | :--- |
| `tariq` | 塔里克 (Tariq) | 男 | 酒红夹克 · 络腮胡旅人 | 4 项通用动作 |
| `julian` | 尤里安 (Julian) | 男 | 青碧刺绣马甲 · 绿洲学者 | 4 项通用动作 |
| `amara` | 阿玛拉 (Amara) | 女 | 陶土长马甲 · 卷发女匠人 | 全部 5 项（含低头查看指甲） |
| `layla` | 莱拉 (Layla) | 女 | 钴蓝头巾长袍 · 星海吟游者 | 全部 5 项（含低头查看指甲） |

---

## 3. 动作清单与美术拆件要求

| 动画 ID | 中文动作 | 适用角色 | 时长 | 模式 | 美术拆件与关键帧要点 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `idle_sway` | 站立身体晃动 | 4 人通用 | 2.6s | 循环 | 自然呼吸胸腔起伏、重心左右轻晃、手臂与腰带柔和垂摆 |
| `blink` | 自然眨眼 | 4 人通用 | 0.34s | 单次 | 独立眼睑叠加轨道，可随时手动触发或周期性自动眨眼 |
| `happy_smile` | 高兴、微笑 | 4 人通用 | 1.8s | 单次 | 切换露齿笑脸附件、挑眉微红晕，配合愉悦点头与胸前挥手动作 |
| `jump_celebrate` | 跳跃庆祝 | 4 人通用 | 1.35s | 单次 | 蓄力下蹲 -> 腾空高举双臂欢呼 -> 地面阴影缩放与弹性落地缓冲 |
| `inspect_nails` | 低头查看指甲 | 2 位女性 | 2.4s | 单次 | 仅限女性角色（阿玛拉、莱拉）：抬起右手、轻转腕部并低头端详指尖 |

> **特别提醒（「低头查看指甲」）**：2 位女性角色（`amara`、`layla`）的 `#slot_hand_r__inspect_nails` 需单独绘制五指舒展、指甲边缘高光清晰的右手掌切片，锚点位于腕关节中心。

---

## 4. 全量插槽（Slot）与层级表（共 26 个插槽 / 23 根骨骼）

| Z-Order | 插槽名 (`slotName`) | 绑定骨骼 (`boneName`) | 分类 | 必选 | 建议切图尺寸 (@1x) | 锚点说明 | 美术制作说明 |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- | :--- |
| 0 | `ground_shadow` | `root` | shadow | 必选 | 180 x 44 px | 锚点居中 (0.5, 0.5) 对齐地面原点 | 半透明柔和椭圆阴影，跳跃庆祝时随高度自动缩放 |
| 1 | `hair_back` | `hair_back` | hair | 可选 | 180 x 200 px | 锚点在头顶中心下方，避免转头露白 | 后脑勺发丝或长袍后摆底片，置于躯干之后 |
| 2 | `arm_r_upper_sleeve` | `arm_r_upper` | top | 必选 | 72 x 96 px | 旋转轴在肩关节中心 (0.5, 0.16) | 右大臂（含外衣袖管），关节端需留 12px 圆角重叠 |
| 3 | `arm_r_lower_sleeve` | `arm_r_lower` | top | 必选 | 72 x 92 px | 旋转轴在肘关节中心 (0.5, 0.15) | 右小臂（灯笼袖/袖口单独拆层，防止弯折穿帮） |
| 4 | `hand_r` | `hand_r` | base_body | 必选 | 56 x 64 px | 旋转轴在腕关节 (0.5, 0.18) | 右手掌需清晰绘制手指与指甲轮廓，支持女性「低头查看指甲」特写姿态 |
| 5 | `leg_r_upper` | `leg_r_upper` | bottom | 必选 | 76 x 110 px | 旋转轴在髋关节 (0.5, 0.14) | 右大腿裤管/打底裤/长裙右侧片 |
| 6 | `leg_r_lower` | `leg_r_lower` | bottom | 必选 | 70 x 104 px | 旋转轴在膝关节 (0.5, 0.14) | 右小腿裤管 |
| 7 | `shoes_r` | `foot_r` | shoes | 必选 | 72 x 56 px | 旋转轴在脚踝 (0.45, 0.25) | 右鞋靴附件，脚底贴合 root Y=0 基准线 |
| 8 | `leg_l_upper` | `leg_l_upper` | bottom | 必选 | 76 x 110 px | 旋转轴在髋关节 (0.5, 0.14) | 左大腿裤管/长裙左侧片 |
| 9 | `leg_l_lower` | `leg_l_lower` | bottom | 必选 | 70 x 104 px | 旋转轴在膝关节 (0.5, 0.14) | 左小腿裤管 |
| 10 | `shoes_l` | `foot_l` | shoes | 必选 | 72 x 56 px | 旋转轴在脚踝 (0.45, 0.25) | 左鞋靴附件 |
| 11 | `bottom_skirt_drape` | `pelvis` | bottom | 可选 | 150 x 170 px | 锚点在腰臀中心 (0.5, 0.08) | 长裙/开襟长马甲下摆遮挡片，可覆盖双腿上段 |
| 12 | `torso_inner` | `torso` | base_body | 必选 | 110 x 140 px | 锚点在腰部连接处 (0.5, 0.88) | 基础躯干与内搭衬衣/长裙上身 |
| 13 | `top_outerwear` | `torso` | top | 必选 | 132 x 164 px | 锚点与 torso_inner 完全一致 | 可替换外衣（酒红夹克、青碧刺绣马甲、陶土长马甲、象牙长袍） |
| 14 | `accessory_waist` | `sash_tail` | accessory | 可选 | 110 x 110 px | 锚点在腰带打结处 (0.35, 0.15) | 腰带流苏、探险指南针挂件或星海徽章，随身体晃动产生次级摆动 |
| 15 | `neck_base` | `neck` | base_body | 必选 | 56 x 56 px | 锚点在锁骨中心 (0.5, 0.78) | 颈部素体，向上延伸至下颌内部以防止仰头露缝 |
| 16 | `head_base` | `head` | base_body | 必选 | 136 x 154 px | 旋转轴在枕骨/颈部交界 (0.5, 0.82) | 无五官、无头发的干净素头（含耳朵与肤色立体阴影） |
| 17 | `face_eye_l` | `eye_l` | face | 必选 | 42 x 36 px | 锚点在左眼瞳孔中心 (0.5, 0.5) | 含眼白、虹膜与闭眼眼睑状态，支持自然眨眼动画 |
| 18 | `face_eye_r` | `eye_r` | face | 必选 | 42 x 36 px | 锚点在右眼瞳孔中心 (0.5, 0.5) | 含眼白、虹膜与闭眼眼睑状态，支持自然眨眼动画 |
| 19 | `face_mouth` | `mouth` | face | 必选 | 54 x 36 px | 锚点在唇线中心 (0.5, 0.5) | 含 3 套表情附件：neutral(微笑待机)、happy_smile(露齿大笑)、admire(浅笑) |
| 20 | `hair_front` | `hair_front` | hair | 可选 | 150 x 140 px | 锚点在头顶中心 (0.5, 0.55) | 前刘海/卷发鬓角与男士络腮胡 |
| 21 | `headwear` | `head` | headwear | 可选 | 180 x 186 px | 锚点与 head_base 对齐，覆盖头顶/帽檐/头巾 | 可换装插槽：探险帽、钴蓝头巾、陶土发带、星海王冠或隐藏 |
| 22 | `accessory_chest` | `head` | accessory | 可选 | 140 x 140 px | 锚点与 head/neck 对齐 | 金色耳环、琥珀胸针等精致配饰 |
| 23 | `arm_l_upper_sleeve` | `arm_l_upper` | top | 必选 | 72 x 96 px | 旋转轴在左肩关节中心 (0.5, 0.16) | 左大臂及袖管 |
| 24 | `arm_l_lower_sleeve` | `arm_l_lower` | top | 必选 | 72 x 92 px | 旋转轴在左肘关节中心 (0.5, 0.15) | 左小臂及灯笼袖/袖口 |
| 25 | `hand_l` | `hand_l` | base_body | 必选 | 56 x 64 px | 旋转轴在左腕关节 (0.5, 0.18) | 左手掌基础素体 |

---

## 5. 交付检查清单（Designer Pre-flight）

1. 关闭所有参考线与背景纯色层，仅保留透明通道。
2. 确认所有可换装外衣（`top_outerwear`、`headwear`、`bottom_skirt_drape`）均以 **同一角色素体比例** 对齐，确保跨角色混搭穿戴时不错位。
3. 运行 Photoshop 脚本 `scripts/photoshop/ExportOasisSpineLayers.jsx`，一键导出带锚点坐标的 `png` 切片目录及 `oasis_spine_import.json`。
