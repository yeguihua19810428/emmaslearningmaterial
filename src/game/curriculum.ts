export type Word = {
  unit: number;
  en: string;
  cn: string;
  pos: string;
  review?: boolean;
  also?: string[];
};

export type UnitInfo = {
  id: number;
  title: string;
  en: string;
  grammar: string;
  grammarEn: string;
};

export type Cloze = {
  unit: number;
  prompt: string;
  answer: string;
  choices: string[];
  explain: string;
};

export const UNITS: UnitInfo[] = [
  { id: 1, title: "动物朋友", en: "Animal Friends", grammar: "特殊疑问句 · 形容词 · 名词复数", grammarEn: "Wh- questions · adjectives · plural nouns" },
  { id: 2, title: "规则与秩序", en: "No Rules, No Order", grammar: "祈使句 · can / must / have to", grammarEn: "Imperatives · can / must / have to" },
  { id: 3, title: "保持健康", en: "Keep Fit", grammar: "物主代词 · 频率副词", grammarEn: "Possessive pronouns · adverbs of frequency" },
  { id: 4, title: "吃得健康", en: "Eat Well", grammar: "选择疑问句 · 可数与不可数", grammarEn: "Or-questions · countable and uncountable" },
  { id: 5, title: "此时此刻", en: "Here and Now", grammar: "现在进行时", grammarEn: "Present continuous" },
  { id: 6, title: "风雨无阻", en: "Rain or Shine", grammar: "although · because of · 天气", grammarEn: "although · because of · weather" },
  { id: 7, title: "难忘的一天", en: "A Day to Remember", grammar: "一般过去时 · used to", grammarEn: "Simple past · used to" },
  { id: 8, title: "从前", en: "Once upon a Time", grammar: "故事里的过去时", grammarEn: "Past tense in stories" },
];

type Row = [string, string, string];

function pack(unit: number, rows: Row[], review = false): Word[] {
  return rows.map(([en, cn, pos]) => ({ unit, en, cn, pos, review: review || undefined }));
}

const ALIAS: Record<string, string[]> = {
  colourful: ["colorful"],
  grey: ["gray"],
  theatre: ["theater"],
  realize: ["realise"],
  neighbour: ["neighbor"],
  practise: ["practice"],
  "T-shirt": ["t shirt", "tshirt"],
  "sit-up": ["sit up", "situp"],
  "well-used": ["well used"],
  shh: ["sh"],
  app: ["application"],
  Dr: ["doctor"],
  "not … at all": ["not at all"],
  "set … free": ["set free"],
  "from … to …": ["from to"],
  "too … to": ["too to"],
  "What about …?": ["what about"],
  "make sb’s/the bed": ["make the bed", "make one's bed", "make ones bed"],
  "to sb’s surprise": ["to one's surprise", "to ones surprise"],
};

