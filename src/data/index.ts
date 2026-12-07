export const DOC_ROOT = 'https://luv-sense-digital.readthedocs.io/zh-cn/latest/'

export const EXTERNAL_LINKS = {
  whitepaper: `${DOC_ROOT}index.html`,
  worldStory: `${DOC_ROOT}gamedoc/story.html`,
  gameSummary: `${DOC_ROOT}gamedoc/story-scripting/game0/game-summary.html`,
  communityActivity: `${DOC_ROOT}community/activity.html`,
  openAssets: `${DOC_ROOT}community/open-assets.html`,
  licensing: `${DOC_ROOT}community/licencing.html`,
  progress: `${DOC_ROOT}development/game0/progress.html`,
  repoGame: 'https://github.com/IppClub/LSD',
  repoEngine: 'https://github.com/IppClub/Dora-SSR',
  repoDocs: 'https://github.com/IppClub/LSD-doc',
} as const

export const NAV_ITEMS = [
  { id: 'world', label: '世界观' },
  { id: 'gameplay', label: '玩法' },
  { id: 'characters', label: '角色' },
  { id: 'scenes', label: '场景' },
  { id: 'story', label: '剧情' },
  { id: 'community', label: '共创' },
] as const

export type WorldLayerKey = 'surface' | 'reality'

export type WorldLayer = {
  key: WorldLayerKey
  title: string
  subtitle: string
  image: string
  imageAlt: string
  headline: string
  body: string
  note: string
}

export const WORLD_LAYERS: WorldLayer[] = [
  {
    key: 'surface',
    title: '表世界',
    subtitle: '灵数幻境',
    image: '/assets/outerheaven.jpg',
    imageAlt: '表世界的地表秘境',
    headline: '末世之下，训练小队重返地表。',
    body: '太阳异常辐射催生出变异生命，人类退守地下城「人类之笼」。你以幽兰草军事学院教官的身份招募学员、演练战术，在失守的地表寻找一线生机。',
    note: '《记忆保管协议》封存现实认知后，大多数人将这里视作唯一真实。',
  },
  {
    key: 'reality',
    title: '里世界',
    subtitle: '低熵社会',
    image: '/assets/frozencity.jpg',
    imageAlt: '里世界的地下城市',
    headline: '身体沉睡，大脑持续产出智力数据。',
    body: '无限能源加速了地球熵增。人类转向低温维生与脑机接入，用沉浸式游戏替代高能耗生活；你每一次闯关与抉择，都在为现实科研拆解算力难题。',
    note: '解决方案公司测算，这是度过熵增危机的最优解——成功率仍不足 10%。',
  },
]

export type GameplayMode = {
  id: string
  index: string
  title: string
  subtitle: string
  image: string
  description: string
}

export const GAMEPLAY_MODES: GameplayMode[] = [
  {
    id: 'action',
    index: '01',
    title: '亲身示范',
    subtitle: '2D 横版动作',
    image: '/assets/gameplay-platformer.jpg',
    description: '操纵导师替身，用近现代与科幻武器观察敌方前摇与属性克制。你的每一次走位与开火，都会作为原始样本被记录下来。',
  },
  {
    id: 'learning',
    index: '02',
    title: '训练智能',
    subtitle: '决策树 / Q-Learning',
    image: '/assets/gameplay-AI-training.jpg',
    description: '采集到的操作数据会转化为可读的战斗决策树。学员并非套用预设脚本，而是从你的习惯中长出自己的应对逻辑。',
  },
  {
    id: 'bond',
    index: '03',
    title: '建立羁绊',
    subtitle: '学院经营与养成',
    image: '/assets/gameplay-making.jpg',
    description: '推进章节、日常通讯、招募新成员，陪学员直面并克服各自的「缺陷词条」，解锁新的能力与信任关系。',
  },
  {
    id: 'tactics',
    index: '04',
    title: '战术调遣',
    subtitle: '即时战术编队',
    image: '/assets/gameplay-RTT.jpg',
    description: '实战中由你亲手训练的小队自主作战，你只操作导师替身并下达战术指令，让不同风格的 AI 在协作中接受检验。',
  },
]

export const TRAINING_STAGES = [
  { threshold: 25, label: '威胁感知', detail: '已记录敌方前摇样本' },
  { threshold: 50, label: '距离判定', detail: '已建立安全射程阈值' },
  { threshold: 75, label: '弱点瞄准', detail: '已生成绕侧与破甲分支' },
  { threshold: 100, label: '自主决策', detail: '决策树收敛，可投入实战编队' },
] as const

export type Character = {
  id: string
  name: string
  en: string
  role: string
  image: string
  chibi: string
  color: string
  quote: string
  description: string
  tags: string[]
  stats: [string, string][]
  docUrl: string
}

