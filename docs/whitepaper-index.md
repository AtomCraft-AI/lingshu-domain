# 《灵数奇缘》白皮书索引与官网内容映射

本文档作为本官网仓库（`lingshu-domain`）对接原始白皮书的**导航与迭代基线**。白皮书上游仍在持续更新，本仓库不直接全量拷贝 90+ 页原文，而是通过**结构化摘要 + 上游直链映射**的方式保障官网迭代既能离线快速参考，又不会与上游真源脱节。

---

## 一、上游真源与开源生态

| 项目 | 地址 | 说明 |
| --- | --- | --- |
| **《灵数奇缘》项目白皮书（在线）** | https://luv-sense-digital.readthedocs.io/zh-cn/latest/index.html | 原始策划、世界观、角色、玩法、开发进度与社区文档 |
| **白皮书文档源码仓库** | https://github.com/IppClub/LSD-doc | ReadTheDocs 文档上游仓库 |
| **Game 0 游戏工程** | https://github.com/IppClub/LSD | 游戏主工程代码（MIT 协议） |
| **Dora SSR 游戏引擎** | https://github.com/IppClub/Dora-SSR | 自研开源跨平台 2D 游戏引擎（MIT 协议，[Gitee 备份](https://gitee.com/pig/Dora-SSR.git)） |
| **Yuescript 编程语言** | https://github.com/pigpigyyy/Yuescript | 引擎生态脚本语言（MIT 协议，[Gitee 备份](https://gitee.com/pig/Yuescript.git)） |

---

## 二、白皮书四大板块索引

> 基准前缀：`https://luv-sense-digital.readthedocs.io/zh-cn/latest/`