const CORE: Word[] = [
  ...pack(1, [
    ["fox", "狐狸", "n."],
    ["giraffe", "长颈鹿", "n."],
    ["eagle", "雕；鹰", "n."],
    ["wolf", "狼", "n."],
    ["penguin", "企鹅", "n."],
    ["care", "照顾；关心；在乎", "n./v."],
    ["take care of", "照顾；处理", "phr."],
    ["sandwich", "三明治", "n."],
    ["snake", "蛇", "n."],
    ["scary", "吓人的；恐怖的", "adj."],
    ["neck", "脖子", "n."],
    ["guess", "猜测；估计", "v."],
    ["shark", "鲨鱼", "n."],
    ["whale", "鲸", "n."],
    ["huge", "巨大的；极多的", "adj."],
    ["dangerous", "危险的；有危害的", "adj."],
    ["save", "救；储蓄；保存", "v."],
    ["luck", "幸运；运气", "n."],
    ["Thai", "泰国的；泰国人；泰语", "n./adj."],
    ["trunk", "象鼻", "n."],
    ["pick", "捡；摘", "v."],
    ["pick up", "拿起；举起；接载", "phr."],
    ["carry", "拿；提", "v."],
    ["playful", "爱嬉戏的；爱玩的", "adj."],
    ["swimmer", "游泳者", "n."],
    ["one another", "互相", "phr."],
    ["look after", "照顾", "phr."],
    ["culture", "文化；文明", "n."],
    ["however", "然而；不过", "adv."],
    ["danger", "危险", "n."],
    ["in danger", "处于危险之中", "phr."],
    ["forest", "森林", "n."],
    ["cut down", "砍伐；减少", "phr."],
    ["too many", "太多", "phr."],
    ["kill", "杀死；弄死", "v."],
    ["ivory", "象牙", "n."],
    ["made of", "由……制成的", "phr."],
    ["friendly", "友好的", "adj."],
    ["quite", "相当；完全", "adv."],
    ["quite a", "相当；非常", "phr."],
    ["not … at all", "一点也不；完全不", "phr."],
    ["fur", "（动物浓厚的）软毛", "n."],
    ["blind", "瞎的；失明的", "adj."],
    ["hearing", "听力；听觉", "n."],
    ["Antarctica", "南极洲", "n."],
    ["Africa", "非洲", "n."],
    ["Thailand", "泰国", "n."],
  ]),
  ...pack(2, [
    ["rule", "规则；规章", "n."],
    ["order", "秩序；命令；点菜", "n./v."],
    ["follow", "遵循；跟随", "v."],
    ["late for", "迟到", "phr."],
    ["arrive", "到达", "v."],
    ["on time", "准时", "phr."],
    ["hallway", "走廊", "n."],
    ["uniform", "校服；制服", "n."],
    ["litter", "乱扔；垃圾", "v./n."],
    ["polite", "有礼貌的", "adj."],
    ["treat", "对待；招待；治疗", "v."],
    ["respect", "尊敬", "n./v."],
    ["if", "如果", "conj."],
    ["jacket", "夹克衫；短上衣", "n."],
    ["have to", "不得不", "phr."],
    ["everything", "每件事；一切", "pron."],
    ["lend", "借给；借出", "v."],
    ["sweet", "糖果；甜的", "n./adj."],
    ["snack", "点心；小吃", "n."],
    ["of course", "当然", "phr."],
    ["mobile", "可移动的", "adj."],
    ["mobile phone", "手机", "n."],
    ["turn off", "关掉（水、电或煤气）", "phr."],
    ["queue", "队", "n."],
    ["jump the queue", "插队", "phr."],
    ["feed", "喂养；饲养", "v."],
    ["leave", "离开；留下", "v."],
    ["absent", "缺席的；不在的", "adj."],
    ["absent from", "缺席；不在", "phr."],
    ["shh", "嘘（让别人安静）", "interj."],
    ["quietly", "轻声地；安静地", "adv."],
    ["put on", "戴上；穿上", "phr."],
    ["belt", "安全带；腰带", "n."],
    ["noise", "声音；噪声", "n."],
    ["unhappy", "不快乐的", "adj."],
    ["Dr", "博士；医生", "n."],
    ["make sb’s/the bed", "整理床铺；铺床", "phr."],
    ["either", "也（用于否定句后）", "adv."],
    ["practise", "训练；练习", "v."],
    ["hang", "悬挂", "v."],
    ["hang out", "闲逛", "phr."],
    ["weekday", "工作日", "n."],
    ["awful", "糟糕的；讨厌的", "adj."],
    ["become", "变成；成为", "v."],
    ["better", "较好的；较好地", "adj./adv."],
    ["person", "人", "n."],
    ["focus", "集中；聚焦", "v."],
    ["focus on", "集中于", "phr."],
    ["build", "创建；建造", "v."],
    ["spirit", "精神；情绪", "n."],
    ["think about", "思考；考虑", "phr."],
    ["relax", "放松；休息", "v."],
    ["advice", "建议；意见", "n."],
    ["understand", "理解；领会", "v."],
    ["untidy", "不整洁的", "adj."],
  ]),
  ...pack(3, [
    ["fit", "健康的；健壮的；适合", "adj./v."],
    ["baseball", "棒球", "n."],
    ["glove", "手套", "n."],
    ["mat", "垫子", "n."],
    ["rope", "绳子；粗绳", "n."],
    ["jump rope", "跳绳", "n."],
    ["racket", "球拍", "n."],
    ["hardly", "几乎不", "adv."],
    ["ever", "在任何时候；曾经", "adv."],
    ["hardly ever", "几乎从不", "phr."],
    ["once", "一次；曾经；一旦", "adv."],
    ["twice", "两次；两倍", "adv."],
    ["mine", "我的（所有物）", "pron."],
    ["hers", "她的（所有物）", "pron."],
    ["maybe", "也许；大概", "adv."],
    ["well-used", "使用得多的", "adj."],
    ["practice", "练习；实践", "n."],
    ["perfect", "完美的；极好的", "adj."],
    ["seldom", "很少；不常", "adv."],
    ["badminton", "羽毛球运动", "n."],
    ["double", "双打；两倍；成双的", "n./adj."],
    ["sometime", "在某个时候", "adv."],
    ["volleyball", "排球", "n."],
    ["theirs", "他们的（所有物）", "pron."],
    ["ours", "我们的（所有物）", "pron."],
    ["jog", "慢跑", "v."],
    ["few", "很少的；几乎没有的", "adj."],
    ["a few", "少数；几个", "phr."],
    ["excuse", "原谅；宽恕", "v."],
    ["excuse me", "劳驾；请原谅", "phr."],
    ["over there", "在那边", "phr."],
    ["just", "只是；正好", "adv."],
    ["T-shirt", "T恤衫", "n."],
    ["belong", "应在（某处）", "v."],
    ["belong to", "属于", "phr."],
    ["working", "工作的", "adj."],
    ["working day", "工作日", "n."],
    ["full of", "充满", "phr."],
    ["energy", "精力；能量", "n."],
    ["group", "组；群", "n."],
    ["skateboard", "滑板", "n."],
    ["encourage", "鼓励；激励", "v."],
    ["trick", "技巧；戏法", "n."],
    ["succeed", "成功；达到目标", "v."],
    ["skateboarding", "滑板运动", "n."],
    ["goal", "目标；目的", "n."],
    ["sit-up", "仰卧起坐", "n."],
    ["work out", "锻炼", "phr."],
    ["app", "应用程序", "n."],
    ["progress", "进步；进展", "n."],
    ["match", "比赛；竞赛", "n."],
    ["team", "队；组", "n."],
    ["lose", "输掉；丢失", "v."],
    ["teenager", "青少年", "n."],
  ]),
  ...pack(4, [
    ["watermelon", "西瓜", "n."],
    ["cabbage", "卷心菜", "n."],
    ["mutton", "羊肉", "n."],
    ["cookie", "曲奇饼", "n."],
    ["onion", "洋葱", "n."],
    ["dumpling", "饺子", "n."],
    ["coffee", "咖啡", "n."],
    ["bean", "豆", "n."],
    ["chip", "炸薯条", "n."],
    ["fish and chips", "炸鱼薯条", "n."],
    ["salad", "沙拉", "n."],
    ["porridge", "粥", "n."],
    ["waiter", "（男）服务员", "n."],
    ["What about …?", "……怎么样？", "phr."],
    ["taste", "有……味道；品尝；味道", "v./n."],
    ["anything", "某事物；任何事物", "pron."],
    ["dish", "一道菜；盘子", "n."],
    ["choice", "选择", "n."],
    ["meal", "一餐", "n."],
    ["pork", "猪肉", "n."],
    ["strawberry", "草莓", "n."],
    ["menu", "菜单", "n."],
    ["customer", "顾客", "n."],
    ["serve", "提供；服务", "v."],
    ["waitress", "女服务员", "n."],
    ["sir", "先生", "n."],
    ["bill", "账单；钞票", "n."],
    ["go with", "搭配；相配", "phr."],
    ["instead", "反而；代替", "adv."],
    ["pear", "梨", "n."],
    ["too much", "太多", "phr."],
    ["sugar", "糖", "n."],
    ["newsletter", "简讯；内部通讯", "n."],
    ["improve", "改进；改善", "v."],
    ["habit", "习惯", "n."],
    ["fast food", "快餐", "n."],
    ["salt", "盐", "n."],
    ["fat", "脂肪；肥胖的", "n./adj."],
    ["weight", "体重；重量", "n."],
    ["hamburger", "汉堡包", "n."],
    ["cause", "造成；导致", "v."],
    ["heart", "心脏；中心", "n."],
    ["balanced", "均衡的；平衡的", "adj."],
    ["too … to", "太……以至于不能", "phr."],
    ["sleepy", "困倦的；想睡的", "adj."],
    ["after all", "毕竟；终归", "phr."],
    ["away", "离开；在别处", "adv."],
    ["poor", "不好的；贫穷的；可怜的", "adj."],
    ["result", "后果；结果", "n."],
    ["article", "文章；冠词", "n."],
    ["common", "共同的；普遍的", "adj."],
    ["among", "在……中", "prep."],
    ["soft", "柔和的；柔软的", "adj."],
    ["soft drink", "软饮料", "n."],
    ["enough", "足够的；足够地", "adj./adv."],
    ["thirsty", "渴的", "adj."],
    ["Gongbao chicken", "宫保鸡丁", "n."],
    ["America", "美国；美洲", "n."],
    ["Dongpo pork", "东坡肉", "n."],
  ]),
  ...pack(5, [
    ["right now", "现在；立刻", "phr."],
    ["ride", "骑；旅程", "v./n."],
    ["moment", "某个时刻；片刻", "n."],
    ["at the moment", "现在；此刻", "phr."],
    ["work on", "做；从事", "phr."],
    ["dragon", "龙", "n."],
    ["festival", "节日", "n."],
    ["hold", "拿着；抓住", "v."],
    ["hold on", "别挂断；等一等", "phr."],
    ["voice", "嗓音；声音", "n."],
    ["race", "比赛；竞赛", "n."],
    ["darling", "亲爱的；宝贝", "n."],
    ["somebody", "某人；有人", "pron."],
    ["could", "能；可以", "modal"],
    ["message", "消息；信息", "n."],
    ["take a message", "捎个口信", "phr."],
    ["leave a message", "留个口信", "phr."],
    ["call back", "回电话", "phr."],
    ["kick", "踢；踹", "v."],
    ["wow", "哇；呀", "interj."],
    ["online", "在线的", "adj."],
    ["shuttlecock", "羽毛球", "n."],
    ["sight", "名胜；风景；视力", "n."],
    ["exam", "考试", "n."],
    ["hope", "希望", "v./n."],
    ["forward", "向前", "adv."],
    ["look forward to", "盼望", "phr."],
    ["skate", "滑冰", "v."],
    ["happen", "发生", "v."],
    ["zone", "地区；地带", "n."],
    ["time zone", "时区", "phr."],
    ["around the world", "世界各地", "phr."],
    ["rush", "冲；奔", "v./n."],
    ["in a hurry", "匆忙", "phr."],
    ["shine", "发光；照耀；光亮", "v./n."],
    ["brightly", "明亮地", "adv."],
    ["colourful", "色彩鲜艳的", "adj."],
    ["slowly", "缓慢地", "adv."],
    ["such", "这样的；那样的", "adj."],
    ["such as", "例如", "phr."],
    ["painting", "绘画；油画", "n."],
    ["market", "市场", "n."],
    ["side", "边；侧", "n."],
    ["side by side", "并排；并肩地", "phr."],
    ["rush hour", "交通高峰期", "n."],
    ["subway", "地铁", "n."],
    ["bright", "鲜艳的；明亮的；聪明的", "adj."],
    ["drop", "运送；落下", "v."],
    ["drop off", "（开车）送到某处", "phr."],
    ["passenger", "乘客", "n."],
    ["central", "中心的；中央的", "adj."],
    ["explain", "解释；说明", "v."],
    ["take part in", "参加", "phr."],
    ["tour", "旅行；旅游", "n./v."],
    ["sunshine", "阳光", "n."],
    ["drive", "开车；驾驶", "v."],
    ["Dragon Boat Festival", "端午节", "n."],
    ["New York", "纽约", "n."],
    ["Kenya", "肯尼亚", "n."],
    ["USA", "美国", "n."],
  ]),
  ...pack(6, [
    ["rain or shine", "不论晴雨；不管发生什么", "phr."],
    ["affect", "影响", "v."],
    ["dry", "干的；干旱的", "adj."],
    ["lightning", "闪电", "n."],
    ["stormy", "有暴风雨的", "adj."],
    ["north", "北；北方", "n."],
    ["west", "西；西方", "n."],
    ["south", "南；南方", "n."],
    ["east", "东；东方", "n."],
    ["stay in", "待在家里", "phr."],
    ["lucky", "运气好的", "adj."],
    ["lucky you", "你真幸运", "phr."],
    ["sunbathe", "晒太阳", "v."],
    ["some day", "将来；有朝一日", "phr."],
    ["temperature", "温度", "n."],
    ["snowman", "雪人", "n."],
    ["heavily", "大量地；沉重地", "adv."],
    ["snowy", "下雪的；雪白的", "adj."],
    ["beach volleyball", "沙滩排球", "n."],
    ["high", "高", "adj./adv."],
    ["freezing", "极冷的；冰冻的", "adj."],
    ["tourist", "旅行者；观光客", "n."],
    ["mount", "山；山峰（用于地名）", "n."],
    ["cloud", "云；云彩", "n."],
    ["feel like", "感觉像", "phr."],
    ["magical", "魔法的；神奇的", "adj."],
    ["rock", "岩石", "n."],
    ["rest", "休息；剩余部分", "n."],
    ["area", "场地；地区", "n."],
    ["rest area", "休息区", "n."],
    ["make progress", "取得进展", "phr."],
    ["although", "虽然；尽管", "conj."],
    ["still", "还；仍然", "adv."],
    ["in high spirits", "兴高采烈", "phr."],
    ["experience", "经历；经验", "n./v."],
    ["through", "穿过；凭借", "prep."],
    ["glad", "高兴的", "adj."],
    ["peak", "山顶；顶点", "n."],
    ["grey", "灰色的", "adj."],
    ["because of", "因为", "phr."],
    ["fog", "雾", "n."],
    ["ground", "地面", "n."],
    ["wet", "湿的", "adj."],
    ["tiring", "令人疲倦的", "adj."],
    ["seem", "似乎；好像", "v."],
    ["sunlight", "阳光；日光", "n."],
    ["at the top", "在顶部", "phr."],
    ["description", "描述；说明", "n."],
    ["mountain", "山；高山", "n."],
    ["at the start", "开始；起初", "phr."],
    ["end", "末尾；结束", "n."],
    ["at the end", "最后；在末尾", "phr."],
    ["storm", "暴风雨；暴风雪", "n."],
    ["pour", "倾倒；倒出", "v."],
    ["wind", "风", "n."],
    ["shout", "喊叫；呼唤", "v./n."],
    ["run after", "追逐", "phr."],
    ["Mount Huangshan", "黄山", "n."],
  ]),
  ...pack(7, [
    ["meet up", "碰头；相聚", "phr."],
    ["museum", "博物馆", "n."],
    ["exhibition", "展览", "n."],
    ["direction", "方向", "n."],
    ["trip", "旅行", "n."],
    ["wastewater", "废水", "n."],
    ["plant", "工厂", "n."],
    ["into", "到……里面；进入", "prep."],
    ["screen", "滤网；屏幕；屏障", "n."],
    ["remove", "移开；拿走", "v."],
    ["piece", "片；块", "n."],
    ["waste", "废弃物；浪费", "n./v."],
    ["machine", "机器", "n."],
    ["germ", "微生物；细菌", "n."],
    ["step", "步骤；脚步", "n."],
    ["used to", "过去常常", "phr."],
    ["realize", "认识到；实现", "v."],
    ["inside", "在……里面", "prep./adv."],
    ["go on a trip", "去旅行", "phr."],
    ["process", "过程", "n."],
    ["theatre", "戏院；剧场；电影院", "n."],
    ["factory", "工厂", "n."],
    ["terrible", "糟糕的", "adj."],
    ["actor", "演员", "n."],
    ["gun", "枪", "n."],
    ["try on", "试穿", "phr."],
    ["along", "沿着；顺着", "prep."],
    ["road", "道路", "n."],
    ["create", "创造", "v."],
    ["record", "记录", "v./n."],
    ["thought", "想法", "n."],
    ["skill", "技能", "n."],
    ["write down", "写下；记下", "phr."],
    ["explore", "探索", "v."],
    ["tent", "帐篷", "n."],
    ["cucumber", "黄瓜", "n."],
    ["from … to …", "从……到……", "phr."],
    ["straight", "笔直地；直接；直的", "adv./adj."],
    ["fill", "装满；盛满", "v."],
    ["basket", "篮子；筐", "n."],
    ["teach", "教", "v."],
    ["branch", "树枝；分支", "n."],
    ["leaf", "叶；叶子", "n."],
    ["finally", "终于", "adv."],
    ["think of", "考虑；想起", "phr."],
    ["grain", "谷物；谷粒", "n."],
    ["fresh", "新鲜的", "adj."],
    ["certainly", "肯定；当然", "adv."],
    ["diary", "日记", "n."],
    ["entry", "（日记的）一则；入口", "n."],
    ["agree", "赞成；同意", "v."],
    ["agree with", "赞成；同意", "phr."],
  ]),
  ...pack(8, [
    ["upon", "在……上", "prep."],
    ["once upon a time", "从前", "phr."],
    ["bite", "咬；咬伤", "v."],
    ["bite through", "咬穿", "phr."],
    ["net", "网", "n."],
    ["hunter", "猎人", "n."],
    ["promise", "承诺；诺言", "v./n."],
    ["long ago", "很久以前", "phr."],
    ["war", "战争", "n."],
    ["neighbour", "邻居", "n."],
    ["wise", "明智的", "adj."],
    ["emperor", "皇帝", "n."],
    ["lie", "撒谎；谎言", "v./n."],
    ["pretend", "假装", "v."],
    ["official", "官员", "n."],
    ["silly", "愚蠢的；傻的", "adj."],
    ["decide", "决定", "v."],
    ["praise", "赞美；表扬", "v./n."],
    ["afraid", "害怕的；担心的", "adj."],
    ["suddenly", "突然地", "adv."],
    ["at first", "起初；最初", "phr."],
    ["truth", "真相；事实", "n."],
    ["tell the truth", "说实话", "phr."],
    ["make money", "赚钱", "phr."],
    ["true", "符合事实的；真正的", "adj."],
    ["hate", "不喜欢；厌恶", "v."],
    ["get out", "逃脱；离开", "phr."],
    ["king", "国王", "n."],
    ["artist", "美术家；艺术家", "n."],
    ["quickly", "快速地", "adv."],
    ["smile", "微笑", "v./n."],
    ["all over", "到处；遍及", "phr."],
    ["ugly", "丑陋的", "adj."],
    ["duckling", "小鸭子", "n."],
    ["real", "真的；真正的", "adj."],
    ["laugh at", "嘲笑", "phr."],
    ["go away", "走开", "phr."],
    ["search", "寻找；搜寻", "v."],
    ["search for", "寻找", "phr."],
    ["hen", "母鸡", "n."],
    ["hopefully", "有希望地", "adv."],
    ["purr", "（猫）发出呼噜声", "v."],
    ["lay", "下（蛋）；放置", "v."],
    ["swan", "天鹅", "n."],
    ["feather", "羽毛", "n."],
    ["to sb’s surprise", "出乎某人的意料", "phr."],
    ["size", "大小；尺寸", "n."],
    ["only if", "只有", "phr."],
    ["fisherman", "渔夫", "n."],
    ["fishing", "钓鱼；捕鱼", "n."],
    ["come out", "出现；盛开", "phr."],
    ["genie", "妖怪", "n."],
    ["die", "死亡；消失", "v."],
    ["make a promise", "许下诺言", "phr."],
    ["someone", "某人", "pron."],
    ["set", "使处于；使开始", "v."],
    ["set … free", "释放", "phr."],
    ["rich", "富有的", "adj."],
    ["powerful", "强大的", "adj."],
    ["anyone", "任何人", "pron."],
    ["instead of", "而不是；代替", "phr."],
    ["succeed in doing sth", "成功做成某事", "phr."],
    ["himself", "他自己", "pron."],
    ["in the end", "最后；终究", "phr."],
  ]),
];