export const CHARACTERS: Character[] = [
  {
    id: '01',
    name: '妮妮莉特',
    en: 'NINILITE',
    role: '领航员 / 职业顾问',
    image: '/assets/ninilite.png',
    chibi: '/assets/Q-ninilite.png',
    color: '#e85d3f',
    quote: '无论这个世界变成什么样，我都会陪在你身边。',
    description: '每位玩家最初遇见的同伴，以猎头顾问身份将你引入幽兰草军事学院。在日复一日的情报协助与同行中，她开始怀疑自己被写入的使命。',
    tags: ['情报分析', '初始同伴', '自主意识'],
    stats: [
      ['年龄', '15'],
      ['种族', 'AI / 后人类'],
      ['身高', '165 cm'],
      ['身份', '学院领航员'],
    ],
    docUrl: `${DOC_ROOT}gamedoc/characters/ninilite.html`,
  },
  {
    id: '02',
    name: '李叶那',
    en: 'LI YENA',
    role: '侦查先锋 / 前街舞舞者',
    image: '/assets/liyena-update.png',
    chibi: '/assets/Q-liyena-update.png',
    color: '#d9a44a',
    quote: '会受伤又怎么样？害怕就躲开，我来对付这些家伙。',
    description: '离开舞台来到反抗军学园的佤族少女。多年街舞练就的协调性与爆发力让她成为冲在最前的侦查员，直率仗义，私下正努力戒烟。',
    tags: ['高机动', '近身侦查', '街舞体态'],
    stats: [
      ['年龄', '19'],
      ['专业', '侦查'],
      ['身高', '170 cm'],
      ['生日', '02 / 20'],
    ],
    docUrl: `${DOC_ROOT}gamedoc/characters/liyena.html`,
  },
  {
    id: '03',
    name: '万薇莉',
    en: 'VILLY WAN',
    role: '阵地防卫 / 机械操控',
    image: '/assets/villywan.png',
    chibi: '/assets/Q-villywan.png',
    color: '#5f97e8',
    quote: '只要是我决定的事，谁也别想阻挡我的“威力——万”啦。',
    description: '来自群山秘境的少女，身着克莱因蓝苗族蜡染裙与防晒透明雨衣。擅长畜牧、重型机械和动作游戏，不善数学却执意要做出自己的电子游戏。',
    tags: ['大型机械', '阵地防卫', '蜡染银饰'],
    stats: [
      ['年龄', '13'],
      ['专业', '防卫'],
      ['身高', '151 cm'],
      ['生日', '10 / 25'],
    ],
    docUrl: `${DOC_ROOT}gamedoc/characters/villywan.html`,
  },
  {
    id: '04',
    name: '乌云',
    en: 'WUYUN',
    role: '地面反抗者 / 异常个体',
    image: '/assets/wuyun.png',
    chibi: '/assets/Q-wuyun.png',
    color: '#9b83e8',
    quote: '我知道，你不属于这里。',
    description: '服务器日志中无法清除的异常存在，在蒙语中寓意“智慧”。他身着牛仔与康巴服饰穿梭于地表，不断追问另一个世界的真相，试图打破系统的牢笼。',
    tags: ['现实记忆', '神枪手', '觉醒 AI'],
    stats: [
      ['年龄', '35'],
      ['身高', '186 cm'],
      ['区域', '地表 / 数据层'],
      ['状态', '连接异常'],
    ],
    docUrl: `${DOC_ROOT}gamedoc/characters/wuyun.html`,
  },
  {
    id: '05',
    name: '玉',
    en: 'YU',
    role: '拟人智能 / 修行者',
    image: '/assets/yu.png',
    chibi: '/assets/Q-yu.png',
    color: '#d8be73',
    quote: '当情感消散，我是否会抵达真正的自由？',
    description: '由无数参与者共享算力自然演化而成的拟人 AI，身着傣族公主服饰、背后悬浮多臂佛陀机甲。她能够改写游戏世界代码，也在觉醒中逐渐远离人类情感。',
    tags: ['代码改写', '佛陀机甲', '算力演化'],
    stats: [
      ['种族', '拟人 AI'],
      ['身高', '170 cm'],
      ['起源', '分布式实验'],
      ['能力', '世界改写'],
    ],
    docUrl: `${DOC_ROOT}gamedoc/characters/yu.html`,
  },
]

export type SceneItem = {
  id: string
  name: string
  image: string
  tag: string
  description: string
}

