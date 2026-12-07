# 灵数奇缘 · Luv Sense Digital (Ling Shu Domain)

> **一个教 AI 玩游戏的游戏** —— 灵魂 + 数据 + 感情连接  
> 《灵数奇缘》（`L·S·D`）开源社区驱动文创与技术项目的概念官网仓库。

---

## 项目简介

《灵数奇缘》是一个由社区共同驱动的原创文创与技术项目，融合 **2D 横版动作 + AI 训练养成 + 即时战术** 玩法，围绕「表里双层世界观」「低熵社会与 Playbor」「中华少数民族文化 × 赛博朋克新国风」展开叙事。

本仓库用于建设与迭代《灵数奇缘》官方概念网站，后续所有官网内容扩充、文案校准与视觉专题均以**原始项目白皮书**为真源依据。

---

## 原始白皮书与上游生态

- **在线项目白皮书（完整真源）**：https://luv-sense-digital.readthedocs.io/zh-cn/latest/index.html
  - [项目特色与社区理念](https://luv-sense-digital.readthedocs.io/zh-cn/latest/summary/feature.html)
  - [世界观与表里故事](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/story.html)
  - [全 14 位角色设定](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/characters/index.html)
  - [场景 / 怪物 / 辅助机设定](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/setting/scene.html)
  - [Game 0 剧情梗概](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/story-scripting/game0/game-summary.html)
  - [Game 0 当前开发进度](https://luv-sense-digital.readthedocs.io/zh-cn/latest/development/game0/progress.html)
  - [社区活动](https://luv-sense-digital.readthedocs.io/zh-cn/latest/community/activity.html) · [开放资产](https://luv-sense-digital.readthedocs.io/zh-cn/latest/community/open-assets.html) · [版权与授权](https://luv-sense-digital.readthedocs.io/zh-cn/latest/community/licencing.html)
- **相关上游开源仓库**：
  - 白皮书文档源码：[IppClub/LSD-doc](https://github.com/IppClub/LSD-doc)
  - Game 0 游戏工程：[IppClub/LSD](https://github.com/IppClub/LSD)
  - 自研开源 2D 引擎 Dora SSR：[IppClub/Dora-SSR](https://github.com/IppClub/Dora-SSR)（[Gitee 备份](https://gitee.com/pig/Dora-SSR.git)）
  - 生态脚本语言 Yuescript：[pigpigyyy/Yuescript](https://github.com/pigpigyyy/Yuescript)（[Gitee 备份](https://gitee.com/pig/Yuescript.git)）

---

## 仓库迭代文档（`docs/`）

为避免与上游 90+ 页持续更新的白皮书产生版本漂移，本仓库在 `docs/` 中维护面向官网迭代的结构化索引与设定基线：

| 文档 | 内容说明 |
| --- | --- |
| [docs/whitepaper-index.md](./docs/whitepaper-index.md) | 白皮书四大板块完整目录、**官网现行模块 ↔ 白皮书映射表**、待扩展缺口与本地 50 张静态素材盘点 |
| [docs/world-and-gameplay.md](./docs/world-and-gameplay.md) | 创意缘起、表里双层世界观、核心组织、场景/辐射变异/辅助机设定、Game 0 四环玩法与三章剧情大纲 |
| [docs/characters.md](./docs/characters.md) | 全 14 位角色档案基线（区分已上线 5 位与待扩展 9 位，附视觉/民族关键词与白皮书原链接） |

---

## 官网当前模块与特性

- **启动序列与环境音**：入场连接动画、Web Audio 合成低频环境音开关、Canvas 信号场粒子背景（`SignalField`）与全局滚动进度指示。
- **表里世界观分屏（`#world`）**：可切换「表世界 · 灵数幻境」与「里世界 · 低熵社会」双重视角，附扫描光效与白皮书设定直链。
- **核心玩法与交互式 AI 训练演示（`#gameplay`）**：GSAP ScrollTrigger 驱动的四环玩法卷轴展示，内置可点击采样的决策树训练进度交互。
- **角色档案影院（`#characters`）**：支持点击、键盘左右方向键及触控滑动切换（当前已上线 5 位核心角色，支持按角色主题色动态联动）。
- **场景档案与变异观察记录（`#scenes`）**：横向胶片式五大场景巡览 + α/β/γ 三类辐射变异生态条目。
- **GAME 0 故事篇章与世界预告（`#story`）**：三章剧情卡片切换与四幕式预告弹窗。
- **社区共创入口（`#community`）**：技术、美术、配乐、文案四大贡献方向与白皮书/社区活动直链。

---

## 技术栈

- **框架与构建**：React 19 + TypeScript 5.9 + Vite 7
- **样式与组件**：Tailwind CSS 3 + 模块化原生 CSS（`tokens.css` / `site.css`）+ shadcn/ui + Lucide Icons

---

## 目录结构

```text
lingshu-domain/
├── docs/                          # 面向官网迭代的白皮书索引与设定基线
│   ├── whitepaper-index.md        # 白皮书全目录、官网模块映射与素材盘点
│   ├── world-and-gameplay.md      # 世界观、生态、玩法与剧情基线
│   └── characters.md              # 全 14 位角色档案基线
├── public/
│   └── assets/                    # 游戏立绘、Q版、场景与玩法静态资源（50 张）
├── src/
│   ├── components/
│   │   ├── BrandMark.tsx          # 品牌徽标组件
│   │   ├── Footer.tsx             # 页脚组件
│   │   ├── Navbar.tsx             # 顶栏与移动端抽屉导航
│   │   ├── SignalField.tsx        # 信号场 Canvas 背景组件
│   │   ├── TrailerModal.tsx       # 概念预览弹窗
│   │   └── ui/                    # shadcn/ui 基础组件库（保留扩展）
│   ├── sections/                  # 页面主区块（Hero/World/Gameplay/Characters/Scenes/Story/Community）
│   ├── data/
│   │   └── index.ts               # 全站结构化内容数据与外部白皮书链接
│   ├── hooks/
│   │   ├── usePageEffects.ts      # 滚动进度、可视区显现、弹窗锁滚动与键盘事件
│   │   └── use-mobile.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── styles/
│   │   ├── index.css              # Tailwind 与样式总入口
│   │   ├── tokens.css             # 统一色板、字体、间距与层级变量
│   │   └── site.css               # 响应式与交互样式
│   ├── App.tsx                    # 应用主装配组件
│   └── main.tsx                   # 应用入口
├── components.json
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 本地开发与构建

```bash
# 安装依赖
npm install

# 启动开发服务器（默认端口 3000）
npm run dev

# TypeScript 类型检查与生产构建
npm run build

# ESLint 代码规范检查
npm run lint

# 本地预览构建产物
npm run preview
```

---

## 版权与社区声明

- **程序代码**：《灵数奇缘》开源工程（如 Dora SSR、Yuescript、Game 0 游戏工程代码）遵循 **MIT** 开源协议。
- **IP 与社区非代码资产（美术、文案、设定、配乐等）**：版权归属《灵数奇缘》社区共有。根据白皮书 [版权与授权规则](https://luv-sense-digital.readthedocs.io/zh-cn/latest/community/licencing.html)，社区资产面向贡献者提供类 **CC BY 4.0（Level 1）** 的共享授权——保留并展示对《灵数奇缘》社区的署名与来源链接即可进行再创作与分发。
- 本仓库为基于白皮书内容制作的概念官网工程，欢迎参与社区共创与页面迭代。
