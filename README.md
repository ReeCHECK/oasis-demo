# oasis-demo

Oasis · 星海绿洲群岛 2D 骨骼换装与双人互动交互原型（Vite + TypeScript + PixiJS v8）。

## 功能模块

1. **单人骨骼与换装**
   - 4 位预设绿洲角色：塔里克（Tariq）、尤里安（Julian）、阿玛拉（Amara）、莱拉（Layla）
   - 5 项指定动作验证：`站立身体晃动`、`自然眨眼`、`高兴、微笑`、`跳跃庆祝`、`低头查看指甲`（2 位女性角色专属）
   - 多插槽局部换装与染色：头饰、上衣、下装、鞋靴、配饰及骨骼节点调试视图
2. **双人互动 `ActionDirector`**
   - 支持双角色同台加载、相对位置调度（如角色 A 移动至角色 B 左侧 `120px` 处）、同步触发互动动作并在完成后平滑恢复待机晃动
3. **美术规范与导出脚本**
   - [美术切图图层规范文档](docs/ART_LAYER_SPEC.md)
   - [Photoshop 自动导出脚本](scripts/photoshop/ExportOasisSpineLayers.jsx)
   - [开源/免费骨骼工具链替代清单](docs/TOOLCHAIN_ALTERNATIVES.md)

## 本地运行

```bash
# 安装依赖（任选 npm 或 bun）
npm install
# 或 bun install

# 启动本地开发服务（默认 http://localhost:8080）
npm run dev
# 或 bun run dev
```

生产构建验证：

```bash
npm run build
```
