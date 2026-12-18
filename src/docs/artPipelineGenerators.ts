import {
  ANIMATION_CATALOG,
  BONE_DEFINITIONS,
  CHARACTER_PRESETS,
  SLOT_DEFINITIONS,
} from '../rig/oasisSkeletonSpec';

export function generateArtLayerSpecMarkdown(): string {
  const slotRows = SLOT_DEFINITIONS.map(
    (s) =>
      `| ${s.zOrder} | \`${s.slotName}\` | \`${s.boneName}\` | ${s.category} | ${s.required ? '必选' : '可选'} | ${s.recommendedSize} | ${s.pivotNote} | ${s.artNotes} |`
  ).join('\n');

  const charRows = CHARACTER_PRESETS.map(
    (c) =>
      `| \`${c.id}\` | ${c.name} (${c.enName}) | ${c.gender === 'female' ? '女' : '男'} | ${c.title} | ${c.gender === 'female' ? '全部 5 项（含低头查看指甲）' : '4 项通用动作'} |`
  ).join('\n');

  const animRows = ANIMATION_CATALOG.map(
    (a) =>
      `| \`${a.id}\` | ${a.label} | ${a.applicabilityLabel} | ${a.durationSec}s | ${a.loop ? '循环' : '单次'} | ${a.description} |`
  ).join('\n');

  return `# Oasis · 星海绿洲群岛 美术切图图层规范文档

> 本规范由 \`oasisSkeletonSpec.ts\` 中的骨骼与插槽定义自动反向生成，确保 PSD 图层命名、锚点基准、画布尺寸与前端 PixiJS / Spine 运行时 **100% 严格对齐**。

---

## 1. 画布与通用制图标准

- **基准角色画布尺寸**：\`1024 x 1280 px\`（72 DPI，sRGB 色彩空间，透明背景），对应运行时 2x 缩放。
- **角色站立基准原点（\`root\`）**：画布水平居中 \`x = 512 px\`，脚底落地线 \`y = 1160 px\`（留 120 px 下边距容纳 \`ground_shadow\` 与跳跃缓冲）。
- **关节圆角重叠法则**：所有父子旋转关节（肩、肘、髋、膝、腕、颈）在拆分图层时，子图层末端需向父图层内侧延伸 **12–16 px 圆角重叠区**，严禁平齐一刀切，防止动画旋转时出现缝隙露底。
- **PSD 图层命名规则**：
  - 公共素体或基础组件直接命名为：\`#slot_<slotName>\`（例如 \`#slot_head_base\`、\`#slot_hand_r\`）
  - 皮肤/换装变体放在皮肤分组 \`[skin:<characterId_or_outfitId>]\` 下，图层名同样以 \`#slot_<slotName>\` 开头（例如 \`[skin:tariq]/#slot_top_outerwear\`）。
  - 同一插槽若包含多状态附件（如 \`face_mouth\`、\`hand_r\`），使用后缀区分：\`#slot_face_mouth__neutral\`、\`#slot_face_mouth__happy_smile\`、\`#slot_hand_r__inspect_nails\`。

---

## 2. 4 位绿洲角色资产索引

| 角色 ID | 名称 | 性别 | 造型定位 | 动作覆盖范围 |
| :--- | :--- | :--- | :--- | :--- |
${charRows}

---

## 3. 动作清单与美术拆件要求

| 动画 ID | 中文动作 | 适用角色 | 时长 | 模式 | 美术拆件与关键帧要点 |
| :--- | :--- | :--- | :--- | :--- | :--- |
${animRows}

> **特别提醒（「低头查看指甲」）**：2 位女性角色（\`amara\`、\`layla\`）的 \`#slot_hand_r__inspect_nails\` 需单独绘制五指舒展、指甲边缘高光清晰的右手掌切片，锚点位于腕关节中心。

---

## 4. 全量插槽（Slot）与层级表（共 ${SLOT_DEFINITIONS.length} 个插槽 / ${BONE_DEFINITIONS.length} 根骨骼）

| Z-Order | 插槽名 (\`slotName\`) | 绑定骨骼 (\`boneName\`) | 分类 | 必选 | 建议切图尺寸 (@1x) | 锚点说明 | 美术制作说明 |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- | :--- |
${slotRows}

---

## 5. 交付检查清单（Designer Pre-flight）

1. 关闭所有参考线与背景纯色层，仅保留透明通道。
2. 确认所有可换装外衣（\`top_outerwear\`、\`headwear\`、\`bottom_skirt_drape\`）均以 **同一角色素体比例** 对齐，确保跨角色混搭穿戴时不错位。
3. 运行 Photoshop 脚本 \`scripts/photoshop/ExportOasisSpineLayers.jsx\`，一键导出带锚点坐标的 \`png\` 切片目录及 \`oasis_spine_import.json\`。
`;
}

