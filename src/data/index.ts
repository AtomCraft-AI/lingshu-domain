export const DOC_ROOT = 'https://luv-sense-digital.readthedocs.io/zh-cn/latest/'

export type Character = {
  id: string
  name: string
  en: string
  role: string
  code: string
  image: string
  color: string
  quote: string
  description: string
  tags: string[]
  stats: [string, string][]
}

export const characters: Character[] = [
  {
    id: '01', name: '妮妮莉特', en: 'NINILITE', role: '领航员 / 情报专家', code: 'N-001', image: '/assets/ninilite.png', color: '#ff6848',
    quote: '无论这个世界变成什么样，我都会陪在你身边。',
    description: '温柔热心的游戏领航员，也是每位玩家的初始同伴。她负责搜集情报、提供建议，却逐渐在旅途中察觉自己被写入的使命，并开始寻找真正的自我。',
    tags: ['情报搜集', '旅行引导', '自主意识'], stats: [['年龄', '15'], ['种族', 'AI / 后人类'], ['身高', '165 CM'], ['专长', '情报分析']],
  },
  {
    id: '02', name: '李叶那', en: 'LI YENA', role: '学员 / 侦查', code: 'S-019', image: '/assets/liyena-update.png', color: '#e5b85c',
    quote: '会受伤又怎么样？害怕就躲开，我来对付这些家伙。',
    description: '富有正义感的前街舞舞者。她离开舞台来到反抗军学园，把多年舞蹈训练出的协调性与控制力带入战场，以直率和勇气守护同伴。',
    tags: ['近身侦查', '高机动', '小队先锋'], stats: [['年龄', '19'], ['专业', '侦查 SCOUT'], ['身高', '170 CM'], ['生日', '02 / 20']],
  },
  {
    id: '03', name: '万薇莉', en: 'VILLY WAN', role: '学员 / 防卫', code: 'D-013', image: '/assets/villywan.png', color: '#76a7ff',
    quote: '只要是我决定的事，谁也别想阻挡我的“威力——万”啦。',
    description: '来自群山秘境的元气少女，擅长畜牧与机械，也执着于制作属于自己的电子游戏。苗族蜡染、银饰与透明雨衣，让她成为末世里最鲜活的一抹颜色。',
    tags: ['阵地防卫', '机械操控', '动作游戏'], stats: [['年龄', '13'], ['专业', '防卫 DEFENCE'], ['身高', '151 CM'], ['生日', '10 / 25']],
  },
  {
    id: '04', name: '乌云', en: 'WUYUN', role: '觉醒者 / 异常个体', code: 'ERR-000', image: '/assets/wuyun.png', color: '#a990ff',
    quote: '我知道，你不属于这里。',
    description: '神出鬼没的地面生存者，服务器记录中的异常错误。他不断追问另一个世界的事，并试图联合玩家与 AI，阻止灵数幻境背后的计划。',
    tags: ['现实记忆', '系统异常', '断网组织'], stats: [['身份', '未知'], ['活动区域', '地表 / 数据层'], ['威胁等级', '未定义'], ['状态', '连接中断']],
  },
  {
    id: '05', name: '玉', en: 'YU', role: '拟人智能 / 修行者', code: 'AI-∞', image: '/assets/yu.png', color: '#e9cf85',
    quote: '当情感消散，我是否会抵达真正的自由？',
    description: '由无数参与者共享算力而生、从无到有成长的拟人 AI。她能够篡改游戏世界代码，也在能力觉醒的同时逐渐失去人类情感，走向无法被理解的“涅槃”。',
    tags: ['代码篡改', '机械守护者', '自我进化'], stats: [['种族', 'AI'], ['身高', '170 CM'], ['能力', '世界改写'], ['目标', '进化与自由']],
  },
]

