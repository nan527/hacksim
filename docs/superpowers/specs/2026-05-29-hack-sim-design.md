# HackSim — 黑客模拟器设计文档

## 概述

一个纯前端 Web 应用，模拟黑客操作面板。所有"攻击"和"入侵"均为视觉模拟，无真实安全风险。目标是打造炫酷的交互体验，适合个人娱乐、社交媒体展示和前端技术学习。

## 技术栈

| 层级 | 技术 |
|------|------|
| 框架 | React 18 + TypeScript |
| 3D 引擎 | Three.js + @react-three/fiber |
| 人脸识别 | MediaPipe Face Mesh |
| 手势识别 | MediaPipe Hands |
| 语音命令 | Web Speech API (SpeechRecognition) |
| 状态管理 | Zustand |
| 样式 | Tailwind CSS + CSS Modules |
| 构建 | Vite |

## 布局

主从布局（Hero + Sidebar）：

```
┌─────────────────────────────┬──────────┐
│                             │          │
│       3D 地球 (主视觉)       │  人脸摄像 │
│                             │  头 + 面具 │
│                             │          │
│                             ├──────────┤
│                             │  数据面板  │
│                             │  指标/拓扑 │
├─────────────────────────────┴──────────┤
│           终端模拟器 (底部)              │
└─────────────────────────────────────────┘
```

视觉风格：矩阵绿（黑色背景 + 绿色字符 + 代码雨）

## 模块设计

### 模块 1: 3D 地球

**功能：**
- Three.js Sphere + 地球贴图
- 大气层光晕（ShaderMaterial）
- 星空背景粒子
- 鼠标拖拽旋转、滚轮缩放
- 主要城市坐标标记，脉冲光圈动画
- 攻击线路：贝塞尔曲线连接城市，粒子沿线移动，颜色渐变（绿→黄→红）

**交互：**
- 鼠标拖拽：旋转地球
- 滚轮：缩放
- 握拳手势：触发随机攻击线路
- 张开手掌：暂停/恢复动画
- 语音"hack"：触发全球攻击序列

### 模块 2: 人脸识别 + 黑客面具

**Pipeline：**
Webcam Stream → MediaPipe Face Mesh (468 landmarks) → Canvas 2D 叠加 → 显示

**面具样式（4 种，数字键 1-4 切换）：**
1. Anonymous (V for Vendetta)
2. Skull (骷髅)
3. Cyber (赛博面具)
4. Matrix (矩阵代码脸)

**实现：**
- SVG 矢量素材，支持任意缩放
- 根据 Face Mesh 关键点位置/缩放/旋转实时变换面具
- Canvas 2D 叠加在摄像头画面上

### 模块 3: 终端模拟器

**功能：**
- 仿 Kali Linux 终端外观
- 打字机效果（字符逐个显示，随机延迟）
- 进度条动画 [■■■■■□□□□□]
- 代码雨背景效果（可开关）

**预设命令：**

| 命令 | 效果 |
|------|------|
| `hack --target [IP]` | 模拟渗透攻击序列 |
| `scan --network` | 模拟网络扫描 + 进度条 |
| `crack --password` | 密码破解动画 + ACCESS GRANTED |
| `download --files` | 假文件传输进度条 |
| `shield --up` | 启动防火墙动画 |
| `help` | 显示所有可用命令 |

### 模块 4: 数据可视化面板

**组件：**
- 实时跳动指标卡片（packets/sec, threats, nodes, data exfiltrated）
- 网络拓扑图（Canvas 绘制节点+连线，点击触发入侵动画）
- 流量波形图（实时滚动折线图）
- 威胁矩阵（网格热力图）

### 模块 5: 虚拟操作场景

4 种触发序列，每种有多个入口（键盘/语音/手势/终端）：

