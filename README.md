<h1 align="center">

```
 ██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██╗███╗   ███╗
 ██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██║████╗ ████║
 ███████║███████║██║     █████╔╝ ███████╗██║██╔████╔██║
 ██╔══██║██╔══██║██║     ██╔═██╗ ╚════██║██║██║╚██╔╝██║
 ██║  ██║██║  ██║╚██████╗██║  ██╗███████║██║██║ ╚═╝ ██║
 ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝╚═╝     ╚═╝
```

**网络安全攻击模拟可视化仪表盘**

*Cybersecurity Attack Simulation Dashboard*

</h1>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" />
  <img src="https://img.shields.io/badge/Three.js-0.184-049EF4?style=flat-square&logo=three.js" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=flat-square&logo=tailwindcss" />
  <img src="https://img.shields.io/badge/MediaPipe-Hands-FF6F00?style=flat-square" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-🟢%20Online-brightgreen?style=flat-square" />
  <img src="https://img.shields.io/badge/Version-1.0-blue?style=flat-square" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" />
</p>

---

## 项目简介

HackSim 是一个沉浸式黑客主题交互式仪表盘，融合 3D 可视化、人工智能手势识别、语音控制和电影级动画效果。适用于技术演示、安全培训展示、创意编程作品展示，或任何想要体验电影级黑客操作界面的场景。

```
┌──────────────────────────────────────────────────────────────┐
│  CONTROLS: [🖐 手势控制] [🎤 语音控制]   F1-F4  1-4  SPACE  │
├────────────────────────────┬─────────────────────────────────┤
│                            │  FACE_CAM // 摄像头              │
│     EARTH_VIEW // 地球     │  ┌───────────────────────┐      │
│                            │  │   人脸 + 面具叠加      │      │
│     🌍 3D 地球             │  └───────────────────────┘      │
│     ⚡ 攻击线路动画        │  [匿名者] [骷髅] [赛博] [矩阵]  │
│     🏙 城市节点标记        ├─────────────────────────────────┤
│                            │  METRICS // 实时数据             │
│                            │  ████████████████████████       │
│                            │  📊 波形图 + 网络拓扑图          │
├────────────────────────────┴─────────────────────────────────┤
│  TERMINAL // root@hacksim                                     │
│  $ nmap -sn 192.168.1.0/24                                    │
│  [+] 发现 47 台活跃主机 ████████████████████ 100%            │
└──────────────────────────────────────────────────────────────┘
```

---

## 功能特性

### 🌍 3D 交互地球

基于 Three.js 和 React Three Fiber 构建的 3D 地球模型，包含以下特性：

- **城市节点**：全球 20 个主要城市（北京、上海、东京、伦敦、纽约等）以绿色光点标注在地球表面
- **攻击线路**：城市之间以弧形动画线路连接，模拟网络攻击路径，支持多条线路同时显示
- **星空背景**：地球周围环绕动态星空粒子效果
- **大气层光晕**：自定义 GLSL 着色器渲染绿色大气层辉光效果
- **线框叠加**：半透明线框网格增强科技感
- **鼠标交互**：左键拖拽旋转，滚轮缩放，支持阻尼惯性
- **手势旋转**：握拳/食指指向时手部移动可旋转地球

### 🎭 面部面具系统

基于 MediaPipe Face Mesh 的实时面部检测，在摄像头画面上叠加虚拟面具：

| 面具 | 快捷键 | 说明 |
|------|--------|------|
| Anonymous 匿名者 | `1` | 经典 V 字仇杀队面具图片 |
| Skull 骷髅 | `2` | SVG 矢量骷髅面具 |
| Cyber 赛博朋克 | `3` | 赛博风格电子面具 |
| Matrix 矩阵 | `4` | 绿色代码流面具 |

面具会根据面部位置和大小自动定位和缩放，跟随人脸实时移动。

### 🖐 手势控制

基于 MediaPipe Hands 的 21 点手部关键点检测，支持 5 种手势：