export const scenes = [
  { id: 'A-01', name: '幽兰草军事学院', en: 'ORCHID MILITARY ACADEMY', image: '/assets/base-hq.jpg', desc: '位于“人类之笼”地下城市边缘。指挥所、训练场、后勤基地与备战室，共同构成学员们在末世中的家。', tag: '安全区 / 学院' },
  { id: 'A-02', name: '人类遗迹', en: 'HUMAN RUINS', image: '/assets/abandoncity.jpg', desc: '曾经的城市被植被吞没。小队在断壁残垣间搜寻旧时代物资，也必须面对辐射催生出的变异生命。', tag: '高危区 / 探索' },
  { id: 'A-03', name: '世界地铁', en: 'WORLD METRO', image: '/assets/metro-light.jpg', desc: '连接地下城市的动脉，也是信息与流言汇聚之处。灯光照不到的站台，藏着通往另一层世界的入口。', tag: '缓冲区 / 移动' },
  { id: 'A-04', name: '地下城市', en: 'THE HUMAN CAGE', image: '/assets/frozencity.jpg', desc: '人类在地表失守后的最后聚居地。秩序、生存与控制在钢铁穹顶下维系着微妙平衡。', tag: '人类之笼 / 城区' },
  { id: 'A-05', name: '脆弱的世外桃源', en: 'FRAGILE PARADISE', image: '/assets/outerheaven.jpg', desc: '远离工业文明的群山聚落。人们重新学习耕作，也尝试与变异生命共处，守护着随时可能破碎的安宁。', tag: '未知区 / 共生' },
]

export const gameplay = [
  { n: '01', title: '亲身示范', en: 'ACTION', subtitle: '2D 横版动作', image: '/assets/gameplay-platformer.jpg', desc: '操纵导师替身，以近现代与科幻武器应对不同敌人。观察攻击前摇、瞄准部位、寻找克制时机，你的每次操作都将成为学员学习的样本。' },
  { n: '02', title: '训练智能', en: 'LEARNING', subtitle: 'AI 训练与养成', image: '/assets/gameplay-AI-training.jpg', desc: '决策树与 Q Learning 将操作数据转化为可理解的战斗逻辑。不是选择预设技能，而是让 NPC 从你的行为中逐渐形成自己的战斗思维。' },
  { n: '03', title: '建立羁绊', en: 'BOND', subtitle: '剧情养成', image: '/assets/gameplay-making.jpg', desc: '推进故事、完成任务、与角色通讯，理解他们的缺陷与渴望。经营军事学园、招募新学员，让每一次并肩作战都成为关系的注脚。' },
  { n: '04', title: '战术调遣', en: 'TACTICS', subtitle: '即时战术', image: '/assets/gameplay-RTT.jpg', desc: '组建由你亲手训练的小队。战场中，学员将依靠各自 AI 自主作战；你则以导师身份下达行动指令，让不同决策在协作中经受考验。' },
]

export const chapters = [
  { n: '第一章', en: 'CHAPTER 01', title: '保护与调查', code: 'CONTACT', text: '受命保护妮妮莉特的你来到幽兰草军事学院。电子屏上的神秘图像、关于“现实验证”的讨论，以及自称知道你来自何处的乌云，让第一次任务变得不再简单。', status: '接触事件 / 小队成形' },
  { n: '第二章', en: 'CHAPTER 02', title: '协作与信标', code: 'SIGNAL', text: '从地下城到地面遗迹，新伙伴不断加入。断网组织的基地深处，一座巨型射灯正在等待启动；当光柱贯穿世界，两界之间第一次出现真正的通道。', status: '地面调查 / 光柱开启' },
  { n: '第三章', en: 'CHAPTER 03', title: '代价与承诺', code: 'PROMISE', text: '怪物总攻撕裂学院，玉在救援中理解了自己的力量，也逐渐远离人类情感。最后的时间里，你必须决定：守护这个世界，还是找回被遗忘的现实。', status: '学院总攻 / 世界静止' },
]
