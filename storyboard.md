# DEEPWORK（作业看板）· 30 秒宣传动画 · 分镜与制作手册

> 版本 v1.0 ／ 主版 1080×1920 · 30fps · H.264（竖屏 9:16）＋ 横版 1920×1080
> 设计语言：瑞士国际主义平面设计 + 动效；纸感印刷品；克制、精确。
> 节奏基准：120 BPM（1 拍 = 0.5 s，全片 = 60 拍）；每镜 5 s = 10 拍。

---

## 一、设计令牌（Design Tokens）

| Token | 亮色 | 暗色 | 用途 |
|---|---|---|---|
| paper | #F2F0EA | #0D0D0D | 背景纸色 / 暗底 |
| ink | #0B0B0B | #F2F0EA | 主墨色 / 文字 |
| red | #E1251B | #E1251B | 强调红（数字、竖条、扫描线、闪烁） |
| gray | #6F6C65 | #8B867B | 辅助灰（标签、次要信息） |
| line | rgba(11,11,11,0.25) | rgba(242,240,234,0.28) | 1–3px 分割线 |
| card | #FFFFFF | #161616 | 卡片 / 面板底色 |
| tint | rgba(11,11,11,0.05) | rgba(242,240,234,0.07) | 网格点亮淡色 |

- 字体：`Helvetica Neue` → `Inter` → `PingFang SC` → `Microsoft YaHei` → Arial。
- 标题：weight 900，letter-spacing −2 ~ −10px（越大越紧）。
- 正文/标签：weight 400–700，letter-spacing 1–3px（小字加宽字距）。
- 数字：`font-variant-numeric: tabular-nums`，锁定等宽。
- 版式：12 栏网格；竖版外距 96px，横版外距 140px；安全边距内全部直角。
- 硬性禁止：圆角、阴影、渐变、玻璃拟态、3D 卡通、彩色插画、背景音乐。

---

## 二、分镜脚本总表

