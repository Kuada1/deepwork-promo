## 在线演示（GitHub Pages）

https://kuada1.github.io/deepwork-promo/  —  片尾点击「↓ 下载 APK / DOWNLOAD」按钮前往下载页（提取密码见按钮下方）。

# DeepWork（作业看板）· 30s 宣传动画 — 交付包

一套「瑞士国际主义 + 动效」的 30 秒竖屏宣传片：完整分镜脚本、AI 视频提示词、可运行 HTML+CSS 动效原型、机器可读时间轴，以及用它们直接烘焙出的 MP4。

## 目录

| 文件 | 说明 |
|---|---|
| `storyboard.md` | **分镜脚本总表** + 每镜英文生成提示词 + 时间轴参数表 + 规格。先读这个。 |
| `timeline.json` | 机器可读时间轴（每事件 t / 时长 / 缓动 / 起止值 / 颜色 / 字号），Remotion 或任意引擎可直接消费。 |
| `index.html` | 1:1 实现时间轴的 HTML+CSS 动效原型，可实时播放、可定格任意帧，竖版/横版二合一。 |
| `tools/capture.mjs` | 无头 Edge(CDP) 逐帧渲染脚本（供出片/导出序列帧）。 |
| `render.ps1` | 一键出片脚本（启动 Edge → 抓帧 → ffmpeg 编码为 H.264 MP4）。 |
| `deepwork_vertical.mp4` | 已烘焙的竖版成片 1080×1920 / 30fps / H.264。 |
| `deepwork_horizontal.mp4` | 已烘焙的横版成片 1920×1080 / 30fps / H.264。 |
| `previews/` | 关键帧静帧（用于快速审阅）。 |

## 预览原型

直接用浏览器打开 `index.html`：

- 默认竖版，自动循环 30s；`空格` 暂停/播放，`← / →` 逐秒跳转。
- 横版：`index.html?format=horizontal`
- 定格某帧（截图/导出用）：`index.html?t=12.6&still=1`
- 指定起点：`index.html?t0=15`

设计令牌全部集中在 `:root` 的 CSS 变量（`--paper / --ink / --red / --gray / --line / --card / --tint`），暗色在 `#stage.dark` 中覆盖；改一处即全局生效。

## 重新出片

前置：安装 Node ≥ 20 与 ffmpeg（或使用 `imageio-ffmpeg` 自带的二进制），并用 Edge/Chrome。

```powershell
# 竖版
./render.ps1 -Format vertical   -Out deepwork_vertical.mp4
# 横版
./render.ps1 -Format horizontal -Out deepwork_horizontal.mp4
```

参数：`-Fps 30`、`-Duration 30`、`-Crf 18`、`-Edge <msedge.exe 路径>`、`-Node node`、`-Ffmpeg ffmpeg`。

## 规格

| | 竖版 | 横版 |
|---|---|---|
| 分辨率 | 1080×1920 | 1920×1080 |
| 帧率 | 30 fps | 30 fps |
| 编码 | H.264 · yuv420p · CRF 18 | 同左 |
| 时长 | 30.0 s / 900 帧 | 30.0 s |

## 合规与注意事项

- 全片**无背景音乐**，仅音效轨占位，便于后期替换。
- 无真实人名、无学校 Logo、无第三方 App 图标；二维码为**风格化不可扫描**图案。
- 统一使用「学习平台 / 教务系统」称谓，不出现具体平台品牌字样。
- 字体若目标机器缺 `Helvetica Neue / Inter`，会回退到 `PingFang SC / Microsoft YaHei`；正式出片建议安装 Inter 以获得最贴近的字形。
