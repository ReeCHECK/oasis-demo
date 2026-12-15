# Oasis · 星海绿洲群岛 — Codex 交接说明

## 快速开始
```bash
npm install
npm run build        # 使用 build.mjs + esbuild + Tailwind 打包为单文件 index.html（零外链）
python3 tests/flows.py
python3 tests/social.py
```

## 当前版本架构与最新改动
1. **底部 5 Tab 主导航**（`src/Tabs.jsx` / `src/main.jsx`）
   - `海岛`（Home 海岸枢纽 + OceanMap 3D 群岛海域）
   - `广场`（海风瞬间 / 环礁兴趣圈 + 右下角扁平 `+` 悬浮发布按钮 `.sq-fab`）
   - `聚会`（独立主 Tab `Party`，原「正在热聊的篝火」分类聚会页）
   - `聊天`（Inbox + 浅滩停泊区陌生人隔离审核 + ChatRoom）
   - `ME`（个人主页 + 装扮工坊 + 私有环礁 + 礼物盒 + 安全守护）

2. **3D 微缩群岛海域（`src/Map.jsx` / `src/DioramaIsland.jsx` / `src/dioramaAssets.js` / `src/map.css`）**
   - 移除本人小岛，每片海域展示 **12 座海岛**（9 座用户海岛 + 3 座聚会海岛：深夜 Ludo、女士星夜茶话会、海风音乐电台派对）。
   - **近大远小 3 排错落透视布局**（`265%` 宽幅横向可滑动 2~3 屏），底部「换片海域」切换 4 片命名海域。
   - **筛选刷新海域**：切换洋流标签或同频/心情色筛选时刷新当前海域，仅保留符合条件的岛屿。
   - **动态三态天气（8 秒随机切换）**：天晴 / 下雨 / 夜间三套实景海天全景图平滑过渡 + 全天气循环波光粼粼海面 Motion（`OceanShimmerMotion`）。
   - **聚会岛 vs 用户岛差异化**：聚会岛无灯塔；用户岛按兴趣属性匹配 3D 岛屿地貌，顶部配备慢速旋转 + 呼吸节奏的灯塔射灯，颜色跟随用户光质（暖光 / 冷光 / 脉冲光）。

3. **顺风纸船 3D 化与随机放飞（`src/Tabs.jsx` / `src/Icons.jsx`）**
   - `PaperBoat3DIcon` 立体 3D 折纸船图标（未送出亮色，已送出降低透明度置灰）。
   - `BoatLog` 内置可编辑留言的「随机放飞顺风纸船」功能。

4. **装扮工坊 2.5D 联动与 DIY 系统（`src/Workshop.jsx` / `src/WorkshopArt.jsx` / `src/islandWorkshopData.js`）**
   - 10 套完整海岛预设（7 套偏女性向 + 3 套偏男性向）+ 4 类可拆分自由 DIY 模块 + 岛主等级与升级任务解锁（数据存于 `profile.islandDiy`，保留 `profile.decor` 兼容旧测试）。
   - 顶部 `WorkshopIslandStage` 与 `PortraitWearOverlay` 实时联动下方选中的海岛预设/DIY/穿搭；物料图标统一为 2.5D 半写实立体风格。

5. **灯塔世界观中枢（`src/Beacon.jsx` / `src/data.js`）**
   - 光质测试、外向度→亮度/射程、摩斯光语、三种靠岸模式、Hz 频道、漂流瓶打捞海洋生物图鉴。

## 开发约束
- 保持单文件零外部网络请求（所有图片/图标均内嵌为 WebP data URI 或 inline SVG）。
- 保留陌生人纸船审核隔离、拉黑全链路生效、女士贝壳湾边界、RTL 逻辑属性与 320px–1280px 响应式无溢出。