| 镜号 | 时长 | 画面内容 | 动效 | 屏幕文字 | 音效 |
|---|---|---|---|---|---|
| **01 开场** | 0–5s | 纯纸色 #F2F0EA 画面。细网格线自画面中心向四周展开；一条黑色粗横线自左向右拉出；红色小字 DEEPWORK 逐字母落下；大号黑体「作业看板」自下方推入。 | 网格 scale .18→1 + 淡入（EASE_OUT_CUBIC, 0–0.9s）；黑线 width 0→888（EASE_OUT_EXPO, 0.9–1.7s）；8 个字母 stagger 0.11s 逐个 translateY −36→0（2.0–2.9s）；标题 translateY 90→0 + 淡入，8 帧快速缓出（2.6–2.95s）。 | DEEPWORK（红，字距 12px）／**作业看板**（900，−10px） | 纸张展开声（0–0.9s）＋ 一记低频「咚」（2.8s 标题落定） |
| **02 痛点** | 5–10s | 大量白色作业卡片散落、快速堆叠、错位、轻微抖动；每张卡右上角 DDL 标签、左下角红色倒计时数字快速跳动。两条大字点在左上方压住画面。 | 两行文案自左推入（5.08 / 5.42s）；卡片 stagger 0.1s 飞入并持续正弦抖动（旋转 ±0.7°、位移 ±2px）；倒计时以约 13 次/秒跳动；7.6–8.2s 一条黑色横线自上而下「扫平」，卡片随扫过逐个消失。 | 作业散落在三个 App 里？／截止时间总在错过 | 纸张翻动声（卡片）＋ 快速打字声（数字）＋ 横扫 whoosh |
| **03 作业看板** | 10–15s | 看板面板自中心放大出现（白底 + 2px 黑描边 + 四宫格）。四个大数字依次滚动到位：04 / 02 / 00 / 05（红黑区分）；每个数字落定，左侧红色竖条闪一下；底部课程标签横向滑入。 | 面板 scale .84→1（10.02–10.45s）；数字 0.5s 缓出滚动，落点 11.05/11.50/11.95/12.40s；红竖条 scaleY 0→1→0 正弦闪烁（各 0.18s）；标签自右滑入 stagger 0.14s（13.05–14.4s）。 | 作业看板／进行中 04／待提交 02／今日截止 00／近 14 天已截止 05／全部课程·高等数学·大学英语·线性代数·大学物理 | 机械计数声（每数字）＋ 每次落定一记轻响（×4）＋ 标签滑入 whoosh |
| **04 课表** | 15–20s | 切到课表网格：黑色表头落下，周一至周日列依次点亮，日期小字出现；网格单元逐个填充课程块（白底 + 红色左竖线）；随后其中一块以 1 秒/次红色闪烁。 | 面板淡入（15.02s）；黑色表头 translateY −headH→0（15.10–15.55s, EASE_OUT_EXPO）；7 列点亮 stagger 0.08s；日期浮现；9 个课程块 pop（scale .82→1, stagger .12s, 16.35–18.0s）；闪烁块 1Hz（亮 0.42s／灭 0.58s，18.0–20.0s）；「下一节课」红标 18.0s 出现。 | 自动定位本周／‹ 第 12 周 ›／● 下一节课／周一…周日 + 日期 24–30 | 网格吸附声（表头落）＋ 逐列 tick ＋ 一秒一次心跳式提示音（闪烁块） |
| **05 登录与缓存** | 20–25s | 手机轮廓（直角描边）内出现扫码登录界面：风格化二维码方块 + 红色四角框，一道红色扫描线扫过；随后界面切换为课表缩略并「整体变暗」切到暗色主题。 | 手机边框淡入（20.02s）；二维码 + 四角框（20.3s）；扫描线上下扫 2 次（20.6–22.0s）；22.15s 二维码交叉淡出→课表缩略；22.55–23.0s 全局切换暗色；三条支撑文案依次浮现（20.85 / 22.35 / 23.15s）。 | 学习平台 · 扫码／扫码登录学习平台／登录后自动同步作业数据／教务系统 · 课表／课表永久缓存／登录一次 · 离线可查看／01 扫码登录一次／02 课表永久缓存／03 深浅色随你 | 扫描「滴」声（21.0s）＋ 开关「咔哒」声（22.6s 切暗色） |
| **06 收尾** | 25–30s | 所有元素向画面中心收拢，形成 App 图标：黑底方块 + 白色 DW 字母 + 红色横条；下方三行落版文字；红色横条最后一帧扫过，画面定格。 | 四向辅助线向中心坍缩消失（25.0–25.6s）；黑方块 scale 0→1（25.02–25.5s, EASE_OUT_EXPO）；DW 字母上浮淡入（25.42–25.76s）；三行文字 26.55 / 26.95 / 27.35s 依次出现；红横条 width 0→460 快速扫过（28.9–29.1s）；29.1–30.0s 定格。 | DeepWork／把作业和课表，放进一个 App／ANDROID 现已可用 | 收束重音（25.0s）＋ 红色横条扫过一记轻锐响（29.0s）＋ 静音留白至 30s |

---

## 三、逐镜英文生成提示词（Runway / Kling / 可灵 / Sora）

> 说明（专业做法）：AI 视频模型对中日韩文字、精确字号与网格极易出错。**建议让模型只生成"无文字的画面底板"，再由后期把标题文字精准合成上去**（本手册已给出每镜的 Copy 参数）。这样既能拿到干净的动态质感，又能保证瑞士排版的精度。
> 通用负向提示词（所有镜头共用，可再加镜头专属）：`no text, no letters, no watermark, no logo, no UI, no rounded corners, no drop shadow, no gradient, no glassmorphism, no 3D render, no cartoon, no colorful illustration, no lens flare, no bokeh, no film grain, no vignette, no glitch, no clutter`

### Shot 1 — Cold Open (0–5 s)
- **Subject:** an empty sheet of warm off-white paper; a hairline editorial grid of thin black rules expands outward from the exact center; a single heavy black horizontal rule draws itself from left to right.
- **Composition:** perfectly centered, symmetrical, generous negative space, 9:16 vertical, 12-column underlying grid.
- **Camera:** locked-off, straight-on orthographic top view; **no camera movement, no parallax, no zoom**.
- **Lighting:** flat, even, shadowless studio light; uniform exposure; paper reads as matte print stock.
- **Color palette:** paper #F2F0EA background, ink #0B0B0B lines, one tiny accent of red #E1251B.
- **Motion:** grid scales up from center 0.18→1 with a soft ease-out; black rule wipes left→right with a fast ease-out; restrained, mechanical, print-like; 8 subtle letterforms may drop in (leave space).
- **Duration:** 5.0 s (generate 5 s, trim to exactly 150 frames @30fps).
- **Copy (composite in post):** `DEEPWORK` red, tracking +12px, above rule; `作业看板` 900-weight, −10px tracking, below rule.
- **Negative prompt:** base list + `no paper texture photo, no crumpled paper, no table, no hands`.