const REVIEW: Word[] = [
  ...pack(1, [
    ["lion", "狮子", "n."],
    ["tiger", "老虎", "n."],
    ["monkey", "猴子", "n."],
    ["should", "应该", "modal"],
    ["cool", "酷的；妙极的", "adj."],
    ["lovely", "优美的；迷人的", "adj."],
    ["cold", "寒冷的", "adj."],
    ["stand", "站立", "v."],
    ["close", "紧挨着；亲密的", "adv./adj."],
    ["warm", "温暖的", "adj."],
    ["sea", "海；海洋", "n."],
    ["mouse", "老鼠", "n."],
    ["bear", "熊", "n."],
    ["tail", "尾巴", "n."],
    ["elephant", "大象", "n."],
    ["strong", "强壮的", "adj."],
    ["ear", "耳朵", "n."],
    ["heavy", "重的", "adj."],
    ["water", "水", "n."],
    ["cut", "砍；切", "v."],
    ["safe", "安全的", "adj."],
  ], true),
  ...pack(2, [
    ["late", "迟到的；晚的", "adj."],
    ["phone", "电话", "n."],
    ["hand", "手", "n."],
    ["must", "必须", "modal"],
    ["pen", "钢笔", "n."],
    ["fruit", "水果", "n."],
    ["bring", "带来", "v."],
    ["turn", "转动；轮次", "v./n."],
    ["off", "离开；关掉", "adv."],
    ["jump", "跳", "v."],
    ["bad", "不好的；坏的", "adj."],
    ["car", "小汽车", "n."],
    ["cinema", "电影院", "n."],
    ["hospital", "医院", "n."],
    ["hurry", "匆忙", "v./n."],
    ["show", "表明；展示", "v."],
    ["world", "世界", "n."],
    ["clothes", "衣服", "n."],
    ["TV", "电视", "n."],
    ["never", "从不", "adv."],
  ], true),
  ...pack(3, [
    ["over", "在另一边；超过", "adv./prep."],
    ["near", "在……附近", "prep."],
    ["air", "空气", "n."],
    ["evening", "晚上", "n."],
    ["tired", "累的", "adj."],
    ["win", "获胜；赢", "v."],
    ["healthy", "健康的", "adj."],
    ["body", "身体", "n."],
    ["try", "尝试；努力", "v."],
  ], true),
  ...pack(4, [
    ["tea", "茶", "n."],
    ["bread", "面包", "n."],
    ["ice cream", "冰激凌", "n."],
    ["vegetable", "蔬菜", "n."],
    ["soup", "汤", "n."],
    ["rice", "米饭；大米", "n."],
    ["cup", "杯", "n."],
    ["banana", "香蕉", "n."],
    ["hungry", "饥饿的", "adj."],
    ["doctor", "医生", "n."],
    ["young", "年轻的", "adj."],
  ], true),
  ...pack(5, [
    ["wash", "洗", "v."],
    ["free", "空闲的；免费的", "adj."],
    ["holiday", "假期", "n."],
    ["boat", "小船", "n."],
    ["supermarket", "超市", "n."],
    ["boy", "男孩", "n."],
    ["city", "城市", "n."],
    ["street", "街道", "n."],
    ["light", "灯；光；轻的", "n./adj."],
    ["move", "移动", "v."],
    ["river", "河", "n."],
    ["bag", "袋子", "n."],
    ["wonderful", "精彩的", "adj."],
    ["taxi", "出租车", "n."],
    ["sun", "太阳", "n."],
  ], true),
  ...pack(6, [
    ["rain", "雨；下雨", "n./v."],
    ["weather", "天气", "n."],
    ["cloudy", "多云的", "adj."],
    ["windy", "多风的", "adj."],
    ["sunny", "晴朗的", "adj."],
    ["hometown", "家乡", "n."],
    ["sad", "伤心的", "adj."],
    ["beach", "海滩", "n."],
    ["snow", "雪；下雪", "n./v."],
    ["winter", "冬天", "n."],
    ["summer", "夏天", "n."],
    ["sweater", "毛衣", "n."],
    ["kite", "风筝", "n."],
    ["spring", "春天", "n."],
    ["season", "季节", "n."],
    ["umbrella", "伞", "n."],
    ["dirty", "肮脏的", "adj."],
    ["top", "顶部", "n."],
    ["angry", "生气的", "adj."],
  ], true),
  ...pack(7, [
    ["wrong", "错误的", "adj."],
    ["bus", "公交车", "n."],
    ["astronaut", "宇航员", "n."],
    ["robot", "机器人", "n."],
    ["again", "再一次", "adv."],
    ["zoo", "动物园", "n."],
    ["yesterday", "昨天", "n."],
    ["space", "太空；空间", "n."],
    ["stop", "停下", "v."],
    ["farmer", "农民", "n."],
  ], true),
  ...pack(8, [
    ["catch", "捕捉；接住", "v."],
    ["sell", "出售", "v."],
    ["arm", "手臂", "n."],
    ["leg", "腿", "n."],
    ["cry", "大叫；哭", "v."],
    ["money", "钱", "n."],
  ], true),
];