| 手势 | 动作 | 触发效果 |
|------|------|----------|
| ✊ 握拳 | 手部移动 | 旋转地球 + 生成一条攻击线路 |
| 🖐 张开手掌 | 保持 0.5s | 暂停/恢复地球自动旋转 |
| 👆 食指指向 | 手部移动 | 旋转地球 |
| ✌️ 剪刀手 | 保持 0.5s | 触发扫描序列 |
| 🤏 捏合 | 拇指食指靠近 | 旋转地球 + 捏合距离控制缩放 |

识别算法特点：
- 使用关节角度 + 掌长相对阈值判断手指伸缩，适应不同手型和距离
- 坐标经过指数平滑处理，根据手部移动速度自适应调整平滑系数
- 手势变化后有 1.5 秒冷却时间，防止抖动误触
- 摄像头分辨率为 640×480，使用全精度模型

### 🎤 语音控制

基于 Web Speech API 的中文普通话语音识别，支持以下指令：

| 中文指令 | 英文指令 | 效果 |
|----------|----------|------|
| 攻击 / 入侵 | hack | 生成 8 条攻击线路 |
| 破解 / 密码 | crack | 启动破解动画序列 |
| 扫描 / 探测 | scan | 启动扫描动画序列 |
| 下载 / 窃取 | download | 启动下载动画序列 |
| 防护 / 防御 | shield | 显示防护提示 |
| 停止 / 取消 | stop | 停止所有动画，清除攻击线路，恢复旋转 |

### 💻 终端动画

带打字机效果的终端输出区域，模拟真实黑客工具的命令行界面：

- **攻击序列（F1）**：生成 12 条攻击线路，终端显示攻击日志
- **破解序列（F2）**：模拟 hydra 暴力破解工具，逐字显示密码猜测过程，从随机字符过渡到最终密码
- **扫描序列（F3）**：模拟 nmap 端口扫描，显示 IP 范围、进度条、发现的开放端口和服务，标注高危端口
- **下载序列（F4）**：模拟 scp 文件窃取，逐个显示下载的机密文件（SECRET_PLANS.pdf、PASSWORDS.db 等）及进度

### 📊 数据面板

- **指标面板**：实时显示 packets/sec、活跃威胁数、已入侵节点数、数据窃取量等指标
- **网络拓扑图**：动态网络节点连接图
- **波形图**：动态音频风格波形动画

### 🌧 代码雨背景

全屏矩阵风格的绿色代码雨下落效果，营造黑客帝国氛围。

---

## 快速启动

### 环境要求

- Node.js 18 或更高版本
- 现代浏览器（推荐 Chrome / Edge，需要支持 WebRTC 和 Web Speech API）
- 摄像头（手势控制和面部面具功能需要）
- 麦克风（语音控制功能需要）

### 启动步骤

**方式一：一键启动（Windows）**

直接双击项目根目录下的 `start.bat` 文件。脚本会自动：
1. 检查 Node.js 是否已安装
2. 如果 `node_modules` 不存在则自动执行 `npm install`
3. 启动开发服务器（端口 3000）
4. 3 秒后自动打开浏览器

**方式二：手动启动**

```bash
# 1. 克隆项目
git clone <repo-url>
cd hack-sim

# 2. 安装依赖（首次运行）
npm install

# 3. 启动开发服务器
npm run dev
```

启动后在浏览器中打开 **http://localhost:3000**。

首次开启手势或面部识别时，浏览器会请求摄像头权限，请点击「允许」。
首次开启语音控制时，浏览器会请求麦克风权限，请点击「允许」。

### 其他命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器（热更新，端口 3000） |
| `npm run build` | 构建生产版本（输出到 `dist/` 目录） |
| `npm run preview` | 本地预览构建结果 |
| `npm run lint` | 运行 ESLint 代码检查 |
| `npm test` | 运行 Vitest 单元测试 |

---

## 操控方式

### 键盘控制