| 场景 | 触发 | 效果 |
|------|------|------|
| 全球攻击 | F1 / "hack" / ✊ | 10+ 攻击线路同时出现 → 粒子飞向目标 → 城市红光闪烁 → 屏幕震动 → "SYSTEM COMPROMISED" |
| 密码破解 | F2 / "crack" | 终端飞速滚动字符 → 逐位锁定 → 进度条 → "ACCESS GRANTED" + 全屏闪光 |
| 网络入侵 | F3 / "scan" | 拓扑节点逐个变红 → 防火墙闪烁 → 数据流涌动 → "BREACH DETECTED" |
| 数据窃取 | F4 / "download" | 文件列表滚动 → 传输进度条 → "DOWNLOAD COMPLETE" + 文件图标雨 |

## 控制方式

### 键盘快捷键

| 按键 | 功能 |
|------|------|
| F1 | 全球攻击序列 |
| F2 | 密码破解 |
| F3 | 网络入侵 |
| F4 | 数据窃取 |
| 1-4 | 切换面具 |
| Space | 暂停/恢复 |
| Esc | 重置视角 |
| Tab | 聚焦终端 |

### 语音命令

| 命令 | 功能 |
|------|------|
| "hack" | 触发攻击 |
| "crack" | 密码破解 |
| "scan" | 网络扫描 |
| "download" | 数据窃取 |
| "shield" | 启动防火墙 |
| "stop" | 停止所有 |

### 手势控制（MediaPipe Hands）

| 手势 | 功能 |
|------|------|
| ✊ 握拳 | 触发攻击 |
| 🖐 张手 | 暂停/恢复 |
| ☝ 指向 | 选择节点 |
| ✌ 剪刀 | 切换面板 |

## 状态管理

使用 Zustand 管理全局状态：

```typescript
interface HackSimStore {
  // 地球状态
  earthRotation: [number, number, number];
  earthZoom: number;
  attackLines: AttackLine[];
  isPaused: boolean;

  // 面具状态
  currentMask: 'anonymous' | 'skull' | 'cyber' | 'matrix';
  faceDetected: boolean;

  // 终端状态
  terminalHistory: TerminalLine[];
  isTyping: boolean;

  // 面板状态
  metrics: MetricsData;
  activeSequence: SequenceType | null;

  // 输入状态
  voiceEnabled: boolean;
  gestureEnabled: boolean;
}
```

## 项目结构

```
hack-sim/
├── public/
│   ├── textures/          # 地球贴图、星空
│   └── masks/             # 面具 SVG 素材
├── src/
│   ├── components/
│   │   ├── Earth/         # 3D 地球模块
│   │   ├── FaceMask/      # 人脸识别+面具
│   │   ├── Terminal/      # 终端模拟器
│   │   ├── Metrics/       # 数据面板
│   │   └── Layout/        # 布局组件
│   ├── hooks/
│   │   ├── useMediaPipe.ts
│   │   ├── useSpeechRecognition.ts
│   │   └── useKeyboardShortcuts.ts
│   ├── store/
│   │   └── useHackSimStore.ts
│   ├── sequences/         # 虚拟操作序列
│   │   ├── attackSequence.ts
│   │   ├── crackSequence.ts
│   │   ├── scanSequence.ts
│   │   └── downloadSequence.ts
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## 实施分阶段

1. **Phase 1 — 基础框架**：Vite + React + Tailwind + 布局 + Zustand store
2. **Phase 2 — 3D 地球**：Three.js 球体 + 贴图 + 攻击线路 + 手势控制
3. **Phase 3 — 终端模拟器**：打字机效果 + 预设命令 + 代码雨
4. **Phase 4 — 数据面板**：指标卡片 + 拓扑图 + 波形图
5. **Phase 5 — 人脸识别**：MediaPipe + 面具叠加
6. **Phase 6 — 语音命令**：Web Speech API 集成
7. **Phase 7 — 虚拟操作序列**：4 种触发序列动画
8. **Phase 8 — 打磨**：音效、过渡动画、响应式适配

## 约束

- 纯前端，无后端依赖
- 所有模拟均为假的，无真实安全操作
- 面具 SVG 素材需自行创建或使用开源资源
- MediaPipe 模型首次加载约 5MB，需 loading 状态
- Web Speech API 浏览器兼容性：Chrome 最佳