export const WORDS: Word[] = [...CORE, ...REVIEW].map((w) =>
  ALIAS[w.en] ? { ...w, also: ALIAS[w.en] } : w,
);

export const CLOZES: Cloze[] = [
  { unit: 1, prompt: "Why ____ you like penguins? — Because they are playful.", answer: "do", choices: ["do", "are", "does", "is"], explain: "特殊疑问句：主语是 you，用助动词 do。" },
  { unit: 1, prompt: "Wolves ____ care of their babies.", answer: "take", choices: ["take", "takes", "taking", "took"], explain: "take care of 照顾。Wolves 是复数，用 take。" },
  { unit: 1, prompt: "A whale is ____. It is not small.", answer: "huge", choices: ["huge", "playful", "blind", "quiet"], explain: "huge 巨大的，用来形容鲸。" },
  { unit: 1, prompt: "Elephants are ____ danger if people cut down the forest.", answer: "in", choices: ["in", "on", "at", "of"], explain: "in danger 处于危险之中。" },
  { unit: 1, prompt: "Giraffes have long ____.", answer: "necks", choices: ["necks", "neck", "neckes", "necks'"], explain: "复数名词：一只脖子 neck，许多脖子 necks。" },
  { unit: 2, prompt: "____ eat snacks in class.", answer: "Don't", choices: ["Don't", "Not", "No", "Doesn't"], explain: "祈使句的否定：Don't + 动词原形。" },
  { unit: 2, prompt: "We ____ ____ wear the school uniform on weekdays.", answer: "have to", choices: ["have to", "has to", "have", "must to"], explain: "have to 不得不。主语 we，用 have to。" },
  { unit: 2, prompt: "You ____ be quiet in the hallway.", answer: "must", choices: ["must", "musts", "must to", "have"], explain: "must 必须，后接动词原形。" },
  { unit: 2, prompt: "Please ____ ____ your mobile phone in class.", answer: "turn off", choices: ["turn off", "turn on", "put off", "take off"], explain: "turn off 关掉。" },
  { unit: 3, prompt: "This glove is ____, not hers.", answer: "mine", choices: ["mine", "my", "me", "I"], explain: "后面没有名词，用名词性物主代词 mine。" },
  { unit: 3, prompt: "I ____ ever play baseball. I almost never play it.", answer: "hardly", choices: ["hardly", "usually", "always", "often"], explain: "hardly ever 几乎从不。" },
  { unit: 3, prompt: "The racket belongs ____ our team.", answer: "to", choices: ["to", "for", "with", "of"], explain: "belong to 属于。" },
  { unit: 3, prompt: "She jogs ____ a week: on Monday and Friday.", answer: "twice", choices: ["twice", "two", "second", "twice times"], explain: "twice 两次。once 一次，twice 两次。" },
  { unit: 4, prompt: "Would you like tea ____ coffee?", answer: "or", choices: ["or", "and", "but", "so"], explain: "选择疑问句用 or 连接两个选项。" },
  { unit: 4, prompt: "There isn't ____ sugar in the porridge.", answer: "much", choices: ["much", "many", "a few", "few"], explain: "sugar 不可数，用 much，不用 many。" },
  { unit: 4, prompt: "There aren't ____ strawberries left.", answer: "many", choices: ["many", "much", "a little", "little"], explain: "strawberries 可数复数，用 many。" },
  { unit: 4, prompt: "The coffee is ____ hot to drink.", answer: "too", choices: ["too", "very", "enough", "so"], explain: "too … to 太……以至于不能。too hot to drink。" },
  { unit: 5, prompt: "Look! She ____ skating right now.", answer: "is", choices: ["is", "are", "does", "did"], explain: "现在进行时：am/is/are + doing。She 用 is。" },
  { unit: 5, prompt: "They are looking forward ____ the festival.", answer: "to", choices: ["to", "for", "at", "on"], explain: "look forward to 盼望，to 是介词。" },
  { unit: 5, prompt: "Can I ____ a message for your mum?", answer: "take", choices: ["take", "leave", "make", "hold"], explain: "take a message 捎个口信。leave a message 是留口信。" },
  { unit: 5, prompt: "He is working ____ a painting at the moment.", answer: "on", choices: ["on", "in", "to", "of"], explain: "work on 从事、做（某事）。" },
  { unit: 6, prompt: "____ it is stormy, we are still glad.", answer: "Although", choices: ["Although", "Because", "So", "If"], explain: "although 虽然，引导让步状语从句，不和 but 连用。" },
  { unit: 6, prompt: "We stay in ____ ____ the heavy rain.", answer: "because of", choices: ["because of", "because", "although", "rain or shine"], explain: "because of 后接名词。because 后接句子。" },
  { unit: 6, prompt: "It feels ____ on the peak. I need a sweater.", answer: "freezing", choices: ["freezing", "magical", "glad", "dry"], explain: "freezing 极冷的。" },
  { unit: 6, prompt: "Lucky ____! The sun is shining.", answer: "you", choices: ["you", "your", "yours", "yourself"], explain: "lucky you 你真幸运。" },
  { unit: 7, prompt: "We ____ to the museum yesterday.", answer: "went", choices: ["went", "go", "goes", "going"], explain: "yesterday 用一般过去时。go 的过去式是 went。" },
  { unit: 7, prompt: "She ____ ____ live near the old factory.", answer: "used to", choices: ["used to", "use to", "is used", "uses to"], explain: "used to 过去常常（现在不这样了）。" },
  { unit: 7, prompt: "Please ____ ____ this jacket.", answer: "try on", choices: ["try on", "put off", "turn on", "write down"], explain: "try on 试穿。" },
  { unit: 7, prompt: "I agree ____ you. The trip was special.", answer: "with", choices: ["with", "to", "for", "at"], explain: "agree with sb 同意某人。" },
  { unit: 8, prompt: "____ upon a time, a fisherman lived by the sea.", answer: "Once", choices: ["Once", "One", "First", "Long"], explain: "once upon a time 从前，故事开头。" },
  { unit: 8, prompt: "The genie asked him to ____ it free.", answer: "set", choices: ["set", "put", "make", "let"], explain: "set … free 释放。" },
  { unit: 8, prompt: "Tell the ____. Don't lie.", answer: "truth", choices: ["truth", "true", "trust", "promise"], explain: "tell the truth 说实话。truth 是名词。" },
  { unit: 8, prompt: "____ the end, the duckling became a swan.", answer: "In", choices: ["In", "At", "On", "By"], explain: "in the end 最后。at the end 常接 of。" },
];