```
┌─────────────────────────────────────────────────────────┐
│  动画序列                                                │
│  F1 .............. 攻击序列（Attack）                     │
│  F2 .............. 破解序列（Crack）                      │
│  F3 .............. 扫描序列（Scan）                       │
│  F4 .............. 下载序列（Download）                   │
│                                                          │
│  面具切换                                                │
│  1 ............... Anonymous 匿名者面具                   │
│  2 ............... Skull 骷髅面具                         │
│  3 ............... Cyber 赛博朋克面具                     │
│  4 ............... Matrix 矩阵代码面具                    │
│                                                          │
│  其他                                                    │
│  SPACE ........... 暂停 / 恢复地球自动旋转                │
└─────────────────────────────────────────────────────────┘
```

### 鼠标操作

在 EARTH_VIEW 区域内：
- **左键拖拽**：旋转地球
- **滚轮**：缩放（最小距离 3，最大距离 8）
- 支持阻尼惯性效果，松手后地球会缓缓停下

### 手势控制

点击顶部控制栏的 **[手势控制: 关]** 按钮开启。开启后右上角会显示：
- 当前追踪状态指示灯
- 实时调试数据（当前手势、手部坐标、捏合距离）

使用技巧：
1. 手掌朝向摄像头，手背朝向时识别更准确
2. 保持手在摄像头视野范围内
3. 环境光线充足，太暗会影响识别
4. 手离摄像头 30-60cm 效果最佳
5. 手势变化后需保持约 0.5 秒才会触发动作

### 语音控制

点击顶部控制栏的 **[语音控制: 关]** 按钮开启。开启后右上角会显示识别状态和可用指令提示。

注意事项：
- 仅支持 Chrome / Edge 浏览器
- 需要联网（语音识别在云端处理）
- 语言设置为中文普通话（zh-CN）
- 环境噪音较大时可能误识别
- 说出指令后等待 1-2 秒即可看到效果

---

## 技术栈

### 前端框架

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 19.2 | UI 框架，函数式组件 + Hooks |
| TypeScript | 6.0 | 类型安全的 JavaScript 超集 |
| Vite | 8.0 | 开发服务器 + 构建工具，HMR 热更新 |
| Tailwind CSS | 4.3 | 原子化 CSS 框架，通过 `@tailwindcss/vite` 插件集成 |

### 3D 与可视化

| 技术 | 版本 | 用途 |
|------|------|------|
| Three.js | 0.184 | WebGL 3D 渲染引擎 |
| React Three Fiber | 9.6 | Three.js 的 React 封装，声明式 3D 场景 |
| @react-three/drei | 10.7 | R3F 工具库，提供 OrbitControls、Stars 等组件 |

### AI / ML

| 技术 | 版本 | 用途 |
|------|------|------|
| @mediapipe/hands | 0.4 | 21 点手部关键点检测，用于手势识别 |
| @mediapipe/face_mesh | 0.4 | 468 点面部网格检测，用于面具叠加 |
| @mediapipe/camera_utils | 0.3 | 摄像头视频流管理 |

### 语音

| 技术 | 用途 |
|------|------|
| Web Speech API | 浏览器原生语音识别，`SpeechRecognition` 接口 |

### 状态管理

| 技术 | 版本 | 用途 |
|------|------|------|
| Zustand | 5.0 | 轻量级状态管理，管理全局状态（面具、手势、终端、指标等） |

### 开发工具

| 技术 | 版本 | 用途 |
|------|------|------|
| ESLint | 10.3 | 代码检查 |
| Vitest | 4.1 | 单元测试框架 |
| @testing-library/react | 16.3 | React 组件测试工具 |

---

## 项目结构