export function generatePhotoshopExportScript(): string {
  const slotList = SLOT_DEFINITIONS.map((s) => `'${s.slotName}'`).join(',\n  ');
  const boneMapLines = SLOT_DEFINITIONS.map(
    (s) => `  '${s.slotName}': '${s.boneName}'`
  ).join(',\n');

  return `/**
 * ExportOasisSpineLayers.jsx
 * Oasis · 星海绿洲群岛 Photoshop 自动切图导出脚本 (Adobe ExtendScript)
 *
 * 使用说明：
 * 1. PSD 中将需要导出的图层命名为 "#slot_<slotName>" 或 "#slot_<slotName>__<state>"
 *    例如：#slot_head_base, #slot_top_outerwear, #slot_hand_r__inspect_nails
 * 2. 若需按角色/皮肤归档，可将图层放入名为 "[skin:tariq]"、"[skin:amara]" 等图层组中
 * 3. 在 Photoshop 中点击：文件 -> 脚本 -> 浏览 -> 选择本 .jsx 文件
 * 4. 脚本将自动按规范裁剪透明像素、计算相对于画布原点 (root) 的偏移坐标，
 *    输出 PNG 切片与 Spine/Oasis 导入描述文件 oasis_spine_import.json。
 */

#target photoshop
app.bringToFront();

var VALID_SLOTS = [
  ${slotList}
];

var SLOT_TO_BONE = {
${boneMapLines}
};

function isValidSlot(slotName) {
  for (var i = 0; i < VALID_SLOTS.length; i++) {
    if (VALID_SLOTS[i] === slotName) return true;
  }
  return false;
}

function sanitizeFileName(name) {
  return name.replace(/[^a-zA-Z0-9_\\-]/g, '_');
}

function collectExportLayers(container, currentSkin, results) {
  for (var i = 0; i < container.layers.length; i++) {
    var layer = container.layers[i];
    if (layer.typename === 'LayerSet') {
      var nextSkin = currentSkin;
      var skinMatch = layer.name.match(/^\\[skin:([a-zA-Z0-9_\\-]+)\\]/);
      if (skinMatch) {
        nextSkin = skinMatch[1];
      }
      collectExportLayers(layer, nextSkin, results);
    } else if (layer.typename === 'ArtLayer') {
      var match = layer.name.match(/^#slot_([a-zA-Z0-9_]+?)(?:__([a-zA-Z0-9_]+))?$/);
      if (match) {
        var slotName = match[1];
        var stateName = match[2] || 'default';
        if (isValidSlot(slotName)) {
          results.push({
            layer: layer,
            slotName: slotName,
            stateName: stateName,
            boneName: SLOT_TO_BONE[slotName] || 'root',
            skin: currentSkin || 'default'
          });
        }
      }
    }
  }
}

function savePng(doc, outFile) {
  var opts = new PNGSaveOptions();
  opts.compression = 6;
  opts.interlaced = false;
  doc.saveAs(outFile, opts, true, Extension.LOWERCASE);
}

function main() {
  if (app.documents.length === 0) {
    alert('请先打开 Oasis 角色分层 PSD 文档。');
    return;
  }

  var srcDoc = app.activeDocument;
  var oldRulerUnits = app.preferences.rulerUnits;
  app.preferences.rulerUnits = Units.PIXELS;

  var outFolder = Folder.selectDialog('选择 Oasis 切图输出目录');
  if (!outFolder) {
    app.preferences.rulerUnits = oldRulerUnits;
    return;
  }

  var targets = [];
  collectExportLayers(srcDoc, 'default', targets);

  if (targets.length === 0) {
    alert('未找到以 "#slot_<插槽名>" 命名的图层。请参考《美术切图图层规范文档》检查命名。');
    app.preferences.rulerUnits = oldRulerUnits;
    return;
  }

  var docW = srcDoc.width.as('px');
  var docH = srcDoc.height.as('px');
  var rootOriginX = docW * 0.5;
  var rootOriginY = docH * 0.90625; // 1160 / 1280 基准落地线

  var manifestEntries = [];

  for (var i = 0; i < targets.length; i++) {
    var item = targets[i];
    var dup = srcDoc.duplicate('oasis_export_tmp', false);

    // 隐藏所有图层并仅显示目标图层
    for (var j = 0; j < dup.artLayers.length; j++) {
      dup.artLayers[j].visible = false;
    }

    // 递归查找同名图层并开启可见性
    var targetBounds = item.layer.bounds;
    var left = targetBounds[0].as('px');
    var top = targetBounds[1].as('px');
    var right = targetBounds[2].as('px');
    var bottom = targetBounds[3].as('px');

    if (right <= left || bottom <= top) {
      dup.close(SaveOptions.DONOTSAVECHANGES);
      continue;
    }

    // 拷贝目标图层到新临时文档以实现精确单层裁剪
    app.activeDocument = srcDoc;
    srcDoc.activeLayer = item.layer;
    var wasVisible = item.layer.visible;
    item.layer.visible = true;
    item.layer.copy();
    item.layer.visible = wasVisible;
    dup.close(SaveOptions.DONOTSAVECHANGES);

    var trimW = Math.ceil(right - left);
    var trimH = Math.ceil(bottom - top);
    var sliceDoc = app.documents.add(trimW, trimH, srcDoc.resolution, 'oasis_slice', NewDocumentMode.RGB, DocumentFill.TRANSPARENT);
    sliceDoc.paste();
    sliceDoc.trim(TrimType.TRANSPARENT, true, true, true, true);

    var skinFolder = new Folder(outFolder.fsName + '/' + sanitizeFileName(item.skin));
    if (!skinFolder.exists) skinFolder.create();

    var fileName = sanitizeFileName(item.slotName + (item.stateName !== 'default' ? '__' + item.stateName : '')) + '.png';
    var outFile = new File(skinFolder.fsName + '/' + fileName);
    savePng(sliceDoc, outFile);

    var centerX = (left + right) * 0.5 - rootOriginX;
    var centerY = rootOriginY - (top + bottom) * 0.5;

    manifestEntries.push(
      '    {"skin":"' + item.skin + '","slot":"' + item.slotName + '","state":"' + item.stateName +
      '","bone":"' + item.boneName + '","file":"' + item.skin + '/' + fileName +
      '","width":' + Math.round(sliceDoc.width.as('px')) + ',"height":' + Math.round(sliceDoc.height.as('px')) +
      ',"x":' + centerX.toFixed(1) + ',"y":' + centerY.toFixed(1) + '}'
    );

    sliceDoc.close(SaveOptions.DONOTSAVECHANGES);
  }

  var jsonFile = new File(outFolder.fsName + '/oasis_spine_import.json');
  jsonFile.encoding = 'UTF-8';
  jsonFile.open('w');
  jsonFile.write('{\\n  "project": "Oasis",\\n  "canvas": {"width": ' + docW + ', "height": ' + docH + '},\\n  "attachments": [\\n' + manifestEntries.join(',\\n') + '\\n  ]\\n}\\n');
  jsonFile.close();

  app.preferences.rulerUnits = oldRulerUnits;
  alert('Oasis 切图导出完成！共导出 ' + manifestEntries.length + ' 个插槽切片及 oasis_spine_import.json。');
}

main();
`;
}