const CLOZE_EN: Record<string, string> = {
  "Why ____ you like penguins? — Because they are playful.": "Wh- question: the subject is you, so use the helper do.",
  "Wolves ____ care of their babies.": "take care of means look after. Wolves is plural, so use take.",
  "A whale is ____. It is not small.": "huge means very large. It describes the whale.",
  "Elephants are ____ danger if people cut down the forest.": "in danger means at risk.",
  "Giraffes have long ____.": "Plural noun: one neck, many necks.",
  "____ eat snacks in class.": "Negative imperative: Don't + base verb.",
  "We ____ ____ wear the school uniform on weekdays.": "have to means it is necessary. With we, use have to.",
  "You ____ be quiet in the hallway.": "must means it is necessary, and it takes a base verb.",
  "Please ____ ____ your mobile phone in class.": "turn off means switch it off.",
  "This glove is ____, not hers.": "No noun follows, so use the possessive pronoun mine.",
  "I ____ ever play baseball. I almost never play it.": "hardly ever means almost never.",
  "The racket belongs ____ our team.": "belong to means it is owned by.",
  "She jogs ____ a week: on Monday and Friday.": "twice means two times. once is one time.",
  "Would you like tea ____ coffee?": "An or-question joins the two choices with or.",
  "There isn't ____ sugar in the porridge.": "sugar is uncountable, so use much, not many.",
  "There aren't ____ strawberries left.": "strawberries is a plural count noun, so use many.",
  "The coffee is ____ hot to drink.": "too … to means so much that you cannot. too hot to drink.",
  "Look! She ____ skating right now.": "Present continuous: am/is/are + doing. She takes is.",
  "They are looking forward ____ the festival.": "look forward to means await. Here to is a preposition.",
  "Can I ____ a message for your mum?": "take a message means pass it on. leave a message means leave one behind.",
  "He is working ____ a painting at the moment.": "work on means spend time doing something.",
  "____ it is stormy, we are still glad.": "although means in spite of. Do not pair it with but.",
  "We stay in ____ ____ the heavy rain.": "because of is followed by a noun. because is followed by a clause.",
  "It feels ____ on the peak. I need a sweater.": "freezing means extremely cold.",
  "Lucky ____! The sun is shining.": "Lucky you means you are fortunate.",
  "We ____ to the museum yesterday.": "yesterday takes the simple past. The past of go is went.",
  "She ____ ____ live near the old factory.": "used to means it was true in the past, but not now.",
  "Please ____ ____ this jacket.": "try on means put clothes on to see if they fit.",
  "I agree ____ you. The trip was special.": "agree with somebody.",
  "____ upon a time, a fisherman lived by the sea.": "once upon a time opens a story.",
  "The genie asked him to ____ it free.": "set … free means release.",
  "Tell the ____. Don't lie.": "tell the truth. truth is a noun.",
  "____ the end, the duckling became a swan.": "in the end means finally. at the end often takes of.",
};

