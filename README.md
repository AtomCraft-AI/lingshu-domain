# 灵数奇缘 · Luv Sense Digital (Ling Shu Domain)

《灵数奇缘》项目概念官网，基于 React + TypeScript + Vite + Tailwind CSS + GSAP 构建。

## 目录结构

```text
lingshu-domain/
├── public/
│   └── assets/            # 游戏美术与场景静态资源
├── src/
│   ├── components/
│   │   ├── SignalField.tsx # 信号场动态背景组件
│   │   └── ui/            # shadcn/ui 基础组件库（保留扩展）
│   ├── data/
│   │   └── index.ts       # 角色、场景、玩法与剧情章节数据及类型
│   ├── hooks/
│   │   ├── useCinematicMotion.ts # GSAP 滚动与叙事动效逻辑
│   │   └── use-mobile.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── styles/
│   │   ├── index.css      # Tailwind 入口与主题变量
│   │   ├── App.css        # 主体页面样式
│   │   ├── redesign.css   # 视觉重设计覆盖样式
│   │   └── motion.css     # 动效与过渡样式
│   ├── App.tsx            # 应用主组件
│   └── main.tsx           # 应用入口
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

## 开发与构建

```bash
# 安装依赖
npm install

# 启动开发服务器 (默认端口 3000)
npm run dev

# 类型检查与生产构建
npm run build

# 代码规范检查
npm run lint

# 本地预览构建产物
npm run preview
```