export function generateToolchainMarkdown(): string {
  return `# 2D 骨骼动画免费 / 开源替代工具链清单

如果项目前期尚未采购 **Spine Essential / Pro** 商业授权（或在独立原型阶段希望零授权成本推进），可参考以下替代方案与 \`oasis-demo\` 架构对接：

## 1. DragonBones Pro（白鹭龙骨 · 免费闭源桌面工具）
- **授权与成本**：桌面编辑器免费下载使用，导出标准 JSON + TextureAtlas，配合开源运行时 \`dragonbones-pixi\` 或自定义 JSON 适配器即可接入 PixiJS。
- **优势**：界面与 Spine 高度相似（骨骼、网格变形、IK、换装插槽 Slot），美术学习成本低。
- **局限**：官方维护放缓，建议仅导出 JSON + Atlas 资产，运行时由自研或社区维护的 PixiJS 解析器加载。

## 2. Oasis JSON Runtime（本原型内置 · MIT 级自研轻量化运行时）
- **适用场景**：换装品类多、以矢量/PNG 部件拼接与关键帧旋转/缩放为主、无需复杂自由网格变形（Mesh FFD）的 Q 版 / 2.5D 社交产品。
- **核心优势**：
  - 与 Spine 一致的 \`Bone -> Slot -> Attachment -> Skin\` 数据结构（本原型已自带可导出的 \`oasisSkeletonSpec\` JSON）。
  - 包体极小（零额外第三方 Spine 运行时体积，直接基于 PixiJS v8 \`Container\` 树）。
  - 完美支持双人 \`ActionDirector\` 空间调度、颜色实时动态染色（\`tint\`）与多轨道叠加（如独立眨眼轨道）。

## 3. Rive（免费社区版 / 交互式状态机）
- **适用场景**：UI 联动动画、角色表情状态机、矢量流畅过渡。
- **注意**：商业级多部件大规模换装仍推荐 PNG 图集插槽方案（Spine / DragonBones / Oasis Runtime），Rive 更擅长精细矢量状态机。

## 4. 升级至正式 Spine Pro 的平滑迁移路径
1. 美术团队严格按本项目的 \`docs/ART_LAYER_SPEC.md\` 命名 PSD 图层。
2. 使用 \`scripts/photoshop/ExportOasisSpineLayers.jsx\` 一键导出的 \`oasis_spine_import.json\` 可直接作为 Spine 导入脚手架（或通过社区 \`PhotoshopToSpine.jsx\` 导入）。
3. 前端只需将 \`OasisRigInstance\` 替换为 \`@esotericsoftware/spine-pixi-v8\` 的 \`Spine.from(...)\`，保留上层 \`ActionDirector\` 与 \`WARDROBE_CATALOG\` 插槽映射即可无缝升级！
`;
}