export function clozeExplainEn(prompt: string) {
  return CLOZE_EN[prompt];
}

export function wordKey(w: Pick<Word, "unit" | "en">) {
  return `${w.unit}|${w.en}`;
}

export function normalizeAnswer(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/…/g, " ")
    .replace(/\.{2,}/g, " ")
    .replace(/[.,!?;:，。！？、？]/g, " ")
    .replace(/\//g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function answerMatches(input: string, expected: string, also: string[] = []) {
  const n = normalizeAnswer(input);
  if (!n) return false;
  return [expected, ...also].some((item) => normalizeAnswer(item) === n);
}

export type McChoice = { id: string; label: string };

export type Question =
  | {
      kind: "mc";
      prompt: string;
      sub: string;
      choices: McChoice[];
      answerId: string;
      speak: string;
      explain: string;
      wordKey: string;
      en: string;
      cn: string;
      pos: string;
      unit: number;
      reward: number;
    }
  | {
      kind: "spell";
      prompt: string;
      sub: string;
      answer: string;
      also: string[];
      speak: string;
      explain: string;
      wordKey: string;
      en: string;
      cn: string;
      pos: string;
      unit: number;
      reward: number;
    };

function shuffle<T>(list: T[]) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i]!;
    arr[i] = arr[j]!;
    arr[j] = tmp;
  }
  return arr;
}