### Shot 2 — The Pain (5–10 s)
- **Subject:** many identical blank white task cards scattered in mid-air, stacking and overlapping in slight misalignment; small red countdown numerals flicker; a heavy black rule sweeps down and wipes them all away.
- **Composition:** cards occupy lower two-thirds, chaotic but on an invisible grid; two lines of large type get clean space at top-left.
- **Camera:** locked-off top view, no movement.
- **Lighting:** flat even light, crisp 2px black borders, no shadows (cards must look printed, not photographed).
- **Color palette:** paper #F2F0EA, cards #FFFFFF with #0B0B0B borders, red #E1251B numerals.
- **Motion:** cards fly in and jitter with tiny rotation; numerals tick rapidly; then a single black bar wipes top→bottom and cards vanish as it passes; ends on clean paper.
- **Duration:** 5.0 s.
- **Copy (post):** `作业散落在三个 App 里？` / `截止时间总在错过` (900 weight, −1px).
- **Negative prompt:** base list + `no realistic paper photos, no shadows under cards, no 3D floating perspective`.

### Shot 3 — The Board (10–15 s)
- **Subject:** a flat dashboard panel scales up from center; four oversized numerals roll into place (04 · 02 · 00 · 05) with a thin red vertical bar snapping beside each; a row of pill-less rectangular course tags slides in at the bottom.
- **Composition:** centered panel, 2×2 metric grid separated by hairlines, labels small and tracked; strict margins.
- **Camera:** locked-off front view, orthographic; no motion.
- **Lighting:** flat shadowless; panel is pure white on paper, 2px ink border.
- **Color palette:** paper #F2F0EA, panel #FFFFFF, ink #0B0B0B, first numeral red #E1251B, hairlines rgba(11,11,11,0.25).
- **Motion:** panel 0.84→1 ease-out; numerals count up and lock with fast ease-out (no bounce); red bars flash once per landing; tags slide from right with slight stagger.
- **Duration:** 5.0 s.
- **Copy (post):** `作业看板`, `进行中 / 待提交 / 今日截止 / 近 14 天已截止`, numerals `04 02 00 05`, tags `全部课程 高等数学 大学英语 线性代数 大学物理`.
- **Negative prompt:** base list + `no skeuomorphic app screenshot, no phone frame, no rounded pills, no icons`.

### Shot 4 — Timetable (15–20 s)
- **Subject:** a flat weekly timetable grid appears; a solid black header band drops into place; the seven weekday columns light up one by one; blank white course blocks with red left rules populate cells; one block pulses red once per second.
- **Composition:** full-width 7-column grid, header band on top, date row beneath, aligned to margins; 9:16.
- **Camera:** locked-off top view; no movement.
- **Lighting:** flat even, no shadows; blocks read as printed chips.
- **Color palette:** paper #F2F0EA, header #0B0B0B, blocks #FFFFFF, red #E1251B left rules and pulse, faint tint on lit columns.
- **Motion:** header drops with snap ease-out; columns illuminate sequentially (subtle tint wipe); blocks pop in scale .82→1 staggered; one block blinks red at 1 Hz.
- **Duration:** 5.0 s.
- **Copy (post):** `自动定位本周`, `‹ 第 12 周 ›`, `● 下一节课`, weekday `一…日`, dates `24–30`, short course labels.
- **Negative prompt:** base list + `no realistic calendar photo, no handwriting, no icons, no shadows`.

