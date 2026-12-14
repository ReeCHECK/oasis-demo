# Oasis 星海绿洲群岛 · Gemini 开发交接

这是可运行的 React 18 移动社交原型。请在现有代码上继续开发，保持中文界面。功能说明和演示路径见 README.md。当前版本的截图是 home-preview.png 和 avatar-preview.png。

## 快速体验

打开 index.html，点「直接登录」再点「Google」进入海岛首页。走完整新手流程可点「领取登船凭证」。验证码为 246810，登录和在线互动均为本地模拟。用户设置、社交记录和发布内容默认存在当前浏览器的 localStorage 里，压缩包未携带浏览器数据。

## 开发

在本目录运行 npm ci 和 npm run build。npm start 会先构建再用 Python 3 启动 http://127.0.0.1:8765 。修改源码后需重新构建并刷新页面。

- 从 src/main.jsx 了解页面、浮层、状态和路由。构建由 build.mjs 使用 esbuild、PostCSS 和 Tailwind CSS 完成。index.html 是生成物，请编辑源码后重新构建。
- 首页的可旋转星球、四个快捷入口、树洞信息流在 Home.jsx、Orbit.jsx、Shortcuts.jsx 和 home.css。左上角可切回 Map.jsx 群岛地图。
- ME 个人肖像、海岛封面、底部个人头像和装扮在 Profile.jsx、ProfileArt.jsx、Panorama.jsx、Tabs.jsx、Workshop.jsx 和 Hayyo.jsx。编辑保存后应同步所有头像。modern.css 最后加载，含跨页样式覆盖。
- vendor/avatar-studio/ 收录 Oasis 实际使用的三个原版 Hayyo 文件。build.mjs 将它们合并成虚拟模块 hayyo:studio。art-data.js 和 src/voices.js 内含大段编码资源，通常不需要展开阅读。独立 Hayyo 站点的其他文件不参与构建。
- tests/ 下四个 Python 脚本分别检查新手和地图、首页和捏脸、广场和发布、聊天和 ME。测试需安装 Python Playwright 与 Chrome，命令见 README.md。

## 设计约束

移动端自适应，桌面端居中展示 390 × 844 手机框。维持深蓝星海、薄荷青交互色、暖金点缀、清晰扁平布局和精细插画。使用逻辑方向属性兼容 RTL。海岛和入口图使用内联 SVG，肖像沿用 Hayyo 本地分层素材。避免外部占位图、酒类、夜店或暴露造型。保留陌生纸船隔离、审核和一键退场。