function uniqueLabels(cands: string[], correct: string, n: number) {
  const out: string[] = [];
  const seen = new Set([normalizeAnswer(correct)]);
  for (const c of shuffle(cands)) {
    const k = normalizeAnswer(c);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(c);
    if (out.length >= n) break;
  }
  return out;
}

function mcFrom(prompt: string, sub: string, correct: string, distractors: string[], meta: Omit<Extract<Question, { kind: "mc" }>, "kind" | "prompt" | "sub" | "choices" | "answerId">): Question {
  const labels = shuffle([correct, ...uniqueLabels(distractors, correct, 3)]);
  const choices = labels.map((label, i) => ({ id: String(i), label }));
  const answer = choices.find((c) => normalizeAnswer(c.label) === normalizeAnswer(correct));
  return {
    kind: "mc",
    prompt,
    sub,
    choices,
    answerId: answer?.id ?? "0",
    ...meta,
  };
}

export function makeQuestion(stage: 1 | 2 | 3, pool: Word[], all: Word[], recent: string[]): Question {
  const fresh = pool.filter((w) => !recent.includes(wordKey(w)));
  const bag = fresh.length >= 4 ? fresh : pool;
  const clozePool = CLOZES.filter((c) => bag.some((w) => w.unit === c.unit));
  if (stage === 3 && clozePool.length && Math.random() < 0.42) {
    const c = clozePool[Math.floor(Math.random() * clozePool.length)]!;
    const speak = c.prompt.replace("____", c.answer).replace("____", c.answer);
    return mcFrom(c.prompt, `Unit ${c.unit}`, c.answer, c.choices.filter((x) => x !== c.answer), {
      speak,
      explain: c.explain,
      wordKey: `cloze|${c.unit}|${c.answer}|${c.prompt}`,
      en: c.answer,
      cn: c.explain,
      pos: "语法",
      unit: c.unit,
      reward: 30,
    });
  }

  const singles = bag.filter((w) => !w.en.includes(" "));
  const phrases = bag.filter((w) => w.en.includes(" "));
  const usePhrase = stage !== 3 && phrases.length > 0 && Math.random() < 0.28;
  const src = usePhrase ? phrases : singles.length ? singles : bag;
  const word = src[Math.floor(Math.random() * src.length)]!;
  const others = all.filter((w) => wordKey(w) !== wordKey(word));

  if (stage === 1) {
    return mcFrom(word.en, `${word.pos} · Unit ${word.unit}`, word.cn, others.map((w) => w.cn), {
      speak: word.en,
      explain: `${word.en}  ${word.pos}  ${word.cn}`,
      wordKey: wordKey(word),
      en: word.en,
      cn: word.cn,
      pos: word.pos,
      unit: word.unit,
      reward: 25,
    });
  }
  if (stage === 2) {
    return mcFrom(word.cn, `${word.pos} · Unit ${word.unit}`, word.en, others.map((w) => w.en), {
      speak: word.en,
      explain: `${word.en}  ${word.pos}  ${word.cn}`,
      wordKey: wordKey(word),
      en: word.en,
      cn: word.cn,
      pos: word.pos,
      unit: word.unit,
      reward: 25,
    });
  }
  return {
    kind: "spell",
    prompt: word.cn,
    sub: `${word.pos} · Unit ${word.unit}`,
    answer: word.en,
    also: word.also ?? [],
    speak: word.en,
    explain: `${word.en}  ${word.pos}  ${word.cn}`,
    wordKey: wordKey(word),
    en: word.en,
    cn: word.cn,
    pos: word.pos,
    unit: word.unit,
    reward: 40,
  };
}