### Shot 5 — Login & Cache (20–25 s)
- **Subject:** a flat rectangular phone outline (sharp corners, no notch/bezel depth) holds a stylized non-scannable QR made of black square modules with four red corner brackets; a red scan line sweeps; the panel then crossfades to a mini timetable and the whole frame shifts to a dark theme.
- **Composition:** phone centered (vertical) / left-aligned (landscape), generous margin; QR centered inside.
- **Camera:** locked-off front view; **no 3D phone mockup, no tilt, no rotation**.
- **Lighting:** flat; no reflections or glass; phone is a 3px line drawing, not a device render.
- **Color palette:** paper #F2F0EA → dark #0D0D0D; ink; QR red #E1251B brackets/scan; blocks #161616 on dark.
- **Motion:** phone fades in; QR appears; scan line sweeps down twice; crossfade to timetable; global light→dark color shift (~0.4s, no gradient wipe); support copy appears in steps.
- **Duration:** 5.0 s.
- **Copy (post):** `学习平台 · 扫码`, `扫码登录学习平台`, `登录后自动同步作业数据`, `课表永久缓存`, `登录一次 · 离线可查看`, `01 扫码登录一次 / 02 课表永久缓存 / 03 深浅色随你`.
- **Negative prompt:** base list + `no real QR code, no scannable code, no brand logo, no realistic phone render, no reflections, no notch, no rounded device`.

### Shot 6 — End Card (25–30 s)
- **Subject:** everything collapses to the center into an app icon: a solid black square with white "DW" monogram and a red horizontal bar; three lines of end-card copy beneath; the red bar sweeps across on the last beat and freezes.
- **Composition:** centered icon (vertical) / icon-left, text-right (landscape); strict alignment, large white space.
- **Camera:** locked-off; no movement.
- **Lighting:** flat, shadowless; icon is flat vector black.
- **Color palette:** paper #F2F0EA, icon #0B0B0B, monogram #F2F0EA, bar red #E1251B.
- **Motion:** guide lines converge and vanish; icon scale 0→1 fast ease-out; DW rises; copy lines appear; red bar wipes left→right in ~0.15 s; then 1 s complete freeze.
- **Duration:** 5.0 s (final 1 s static hold).
- **Copy (post):** `DeepWork`, `把作业和课表，放进一个 App`, `ANDROID 现已可用`.
- **Negative prompt:** base list + `no app-store badge, no realistic icon gloss, no shadow, no gradient, no 3D`.

---

## 四、时间轴参数（可直接落地 Remotion / HTML+CSS）

完整机器可读参数见同目录 **`timeline.json`**（含每个事件的 t / 时长 / 缓动 / 起止属性 / 字号 / 颜色变量）。要点：

### 全局
- `fps = 30`，`duration = 30s = 900 帧`；`120 BPM` ⇒ 每拍 15 帧。
- 镜头切点：0 / 5 / 10 / 15 / 20 / 25 / 30 s（全部**硬切**，无溶解）。
- 缓动函数：
  - `EASE_OUT_EXPO = cubic-bezier(0.16, 1, 0.30, 1)` — 数字滚动、标题推入、表头落下、图标缩放。
  - `EASE_OUT_CUBIC = cubic-bezier(0.33, 1, 0.68, 1)` — 网格展开、字母落下、小块 pop。
  - `LINEAR` — 扫描线、抖动、闪烁计时。
  - 数字/标题落定统一 **6–8 帧（0.20–0.27s）** 的快出，不弹跳。
- 12 栏网格：列宽 = (W − 2·margin) / 12；竖版 margin 96px，横版 margin 140px。

### 逐镜关键帧（竖版数值）

