/**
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
  'ground_shadow',
  'hair_back',
  'arm_r_upper_sleeve',
  'arm_r_lower_sleeve',
  'hand_r',
  'leg_r_upper',
  'leg_r_lower',
  'shoes_r',
  'leg_l_upper',
  'leg_l_lower',
  'shoes_l',
  'bottom_skirt_drape',
  'torso_inner',
  'top_outerwear',
  'accessory_waist',
  'neck_base',
  'head_base',
  'face_eye_l',
  'face_eye_r',
  'face_mouth',
  'hair_front',
  'headwear',
  'accessory_chest',
  'arm_l_upper_sleeve',
  'arm_l_lower_sleeve',
  'hand_l'
];

var SLOT_TO_BONE = {
  'ground_shadow': 'root',
  'hair_back': 'hair_back',
  'arm_r_upper_sleeve': 'arm_r_upper',
  'arm_r_lower_sleeve': 'arm_r_lower',
  'hand_r': 'hand_r',
  'leg_r_upper': 'leg_r_upper',
  'leg_r_lower': 'leg_r_lower',
  'shoes_r': 'foot_r',
  'leg_l_upper': 'leg_l_upper',
  'leg_l_lower': 'leg_l_lower',
  'shoes_l': 'foot_l',
  'bottom_skirt_drape': 'pelvis',
  'torso_inner': 'torso',
  'top_outerwear': 'torso',
  'accessory_waist': 'sash_tail',
  'neck_base': 'neck',
  'head_base': 'head',
  'face_eye_l': 'eye_l',
  'face_eye_r': 'eye_r',
  'face_mouth': 'mouth',
  'hair_front': 'hair_front',
  'headwear': 'head',
  'accessory_chest': 'head',
  'arm_l_upper_sleeve': 'arm_l_upper',
  'arm_l_lower_sleeve': 'arm_l_lower',
  'hand_l': 'hand_l'
};

function isValidSlot(slotName) {
  for (var i = 0; i < VALID_SLOTS.length; i++) {
    if (VALID_SLOTS[i] === slotName) return true;
  }
  return false;
}

function sanitizeFileName(name) {
  return name.replace(/[^a-zA-Z0-9_\-]/g, '_');
}

function collectExportLayers(container, currentSkin, results) {
  for (var i = 0; i < container.layers.length; i++) {
    var layer = container.layers[i];
    if (layer.typename === 'LayerSet') {
      var nextSkin = currentSkin;
      var skinMatch = layer.name.match(/^\[skin:([a-zA-Z0-9_\-]+)\]/);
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
  jsonFile.write('{\n  "project": "Oasis",\n  "canvas": {"width": ' + docW + ', "height": ' + docH + '},\n  "attachments": [\n' + manifestEntries.join(',\n') + '\n  ]\n}\n');
  jsonFile.close();

  app.preferences.rulerUnits = oldRulerUnits;
  alert('Oasis 切图导出完成！共导出 ' + manifestEntries.length + ' 个插槽切片及 oasis_spine_import.json。');
}

main();
