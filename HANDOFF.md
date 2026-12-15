# Oasis · 星海绿洲群岛 — Codex 交接说明

## 快速开始
```bash
npm install
npm run build        # 使用 build.mjs + esbuild + Tailwind 打包为单文件 index.html（零外链）
python3 tests/flows.py
python3 tests/home.py
python3 tests/social.py
python3 tests/square.py
python3 tests/timeline.py
node tests/topics.mjs
```

## 首页和登船流程
- `src/TideArt.jsx` 共用 SVG 材质、图标与灯塔岛插画。首页四个入口和底部导航使用同一套光影，ME 显示保存的个人头像。
- `src/Home.jsx` 和 `src/home.css` 控制树洞滚动与吸顶。吸顶时背景延伸到顶部安全区，切换推荐或最新会回到该列表起点。
- `src/Journey.jsx` 和 `src/Entry.jsx` 从兴趣选择、心情灯色、形象预览衔接到岛屿认领。演示验证码为 `246810`，第三方登录使用本地模拟。
- 设计预览见 [首页、测试与登录](oasis-design-preview.png) 和 [树洞、注册与启航](oasis-journey-preview.png)。

## 当前版本架构与最新改动
1. **底部 5 Tab 主导航**（`src/Tabs.jsx` / `src/main.jsx`）
   - `海岛`（Home 海岸枢纽 + OceanMap 3D 群岛海域）
   - `广场`（混合时间线 / 兴趣圈，右上角互动铃铛和发帖相机）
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

## 广场开发说明

- `src/squareData.js` 维护展示形式、话题 ID、现名、历史别名和启用状态。帖子保存发布时的名称快照。新增或改名时保留 ID。兴趣圈沿用已有索引，避免重排导致历史加入关系错位。
- `src/PostContext.jsx` 连接广场、ME、聚会和聊天入口。`src/PostPages.jsx` 管理保留滚动位置的二级页、互动消息和单帖菜单。公共渲染组件为 `src/Square.jsx` 的 Moment。
- `src/Coast.jsx` 绘制示例素材并展示本地媒体。`src/postStorage.js` 把文件按 ID 存入 IndexedDB，帖子仅保存引用。原型没有后台、媒体转码和跨设备同步。更换浏览器或站点来源后，本地数据不会跟随。