### 1. 了解《灵数奇缘》（`summary/`）
- [特色](https://luv-sense-digital.readthedocs.io/zh-cn/latest/summary/feature.html) — 社区驱动、共享资产、平等自治理念
- [计划](https://luv-sense-digital.readthedocs.io/zh-cn/latest/summary/plan.html) — 长期规划（Game 0、IP 拓展、社区运营与 DAO 构想）
- [进程](https://luv-sense-digital.readthedocs.io/zh-cn/latest/summary/progress.html) — 早期美术/UI/PV 里程碑与项目历史
- [展示](https://luv-sense-digital.readthedocs.io/zh-cn/latest/summary/demo.html) — 阶段成果展示

### 2. 创作《灵数奇缘》（`gamedoc/`）
- [项目描述](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/project-description.html) — 项目名称释义、核心卖点、四环玩法概览
- [人物总览（14 位角色）](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/characters/index.html) — 详见 [docs/characters.md](./characters.md)
- [故事与表里世界观](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/story.html) — 表里世界、熵增加速、低熵社会与重要组织
- [场景设定](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/setting/scene.html) — 幽兰草军事学院及各室内功能区、外部区域
- [怪物设定](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/setting/monster.html) — α/β/γ 辐射变异生态与代表怪物（饕餮、山魈王等）
- [辅助机设定](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/setting/machine.html) — 防御/攻击/移动增强型辅助机与光学迷彩设定
- [主题与创意来源](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/theme.html) — 「幽灵车手」故事、Playbor 与数据/灵魂思考
- [剧本（Game 0）](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/story-scripting/game0/index.html) — [游戏设定](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/story-scripting/game0/game-settings.html) / [剧情梗概](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/story-scripting/game0/game-summary.html) / [主要人物](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/story-scripting/game0/main-character.html) / [对话剧本](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/story-scripting/game0/dialogue-script.html) / [开场动态漫画脚本](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/story-scripting/game0/opening-pv.html)
- [游戏玩法](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/gameplay/index.html) — [Game 0 玩法](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/gameplay/game0/index.html)、[制作需求](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/gameplay/game0/requirements/index.html)、[想法与设计](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/gameplay/game0/ideas/index.html)（含 AI 训练三想、人物缺陷词条、战场玩法等）
- [配乐和音效](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/music-sound.html) — EDM × 国风 OST 方向与试听
- [美术风格](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/art-style.html) — 新国风：中华少数民族文化 × 赛博朋克/潮牌时尚
- [技术开发](https://luv-sense-digital.readthedocs.io/zh-cn/latest/gamedoc/technical-description/index.html) — Dora SSR 引擎、编程语言与开发入门

### 3. Game 0 开发规划（`development/game0/`）
- [Game 0 开发规划总入口](https://luv-sense-digital.readthedocs.io/zh-cn/latest/development/game0/index.html)
- [当前开发进度](https://luv-sense-digital.readthedocs.io/zh-cn/latest/development/game0/progress.html) — 持续更新的实时进度、验证结论与下一轮目标
- [路线图与任务表](https://luv-sense-digital.readthedocs.io/zh-cn/latest/development/game0/roadmap.html) / [全内容可玩版方案](https://luv-sense-digital.readthedocs.io/zh-cn/latest/development/game0/mvp-playable-plan.html) / [技术与数据设计](https://luv-sense-digital.readthedocs.io/zh-cn/latest/development/game0/technical-design.html)

### 4. 参与《灵数奇缘》（`community/`）
- [活动与加入社区](https://luv-sense-digital.readthedocs.io/zh-cn/latest/community/activity.html) — 贡献流程与交流渠道
- [开放资产](https://luv-sense-digital.readthedocs.io/zh-cn/latest/community/open-assets.html) — 开源项目与社区 NFT/素材入口
- [版权与授权规则](https://luv-sense-digital.readthedocs.io/zh-cn/latest/community/licencing.html) — MIT 代码授权 + Level 1（类 CC BY 4.0）社区资产共享规则
- [资金](https://luv-sense-digital.readthedocs.io/zh-cn/latest/community/funding.html) / [贡献者](https://luv-sense-digital.readthedocs.io/zh-cn/latest/community/contributors.html)

---

## 三、官网现行模块 ↔ 白皮书映射与迭代缺口

| 官网模块 / 规划方向 | 当前状态 | 对应代码位置 | 对应白皮书来源 | 后续迭代建议 |
| --- | --- | --- | --- | --- |
| **Hero 首屏 & 预告弹窗** | 已上线 | `src/App.tsx` (`#top`) | `gamedoc/project-description.html`, `opening-pv.html` | 可接入真实开场 PV 视频或动态漫画分镜预览 |
| **01 / 表里世界观切换** | 已上线 | `src/App.tsx` (`#world`) | `gamedoc/story.html`, `game-settings.html` | 可补充「命运议会 / 数据银行 / 解决方案公司 / 刍狗 / 断网」五大势力图谱 |
| **02 / 游戏玩法与 AI 训练演示** | 已上线 | `src/App.tsx` (`#gameplay`), `src/data/index.ts` | `gamedoc/project-description.html`, `gameplay/game0/ideas/` | 可细化「人物缺陷词条」「决策树可视化」与实战演示片段 |
| **03 / 角色档案** | 部分上线（5/14） | `src/App.tsx` (`#characters`), `src/data/index.ts` | `gamedoc/characters/*.html` | 逐步补齐其余 9 位角色（含主角、达可·太平、阿岩、默翎/默羽、余梓绛、向阳珄、王子乔、维卡双子），并支持立绘/Q版/设定稿切换 |
| **04 / 场景档案** | 已上线（5 场景） | `src/App.tsx` (`#scenes`), `src/data/index.ts` | `gamedoc/setting/scene.html` | 本地 `public/assets/` 已有学院备战室、研发室、训练室、休息室、VR 训练场、废弃工厂、地铁站等大量设定图，可做学院内部子图集 |
| **变异观察记录** | 已上线（α/β/γ 概览） | `src/App.tsx` (`.bestiary-section`) | `gamedoc/setting/monster.html` | 可补充具体怪物档案卡（饕餮、山魈王等） |
| **辅助机图鉴** | 尚未上线 | — | `gamedoc/setting/machine.html`, `auxiliary-machines.html` | 新增防御/攻击/移动三型辅助机与光学迷彩设定板块 |
| **05 / GAME 0 故事篇章** | 已上线（3 章梗概） | `src/App.tsx` (`#story`), `src/data/index.ts` | `story-scripting/game0/game-summary.html` | 可关联「幽灵车手」项目主题故事与多结局提示 |
| **美术风格 & OST 音乐** | 尚未上线 | — | `gamedoc/art-style.html`, `music-sound.html` | 展示「少数民族文化 × 赛博朋克」角色设计案例（如玉/李叶那/万薇莉）及 EDM × 国风 OST 试听 |
| **开发进度 & 开源生态** | 尚未独立成屏 | 页脚/社区区有提及 | `development/game0/progress.html`, `community/open-assets.html` | 增加 Dora SSR 引擎、开源仓库卡片与最新开发动态入口 |
| **社区共创与版权说明** | 已上线 | `src/App.tsx` (`#community`, `footer`) | `community/activity.html`, `community/licencing.html` | 展示贡献者鸣谢、开放资产入口与清晰授权说明 |

---

## 四、本地已有但尚未上站的静态素材（`public/assets/`）

当前 `public/assets/` 共存放 **50 张**美术资源，页面已使用 **16 张**，其余 **34 张**可直接用于后续官网迭代：

- **角色 Q 版（6 张）**：`Q-ninilite.png`、`Q-liyena.png`、`Q-liyena-update.png`、`Q-villywan.png`、`Q-wuyun.png`、`Q-yu.png`
- **角色设定稿与旧版立绘（9 张）**：`ninilite-d.jpg`、`liyena.png`、`liyena-d.jpg`、`wuyun-d.jpg`、`yu-d.jpg`、`yu-buddha-d.jpg`、`yu-figure-design.jpg`、`yu-figure-design1.jpg`、`yu-v1.jpg`、`yu-v2.jpg`（共 10 张，含玉的多版本与佛陀机甲设定）
- **幽兰草军事学院室内设计（13 张）**：`base-design.jpg`、`base-hd-d.jpg`、`base-launch.jpg`、`base-launch-d.jpg`、`base-rd.jpg`、`base-rd-d.jpg`、`base-rest.jpg`、`base-rest-d.jpg`、`base-rest-d1.jpg`、`base-training.jpg`、`base-training-d.jpg`、`base-training-d1.jpg`、`vr-training.jpg`
- **其他场景与概念图（5 张）**：`factory.jpg`、`kongquewu.jpg`、`loop-tower-a.png`、`l-s-q-y.jpg`、`metro-station.jpg`