| 镜 | 元素 | 起始(t) | 时长 | 缓动 | 从 → 到 | 字号/颜色 |
|---|---|---|---|---|---|---|
| 1 | 网格层 | 0.05 | 0.90 | EASE_OUT_CUBIC | scale .18→1, opacity 0→1 | ink 10% |
| 1 | 黑粗横线 | 0.90 | 0.80 | EASE_OUT_EXPO | width 0→888 | h16 ink |
| 1 | DEEPWORK 字母 | 2.00 | 0.24×8 | EASE_OUT_CUBIC | y −36→0, op 0→1（stagger .11） | 34px / red / ls12 |
| 1 | 作业看板 | 2.60 | 0.35 | EASE_OUT_EXPO | y 90→0, op 0→1 | 210px / 900 / −10 |
| 2 | 文案两行 | 5.08 / 5.42 | 0.30 | EASE_OUT_CUBIC | x −40→0, op 0→1 | 54px / 900 |
| 2 | 卡片组 | 5.05+i·0.10 | 0.30 | EASE_OUT_CUBIC | y −60→0, op 0→1，持续抖动 | 232×150 / card |
| 2 | 清扫黑线 | 7.60 | 0.60 | EASE_OUT_CUBIC | top 470→1830 | h26 ink |
| 3 | 面板 | 10.02 | 0.43 | EASE_OUT_EXPO | scale .84→1, op 0→1 | 888×1060 / card |
| 3 | 数字滚动 | 10.55/11.00/11.45/11.90 | 0.50 | EASE_OUT_EXPO | 0→target | 150px / 04=red, 余 ink |
| 3 | 红竖条闪 | 落点 | 0.18 | LINEAR(sin) | scaleY 0→1→0 | w9 h132 / red |
| 3 | 课程标签 | 13.05+i·0.14 | 0.34 | EASE_OUT_CUBIC | x 70→0, op 0→1 | 20px / 边框 ink |
| 4 | 黑表头 | 15.10 | 0.45 | EASE_OUT_EXPO | y −92→0 | h92 ink |
| 4 | 列点亮 | 15.50+i·0.08 | 0.26 | LINEAR | op 0→1 | tint |
| 4 | 课程块 | 16.35+i·0.12 | 0.30 | EASE_OUT_EXPO | scale .82→1, op 0→1 | card + 红左条6px |
| 4 | 闪烁块 | 18.00 | 2.00 | 1Hz | bg card↔red | red / #fff |
| 5 | 手机框 | 20.02 | 0.28 | EASE_OUT_CUBIC | op 0→1 | 600×1060 / 3px ink |
| 5 | 扫描线 | 20.60 | 1.40 | LINEAR | top 0→280 循环 | h4 red |
| 5 | 切暗色 | 22.55 | 0.40 | LINEAR | paper→#0D0D0D | 全局变量 |
| 5 | 支撑文案 ×3 | 20.85/22.35/23.15 | 0.30 | EASE_OUT_CUBIC | op 0→1 | 30px / 900 |
| 6 | 辅助线坍缩 | 25.00 | 0.60 | EASE_OUT_CUBIC | 向心平移+淡出 | line |
| 6 | 黑方块 | 25.02 | 0.48 | EASE_OUT_EXPO | scale 0→1, op 0→1 | 460×460 / #0B0B0B |
| 6 | DW 字母 | 25.42 | 0.34 | EASE_OUT_CUBIC | y 30→0, op 0→1 | 190px / 900 / #F2F0EA |
| 6 | 三行落版 | 26.55/26.95/27.35 | 0.30 | EASE_OUT_CUBIC | op 0→1 | 64/34/24px |
| 6 | 红横条 | 28.90 | 0.20 | EASE_OUT_EXPO | width 0→460 | h26 red |

### 横版 1920×1080 差异
- 外距 140px；标题字号 250px；看板四指标改为 **1×4 单行**（原 2×2）；课表 5 行（原 7 行）；登录镜头手机左置、文案右置；收尾图标左置、文字右置。其余时间轴完全一致。

---

## 五、规格与交付

| 项目 | 主版本（竖屏） | 横版 |
|---|---|---|
| 分辨率 | 1080×1920 | 1920×1080 |
| 帧率 | 30 fps | 30 fps |
| 编码 | H.264 / yuv420p / CRF 18–20 | 同左 |
| 时长 | 30.0 s（900 帧） | 30.0 s |
| 容器 | MP4 | MP4 |
| 安全区 | 四边内缩 96px | 内缩 140px |

- 声音：**无背景音乐**，仅保留纸张、计数、扫描、心跳、收束重音等音效，方便后期替换；时间轴已按 120 BPM 卡点。
- 合规：全片无真实人名、无学校 Logo、无第三方 App 图标；二维码为风格化不可扫描图案；统一使用「学习平台 / 教务系统」称谓。

---

## 六、可运行样片（本仓库）

同目录 `index.html` 是 1:1 实现上述时间轴的 **HTML + CSS 动效原型**，可实时播放、可定格导出任意帧，并支持竖/横两种画幅：

- 预览：浏览器直接打开 `index.html`（默认竖版，自动循环 30s；空格暂停，←/→ 逐秒跳转）。
- 横版：`index.html?format=horizontal`
- 定格某帧：`index.html?t=12.6&still=1`（用于截图/导出序列帧）
- 视频导出：见 `README.md`（`tools/capture.mjs` + ffmpeg 一键出片；已产出 `deepwork_vertical.mp4` / `deepwork_horizontal.mp4`）。