export const SCENES: SceneItem[] = [
  {
    id: 'A-01',
    name: '幽兰草军事学院',
    image: '/assets/base-hq.jpg',
    tag: '安全区 · 学院基地',
    description: '坐落于地下城边缘。指挥室、VR 训练场、武器研发室与备战室，共同构成学员们在末世里的栖身之所。',
  },
  {
    id: 'A-02',
    name: '人类遗迹',
    image: '/assets/abandoncity.jpg',
    tag: '高危区 · 地表探索',
    description: '旧时代城市被疯长的植被与锈蚀吞没。小队在此搜寻遗留物资，也直面受辐射异变的未知生物。',
  },
  {
    id: 'A-03',
    name: '世界地铁',
    image: '/assets/metro-light.jpg',
    tag: '缓冲区 · 地下动脉',
    description: '贯穿地下城的轨道与流言枢纽。灯光照不到的废弃站台深处，藏着通往另一层真相的裂缝。',
  },
  {
    id: 'A-04',
    name: '地下城市',
    image: '/assets/frozencity.jpg',
    tag: '人类之笼 · 城区',
    description: '地表失守后的最后聚居地。钢铁穹顶维系着秩序与供给，也悄然收紧了人们对外部世界的想象。',
  },
  {
    id: 'A-05',
    name: '脆弱的世外桃源',
    image: '/assets/outerheaven.jpg',
    tag: '未知区 · 群山聚落',
    description: '远离工业遗址的秘境山谷。居民重新耕作并尝试与变异生命共处，守着随时可能被打碎的宁静。',
  },
]

export type MutationItem = {
  symbol: string
  name: string
  summary: string
}

export const MUTATIONS: MutationItem[] = [
  {
    symbol: 'α',
    name: '物质变化型',
    summary: '远古基因被激活并伴随金属化改造，山海异兽的轮廓长出机械骨骼。',
  },
  {
    symbol: 'β',
    name: '返祖与拟人异变',
    summary: '生物返祖异化为饕餮、山魈王等异兽；旧时代 AI 也萌生人格与族群意识。',
  },
  {
    symbol: 'γ',
    name: '机械变异型',
    summary: '机械体脱离人类原始程序自主演化，开始将自己视作地表的新主人。',
  },
]

export type ChapterItem = {
  index: string
  label: string
  title: string
  summary: string
  status: string
  sceneImage: string
  personImage: string
}

export const CHAPTERS: ChapterItem[] = [
  {
    index: '01',
    label: '第一章',
    title: '保护与调查',
    summary: '受托保护妮妮莉特的你抵达幽兰草军事学院。地下城电子屏一夜之间被神秘图像替换，自称知道你来历的乌云现身，地面调查队就此成形。',
    status: '接触事件 · 小队集结',
    sceneImage: '/assets/base-hq.jpg',
    personImage: '/assets/ninilite.png',
  },
  {
    index: '02',
    label: '第二章',
    title: '协作与信标',
    summary: '从地下城追查至地表遗迹与废弃工厂，新伙伴陆续常驻学院。断网组织基地深处的巨型射灯即将启动，两界之间第一次出现真正的通道。',
    status: '工厂潜入 · 通道开启',
    sceneImage: '/assets/metro-dark.jpg',
    personImage: '/assets/wuyun.png',
  },
  {
    index: '03',
    label: '第三章',
    title: '代价与承诺',
    summary: '怪物总攻撕裂学院防线，玉在救援中展露篡改代码之力，却也一步步远离人类情感。你必须抉择：守住这里，还是回到被遗忘的现实。',
    status: '学院防卫 · 最终抉择',
    sceneImage: '/assets/abandoncity.jpg',
    personImage: '/assets/yu.png',
  },
]

export type TrailerFrame = {
  image: string
  title: string
  caption: string
}

export const TRAILER_FRAMES: TrailerFrame[] = [
  {
    image: '/assets/hero-world.png',
    title: '当地表成为遗迹',
    caption: '异常太阳辐射改写生态，人类退守地下城「人类之笼」。',
  },
  {
    image: '/assets/abandoncity.jpg',
    title: '当灵魂成为数据',
    caption: '灵数幻境承诺：让身体沉睡，大脑在玩乐中拯救世界。',
  },
  {
    image: '/assets/base-hq.jpg',
    title: '当你教会他们思考',
    caption: '每一次操作示范，都会沉淀为同伴自己的战斗逻辑。',
  },
  {
    image: '/assets/outerheaven.jpg',
    title: '你还会选择醒来吗？',
    caption: '灵数奇缘 · Luv Sense Digital / Game 0',
  },
]

export const CONTRIBUTION_LANES = [
  {
    id: 'tech',
    title: '技术开发',
    detail: 'Dora SSR 引擎 · Lua / Yuescript · AI 决策树',
    url: EXTERNAL_LINKS.repoGame,
  },
  {
    id: 'art',
    title: '美术创作',
    detail: '角色立绘 · 民族风设定 · Spine 动画与场景',
    url: EXTERNAL_LINKS.openAssets,
  },
  {
    id: 'audio',
    title: '配乐音效',
    detail: 'EDM × 国风原声 · 战场环境音与交互 SFX',
    url: `${DOC_ROOT}gamedoc/music-sound.html`,
  },
  {
    id: 'writing',
    title: '文案策划',
    detail: '世界观扩展 · 14 位角色支线 · Game 0 剧本',
    url: EXTERNAL_LINKS.repoDocs,
  },
] as const