```
hack-sim/
├── start.bat                        # Windows 一键启动脚本
├── index.html                       # 入口 HTML
├── package.json                     # 依赖与脚本配置
├── vite.config.ts                   # Vite 配置（端口 3000，host 暴露）
├── tsconfig.json                    # TypeScript 配置
├── eslint.config.js                 # ESLint 配置
│
├── public/                          # 静态资源
│   ├── favicon.svg                  # 网站图标
│   └── icons.svg                    # 图标集
│
├── docs/                            # 文档
│   └── OPERATION.md                 # 详细操作手册
│
└── src/                             # 源代码
    ├── main.tsx                     # 应用入口，挂载 React 根组件
    ├── App.tsx                      # 根组件，组装所有模块
    ├── index.css                    # 全局样式
    ├── vite-env.d.ts                # Vite 类型声明
    ├── test-setup.ts                # 测试环境配置
    │
    ├── assets/                      # 静态资源
    │   ├── hack-mask.png            # Anonymous 面具图片
    │   ├── hero.png                 # 首页图片
    │   ├── react.svg                # React logo
    │   └── vite.svg                 # Vite logo
    │
    ├── data/                        # 数据
    │   └── cities.ts                # 20 个全球城市坐标（经纬度）
    │
    ├── store/                       # 状态管理
    │   └── useHackSimStore.ts       # Zustand 全局 store
    │                                  包含：地球状态、面部状态、终端历史、
    │                                  指标数据、动画序列、手势/语音开关
    │
    ├── hooks/                       # 自定义 Hooks
    │   ├── useKeyboardShortcuts.ts  # 键盘快捷键监听（F1-F4, 1-4, SPACE）
    │   ├── useMediaPipeHands.ts     # 手势识别（加载 MediaPipe、检测手势、
    │   │                              平滑坐标、触发动作）
    │   ├── useMediaPipeFace.ts      # 面部识别（加载 MediaPipe Face Mesh、
    │   │                              输出面部关键点）
    │   └── useSpeechRecognition.ts  # 语音识别（Web Speech API、中文指令解析）
    │
    ├── components/                  # 组件
    │   ├── Earth/                   # 3D 地球模块
    │   │   ├── Globe.tsx            # 地球本体（材质、大气层着色器、手势旋转）
    │   │   ├── AttackLines.tsx      # 攻击线路（弧形动画、渐变色）
    │   │   ├── CityMarkers.tsx      # 城市标记点
    │   │   └── Stars.tsx            # 星空粒子背景
    │   │
    │   ├── FaceMask/                # 面部面具模块
    │   │   ├── FaceCanvas.tsx       # 摄像头画面 + 面具渲染 + 面具选择器
    │   │   └── MaskSelector.tsx     # 面具选择器（导出自 FaceCanvas）
    │   │
    │   ├── Layout/                  # 布局模块
    │   │   ├── Dashboard.tsx        # 主面板布局（四区域网格）
    │   │   ├── CodeRain.tsx         # 矩阵代码雨背景效果
    │   │   └── GestureFeedback.tsx  # 手势/语音反馈浮层 + 调试面板
    │   │
    │   ├── Metrics/                 # 数据面板模块
    │   │   ├── MetricsPanel.tsx     # 指标数据面板
    │   │   ├── NetworkGraph.tsx     # 网络拓扑图
    │   │   └── WaveformChart.tsx    # 波形图
    │   │
    │   └── Terminal/                # 终端模块
    │       ├── Terminal.tsx         # 终端容器（滚动、自动聚焦）
    │       └── TypewriterText.tsx   # 打字机逐字显示效果
    │
    └── sequences/                   # 动画序列
        ├── attackSequence.ts        # 攻击序列（12 条随机攻击线路）
        ├── crackSequence.ts         # 破解序列（模拟 hydra 暴力破解）
        ├── scanSequence.ts          # 扫描序列（模拟 nmap 端口扫描）
        └── downloadSequence.ts      # 下载序列（模拟 scp 文件窃取）
```

---

## 文档

📖 **[操作手册 docs/OPERATION.md](docs/OPERATION.md)**

包含完整的操控说明、手势使用指南、语音指令列表、面具系统说明、常见问题排查等。

---

## 许可证

MIT License

---

<p align="center">

```
[████████████████████████████████████████] 100%
> SYSTEM ONLINE. ALL NODES COMPROMISED.
> 系统在线。所有节点已沦陷。
```

**HackSim v1.0**

</p>
