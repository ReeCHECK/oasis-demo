# 2D 骨骼动画免费 / 开源替代工具链清单

如果项目前期尚未采购 **Spine Essential / Pro** 商业授权（或在独立原型阶段希望零授权成本推进），可参考以下替代方案与 `oasis-demo` 架构对接：

## 1. DragonBones Pro（免费桌面骨骼工具）
- **授权与成本**：桌面编辑器免费下载使用，支持导出标准 JSON + TextureAtlas。
- **优势**：界面与 Spine 高度相似（骨骼层级、IK、换装插槽 Slot），美术团队几乎零迁移成本。
- **注意**：建议使用稳定版导出的 JSON + 图集数据，由前端 PixiJS 适配器加载。

## 2. Oasis JSON Runtime（本原型内置 · 零授权轻量化运行时）
- **适用场景**：多角色换装、关键帧旋转/位移动画、双人交互调度（无需复杂自由网格变形）。
- **优势**：与 Spine 一致的 `Bone -> Slot -> Attachment -> Skin` 模型，支持实时动态染色与多轨道叠加（如独立眨眼轨道）。

## 3. Rive（社区版 / 交互状态机）
- **适用场景**：矢量微交互与状态机动画；若需大量 PNG 换装散件，仍推荐插槽图集方案。

## 4. 平滑迁移到官方 Spine 运行时（`@esotericsoftware/spine-pixi-v8`）
1. 美术团队严格按 `docs/ART_LAYER_SPEC.md` 命名 PSD 图层。
2. 运行 `scripts/photoshop/ExportOasisSpineLayers.jsx` 导出切片与 `oasis_spine_import.json`。
3. 保留上层 `ActionDirector` 与插槽规范不变，仅将底层角色实例替换为 Spine 实例即可。