export function makeSpell(pool: Word[], recent: string[]): Question | null {
  const news = pool.filter((w) => !w.review);
  const src = news.length ? news : pool;
  if (!src.length) return null;
  const singles = src.filter((w) => !w.en.includes(" "));
  const bag = singles.length ? singles : src;
  const fresh = bag.filter((w) => !recent.includes(`spell|${wordKey(w)}`));
  const pick = fresh.length ? fresh : bag;
  const word = pick[Math.floor(Math.random() * pick.length)]!;
  return {
    kind: "spell",
    prompt: word.cn,
    sub: `${word.pos} · Unit ${word.unit}`,
    answer: word.en,
    also: word.also ?? [],
    speak: word.en,
    explain: `${word.en}  ${word.pos}  ${word.cn}`,
    wordKey: `spell|${wordKey(word)}`,
    en: word.en,
    cn: word.cn,
    pos: word.pos,
    unit: word.unit,
    reward: 40,
  };
}

export function makeGateQuestion(
  gate: 1 | 2 | 3 | 4,
  pool: Word[],
  all: Word[],
  recent: string[],
  spellTurn: boolean,
): Question | null {
  if (!pool.length) return null;
  if (gate === 1) return makeQuestion(1, pool, all, recent);
  if (gate === 2) return makeQuestion(2, pool, all, recent);
  if (gate === 3 || spellTurn) return makeSpell(pool, recent);
  return makeUnitGrammar(pool, recent) ?? makeWordCloze(pool, all, recent);
}

function makeUnitGrammar(pool: Word[], recent: string[]): Question | null {
  const units = new Set(pool.map((w) => w.unit));
  const owned = CLOZES.filter((c) => units.has(c.unit));
  if (!owned.length) return null;
  const fresh = owned.filter((c) => !recent.includes(`gram|${c.unit}|${c.prompt}`));
  const bag = fresh.length ? fresh : owned;
  const c = bag[Math.floor(Math.random() * bag.length)]!;
  const speak = c.prompt.replace("____", c.answer).replace("____", c.answer);
  return mcFrom(c.prompt, `Unit ${c.unit}`, c.answer, c.choices.filter((x) => x !== c.answer), {
    speak,
    explain: c.explain,
    wordKey: `gram|${c.unit}|${c.prompt}`,
    en: c.answer,
    cn: c.explain,
    pos: "语法",
    unit: c.unit,
    reward: 30,
  });
}

export function spokenLine(en: string, pos: string) {
  const p = pos.toLowerCase();
  let frame = "Look at the \u0000.";
  if (en.includes(" ") || p.includes("phr")) frame = "Please remember \u0000.";
  else if (p.startsWith("v")) frame = "They \u0000 after school.";
  else if (p.startsWith("adj")) frame = "It feels \u0000 today.";
  else if (p.startsWith("adv")) frame = "Say it \u0000.";
  else if (p.startsWith("prep") || p.startsWith("conj")) frame = "We use \u0000 here.";
  else if (p.startsWith("pron")) frame = "This one is \u0000.";
  return {
    full: frame.replace("\u0000", en),
    prompt: frame.replace("\u0000", "____"),
  };
}

export function makeWordCloze(pool: Word[], all: Word[], recent: string[]): Question | null {
  const news = pool.filter((w) => !w.review);
  const src = news.length ? news : pool;
  if (!src.length) return null;
  const fresh = src.filter((w) => !recent.includes(`cloze|${wordKey(w)}`));
  const bag = fresh.length ? fresh : src;
  const word = bag[Math.floor(Math.random() * bag.length)]!;
  const line = spokenLine(word.en, word.pos);
  const others = all.filter((w) => !w.review && wordKey(w) !== wordKey(word)).map((w) => w.en);
  return mcFrom(line.prompt, `Unit ${word.unit}`, word.en, others, {
    speak: line.full,
    explain: `${word.en}  ${word.pos}  ${word.cn}`,
    wordKey: `cloze|${wordKey(word)}`,
    en: word.en,
    cn: word.cn,
    pos: word.pos,
    unit: word.unit,
    reward: 30,
  });
}

export function poolFor(units: number[], includeReview: boolean, wrongOnly: boolean, wrong: Record<string, { miss: number }>) {
  return WORDS.filter((w) => {
    if (!units.includes(w.unit)) return false;
    if (w.review && !includeReview) return false;
    if (wrongOnly && !wrong[wordKey(w)]) return false;
    return true;
  });
}
