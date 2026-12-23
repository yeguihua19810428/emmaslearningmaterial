import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Pause, c as Check, i as Shovel, l as BookOpen, o as Lock, r as Sun, s as Heart, t as Volume2 } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-W_SxAKgz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var UNITS = [
	{
		id: 1,
		title: "动物朋友",
		en: "Animal Friends",
		grammar: "特殊疑问句 · 形容词 · 名词复数"
	},
	{
		id: 2,
		title: "规则与秩序",
		en: "No Rules, No Order",
		grammar: "祈使句 · can / must / have to"
	},
	{
		id: 3,
		title: "保持健康",
		en: "Keep Fit",
		grammar: "物主代词 · 频率副词"
	},
	{
		id: 4,
		title: "吃得健康",
		en: "Eat Well",
		grammar: "选择疑问句 · 可数与不可数"
	},
	{
		id: 5,
		title: "此时此刻",
		en: "Here and Now",
		grammar: "现在进行时"
	},
	{
		id: 6,
		title: "风雨无阻",
		en: "Rain or Shine",
		grammar: "although · because of · 天气"
	},
	{
		id: 7,
		title: "难忘的一天",
		en: "A Day to Remember",
		grammar: "一般过去时 · used to"
	},
	{
		id: 8,
		title: "从前",
		en: "Once upon a Time",
		grammar: "故事里的过去时"
	}
];
function pack(unit, rows, review = false) {
	return rows.map(([en, cn, pos]) => ({
		unit,
		en,
		cn,
		pos,
		review: review || void 0
	}));
}
var ALIAS = {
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
	"make sb’s/the bed": [
		"make the bed",
		"make one's bed",
		"make ones bed"
	],
	"to sb’s surprise": ["to one's surprise", "to ones surprise"]
};
var CORE = [
	...pack(1, [
		[
			"fox",
			"狐狸",
			"n."
		],
		[
			"giraffe",
			"长颈鹿",
			"n."
		],
		[
			"eagle",
			"雕；鹰",
			"n."
		],
		[
			"wolf",
			"狼",
			"n."
		],
		[
			"penguin",
			"企鹅",
			"n."
		],
		[
			"care",
			"照顾；关心；在乎",
			"n./v."
		],
		[
			"take care of",
			"照顾；处理",
			"phr."
		],
		[
			"sandwich",
			"三明治",
			"n."
		],
		[
			"snake",
			"蛇",
			"n."
		],
		[
			"scary",
			"吓人的；恐怖的",
			"adj."
		],
		[
			"neck",
			"脖子",
			"n."
		],
		[
			"guess",
			"猜测；估计",
			"v."
		],
		[
			"shark",
			"鲨鱼",
			"n."
		],
		[
			"whale",
			"鲸",
			"n."
		],
		[
			"huge",
			"巨大的；极多的",
			"adj."
		],
		[
			"dangerous",
			"危险的；有危害的",
			"adj."
		],
		[
			"save",
			"救；储蓄；保存",
			"v."
		],
		[
			"luck",
			"幸运；运气",
			"n."
		],
		[
			"Thai",
			"泰国的；泰国人；泰语",
			"n./adj."
		],
		[
			"trunk",
			"象鼻",
			"n."
		],
		[
			"pick",
			"捡；摘",
			"v."
		],
		[
			"pick up",
			"拿起；举起；接载",
			"phr."
		],
		[
			"carry",
			"拿；提",
			"v."
		],
		[
			"playful",
			"爱嬉戏的；爱玩的",
			"adj."
		],
		[
			"swimmer",
			"游泳者",
			"n."
		],
		[
			"one another",
			"互相",
			"phr."
		],
		[
			"look after",
			"照顾",
			"phr."
		],
		[
			"culture",
			"文化；文明",
			"n."
		],
		[
			"however",
			"然而；不过",
			"adv."
		],
		[
			"danger",
			"危险",
			"n."
		],
		[
			"in danger",
			"处于危险之中",
			"phr."
		],
		[
			"forest",
			"森林",
			"n."
		],
		[
			"cut down",
			"砍伐；减少",
			"phr."
		],
		[
			"too many",
			"太多",
			"phr."
		],
		[
			"kill",
			"杀死；弄死",
			"v."
		],
		[
			"ivory",
			"象牙",
			"n."
		],
		[
			"made of",
			"由……制成的",
			"phr."
		],
		[
			"friendly",
			"友好的",
			"adj."
		],
		[
			"quite",
			"相当；完全",
			"adv."
		],
		[
			"quite a",
			"相当；非常",
			"phr."
		],
		[
			"not … at all",
			"一点也不；完全不",
			"phr."
		],
		[
			"fur",
			"（动物浓厚的）软毛",
			"n."
		],
		[
			"blind",
			"瞎的；失明的",
			"adj."
		],
		[
			"hearing",
			"听力；听觉",
			"n."
		],
		[
			"Antarctica",
			"南极洲",
			"n."
		],
		[
			"Africa",
			"非洲",
			"n."
		],
		[
			"Thailand",
			"泰国",
			"n."
		]
	]),
	...pack(2, [
		[
			"rule",
			"规则；规章",
			"n."
		],
		[
			"order",
			"秩序；命令；点菜",
			"n./v."
		],
		[
			"follow",
			"遵循；跟随",
			"v."
		],
		[
			"late for",
			"迟到",
			"phr."
		],
		[
			"arrive",
			"到达",
			"v."
		],
		[
			"on time",
			"准时",
			"phr."
		],
		[
			"hallway",
			"走廊",
			"n."
		],
		[
			"uniform",
			"校服；制服",
			"n."
		],
		[
			"litter",
			"乱扔；垃圾",
			"v./n."
		],
		[
			"polite",
			"有礼貌的",
			"adj."
		],
		[
			"treat",
			"对待；招待；治疗",
			"v."
		],
		[
			"respect",
			"尊敬",
			"n./v."
		],
		[
			"if",
			"如果",
			"conj."
		],
		[
			"jacket",
			"夹克衫；短上衣",
			"n."
		],
		[
			"have to",
			"不得不",
			"phr."
		],
		[
			"everything",
			"每件事；一切",
			"pron."
		],
		[
			"lend",
			"借给；借出",
			"v."
		],
		[
			"sweet",
			"糖果；甜的",
			"n./adj."
		],
		[
			"snack",
			"点心；小吃",
			"n."
		],
		[
			"of course",
			"当然",
			"phr."
		],
		[
			"mobile",
			"可移动的",
			"adj."
		],
		[
			"mobile phone",
			"手机",
			"n."
		],
		[
			"turn off",
			"关掉（水、电或煤气）",
			"phr."
		],
		[
			"queue",
			"队",
			"n."
		],
		[
			"jump the queue",
			"插队",
			"phr."
		],
		[
			"feed",
			"喂养；饲养",
			"v."
		],
		[
			"leave",
			"离开；留下",
			"v."
		],
		[
			"absent",
			"缺席的；不在的",
			"adj."
		],
		[
			"absent from",
			"缺席；不在",
			"phr."
		],
		[
			"shh",
			"嘘（让别人安静）",
			"interj."
		],
		[
			"quietly",
			"轻声地；安静地",
			"adv."
		],
		[
			"put on",
			"戴上；穿上",
			"phr."
		],
		[
			"belt",
			"安全带；腰带",
			"n."
		],
		[
			"noise",
			"声音；噪声",
			"n."
		],
		[
			"unhappy",
			"不快乐的",
			"adj."
		],
		[
			"Dr",
			"博士；医生",
			"n."
		],
		[
			"make sb’s/the bed",
			"整理床铺；铺床",
			"phr."
		],
		[
			"either",
			"也（用于否定句后）",
			"adv."
		],
		[
			"practise",
			"训练；练习",
			"v."
		],
		[
			"hang",
			"悬挂",
			"v."
		],
		[
			"hang out",
			"闲逛",
			"phr."
		],
		[
			"weekday",
			"工作日",
			"n."
		],
		[
			"awful",
			"糟糕的；讨厌的",
			"adj."
		],
		[
			"become",
			"变成；成为",
			"v."
		],
		[
			"better",
			"较好的；较好地",
			"adj./adv."
		],
		[
			"person",
			"人",
			"n."
		],
		[
			"focus",
			"集中；聚焦",
			"v."
		],
		[
			"focus on",
			"集中于",
			"phr."
		],
		[
			"build",
			"创建；建造",
			"v."
		],
		[
			"spirit",
			"精神；情绪",
			"n."
		],
		[
			"think about",
			"思考；考虑",
			"phr."
		],
		[
			"relax",
			"放松；休息",
			"v."
		],
		[
			"advice",
			"建议；意见",
			"n."
		],
		[
			"understand",
			"理解；领会",
			"v."
		],
		[
			"untidy",
			"不整洁的",
			"adj."
		]
	]),
	...pack(3, [
		[
			"fit",
			"健康的；健壮的；适合",
			"adj./v."
		],
		[
			"baseball",
			"棒球",
			"n."
		],
		[
			"glove",
			"手套",
			"n."
		],
		[
			"mat",
			"垫子",
			"n."
		],
		[
			"rope",
			"绳子；粗绳",
			"n."
		],
		[
			"jump rope",
			"跳绳",
			"n."
		],
		[
			"racket",
			"球拍",
			"n."
		],
		[
			"hardly",
			"几乎不",
			"adv."
		],
		[
			"ever",
			"在任何时候；曾经",
			"adv."
		],
		[
			"hardly ever",
			"几乎从不",
			"phr."
		],
		[
			"once",
			"一次；曾经；一旦",
			"adv."
		],
		[
			"twice",
			"两次；两倍",
			"adv."
		],
		[
			"mine",
			"我的（所有物）",
			"pron."
		],
		[
			"hers",
			"她的（所有物）",
			"pron."
		],
		[
			"maybe",
			"也许；大概",
			"adv."
		],
		[
			"well-used",
			"使用得多的",
			"adj."
		],
		[
			"practice",
			"练习；实践",
			"n."
		],
		[
			"perfect",
			"完美的；极好的",
			"adj."
		],
		[
			"seldom",
			"很少；不常",
			"adv."
		],
		[
			"badminton",
			"羽毛球运动",
			"n."
		],
		[
			"double",
			"双打；两倍；成双的",
			"n./adj."
		],
		[
			"sometime",
			"在某个时候",
			"adv."
		],
		[
			"volleyball",
			"排球",
			"n."
		],
		[
			"theirs",
			"他们的（所有物）",
			"pron."
		],
		[
			"ours",
			"我们的（所有物）",
			"pron."
		],
		[
			"jog",
			"慢跑",
			"v."
		],
		[
			"few",
			"很少的；几乎没有的",
			"adj."
		],
		[
			"a few",
			"少数；几个",
			"phr."
		],
		[
			"excuse",
			"原谅；宽恕",
			"v."
		],
		[
			"excuse me",
			"劳驾；请原谅",
			"phr."
		],
		[
			"over there",
			"在那边",
			"phr."
		],
		[
			"just",
			"只是；正好",
			"adv."
		],
		[
			"T-shirt",
			"T恤衫",
			"n."
		],
		[
			"belong",
			"应在（某处）",
			"v."
		],
		[
			"belong to",
			"属于",
			"phr."
		],
		[
			"working",
			"工作的",
			"adj."
		],
		[
			"working day",
			"工作日",
			"n."
		],
		[
			"full of",
			"充满",
			"phr."
		],
		[
			"energy",
			"精力；能量",
			"n."
		],
		[
			"group",
			"组；群",
			"n."
		],
		[
			"skateboard",
			"滑板",
			"n."
		],
		[
			"encourage",
			"鼓励；激励",
			"v."
		],
		[
			"trick",
			"技巧；戏法",
			"n."
		],
		[
			"succeed",
			"成功；达到目标",
			"v."
		],
		[
			"skateboarding",
			"滑板运动",
			"n."
		],
		[
			"goal",
			"目标；目的",
			"n."
		],
		[
			"sit-up",
			"仰卧起坐",
			"n."
		],
		[
			"work out",
			"锻炼",
			"phr."
		],
		[
			"app",
			"应用程序",
			"n."
		],
		[
			"progress",
			"进步；进展",
			"n."
		],
		[
			"match",
			"比赛；竞赛",
			"n."
		],
		[
			"team",
			"队；组",
			"n."
		],
		[
			"lose",
			"输掉；丢失",
			"v."
		],
		[
			"teenager",
			"青少年",
			"n."
		]
	]),
	...pack(4, [
		[
			"watermelon",
			"西瓜",
			"n."
		],
		[
			"cabbage",
			"卷心菜",
			"n."
		],
		[
			"mutton",
			"羊肉",
			"n."
		],
		[
			"cookie",
			"曲奇饼",
			"n."
		],
		[
			"onion",
			"洋葱",
			"n."
		],
		[
			"dumpling",
			"饺子",
			"n."
		],
		[
			"coffee",
			"咖啡",
			"n."
		],
		[
			"bean",
			"豆",
			"n."
		],
		[
			"chip",
			"炸薯条",
			"n."
		],
		[
			"fish and chips",
			"炸鱼薯条",
			"n."
		],
		[
			"salad",
			"沙拉",
			"n."
		],
		[
			"porridge",
			"粥",
			"n."
		],
		[
			"waiter",
			"（男）服务员",
			"n."
		],
		[
			"What about …?",
			"……怎么样？",
			"phr."
		],
		[
			"taste",
			"有……味道；品尝；味道",
			"v./n."
		],
		[
			"anything",
			"某事物；任何事物",
			"pron."
		],
		[
			"dish",
			"一道菜；盘子",
			"n."
		],
		[
			"choice",
			"选择",
			"n."
		],
		[
			"meal",
			"一餐",
			"n."
		],
		[
			"pork",
			"猪肉",
			"n."
		],
		[
			"strawberry",
			"草莓",
			"n."
		],
		[
			"menu",
			"菜单",
			"n."
		],
		[
			"customer",
			"顾客",
			"n."
		],
		[
			"serve",
			"提供；服务",
			"v."
		],
		[
			"waitress",
			"女服务员",
			"n."
		],
		[
			"sir",
			"先生",
			"n."
		],
		[
			"bill",
			"账单；钞票",
			"n."
		],
		[
			"go with",
			"搭配；相配",
			"phr."
		],
		[
			"instead",
			"反而；代替",
			"adv."
		],
		[
			"pear",
			"梨",
			"n."
		],
		[
			"too much",
			"太多",
			"phr."
		],
		[
			"sugar",
			"糖",
			"n."
		],
		[
			"newsletter",
			"简讯；内部通讯",
			"n."
		],
		[
			"improve",
			"改进；改善",
			"v."
		],
		[
			"habit",
			"习惯",
			"n."
		],
		[
			"fast food",
			"快餐",
			"n."
		],
		[
			"salt",
			"盐",
			"n."
		],
		[
			"fat",
			"脂肪；肥胖的",
			"n./adj."
		],
		[
			"weight",
			"体重；重量",
			"n."
		],
		[
			"hamburger",
			"汉堡包",
			"n."
		],
		[
			"cause",
			"造成；导致",
			"v."
		],
		[
			"heart",
			"心脏；中心",
			"n."
		],
		[
			"balanced",
			"均衡的；平衡的",
			"adj."
		],
		[
			"too … to",
			"太……以至于不能",
			"phr."
		],
		[
			"sleepy",
			"困倦的；想睡的",
			"adj."
		],
		[
			"after all",
			"毕竟；终归",
			"phr."
		],
		[
			"away",
			"离开；在别处",
			"adv."
		],
		[
			"poor",
			"不好的；贫穷的；可怜的",
			"adj."
		],
		[
			"result",
			"后果；结果",
			"n."
		],
		[
			"article",
			"文章；冠词",
			"n."
		],
		[
			"common",
			"共同的；普遍的",
			"adj."
		],
		[
			"among",
			"在……中",
			"prep."
		],
		[
			"soft",
			"柔和的；柔软的",
			"adj."
		],
		[
			"soft drink",
			"软饮料",
			"n."
		],
		[
			"enough",
			"足够的；足够地",
			"adj./adv."
		],
		[
			"thirsty",
			"渴的",
			"adj."
		],
		[
			"Gongbao chicken",
			"宫保鸡丁",
			"n."
		],
		[
			"America",
			"美国；美洲",
			"n."
		],
		[
			"Dongpo pork",
			"东坡肉",
			"n."
		]
	]),
	...pack(5, [
		[
			"right now",
			"现在；立刻",
			"phr."
		],
		[
			"ride",
			"骑；旅程",
			"v./n."
		],
		[
			"moment",
			"某个时刻；片刻",
			"n."
		],
		[
			"at the moment",
			"现在；此刻",
			"phr."
		],
		[
			"work on",
			"做；从事",
			"phr."
		],
		[
			"dragon",
			"龙",
			"n."
		],
		[
			"festival",
			"节日",
			"n."
		],
		[
			"hold",
			"拿着；抓住",
			"v."
		],
		[
			"hold on",
			"别挂断；等一等",
			"phr."
		],
		[
			"voice",
			"嗓音；声音",
			"n."
		],
		[
			"race",
			"比赛；竞赛",
			"n."
		],
		[
			"darling",
			"亲爱的；宝贝",
			"n."
		],
		[
			"somebody",
			"某人；有人",
			"pron."
		],
		[
			"could",
			"能；可以",
			"modal"
		],
		[
			"message",
			"消息；信息",
			"n."
		],
		[
			"take a message",
			"捎个口信",
			"phr."
		],
		[
			"leave a message",
			"留个口信",
			"phr."
		],
		[
			"call back",
			"回电话",
			"phr."
		],
		[
			"kick",
			"踢；踹",
			"v."
		],
		[
			"wow",
			"哇；呀",
			"interj."
		],
		[
			"online",
			"在线的",
			"adj."
		],
		[
			"shuttlecock",
			"羽毛球",
			"n."
		],
		[
			"sight",
			"名胜；风景；视力",
			"n."
		],
		[
			"exam",
			"考试",
			"n."
		],
		[
			"hope",
			"希望",
			"v./n."
		],
		[
			"forward",
			"向前",
			"adv."
		],
		[
			"look forward to",
			"盼望",
			"phr."
		],
		[
			"skate",
			"滑冰",
			"v."
		],
		[
			"happen",
			"发生",
			"v."
		],
		[
			"zone",
			"地区；地带",
			"n."
		],
		[
			"time zone",
			"时区",
			"phr."
		],
		[
			"around the world",
			"世界各地",
			"phr."
		],
		[
			"rush",
			"冲；奔",
			"v./n."
		],
		[
			"in a hurry",
			"匆忙",
			"phr."
		],
		[
			"shine",
			"发光；照耀；光亮",
			"v./n."
		],
		[
			"brightly",
			"明亮地",
			"adv."
		],
		[
			"colourful",
			"色彩鲜艳的",
			"adj."
		],
		[
			"slowly",
			"缓慢地",
			"adv."
		],
		[
			"such",
			"这样的；那样的",
			"adj."
		],
		[
			"such as",
			"例如",
			"phr."
		],
		[
			"painting",
			"绘画；油画",
			"n."
		],
		[
			"market",
			"市场",
			"n."
		],
		[
			"side",
			"边；侧",
			"n."
		],
		[
			"side by side",
			"并排；并肩地",
			"phr."
		],
		[
			"rush hour",
			"交通高峰期",
			"n."
		],
		[
			"subway",
			"地铁",
			"n."
		],
		[
			"bright",
			"鲜艳的；明亮的；聪明的",
			"adj."
		],
		[
			"drop",
			"运送；落下",
			"v."
		],
		[
			"drop off",
			"（开车）送到某处",
			"phr."
		],
		[
			"passenger",
			"乘客",
			"n."
		],
		[
			"central",
			"中心的；中央的",
			"adj."
		],
		[
			"explain",
			"解释；说明",
			"v."
		],
		[
			"take part in",
			"参加",
			"phr."
		],
		[
			"tour",
			"旅行；旅游",
			"n./v."
		],
		[
			"sunshine",
			"阳光",
			"n."
		],
		[
			"drive",
			"开车；驾驶",
			"v."
		],
		[
			"Dragon Boat Festival",
			"端午节",
			"n."
		],
		[
			"New York",
			"纽约",
			"n."
		],
		[
			"Kenya",
			"肯尼亚",
			"n."
		],
		[
			"USA",
			"美国",
			"n."
		]
	]),
	...pack(6, [
		[
			"rain or shine",
			"不论晴雨；不管发生什么",
			"phr."
		],
		[
			"affect",
			"影响",
			"v."
		],
		[
			"dry",
			"干的；干旱的",
			"adj."
		],
		[
			"lightning",
			"闪电",
			"n."
		],
		[
			"stormy",
			"有暴风雨的",
			"adj."
		],
		[
			"north",
			"北；北方",
			"n."
		],
		[
			"west",
			"西；西方",
			"n."
		],
		[
			"south",
			"南；南方",
			"n."
		],
		[
			"east",
			"东；东方",
			"n."
		],
		[
			"stay in",
			"待在家里",
			"phr."
		],
		[
			"lucky",
			"运气好的",
			"adj."
		],
		[
			"lucky you",
			"你真幸运",
			"phr."
		],
		[
			"sunbathe",
			"晒太阳",
			"v."
		],
		[
			"some day",
			"将来；有朝一日",
			"phr."
		],
		[
			"temperature",
			"温度",
			"n."
		],
		[
			"snowman",
			"雪人",
			"n."
		],
		[
			"heavily",
			"大量地；沉重地",
			"adv."
		],
		[
			"snowy",
			"下雪的；雪白的",
			"adj."
		],
		[
			"beach volleyball",
			"沙滩排球",
			"n."
		],
		[
			"high",
			"高",
			"adj./adv."
		],
		[
			"freezing",
			"极冷的；冰冻的",
			"adj."
		],
		[
			"tourist",
			"旅行者；观光客",
			"n."
		],
		[
			"mount",
			"山；山峰（用于地名）",
			"n."
		],
		[
			"cloud",
			"云；云彩",
			"n."
		],
		[
			"feel like",
			"感觉像",
			"phr."
		],
		[
			"magical",
			"魔法的；神奇的",
			"adj."
		],
		[
			"rock",
			"岩石",
			"n."
		],
		[
			"rest",
			"休息；剩余部分",
			"n."
		],
		[
			"area",
			"场地；地区",
			"n."
		],
		[
			"rest area",
			"休息区",
			"n."
		],
		[
			"make progress",
			"取得进展",
			"phr."
		],
		[
			"although",
			"虽然；尽管",
			"conj."
		],
		[
			"still",
			"还；仍然",
			"adv."
		],
		[
			"in high spirits",
			"兴高采烈",
			"phr."
		],
		[
			"experience",
			"经历；经验",
			"n./v."
		],
		[
			"through",
			"穿过；凭借",
			"prep."
		],
		[
			"glad",
			"高兴的",
			"adj."
		],
		[
			"peak",
			"山顶；顶点",
			"n."
		],
		[
			"grey",
			"灰色的",
			"adj."
		],
		[
			"because of",
			"因为",
			"phr."
		],
		[
			"fog",
			"雾",
			"n."
		],
		[
			"ground",
			"地面",
			"n."
		],
		[
			"wet",
			"湿的",
			"adj."
		],
		[
			"tiring",
			"令人疲倦的",
			"adj."
		],
		[
			"seem",
			"似乎；好像",
			"v."
		],
		[
			"sunlight",
			"阳光；日光",
			"n."
		],
		[
			"at the top",
			"在顶部",
			"phr."
		],
		[
			"description",
			"描述；说明",
			"n."
		],
		[
			"mountain",
			"山；高山",
			"n."
		],
		[
			"at the start",
			"开始；起初",
			"phr."
		],
		[
			"end",
			"末尾；结束",
			"n."
		],
		[
			"at the end",
			"最后；在末尾",
			"phr."
		],
		[
			"storm",
			"暴风雨；暴风雪",
			"n."
		],
		[
			"pour",
			"倾倒；倒出",
			"v."
		],
		[
			"wind",
			"风",
			"n."
		],
		[
			"shout",
			"喊叫；呼唤",
			"v./n."
		],
		[
			"run after",
			"追逐",
			"phr."
		],
		[
			"Mount Huangshan",
			"黄山",
			"n."
		]
	]),
	...pack(7, [
		[
			"meet up",
			"碰头；相聚",
			"phr."
		],
		[
			"museum",
			"博物馆",
			"n."
		],
		[
			"exhibition",
			"展览",
			"n."
		],
		[
			"direction",
			"方向",
			"n."
		],
		[
			"trip",
			"旅行",
			"n."
		],
		[
			"wastewater",
			"废水",
			"n."
		],
		[
			"plant",
			"工厂",
			"n."
		],
		[
			"into",
			"到……里面；进入",
			"prep."
		],
		[
			"screen",
			"滤网；屏幕；屏障",
			"n."
		],
		[
			"remove",
			"移开；拿走",
			"v."
		],
		[
			"piece",
			"片；块",
			"n."
		],
		[
			"waste",
			"废弃物；浪费",
			"n./v."
		],
		[
			"machine",
			"机器",
			"n."
		],
		[
			"germ",
			"微生物；细菌",
			"n."
		],
		[
			"step",
			"步骤；脚步",
			"n."
		],
		[
			"used to",
			"过去常常",
			"phr."
		],
		[
			"realize",
			"认识到；实现",
			"v."
		],
		[
			"inside",
			"在……里面",
			"prep./adv."
		],
		[
			"go on a trip",
			"去旅行",
			"phr."
		],
		[
			"process",
			"过程",
			"n."
		],
		[
			"theatre",
			"戏院；剧场；电影院",
			"n."
		],
		[
			"factory",
			"工厂",
			"n."
		],
		[
			"terrible",
			"糟糕的",
			"adj."
		],
		[
			"actor",
			"演员",
			"n."
		],
		[
			"gun",
			"枪",
			"n."
		],
		[
			"try on",
			"试穿",
			"phr."
		],
		[
			"along",
			"沿着；顺着",
			"prep."
		],
		[
			"road",
			"道路",
			"n."
		],
		[
			"create",
			"创造",
			"v."
		],
		[
			"record",
			"记录",
			"v./n."
		],
		[
			"thought",
			"想法",
			"n."
		],
		[
			"skill",
			"技能",
			"n."
		],
		[
			"write down",
			"写下；记下",
			"phr."
		],
		[
			"explore",
			"探索",
			"v."
		],
		[
			"tent",
			"帐篷",
			"n."
		],
		[
			"cucumber",
			"黄瓜",
			"n."
		],
		[
			"from … to …",
			"从……到……",
			"phr."
		],
		[
			"straight",
			"笔直地；直接；直的",
			"adv./adj."
		],
		[
			"fill",
			"装满；盛满",
			"v."
		],
		[
			"basket",
			"篮子；筐",
			"n."
		],
		[
			"teach",
			"教",
			"v."
		],
		[
			"branch",
			"树枝；分支",
			"n."
		],
		[
			"leaf",
			"叶；叶子",
			"n."
		],
		[
			"finally",
			"终于",
			"adv."
		],
		[
			"think of",
			"考虑；想起",
			"phr."
		],
		[
			"grain",
			"谷物；谷粒",
			"n."
		],
		[
			"fresh",
			"新鲜的",
			"adj."
		],
		[
			"certainly",
			"肯定；当然",
			"adv."
		],
		[
			"diary",
			"日记",
			"n."
		],
		[
			"entry",
			"（日记的）一则；入口",
			"n."
		],
		[
			"agree",
			"赞成；同意",
			"v."
		],
		[
			"agree with",
			"赞成；同意",
			"phr."
		]
	]),
	...pack(8, [
		[
			"upon",
			"在……上",
			"prep."
		],
		[
			"once upon a time",
			"从前",
			"phr."
		],
		[
			"bite",
			"咬；咬伤",
			"v."
		],
		[
			"bite through",
			"咬穿",
			"phr."
		],
		[
			"net",
			"网",
			"n."
		],
		[
			"hunter",
			"猎人",
			"n."
		],
		[
			"promise",
			"承诺；诺言",
			"v./n."
		],
		[
			"long ago",
			"很久以前",
			"phr."
		],
		[
			"war",
			"战争",
			"n."
		],
		[
			"neighbour",
			"邻居",
			"n."
		],
		[
			"wise",
			"明智的",
			"adj."
		],
		[
			"emperor",
			"皇帝",
			"n."
		],
		[
			"lie",
			"撒谎；谎言",
			"v./n."
		],
		[
			"pretend",
			"假装",
			"v."
		],
		[
			"official",
			"官员",
			"n."
		],
		[
			"silly",
			"愚蠢的；傻的",
			"adj."
		],
		[
			"decide",
			"决定",
			"v."
		],
		[
			"praise",
			"赞美；表扬",
			"v./n."
		],
		[
			"afraid",
			"害怕的；担心的",
			"adj."
		],
		[
			"suddenly",
			"突然地",
			"adv."
		],
		[
			"at first",
			"起初；最初",
			"phr."
		],
		[
			"truth",
			"真相；事实",
			"n."
		],
		[
			"tell the truth",
			"说实话",
			"phr."
		],
		[
			"make money",
			"赚钱",
			"phr."
		],
		[
			"true",
			"符合事实的；真正的",
			"adj."
		],
		[
			"hate",
			"不喜欢；厌恶",
			"v."
		],
		[
			"get out",
			"逃脱；离开",
			"phr."
		],
		[
			"king",
			"国王",
			"n."
		],
		[
			"artist",
			"美术家；艺术家",
			"n."
		],
		[
			"quickly",
			"快速地",
			"adv."
		],
		[
			"smile",
			"微笑",
			"v./n."
		],
		[
			"all over",
			"到处；遍及",
			"phr."
		],
		[
			"ugly",
			"丑陋的",
			"adj."
		],
		[
			"duckling",
			"小鸭子",
			"n."
		],
		[
			"real",
			"真的；真正的",
			"adj."
		],
		[
			"laugh at",
			"嘲笑",
			"phr."
		],
		[
			"go away",
			"走开",
			"phr."
		],
		[
			"search",
			"寻找；搜寻",
			"v."
		],
		[
			"search for",
			"寻找",
			"phr."
		],
		[
			"hen",
			"母鸡",
			"n."
		],
		[
			"hopefully",
			"有希望地",
			"adv."
		],
		[
			"purr",
			"（猫）发出呼噜声",
			"v."
		],
		[
			"lay",
			"下（蛋）；放置",
			"v."
		],
		[
			"swan",
			"天鹅",
			"n."
		],
		[
			"feather",
			"羽毛",
			"n."
		],
		[
			"to sb’s surprise",
			"出乎某人的意料",
			"phr."
		],
		[
			"size",
			"大小；尺寸",
			"n."
		],
		[
			"only if",
			"只有",
			"phr."
		],
		[
			"fisherman",
			"渔夫",
			"n."
		],
		[
			"fishing",
			"钓鱼；捕鱼",
			"n."
		],
		[
			"come out",
			"出现；盛开",
			"phr."
		],
		[
			"genie",
			"妖怪",
			"n."
		],
		[
			"die",
			"死亡；消失",
			"v."
		],
		[
			"make a promise",
			"许下诺言",
			"phr."
		],
		[
			"someone",
			"某人",
			"pron."
		],
		[
			"set",
			"使处于；使开始",
			"v."
		],
		[
			"set … free",
			"释放",
			"phr."
		],
		[
			"rich",
			"富有的",
			"adj."
		],
		[
			"powerful",
			"强大的",
			"adj."
		],
		[
			"anyone",
			"任何人",
			"pron."
		],
		[
			"instead of",
			"而不是；代替",
			"phr."
		],
		[
			"succeed in doing sth",
			"成功做成某事",
			"phr."
		],
		[
			"himself",
			"他自己",
			"pron."
		],
		[
			"in the end",
			"最后；终究",
			"phr."
		]
	])
];
var REVIEW = [
	...pack(1, [
		[
			"lion",
			"狮子",
			"n."
		],
		[
			"tiger",
			"老虎",
			"n."
		],
		[
			"monkey",
			"猴子",
			"n."
		],
		[
			"should",
			"应该",
			"modal"
		],
		[
			"cool",
			"酷的；妙极的",
			"adj."
		],
		[
			"lovely",
			"优美的；迷人的",
			"adj."
		],
		[
			"cold",
			"寒冷的",
			"adj."
		],
		[
			"stand",
			"站立",
			"v."
		],
		[
			"close",
			"紧挨着；亲密的",
			"adv./adj."
		],
		[
			"warm",
			"温暖的",
			"adj."
		],
		[
			"sea",
			"海；海洋",
			"n."
		],
		[
			"mouse",
			"老鼠",
			"n."
		],
		[
			"bear",
			"熊",
			"n."
		],
		[
			"tail",
			"尾巴",
			"n."
		],
		[
			"elephant",
			"大象",
			"n."
		],
		[
			"strong",
			"强壮的",
			"adj."
		],
		[
			"ear",
			"耳朵",
			"n."
		],
		[
			"heavy",
			"重的",
			"adj."
		],
		[
			"water",
			"水",
			"n."
		],
		[
			"cut",
			"砍；切",
			"v."
		],
		[
			"safe",
			"安全的",
			"adj."
		]
	], true),
	...pack(2, [
		[
			"late",
			"迟到的；晚的",
			"adj."
		],
		[
			"phone",
			"电话",
			"n."
		],
		[
			"hand",
			"手",
			"n."
		],
		[
			"must",
			"必须",
			"modal"
		],
		[
			"pen",
			"钢笔",
			"n."
		],
		[
			"fruit",
			"水果",
			"n."
		],
		[
			"bring",
			"带来",
			"v."
		],
		[
			"turn",
			"转动；轮次",
			"v./n."
		],
		[
			"off",
			"离开；关掉",
			"adv."
		],
		[
			"jump",
			"跳",
			"v."
		],
		[
			"bad",
			"不好的；坏的",
			"adj."
		],
		[
			"car",
			"小汽车",
			"n."
		],
		[
			"cinema",
			"电影院",
			"n."
		],
		[
			"hospital",
			"医院",
			"n."
		],
		[
			"hurry",
			"匆忙",
			"v./n."
		],
		[
			"show",
			"表明；展示",
			"v."
		],
		[
			"world",
			"世界",
			"n."
		],
		[
			"clothes",
			"衣服",
			"n."
		],
		[
			"TV",
			"电视",
			"n."
		],
		[
			"never",
			"从不",
			"adv."
		]
	], true),
	...pack(3, [
		[
			"over",
			"在另一边；超过",
			"adv./prep."
		],
		[
			"near",
			"在……附近",
			"prep."
		],
		[
			"air",
			"空气",
			"n."
		],
		[
			"evening",
			"晚上",
			"n."
		],
		[
			"tired",
			"累的",
			"adj."
		],
		[
			"win",
			"获胜；赢",
			"v."
		],
		[
			"healthy",
			"健康的",
			"adj."
		],
		[
			"body",
			"身体",
			"n."
		],
		[
			"try",
			"尝试；努力",
			"v."
		]
	], true),
	...pack(4, [
		[
			"tea",
			"茶",
			"n."
		],
		[
			"bread",
			"面包",
			"n."
		],
		[
			"ice cream",
			"冰激凌",
			"n."
		],
		[
			"vegetable",
			"蔬菜",
			"n."
		],
		[
			"soup",
			"汤",
			"n."
		],
		[
			"rice",
			"米饭；大米",
			"n."
		],
		[
			"cup",
			"杯",
			"n."
		],
		[
			"banana",
			"香蕉",
			"n."
		],
		[
			"hungry",
			"饥饿的",
			"adj."
		],
		[
			"doctor",
			"医生",
			"n."
		],
		[
			"young",
			"年轻的",
			"adj."
		]
	], true),
	...pack(5, [
		[
			"wash",
			"洗",
			"v."
		],
		[
			"free",
			"空闲的；免费的",
			"adj."
		],
		[
			"holiday",
			"假期",
			"n."
		],
		[
			"boat",
			"小船",
			"n."
		],
		[
			"supermarket",
			"超市",
			"n."
		],
		[
			"boy",
			"男孩",
			"n."
		],
		[
			"city",
			"城市",
			"n."
		],
		[
			"street",
			"街道",
			"n."
		],
		[
			"light",
			"灯；光；轻的",
			"n./adj."
		],
		[
			"move",
			"移动",
			"v."
		],
		[
			"river",
			"河",
			"n."
		],
		[
			"bag",
			"袋子",
			"n."
		],
		[
			"wonderful",
			"精彩的",
			"adj."
		],
		[
			"taxi",
			"出租车",
			"n."
		],
		[
			"sun",
			"太阳",
			"n."
		]
	], true),
	...pack(6, [
		[
			"rain",
			"雨；下雨",
			"n./v."
		],
		[
			"weather",
			"天气",
			"n."
		],
		[
			"cloudy",
			"多云的",
			"adj."
		],
		[
			"windy",
			"多风的",
			"adj."
		],
		[
			"sunny",
			"晴朗的",
			"adj."
		],
		[
			"hometown",
			"家乡",
			"n."
		],
		[
			"sad",
			"伤心的",
			"adj."
		],
		[
			"beach",
			"海滩",
			"n."
		],
		[
			"snow",
			"雪；下雪",
			"n./v."
		],
		[
			"winter",
			"冬天",
			"n."
		],
		[
			"summer",
			"夏天",
			"n."
		],
		[
			"sweater",
			"毛衣",
			"n."
		],
		[
			"kite",
			"风筝",
			"n."
		],
		[
			"spring",
			"春天",
			"n."
		],
		[
			"season",
			"季节",
			"n."
		],
		[
			"umbrella",
			"伞",
			"n."
		],
		[
			"dirty",
			"肮脏的",
			"adj."
		],
		[
			"top",
			"顶部",
			"n."
		],
		[
			"angry",
			"生气的",
			"adj."
		]
	], true),
	...pack(7, [
		[
			"wrong",
			"错误的",
			"adj."
		],
		[
			"bus",
			"公交车",
			"n."
		],
		[
			"astronaut",
			"宇航员",
			"n."
		],
		[
			"robot",
			"机器人",
			"n."
		],
		[
			"again",
			"再一次",
			"adv."
		],
		[
			"zoo",
			"动物园",
			"n."
		],
		[
			"yesterday",
			"昨天",
			"n."
		],
		[
			"space",
			"太空；空间",
			"n."
		],
		[
			"stop",
			"停下",
			"v."
		],
		[
			"farmer",
			"农民",
			"n."
		]
	], true),
	...pack(8, [
		[
			"catch",
			"捕捉；接住",
			"v."
		],
		[
			"sell",
			"出售",
			"v."
		],
		[
			"arm",
			"手臂",
			"n."
		],
		[
			"leg",
			"腿",
			"n."
		],
		[
			"cry",
			"大叫；哭",
			"v."
		],
		[
			"money",
			"钱",
			"n."
		]
	], true)
];
var WORDS = [...CORE, ...REVIEW].map((w) => ALIAS[w.en] ? {
	...w,
	also: ALIAS[w.en]
} : w);
var CLOZES = [
	{
		unit: 1,
		prompt: "Why ____ you like penguins? — Because they are playful.",
		answer: "do",
		choices: [
			"do",
			"are",
			"does",
			"is"
		],
		explain: "特殊疑问句：主语是 you，用助动词 do。"
	},
	{
		unit: 1,
		prompt: "Wolves ____ care of their babies.",
		answer: "take",
		choices: [
			"take",
			"takes",
			"taking",
			"took"
		],
		explain: "take care of 照顾。Wolves 是复数，用 take。"
	},
	{
		unit: 1,
		prompt: "A whale is ____. It is not small.",
		answer: "huge",
		choices: [
			"huge",
			"playful",
			"blind",
			"quiet"
		],
		explain: "huge 巨大的，用来形容鲸。"
	},
	{
		unit: 1,
		prompt: "Elephants are ____ danger if people cut down the forest.",
		answer: "in",
		choices: [
			"in",
			"on",
			"at",
			"of"
		],
		explain: "in danger 处于危险之中。"
	},
	{
		unit: 1,
		prompt: "Giraffes have long ____.",
		answer: "necks",
		choices: [
			"necks",
			"neck",
			"neckes",
			"necks'"
		],
		explain: "复数名词：一只脖子 neck，许多脖子 necks。"
	},
	{
		unit: 2,
		prompt: "____ eat snacks in class.",
		answer: "Don't",
		choices: [
			"Don't",
			"Not",
			"No",
			"Doesn't"
		],
		explain: "祈使句的否定：Don't + 动词原形。"
	},
	{
		unit: 2,
		prompt: "We ____ ____ wear the school uniform on weekdays.",
		answer: "have to",
		choices: [
			"have to",
			"has to",
			"have",
			"must to"
		],
		explain: "have to 不得不。主语 we，用 have to。"
	},
	{
		unit: 2,
		prompt: "You ____ be quiet in the hallway.",
		answer: "must",
		choices: [
			"must",
			"musts",
			"must to",
			"have"
		],
		explain: "must 必须，后接动词原形。"
	},
	{
		unit: 2,
		prompt: "Please ____ ____ your mobile phone in class.",
		answer: "turn off",
		choices: [
			"turn off",
			"turn on",
			"put off",
			"take off"
		],
		explain: "turn off 关掉。"
	},
	{
		unit: 3,
		prompt: "This glove is ____, not hers.",
		answer: "mine",
		choices: [
			"mine",
			"my",
			"me",
			"I"
		],
		explain: "后面没有名词，用名词性物主代词 mine。"
	},
	{
		unit: 3,
		prompt: "I ____ ever play baseball. I almost never play it.",
		answer: "hardly",
		choices: [
			"hardly",
			"usually",
			"always",
			"often"
		],
		explain: "hardly ever 几乎从不。"
	},
	{
		unit: 3,
		prompt: "The racket belongs ____ our team.",
		answer: "to",
		choices: [
			"to",
			"for",
			"with",
			"of"
		],
		explain: "belong to 属于。"
	},
	{
		unit: 3,
		prompt: "She jogs ____ a week: on Monday and Friday.",
		answer: "twice",
		choices: [
			"twice",
			"two",
			"second",
			"twice times"
		],
		explain: "twice 两次。once 一次，twice 两次。"
	},
	{
		unit: 4,
		prompt: "Would you like tea ____ coffee?",
		answer: "or",
		choices: [
			"or",
			"and",
			"but",
			"so"
		],
		explain: "选择疑问句用 or 连接两个选项。"
	},
	{
		unit: 4,
		prompt: "There isn't ____ sugar in the porridge.",
		answer: "much",
		choices: [
			"much",
			"many",
			"a few",
			"few"
		],
		explain: "sugar 不可数，用 much，不用 many。"
	},
	{
		unit: 4,
		prompt: "There aren't ____ strawberries left.",
		answer: "many",
		choices: [
			"many",
			"much",
			"a little",
			"little"
		],
		explain: "strawberries 可数复数，用 many。"
	},
	{
		unit: 4,
		prompt: "The coffee is ____ hot to drink.",
		answer: "too",
		choices: [
			"too",
			"very",
			"enough",
			"so"
		],
		explain: "too … to 太……以至于不能。too hot to drink。"
	},
	{
		unit: 5,
		prompt: "Look! She ____ skating right now.",
		answer: "is",
		choices: [
			"is",
			"are",
			"does",
			"did"
		],
		explain: "现在进行时：am/is/are + doing。She 用 is。"
	},
	{
		unit: 5,
		prompt: "They are looking forward ____ the festival.",
		answer: "to",
		choices: [
			"to",
			"for",
			"at",
			"on"
		],
		explain: "look forward to 盼望，to 是介词。"
	},
	{
		unit: 5,
		prompt: "Can I ____ a message for your mum?",
		answer: "take",
		choices: [
			"take",
			"leave",
			"make",
			"hold"
		],
		explain: "take a message 捎个口信。leave a message 是留口信。"
	},
	{
		unit: 5,
		prompt: "He is working ____ a painting at the moment.",
		answer: "on",
		choices: [
			"on",
			"in",
			"to",
			"of"
		],
		explain: "work on 从事、做（某事）。"
	},
	{
		unit: 6,
		prompt: "____ it is stormy, we are still glad.",
		answer: "Although",
		choices: [
			"Although",
			"Because",
			"So",
			"If"
		],
		explain: "although 虽然，引导让步状语从句，不和 but 连用。"
	},
	{
		unit: 6,
		prompt: "We stay in ____ ____ the heavy rain.",
		answer: "because of",
		choices: [
			"because of",
			"because",
			"although",
			"rain or shine"
		],
		explain: "because of 后接名词。because 后接句子。"
	},
	{
		unit: 6,
		prompt: "It feels ____ on the peak. I need a sweater.",
		answer: "freezing",
		choices: [
			"freezing",
			"magical",
			"glad",
			"dry"
		],
		explain: "freezing 极冷的。"
	},
	{
		unit: 6,
		prompt: "Lucky ____! The sun is shining.",
		answer: "you",
		choices: [
			"you",
			"your",
			"yours",
			"yourself"
		],
		explain: "lucky you 你真幸运。"
	},
	{
		unit: 7,
		prompt: "We ____ to the museum yesterday.",
		answer: "went",
		choices: [
			"went",
			"go",
			"goes",
			"going"
		],
		explain: "yesterday 用一般过去时。go 的过去式是 went。"
	},
	{
		unit: 7,
		prompt: "She ____ ____ live near the old factory.",
		answer: "used to",
		choices: [
			"used to",
			"use to",
			"is used",
			"uses to"
		],
		explain: "used to 过去常常（现在不这样了）。"
	},
	{
		unit: 7,
		prompt: "Please ____ ____ this jacket.",
		answer: "try on",
		choices: [
			"try on",
			"put off",
			"turn on",
			"write down"
		],
		explain: "try on 试穿。"
	},
	{
		unit: 7,
		prompt: "I agree ____ you. The trip was special.",
		answer: "with",
		choices: [
			"with",
			"to",
			"for",
			"at"
		],
		explain: "agree with sb 同意某人。"
	},
	{
		unit: 8,
		prompt: "____ upon a time, a fisherman lived by the sea.",
		answer: "Once",
		choices: [
			"Once",
			"One",
			"First",
			"Long"
		],
		explain: "once upon a time 从前，故事开头。"
	},
	{
		unit: 8,
		prompt: "The genie asked him to ____ it free.",
		answer: "set",
		choices: [
			"set",
			"put",
			"make",
			"let"
		],
		explain: "set … free 释放。"
	},
	{
		unit: 8,
		prompt: "Tell the ____. Don't lie.",
		answer: "truth",
		choices: [
			"truth",
			"true",
			"trust",
			"promise"
		],
		explain: "tell the truth 说实话。truth 是名词。"
	},
	{
		unit: 8,
		prompt: "____ the end, the duckling became a swan.",
		answer: "In",
		choices: [
			"In",
			"At",
			"On",
			"By"
		],
		explain: "in the end 最后。at the end 常接 of。"
	}
];
function wordKey(w) {
	return `${w.unit}|${w.en}`;
}
function normalizeAnswer(s) {
	return s.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/…/g, " ").replace(/\.{2,}/g, " ").replace(/[.,!?;:，。！？、？]/g, " ").replace(/\//g, " ").replace(/\s+/g, " ").trim();
}
function answerMatches(input, expected, also = []) {
	const n = normalizeAnswer(input);
	if (!n) return false;
	return [expected, ...also].some((item) => normalizeAnswer(item) === n);
}
function shuffle(list) {
	const arr = [...list];
	for (let i = arr.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		const tmp = arr[i];
		arr[i] = arr[j];
		arr[j] = tmp;
	}
	return arr;
}
function uniqueLabels(cands, correct, n) {
	const out = [];
	const seen = /* @__PURE__ */ new Set([normalizeAnswer(correct)]);
	for (const c of shuffle(cands)) {
		const k = normalizeAnswer(c);
		if (!k || seen.has(k)) continue;
		seen.add(k);
		out.push(c);
		if (out.length >= n) break;
	}
	return out;
}
function mcFrom(prompt, sub, correct, distractors, meta) {
	const choices = shuffle([correct, ...uniqueLabels(distractors, correct, 3)]).map((label, i) => ({
		id: String(i),
		label
	}));
	return {
		kind: "mc",
		prompt,
		sub,
		choices,
		answerId: choices.find((c) => normalizeAnswer(c.label) === normalizeAnswer(correct))?.id ?? "0",
		...meta
	};
}
function makeQuestion(stage, pool, all, recent) {
	const fresh = pool.filter((w) => !recent.includes(wordKey(w)));
	const bag = fresh.length >= 4 ? fresh : pool;
	const clozePool = CLOZES.filter((c) => bag.some((w) => w.unit === c.unit));
	if (stage === 3 && clozePool.length && Math.random() < .42) {
		const c = clozePool[Math.floor(Math.random() * clozePool.length)];
		const speak = c.prompt.replace("____", c.answer).replace("____", c.answer);
		return mcFrom(c.prompt, `Unit ${c.unit} · 语法`, c.answer, c.choices.filter((x) => x !== c.answer), {
			speak,
			explain: c.explain,
			wordKey: `cloze|${c.unit}|${c.answer}|${c.prompt}`,
			en: c.answer,
			cn: c.explain,
			pos: "语法",
			unit: c.unit,
			reward: 30
		});
	}
	const singles = bag.filter((w) => !w.en.includes(" "));
	const phrases = bag.filter((w) => w.en.includes(" "));
	const src = stage !== 3 && phrases.length > 0 && Math.random() < .28 ? phrases : singles.length ? singles : bag;
	const word = src[Math.floor(Math.random() * src.length)];
	const others = all.filter((w) => wordKey(w) !== wordKey(word));
	if (stage === 1) return mcFrom(word.en, `${word.pos} · Unit ${word.unit}`, word.cn, others.map((w) => w.cn), {
		speak: word.en,
		explain: `${word.en}  ${word.pos}  ${word.cn}`,
		wordKey: wordKey(word),
		en: word.en,
		cn: word.cn,
		pos: word.pos,
		unit: word.unit,
		reward: 25
	});
	if (stage === 2) return mcFrom(word.cn, `${word.pos} · Unit ${word.unit}`, word.en, others.map((w) => w.en), {
		speak: word.en,
		explain: `${word.en}  ${word.pos}  ${word.cn}`,
		wordKey: wordKey(word),
		en: word.en,
		cn: word.cn,
		pos: word.pos,
		unit: word.unit,
		reward: 25
	});
	return {
		kind: "spell",
		prompt: word.cn,
		sub: `${word.pos} · Unit ${word.unit} · 写出英文`,
		answer: word.en,
		also: word.also ?? [],
		speak: word.en,
		explain: `${word.en}  ${word.pos}  ${word.cn}`,
		wordKey: wordKey(word),
		en: word.en,
		cn: word.cn,
		pos: word.pos,
		unit: word.unit,
		reward: 40
	};
}
function poolFor(units, includeReview, wrongOnly, wrong) {
	return WORDS.filter((w) => {
		if (!units.includes(w.unit)) return false;
		if (w.review && !includeReview) return false;
		if (wrongOnly && !wrong[wordKey(w)]) return false;
		return true;
	});
}
var PLANT_INFO = {
	sun: {
		name: "日芽",
		cost: 50,
		hp: 80,
		recharge: 5.5,
		unlock: 1,
		role: "产阳光",
		blurb: "过一会儿结一颗阳光"
	},
	pea: {
		name: "豆荚",
		cost: 100,
		hp: 120,
		recharge: 6.5,
		unlock: 1,
		role: "直射",
		blurb: "朝这一行射出豆子"
	},
	nut: {
		name: "栗壳",
		cost: 50,
		hp: 460,
		recharge: 9,
		unlock: 1,
		role: "硬挡",
		blurb: "很耐咬，帮豆荚争取时间"
	},
	frost: {
		name: "霜铃",
		cost: 175,
		hp: 110,
		recharge: 7.5,
		unlock: 1,
		role: "减速",
		blurb: "冰豆让墨虫变慢"
	},
	twin: {
		name: "双荚",
		cost: 200,
		hp: 120,
		recharge: 7.5,
		unlock: 2,
		role: "连射",
		blurb: "一前一后两颗豆子"
	},
	burst: {
		name: "爆莓",
		cost: 150,
		hp: 220,
		recharge: 12,
		unlock: 3,
		role: "清场",
		blurb: "种下后爆开，伤一片"
	}
};
var SHOOT = {
	pea: {
		dmg: 22,
		rate: 1.45,
		slow: 0
	},
	frost: {
		dmg: 16,
		rate: 1.7,
		slow: 3.2
	},
	twin: {
		dmg: 20,
		rate: 1.45,
		slow: 0
	}
};
var ENEMY_INFO = {
	ink: {
		hp: 86,
		speed: .24,
		dps: 16,
		name: "墨虫"
	},
	dash: {
		hp: 52,
		speed: .46,
		dps: 14,
		name: "跳虫"
	},
	shell: {
		hp: 250,
		speed: .15,
		dps: 18,
		name: "壳虫"
	},
	boss: {
		hp: 820,
		speed: .12,
		dps: 28,
		name: "墨团"
	}
};
var WAVES = {
	1: [
		[{
			type: "ink",
			count: 4,
			gap: 5.2
		}],
		[{
			type: "ink",
			count: 6,
			gap: 4.1
		}],
		[{
			type: "ink",
			count: 5,
			gap: 3.5
		}, {
			type: "dash",
			count: 2,
			gap: 4.4
		}],
		[{
			type: "ink",
			count: 7,
			gap: 3
		}, {
			type: "dash",
			count: 3,
			gap: 3.6
		}],
		[{
			type: "ink",
			count: 6,
			gap: 2.5
		}, {
			type: "dash",
			count: 5,
			gap: 2.7
		}]
	],
	2: [
		[{
			type: "ink",
			count: 5,
			gap: 4
		}],
		[{
			type: "ink",
			count: 4,
			gap: 3.4
		}, {
			type: "dash",
			count: 3,
			gap: 3.2
		}],
		[{
			type: "shell",
			count: 2,
			gap: 5
		}, {
			type: "ink",
			count: 5,
			gap: 3
		}],
		[{
			type: "dash",
			count: 7,
			gap: 2.4
		}],
		[{
			type: "shell",
			count: 3,
			gap: 4.2
		}, {
			type: "dash",
			count: 4,
			gap: 2.6
		}],
		[{
			type: "ink",
			count: 6,
			gap: 2.4
		}, {
			type: "dash",
			count: 5,
			gap: 2.2
		}],
		[
			{
				type: "shell",
				count: 4,
				gap: 3.4
			},
			{
				type: "dash",
				count: 6,
				gap: 2
			},
			{
				type: "ink",
				count: 4,
				gap: 2.2
			}
		]
	],
	3: [
		[{
			type: "ink",
			count: 5,
			gap: 3.2
		}, {
			type: "dash",
			count: 3,
			gap: 2.6
		}],
		[{
			type: "shell",
			count: 3,
			gap: 4
		}, {
			type: "dash",
			count: 4,
			gap: 2.2
		}],
		[{
			type: "dash",
			count: 8,
			gap: 1.8
		}],
		[{
			type: "shell",
			count: 4,
			gap: 3.2
		}, {
			type: "ink",
			count: 6,
			gap: 2
		}],
		[{
			type: "dash",
			count: 6,
			gap: 1.7
		}, {
			type: "shell",
			count: 3,
			gap: 3
		}],
		[{
			type: "ink",
			count: 8,
			gap: 1.8
		}, {
			type: "dash",
			count: 6,
			gap: 1.6
		}],
		[{
			type: "shell",
			count: 5,
			gap: 2.8
		}, {
			type: "dash",
			count: 6,
			gap: 1.5
		}],
		[
			{
				type: "ink",
				count: 6,
				gap: 1.6
			},
			{
				type: "shell",
				count: 4,
				gap: 2.4
			},
			{
				type: "dash",
				count: 6,
				gap: 1.4
			}
		]
	]
};
var STAGE_SUN = {
	1: 225,
	2: 175,
	3: 125
};
var STAGE_QUIZ = {
	1: 20,
	2: 17,
	3: 15
};
function nid(sim) {
	sim.nextId += 1;
	return sim.nextId;
}
function schedule(groups, rowOffset) {
	let t = .35;
	let i = 0;
	const spawns = [];
	for (const g of groups) for (let n = 0; n < g.count; n++) {
		spawns.push({
			t,
			type: g.type,
			row: (i + rowOffset) % 5,
			done: false
		});
		t += g.gap;
		i += 1;
	}
	return spawns;
}
function createSim(stage) {
	return {
		stage,
		time: 0,
		sun: STAGE_SUN[stage],
		hearts: 5,
		plants: [],
		enemies: [],
		projs: [],
		drops: [],
		sparks: [],
		mowers: Array.from({ length: 5 }, (_, row) => ({
			row,
			x: -.55,
			state: "ready"
		})),
		floats: [],
		shake: 0,
		recharge: {
			sun: 0,
			pea: 0,
			nut: 0,
			frost: 0,
			twin: 0,
			burst: 0
		},
		spawns: [],
		waiting: true,
		prep: stage === 1 ? 12 : stage === 2 ? 10 : 9,
		wave: 0,
		waveCount: WAVES[stage].length,
		over: null,
		quizTimer: 8,
		quizInterval: STAGE_QUIZ[stage],
		quizArmed: false,
		sky: 6.5,
		waveClock: 0,
		nextId: 1,
		kills: 0
	};
}
function addFloat(sim, x, y, text, color) {
	sim.floats.push({
		x,
		y,
		text,
		life: 1.15,
		max: 1.15,
		color
	});
	if (sim.floats.length > 14) sim.floats.shift();
}
function burstSparks(sim, x, y, color, n) {
	for (let i = 0; i < n; i++) {
		const a = Math.random() * Math.PI * 2;
		const s = .4 + Math.random() * 1.4;
		sim.sparks.push({
			x,
			y,
			vx: Math.cos(a) * s,
			vy: Math.sin(a) * s,
			life: .35 + Math.random() * .3,
			color
		});
	}
	if (sim.sparks.length > 90) sim.sparks.splice(0, sim.sparks.length - 90);
}
function explode(sim, p, events) {
	const cx = p.col + .5;
	const cy = p.row + .5;
	for (const e of sim.enemies) {
		if (!e.alive) continue;
		const ex = e.x + .35;
		const ey = e.row + .5;
		if (Math.hypot(ex - cx, ey - cy) < 1.55) {
			e.hp -= 260;
			e.flash = .15;
			if (e.hp <= 0) {
				e.alive = false;
				sim.kills += 1;
			}
		}
	}
	p.alive = false;
	sim.shake = Math.max(sim.shake, .45);
	burstSparks(sim, cx, cy, "#e25b4a", 18);
	addFloat(sim, cx, cy, "爆！", "#c94b46");
	events.push("boom");
}
function launch(sim) {
	if (sim.wave >= sim.waveCount) return false;
	const spawns = schedule(WAVES[sim.stage][sim.wave], sim.wave);
	if (sim.stage === 3 && sim.wave === sim.waveCount - 1) {
		const last = spawns[spawns.length - 1]?.t ?? 1;
		spawns.push({
			t: last + 2,
			type: "boss",
			row: 2,
			done: false
		});
	}
	sim.spawns = spawns;
	sim.wave += 1;
	sim.waiting = false;
	sim.prep = 0;
	sim.waveClock = 0;
	return true;
}
function forceWave(sim) {
	if (sim.over || !sim.waiting) return false;
	if (sim.wave > 0) sim.sun += 25;
	else sim.sun += 15;
	return launch(sim);
}
function tryPlace(sim, type, row, col) {
	if (sim.over) return "bad";
	if (row < 0 || col < 0 || row >= 5 || col >= 9) return "bad";
	const info = PLANT_INFO[type];
	if (sim.stage < info.unlock) return "locked";
	if (sim.plants.some((p) => p.alive && p.row === row && p.col === col)) return "occupied";
	if (sim.recharge[type] > 0) return "cooldown";
	if (sim.sun < info.cost) return "sun";
	sim.sun -= info.cost;
	sim.recharge[type] = info.recharge;
	const fuse = type === "burst" ? .85 : 0;
	const cd = type === "sun" ? 5 : SHOOT[type] ? .35 : 0;
	sim.plants.push({
		id: nid(sim),
		type,
		row,
		col,
		hp: info.hp,
		maxHp: info.hp,
		cd,
		fuse,
		alive: true
	});
	return "ok";
}
function digAt(sim, row, col) {
	const p = sim.plants.find((item) => item.alive && item.row === row && item.col === col);
	if (!p || sim.over) return false;
	p.alive = false;
	return true;
}
function collectAt(sim, x, y) {
	let gained = 0;
	for (const d of sim.drops) {
		if (!d.alive) continue;
		if (Math.hypot(d.x - x, d.y - y) <= .72) {
			d.alive = false;
			gained += d.value;
			burstSparks(sim, d.x, d.y, "#e2a322", 4);
		}
	}
	if (gained) {
		sim.sun += gained;
		addFloat(sim, x, y, `+${gained}`, "#8a5a10");
	}
	return gained;
}
function addSun(sim, n, x = 4.5, y = .4) {
	sim.sun += n;
	addFloat(sim, x, y, `+${n}`, "#8a5a10");
}
function spawnEnemy(sim, type, row) {
	const info = ENEMY_INFO[type];
	sim.enemies.push({
		id: nid(sim),
		type,
		row,
		x: 9.15,
		hp: info.hp,
		maxHp: info.hp,
		slow: 0,
		flash: 0,
		alive: true
	});
}
function fire(sim, p, color, dmg, slow, x) {
	sim.projs.push({
		id: nid(sim),
		row: p.row,
		x,
		dmg,
		slow,
		color,
		alive: true
	});
}
function stepSim(sim, dt) {
	const events = [];
	if (sim.over) return {
		quiz: false,
		events
	};
	sim.time += dt;
	sim.shake = Math.max(0, sim.shake - dt * 1.4);
	Object.keys(sim.recharge).forEach((k) => {
		if (sim.recharge[k] > 0) sim.recharge[k] = Math.max(0, sim.recharge[k] - dt);
	});
	if (sim.waiting) {
		sim.prep -= dt;
		if (sim.prep <= 0) launch(sim);
	} else {
		sim.waveClock += dt;
		for (const s of sim.spawns) if (!s.done && s.t <= sim.waveClock) {
			s.done = true;
			spawnEnemy(sim, s.type, s.row);
		}
	}
	sim.sky -= dt;
	if (sim.sky <= 0) {
		sim.sky = 8 + Math.random() * 3.5;
		const landRow = Math.floor(Math.random() * 5);
		sim.drops.push({
			id: nid(sim),
			x: .4 + Math.random() * 8.2,
			y: -.4,
			vy: .85,
			land: landRow + .42,
			value: 25,
			life: 8,
			alive: true
		});
	}
	for (const p of sim.plants) {
		if (!p.alive) continue;
		if (p.type === "burst") {
			p.fuse -= dt;
			if (p.fuse <= 0) explode(sim, p, events);
			continue;
		}
		if (p.type === "sun") {
			p.cd -= dt;
			if (p.cd <= 0) {
				p.cd = 8.5;
				sim.drops.push({
					id: nid(sim),
					x: p.col + .55,
					y: p.row + .35,
					vy: 0,
					land: p.row + .35,
					value: 25,
					life: 7.5,
					alive: true
				});
			}
			continue;
		}
		const shot = SHOOT[p.type];
		if (!shot) continue;
		if (!sim.enemies.some((e) => e.alive && e.row === p.row && e.x > p.col + .45)) continue;
		p.cd -= dt;
		if (p.cd > 0) continue;
		p.cd = shot.rate;
		const color = p.type === "frost" ? "frost" : "pea";
		fire(sim, p, color, shot.dmg, shot.slow, p.col + .82);
		if (p.type === "twin") fire(sim, p, color, shot.dmg, 0, p.col + .48);
	}
	for (const d of sim.drops) {
		if (!d.alive) continue;
		if (d.vy > 0) {
			d.y += d.vy * dt;
			if (d.y >= d.land) {
				d.y = d.land;
				d.vy = 0;
				d.life = 8;
			}
		} else {
			d.life -= dt;
			d.y -= dt * .05;
			if (d.life <= 0) d.alive = false;
		}
	}
	for (const pr of sim.projs) {
		if (!pr.alive) continue;
		pr.x += 3.5 * dt;
		if (pr.x > 10.2) {
			pr.alive = false;
			continue;
		}
		let hit = null;
		for (const e of sim.enemies) {
			if (!e.alive || e.row !== pr.row) continue;
			if (pr.x >= e.x && pr.x <= e.x + .78) {
				if (!hit || e.x < hit.x) hit = e;
			}
		}
		if (hit) {
			hit.hp -= pr.dmg;
			if (pr.slow) hit.slow = Math.max(hit.slow, pr.slow);
			hit.flash = .12;
			pr.alive = false;
			burstSparks(sim, pr.x, hit.row + .45, pr.color === "frost" ? "#9fd7ef" : "#7dbe4a", 3);
			if (hit.hp <= 0) {
				hit.alive = false;
				sim.kills += 1;
			}
		}
	}
	for (const e of sim.enemies) {
		if (!e.alive) continue;
		e.flash = Math.max(0, e.flash - dt);
		e.slow = Math.max(0, e.slow - dt);
		let meal = null;
		for (const p of sim.plants) {
			if (!p.alive || p.row !== e.row) continue;
			if (e.x < p.col + .8 && e.x + .62 > p.col) {
				if (!meal || p.col > meal.col) meal = p;
			}
		}
		if (meal) {
			meal.hp -= ENEMY_INFO[e.type].dps * dt;
			if (meal.hp <= 0) {
				if (meal.type === "burst") explode(sim, meal, events);
				else meal.alive = false;
			}
		} else {
			const slowMul = e.slow > 0 ? .42 : 1;
			e.x -= ENEMY_INFO[e.type].speed * slowMul * dt;
		}
		if (e.x < -.02) {
			const mower = sim.mowers[e.row];
			if (mower.state === "ready") {
				mower.state = "run";
				mower.x = -.45;
				events.push("mower");
				sim.shake = Math.max(sim.shake, .28);
			} else if (mower.state === "gone") leak(sim, e, events);
		}
	}
	for (const m of sim.mowers) {
		if (m.state !== "run") continue;
		m.x += 7.8 * dt;
		for (const e of sim.enemies) if (e.alive && e.row === m.row && e.x < m.x + .25) {
			e.alive = false;
			sim.kills += 1;
			burstSparks(sim, e.x, e.row + .5, "#f2e2b6", 4);
		}
		if (m.x > 10) m.state = "gone";
	}
	for (const s of sim.sparks) s.life -= dt;
	sim.sparks = sim.sparks.filter((s) => s.life > 0);
	for (const s of sim.sparks) {
		s.x += s.vx * dt;
		s.y += s.vy * dt;
	}
	for (const f of sim.floats) f.life -= dt;
	sim.floats = sim.floats.filter((f) => f.life > 0);
	sim.plants = sim.plants.filter((p) => p.alive);
	sim.enemies = sim.enemies.filter((e) => e.alive);
	sim.projs = sim.projs.filter((p) => p.alive);
	sim.drops = sim.drops.filter((d) => d.alive);
	if (!sim.waiting && sim.spawns.every((s) => s.done) && sim.enemies.length === 0 && sim.projs.length === 0) {
		if (sim.wave >= sim.waveCount) {
			sim.over = "win";
			events.push("win");
		} else {
			sim.waiting = true;
			sim.prep = 6.5;
			sim.spawns = [];
		}
	}
	let quiz = false;
	if (!sim.quizArmed) {
		sim.quizTimer -= dt;
		if (sim.quizTimer <= 0) {
			sim.quizArmed = true;
			quiz = true;
		}
	}
	return {
		quiz,
		events
	};
}
function leak(sim, e, events) {
	e.alive = false;
	if (sim.over) return;
	sim.hearts -= 1;
	sim.shake = Math.max(sim.shake, .5);
	addFloat(sim, .2, e.row + .4, "漏了", "#c94b46");
	events.push("leak");
	if (sim.hearts <= 0) {
		sim.hearts = 0;
		sim.over = "lose";
		events.push("lose");
	}
}
function resetQuiz(sim) {
	sim.quizArmed = false;
	sim.quizTimer = sim.quizInterval;
}
var ctx = null;
function unlockSound() {
	if (typeof window === "undefined") return;
	const Ctor = window.AudioContext || window.webkitAudioContext;
	if (!Ctor) return;
	if (!ctx) ctx = new Ctor();
	if (ctx.state === "suspended") ctx.resume();
}
function tone(freq, dur = .08, type = "sine", vol = .045) {
	if (!ctx) return;
	const o = ctx.createOscillator();
	const g = ctx.createGain();
	o.type = type;
	o.frequency.value = freq;
	g.gain.setValueAtTime(vol, ctx.currentTime);
	g.gain.exponentialRampToValueAtTime(1e-4, ctx.currentTime + dur);
	o.connect(g);
	g.connect(ctx.destination);
	o.start();
	o.stop(ctx.currentTime + dur);
}
function playCue(kind) {
	if (kind === "ok") {
		tone(523, .07);
		setTimeout(() => tone(659, .08), 70);
		setTimeout(() => tone(784, .12), 140);
	} else if (kind === "bad") {
		tone(196, .14, "triangle", .05);
		tone(155, .18, "triangle", .04);
	} else if (kind === "sun") tone(880, .06, "sine", .04);
	else if (kind === "plant") tone(392, .05, "triangle", .04);
	else if (kind === "boom") tone(140, .2, "sawtooth", .03);
	else if (kind === "mower") tone(220, .12, "square", .02);
	else if (kind === "win") {
		tone(523, .1);
		setTimeout(() => tone(659, .1), 110);
		setTimeout(() => tone(784, .18), 220);
	} else if (kind === "lose") {
		tone(330, .16, "triangle", .05);
		setTimeout(() => tone(220, .22, "triangle", .05), 160);
	}
}
function speak(text) {
	if (typeof window === "undefined" || !window.speechSynthesis) return;
	const u = new SpeechSynthesisUtterance(text);
	u.lang = "en-US";
	u.rate = .9;
	window.speechSynthesis.cancel();
	window.speechSynthesis.speak(u);
}
var ORDER = [
	"sun",
	"pea",
	"nut",
	"frost",
	"twin",
	"burst"
];
var SPRITE = {
	sun: "/sprites/sunflower.png",
	pea: "/sprites/pea.png",
	nut: "/sprites/nut.png",
	frost: "/sprites/frost.png",
	twin: "/sprites/twin.png",
	burst: "/sprites/berry.png",
	ink: "/sprites/ink.png",
	dash: "/sprites/dash.png",
	shell: "/sprites/shell.png",
	boss: "/sprites/shell.png",
	drop: "/sprites/sun.png"
};
function loadImages() {
	const map = /* @__PURE__ */ new Map();
	for (const [key, src] of Object.entries(SPRITE)) {
		if (map.has(src) && key !== "boss") {
			const existing = [...map.entries()].find(([, img]) => img.src.endsWith(src.replace("/", "")));
			if (existing) {
				map.set(key, existing[1]);
				continue;
			}
		}
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.src = src;
		map.set(key, img);
	}
	map.set("boss", map.get("shell"));
	return map;
}
function LawnBattle({ stage, pool, all, onAnswer, onWin, onExit }) {
	const canvasRef = (0, import_react.useRef)(null);
	const simRef = (0, import_react.useRef)(null);
	if (!simRef.current) simRef.current = createSim(stage);
	const imagesRef = (0, import_react.useRef)(null);
	if (!imagesRef.current) imagesRef.current = loadImages();
	const layoutRef = (0, import_react.useRef)({
		padL: 52,
		padT: 8,
		cw: 40,
		ch: 40,
		w: 320,
		h: 220
	});
	const pausedRef = (0, import_react.useRef)(false);
	const toolRef = (0, import_react.useRef)({
		plant: "pea",
		shovel: false
	});
	const hoverRef = (0, import_react.useRef)(null);
	const recentRef = (0, import_react.useRef)([]);
	const wonRef = (0, import_react.useRef)(false);
	const reduceRef = (0, import_react.useRef)(false);
	const [tool, setTool] = (0, import_react.useState)({
		plant: "pea",
		shovel: false
	});
	const [hud, setHud] = (0, import_react.useState)(() => snap(simRef.current));
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [quiz, setQuiz] = (0, import_react.useState)(null);
	const [phase, setPhase] = (0, import_react.useState)("ask");
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [spell, setSpell] = (0, import_react.useState)("");
	const [run, setRun] = (0, import_react.useState)({
		asked: 0,
		right: 0
	});
	const closeTimer = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		toolRef.current = tool;
	}, [tool]);
	(0, import_react.useEffect)(() => {
		pausedRef.current = paused || quiz !== null;
	}, [paused, quiz]);
	(0, import_react.useEffect)(() => {
		reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const canvas = canvasRef.current;
		if (!canvas) return;
		const sim = simRef.current;
		const images = imagesRef.current;
		let raf = 0;
		let last = performance.now();
		let acc = 0;
		let frames = 0;
		let lastSnap = "";
		const paint = (now) => {
			const raw = Math.min(.05, (now - last) / 1e3);
			last = now;
			if (!pausedRef.current && !sim.over) {
				acc += raw;
				let guard = 0;
				while (acc >= 1 / 60 && guard < 4) {
					const result = stepSim(sim, 1 / 60);
					acc -= 1 / 60;
					guard += 1;
					if (result.quiz) openQuiz();
					for (const ev of result.events) handleFx(ev);
				}
			} else acc = 0;
			draw(canvas, sim, images, layoutRef.current, hoverRef.current, toolRef.current, now / 1e3, reduceRef.current);
			frames += 1;
			const key = `${sim.sun}|${sim.hearts}|${sim.wave}|${sim.waiting ? 1 : 0}|${Math.ceil(sim.prep)}|${sim.over ?? ""}`;
			if (key !== lastSnap || frames % 8 === 0) {
				lastSnap = key;
				setHud(snap(sim));
			}
			raf = requestAnimationFrame(paint);
		};
		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.max(1, Math.floor(rect.width * dpr));
			canvas.height = Math.max(1, Math.floor(rect.height * dpr));
			layoutRef.current = {
				w: rect.width,
				h: rect.height,
				padL: Math.max(44, rect.width * .07),
				padT: 6,
				cw: 1,
				ch: 1
			};
			const L = layoutRef.current;
			L.cw = (L.w - L.padL - 8) / 9;
			L.ch = (L.h - L.padT - 8) / 5;
		};
		resize();
		const obs = new ResizeObserver(resize);
		obs.observe(canvas);
		raf = requestAnimationFrame(paint);
		return () => {
			cancelAnimationFrame(raf);
			obs.disconnect();
		};
	}, [stage]);
	const openQuizRef = (0, import_react.useRef)(() => {});
	openQuizRef.current = () => {
		openQuiz();
	};
	function openQuiz() {
		const sim = simRef.current;
		if (!sim || sim.over || quizRef.current) return;
		pausedRef.current = true;
		const q = makeQuestion(stage, pool, all, recentRef.current);
		recentRef.current = [...recentRef.current, q.wordKey].slice(-12);
		quizRef.current = q;
		setQuiz(q);
		setPhase("ask");
		setPicked(null);
		setSpell("");
		if (q.kind === "mc" && q.pos !== "语法") speak(q.speak);
	}
	const quizRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		quizRef.current = quiz;
	}, [quiz]);
	function handleFx(ev) {
		if (ev === "win") {
			playCue("win");
			if (!wonRef.current) {
				wonRef.current = true;
				onWin();
			}
		} else if (ev === "lose") playCue("lose");
		else if (ev === "boom") playCue("boom");
		else if (ev === "mower") playCue("mower");
		else if (ev === "leak") tone(180, .12, "triangle", .04);
	}
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		if (canvas.dataset.bound === "1") return;
		canvas.dataset.bound = "1";
	}, []);
	function finishQuiz(correct, q) {
		onAnswer({
			key: q.wordKey,
			en: q.en,
			cn: q.pos === "语法" ? q.explain : q.cn,
			pos: q.pos,
			unit: q.unit,
			correct,
			book: q.pos !== "语法"
		});
		setRun((r) => ({
			asked: r.asked + 1,
			right: r.right + (correct ? 1 : 0)
		}));
		const sim = simRef.current;
		if (!sim) return;
		if (correct) {
			addSun(sim, q.reward, 1, .2);
			playCue("ok");
			setPhase("right");
			window.clearTimeout(closeTimer.current);
			closeTimer.current = window.setTimeout(() => closeQuiz(), 700);
		} else {
			playCue("bad");
			speak(q.speak);
			setPhase("wrong");
		}
	}
	function closeQuiz() {
		const sim = simRef.current;
		if (sim) resetQuiz(sim);
		quizRef.current = null;
		setQuiz(null);
		setPhase("ask");
		if (!paused) pausedRef.current = false;
	}
	function choose(id) {
		if (!quiz || quiz.kind !== "mc" || phase !== "ask") return;
		setPicked(id);
		finishQuiz(id === quiz.answerId, quiz);
	}
	function submitSpell() {
		if (!quiz || quiz.kind !== "spell" || phase !== "ask") return;
		finishQuiz(answerMatches(spell, quiz.answer, quiz.also), quiz);
	}
	function onPointer(kind, clientX, clientY) {
		const canvas = canvasRef.current;
		const sim = simRef.current;
		if (!canvas || !sim || quiz || paused || sim.over) return;
		const rect = canvas.getBoundingClientRect();
		const px = clientX - rect.left;
		const py = clientY - rect.top;
		const L = layoutRef.current;
		const x = (px - L.padL) / L.cw;
		const y = (py - L.padT) / L.ch;
		const col = Math.floor(x);
		const row = Math.floor(y);
		hoverRef.current = {
			row,
			col,
			x,
			y
		};
		if (kind !== "down") return;
		unlockSound();
		if (collectAt(sim, x, y) > 0) {
			playCue("sun");
			setHud(snap(sim));
			return;
		}
		if (row < 0 || col < 0 || row >= 5 || col >= 9) return;
		if (toolRef.current.shovel) {
			if (digAt(sim, row, col)) tone(240, .06, "triangle", .03);
			return;
		}
		const plant = toolRef.current.plant;
		if (!plant) return;
		const result = tryPlace(sim, plant, row, col);
		if (result === "ok") {
			playCue("plant");
			setHud(snap(sim));
		} else if (result === "sun") addFloat(sim, col + .5, row + .3, "阳光不够", "#c94b46");
		else if (result === "cooldown") addFloat(sim, col + .5, row + .3, "冷却中", "#8a5a10");
		else if (result === "occupied") addFloat(sim, col + .5, row + .3, "这里有植物", "#243028");
		else if (result === "locked") addFloat(sim, col + .5, row + .3, "后面的园子解锁", "#243028");
	}
	const stageName = stage === 1 ? "晨读园" : stage === 2 ? "午练园" : "夜闯园";
	const rewardLabel = stage === 3 ? "+40" : "+25";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-10 flex flex-col bg-meadow-deep text-cream",
		onPointerDown: unlockSound,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center gap-2 px-3 pt-3 pb-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
							className: "size-4 text-gold-deep",
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-8 font-display text-lg font-bold",
							children: hud.sun
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1",
						"aria-label": `还剩 ${hud.hearts} 点家园`,
						children: Array.from({ length: 5 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
							className: `size-4 ${i < hud.hearts ? "fill-berry text-berry" : "text-cream/30"}`,
							"aria-hidden": true
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto text-right text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-base font-bold",
							children: stageName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-cream/80",
							children: [hud.wave === 0 ? "准备" : `第 ${hud.wave} / ${hud.waveCount} 波`, hud.waiting && hud.wave > 0 ? ` · ${Math.ceil(hud.prep)} 秒` : ""]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ml-1 grid size-11 place-items-center rounded-full bg-cream text-ink",
						onClick: () => {
							setPaused(true);
							pausedRef.current = true;
						},
						"aria-label": "暂停",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-5" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-0 flex-1 px-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: canvasRef,
					className: "h-full w-full touch-none rounded-2xl bg-leaf",
					onPointerDown: (e) => onPointer("down", e.clientX, e.clientY),
					onPointerMove: (e) => onPointer("move", e.clientX, e.clientY),
					onPointerLeave: () => {
						hoverRef.current = null;
					},
					onContextMenu: (e) => e.preventDefault()
				}), hud.waiting && !quiz && !paused && !hud.over && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink",
					onClick: () => {
						const sim = simRef.current;
						if (!sim) return;
						if (forceWave(sim)) {
							playCue("sun");
							setHud(snap(sim));
						}
					},
					children: hud.wave === 0 ? "开始出波 +15" : "提前出波 +25"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-stretch gap-2 px-2 pt-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `grid w-14 shrink-0 place-items-center rounded-2xl border ${tool.shovel ? "border-gold bg-gold text-ink" : "border-cream/20 bg-cream/10 text-cream"}`,
						onClick: () => setTool({
							plant: null,
							shovel: true
						}),
						"aria-label": "铲子，铲掉植物",
						"aria-pressed": tool.shovel,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shovel, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1",
						children: ORDER.map((type, index) => {
							const info = PLANT_INFO[type];
							const locked = stage < info.unlock;
							const left = hud.recharge[type];
							const poor = hud.sun < info.cost;
							const on = tool.plant === type && !tool.shovel;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: locked,
								"aria-pressed": on,
								onClick: () => setTool({
									plant: type,
									shovel: false
								}),
								className: `relative h-[4.6rem] w-[4.6rem] shrink-0 overflow-hidden rounded-2xl border text-left ${on ? "border-gold bg-cream text-ink" : "border-cream/15 bg-cream/10 text-cream"} ${locked || poor ? "opacity-60" : ""}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: SPRITE[type],
										alt: "",
										className: "absolute right-0.5 bottom-4 size-10 object-contain"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute top-1 left-1.5 text-[10px] opacity-70",
										children: index + 1
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute bottom-5 left-1.5 text-xs font-bold",
										children: info.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `absolute bottom-1 left-1.5 text-[10px] font-bold ${on ? "text-gold-deep" : "text-gold"}`,
										children: info.cost
									}),
									left > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute inset-x-0 bottom-0 bg-ink/55",
										style: { height: `${Math.min(100, left / info.recharge * 100)}%` }
									}),
									locked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute inset-0 grid place-items-center bg-ink/55 text-xs",
										children: "未解锁"
									})
								]
							}, type);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "w-16 shrink-0 rounded-2xl bg-gold px-1 text-sm font-bold text-ink",
						onClick: () => {
							unlockSound();
							openQuiz();
						},
						children: ["答题", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs font-semibold",
							children: rewardLabel
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 pt-1 pb-3 text-center text-xs text-cream/75",
				children: "先点卡片再点草坪。日芽产阳光，豆荚打本行，栗壳挡路。答对才有阳光，答错要看讲解。"
			}),
			quiz && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-20 flex items-end justify-center bg-ink/55 p-3 sm:items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-lg rounded-3xl bg-cream p-4 text-ink shadow-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: quiz.sub
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "inline-flex min-h-11 items-center gap-1 rounded-full bg-leaf px-3 text-sm font-bold text-meadow",
								onClick: () => speak(quiz.speak),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-4" }), "听发音"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl leading-tight font-bold text-balance",
							children: quiz.prompt
						}),
						quiz.kind === "mc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2",
							children: quiz.choices.map((c) => {
								const show = phase !== "ask";
								const isAnswer = c.id === quiz.answerId;
								const isPicked = c.id === picked;
								let toneClass = "border-line bg-cream-2";
								if (show && isAnswer) toneClass = "border-meadow bg-leaf";
								else if (show && isPicked) toneClass = "border-berry bg-berry/10";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: phase !== "ask",
									onClick: () => choose(c.id),
									className: `min-h-14 rounded-2xl border px-3 py-2 text-left text-base font-bold ${toneClass}`,
									children: c.label
								}, c.id);
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "mt-4 flex gap-2",
							onSubmit: (e) => {
								e.preventDefault();
								submitSpell();
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								autoFocus: true,
								value: spell,
								disabled: phase !== "ask",
								onChange: (e) => setSpell(e.target.value),
								placeholder: "输入英文",
								className: "min-h-12 flex-1 rounded-2xl border border-line bg-cream-2 px-3 text-lg outline-none focus:border-meadow",
								autoCapitalize: "off",
								autoCorrect: "off",
								spellCheck: false
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: phase !== "ask",
								className: "min-h-12 rounded-2xl bg-meadow px-4 font-bold text-cream",
								children: "确认"
							})]
						}),
						phase === "wrong" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 rounded-2xl bg-berry/10 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-berry",
									children: "这题没有阳光"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-base",
									children: quiz.explain
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "mt-3 min-h-11 w-full rounded-full bg-ink font-bold text-cream",
									onClick: closeQuiz,
									children: "听懂了，继续守园"
								})
							]
						}),
						phase === "right" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 font-bold text-meadow",
							children: ["答对了，阳光 +", quiz.reward]
						})
					]
				})
			}),
			paused && !hud.over && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-30 grid place-items-center bg-ink/60 p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-3xl bg-cream p-5 text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl font-bold",
							children: "暂停"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-3 space-y-1 text-sm text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "墨虫普通，跳虫很快，壳虫很厚。" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "每行一把割草机，用过就没了。" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "家园被突破 5 次就失败。" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-4 min-h-11 w-full rounded-full bg-meadow font-bold text-cream",
							onClick: () => {
								setPaused(false);
								pausedRef.current = quizRef.current !== null;
							},
							children: "继续"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-2 min-h-11 w-full rounded-full text-muted",
							onClick: onExit,
							children: "回草坪"
						})
					]
				})
			}),
			hud.over && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-30 grid place-items-center bg-ink/60 p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-3xl bg-cream p-5 text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl font-bold",
							children: hud.over === "win" ? "草坪守住了" : "墨虫进家了"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-muted",
							children: [
								"这一局答对 ",
								run.right,
								" / ",
								run.asked || 0,
								run.asked ? `（${Math.round(run.right / run.asked * 100)}%）` : "",
								"，消灭 ",
								hud.kills,
								" 只。"
							]
						}),
						hud.over === "win" && stage < 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-meadow",
							children: "下一座园子已经打开。"
						}),
						hud.over === "lose" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2",
							children: "错题记在本子上了，再守一次会更容易。"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-4 min-h-11 w-full rounded-full bg-gold font-bold text-ink",
							onClick: onExit,
							children: "回草坪"
						})
					]
				})
			})
		]
	});
}
function snap(sim) {
	return {
		sun: sim.sun,
		hearts: sim.hearts,
		wave: sim.wave,
		waveCount: sim.waveCount,
		waiting: sim.waiting,
		prep: sim.prep,
		over: sim.over,
		kills: sim.kills,
		recharge: { ...sim.recharge }
	};
}
function draw(canvas, sim, images, L, hover, tool, time, reduce) {
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	const dpr = canvas.width / Math.max(1, L.w);
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	ctx.clearRect(0, 0, L.w, L.h);
	const mag = reduce ? 0 : sim.shake * 7;
	ctx.save();
	ctx.translate(Math.sin(time * 42) * mag, Math.cos(time * 36) * mag);
	ctx.fillStyle = "#6b4428";
	ctx.fillRect(0, 0, L.padL, L.h);
	for (let r = 0; r < 5; r++) {
		const y = L.padT + r * L.ch;
		ctx.fillStyle = r % 2 === 0 ? "#6db85a" : "#5aa64c";
		ctx.fillRect(L.padL, y, L.cw * 9, L.ch);
		ctx.fillStyle = "rgba(20,61,40,0.08)";
		for (let c = 0; c < 9; c++) if ((c + r) % 2 === 0) ctx.fillRect(L.padL + c * L.cw, y, L.cw, L.ch);
		ctx.strokeStyle = "rgba(20,61,40,0.18)";
		ctx.beginPath();
		ctx.moveTo(L.padL, y + L.ch - .5);
		ctx.lineTo(L.padL + L.cw * 9, y + L.ch - .5);
		ctx.stroke();
		const m = sim.mowers[r];
		if (m.state !== "gone") drawMower(ctx, m.state === "ready" ? L.padL * .55 : L.padL + m.x * L.cw, y + L.ch * .78, L.ch);
	}
	if (hover && tool.plant && hover.col >= 0 && hover.col < 9 && hover.row >= 0 && hover.row < 5) {
		const info = PLANT_INFO[tool.plant];
		if (tool.plant === "pea" || tool.plant === "frost" || tool.plant === "twin") {
			ctx.fillStyle = "rgba(255,250,241,0.28)";
			ctx.fillRect(L.padL + hover.col * L.cw, L.padT + hover.row * L.ch, (9 - hover.col) * L.cw, L.ch);
		}
		if (tool.plant === "burst") {
			ctx.fillStyle = "rgba(201,75,70,0.2)";
			ctx.beginPath();
			ctx.arc(L.padL + (hover.col + .5) * L.cw, L.padT + (hover.row + .5) * L.ch, 1.55 * Math.min(L.cw, L.ch), 0, Math.PI * 2);
			ctx.fill();
		}
		ctx.strokeStyle = sim.sun >= info.cost ? "#e2a322" : "#c94b46";
		ctx.lineWidth = 2;
		ctx.strokeRect(L.padL + hover.col * L.cw + 2, L.padT + hover.row * L.ch + 2, L.cw - 4, L.ch - 4);
	}
	const img = (name) => images.get(name);
	for (let r = 0; r < 5; r++) {
		for (const p of sim.plants) {
			if (p.row !== r) continue;
			const bob = reduce ? 0 : Math.sin(time * 3 + p.id) * 2;
			const cx = L.padL + (p.col + .5) * L.cw;
			const foot = L.padT + (p.row + 1) * L.ch - 4 + bob;
			blit(ctx, img(p.type), cx, foot, L.cw * .86, L.ch * .92);
			if (p.hp < p.maxHp) bar(ctx, cx, foot - L.ch * .92, L.cw * .55, p.hp / p.maxHp);
		}
		for (const e of sim.enemies) {
			if (e.row !== r) continue;
			const bob = reduce ? 0 : Math.sin(time * 6 + e.id) * 2;
			const w = e.type === "boss" ? L.cw * 1.15 : e.type === "dash" ? L.cw * .95 : L.cw * .82;
			const h = e.type === "boss" ? L.ch * 1.12 : L.ch * .88;
			const cx = L.padL + (e.x + .38) * L.cw;
			const foot = L.padT + (e.row + 1) * L.ch - 2 + bob;
			blit(ctx, img(e.type), cx, foot, w, h, e.flash > 0 ? .65 : 1);
			if (e.slow > 0) {
				ctx.fillStyle = "rgba(180,220,240,0.35)";
				ctx.fillRect(cx - w / 2, foot - h, w, h);
			}
			if (e.hp < e.maxHp) bar(ctx, cx, foot - h - 4, w * .7, e.hp / e.maxHp);
		}
		for (const pr of sim.projs) {
			if (pr.row !== r) continue;
			const cx = L.padL + pr.x * L.cw;
			const cy = L.padT + (pr.row + .48) * L.ch;
			ctx.fillStyle = pr.color === "frost" ? "#d7f3ff" : "#6eaf3e";
			ctx.beginPath();
			ctx.arc(cx, cy, Math.max(5, L.ch * .08), 0, Math.PI * 2);
			ctx.fill();
		}
	}
	for (const d of sim.drops) {
		const bob = reduce ? 0 : Math.sin(time * 4 + d.id) * 3;
		blit(ctx, img("drop"), L.padL + d.x * L.cw, L.padT + d.y * L.ch + L.ch * .35 + bob, L.cw * .42, L.cw * .42);
	}
	for (const s of sim.sparks) {
		ctx.globalAlpha = Math.max(0, s.life * 2);
		ctx.fillStyle = s.color;
		ctx.fillRect(L.padL + s.x * L.cw, L.padT + s.y * L.ch, 4, 4);
		ctx.globalAlpha = 1;
	}
	ctx.font = "700 14px Fraunces, Noto Sans SC, sans-serif";
	ctx.textAlign = "center";
	for (const f of sim.floats) {
		ctx.globalAlpha = Math.max(0, f.life / f.max);
		ctx.fillStyle = f.color;
		const y = L.padT + f.y * L.ch - (1 - f.life / f.max) * 16;
		ctx.fillText(f.text, L.padL + f.x * L.cw, y);
		ctx.globalAlpha = 1;
	}
	if (hover && tool.plant && hover.col >= 0 && hover.col < 9 && hover.row >= 0 && hover.row < 5) {
		const cx = L.padL + (hover.col + .5) * L.cw;
		const foot = L.padT + (hover.row + 1) * L.ch - 4;
		blit(ctx, img(tool.plant), cx, foot, L.cw * .86, L.ch * .92, .55);
	}
	ctx.restore();
}
function blit(ctx, img, cx, foot, w, h, alpha = 1) {
	ctx.save();
	ctx.globalAlpha = alpha;
	if (img && img.complete && img.naturalWidth) ctx.drawImage(img, cx - w / 2, foot - h, w, h);
	else {
		ctx.fillStyle = "#1f6b45";
		ctx.beginPath();
		ctx.arc(cx, foot - h * .45, Math.min(w, h) * .22, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
}
function bar(ctx, cx, y, w, ratio) {
	ctx.fillStyle = "rgba(20,30,24,0.45)";
	ctx.fillRect(cx - w / 2, y, w, 4);
	ctx.fillStyle = ratio > .35 ? "#e7f5ea" : "#e2a322";
	ctx.fillRect(cx - w / 2, y, w * Math.max(0, ratio), 4);
}
function drawMower(ctx, x, y, ch) {
	ctx.save();
	ctx.translate(x, y);
	ctx.fillStyle = "#d98a45";
	ctx.fillRect(-14, -ch * .28, 30, ch * .2);
	ctx.fillStyle = "#243028";
	ctx.beginPath();
	ctx.arc(-6, -ch * .08, 5, 0, Math.PI * 2);
	ctx.arc(12, -ch * .08, 5, 0, Math.PI * 2);
	ctx.fill();
	ctx.strokeStyle = "#e7f5ea";
	ctx.lineWidth = 3;
	ctx.beginPath();
	ctx.moveTo(6, -ch * .28);
	ctx.lineTo(-4, -ch * .55);
	ctx.stroke();
	ctx.restore();
}
var DEFAULT_SAVE = {
	v: 1,
	unlocked: 1,
	units: [1],
	includeReview: false,
	wrongOnly: false,
	wrong: {},
	wins: 0,
	answered: 0,
	correct: 0,
	today: {
		date: "",
		answered: 0,
		correct: 0
	}
};
var KEY = "ciya-lawn-save-v1";
function localToday() {
	const d = /* @__PURE__ */ new Date();
	return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function loadSave() {
	if (typeof window === "undefined") return DEFAULT_SAVE;
	try {
		const raw = window.localStorage.getItem(KEY);
		if (!raw) return {
			...DEFAULT_SAVE,
			today: {
				date: localToday(),
				answered: 0,
				correct: 0
			}
		};
		const parsed = JSON.parse(raw);
		if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.units)) return DEFAULT_SAVE;
		const units = parsed.units.filter((n) => n >= 1 && n <= 8);
		return {
			...DEFAULT_SAVE,
			...parsed,
			units: units.length ? units : [1],
			wrong: parsed.wrong && typeof parsed.wrong === "object" ? parsed.wrong : {},
			unlocked: parsed.unlocked === 2 || parsed.unlocked === 3 ? parsed.unlocked : 1
		};
	} catch {
		return DEFAULT_SAVE;
	}
}
function persistSave(save) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(KEY, JSON.stringify(save));
}
function applyAnswer(save, item) {
	const date = localToday();
	const today = save.today.date === date ? { ...save.today } : {
		date,
		answered: 0,
		correct: 0
	};
	today.answered += 1;
	if (item.correct) today.correct += 1;
	const wrong = { ...save.wrong };
	const track = item.book !== false;
	if (track && item.correct) {
		const prev = wrong[item.key];
		if (prev) {
			const miss = prev.miss - 1;
			if (miss <= 0) delete wrong[item.key];
			else wrong[item.key] = {
				...prev,
				miss
			};
		}
	} else if (track && !item.correct) {
		const prev = wrong[item.key];
		wrong[item.key] = {
			en: item.en,
			cn: item.cn,
			pos: item.pos,
			unit: item.unit,
			miss: (prev?.miss ?? 0) + 1
		};
	}
	return {
		...save,
		wrong,
		today,
		answered: save.answered + 1,
		correct: save.correct + (item.correct ? 1 : 0)
	};
}
var STAGES = [
	{
		id: 1,
		name: "晨读园",
		ask: "看英文，选中文",
		note: "五行草坪，从容起步"
	},
	{
		id: 2,
		name: "午练园",
		ask: "看中文，选英文",
		note: "跳虫和壳虫会来"
	},
	{
		id: 3,
		name: "夜闯园",
		ask: "拼写，外加语法",
		note: "双荚、爆莓，最后是墨团"
	}
];
function Home() {
	const [save, setSave] = (0, import_react.useState)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [stage, setStage] = (0, import_react.useState)(1);
	const [screen, setScreen] = (0, import_react.useState)("home");
	const [battle, setBattle] = (0, import_react.useState)(null);
	const [flip, setFlip] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setSave(loadSave());
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (ready && save) persistSave(save);
	}, [save, ready]);
	const data = save ?? {
		v: 1,
		unlocked: 1,
		units: [1],
		includeReview: false,
		wrongOnly: false,
		wrong: {},
		wins: 0,
		answered: 0,
		correct: 0,
		today: {
			date: "",
			answered: 0,
			correct: 0
		}
	};
	const pool = (0, import_react.useMemo)(() => poolFor(data.units, data.includeReview, data.wrongOnly, data.wrong), [
		data.units,
		data.includeReview,
		data.wrongOnly,
		data.wrong
	]);
	const wrongList = Object.entries(data.wrong).sort((a, b) => b[1].miss - a[1].miss || a[1].unit - b[1].unit);
	function patch(partial) {
		setSave((prev) => ({
			...prev ?? data,
			...partial
		}));
	}
	function toggleUnit(id) {
		const units = data.units.includes(id) ? data.units.filter((n) => n !== id) : [...data.units, id].sort((a, b) => a - b);
		if (!units.length) return;
		patch({ units });
	}
	if (battle && save) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LawnBattle, {
		stage: battle.stage,
		pool: battle.pool,
		all: WORDS.filter((w) => !w.review || save.includeReview),
		onAnswer: (item) => setSave((prev) => prev ? applyAnswer(prev, item) : prev),
		onWin: () => setSave((prev) => {
			if (!prev) return prev;
			const unlocked = Math.max(prev.unlocked, Math.min(3, battle.stage + 1)) || 1;
			return {
				...prev,
				unlocked,
				wins: prev.wins + 1
			};
		}),
		onExit: () => setBattle(null)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-dvh bg-meadow-deep text-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "px-5 pt-7 pb-5 text-cream",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold tracking-wide text-gold",
					children: "人教版 · 七年级下册"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-5xl font-bold text-cream",
					children: "词芽草坪"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-xl text-base text-leaf",
					children: "五行草坪，六种词芽。墨虫从右边来，答对课本单词，阳光才会落下。"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-cream/75",
					children: [
						"今天 ",
						data.today.answered ? `${data.today.correct}/${data.today.answered}` : "还没答题",
						data.answered > 0 ? ` · 累计正确 ${Math.round(data.correct / data.answered * 100)}%` : "",
						data.wins > 0 ? ` · 守住 ${data.wins} 次` : ""
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "min-h-[70dvh] rounded-t-[2rem] bg-cream px-4 pt-5 pb-10",
			children: screen === "review" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl font-bold",
						children: "错题本"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-full px-3 text-sm font-bold text-meadow",
						onClick: () => setScreen("home"),
						children: "返回"
					})]
				}),
				wrongList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-2xl bg-leaf p-4 text-meadow",
					children: "还没有错题。去草坪答错的词会留在这里，答对两次就划掉。"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2",
					children: wrongList.map(([key, item]) => {
						const open = flip === key;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "w-full rounded-2xl border border-line bg-cream-2 px-4 py-3 text-left",
							onClick: () => {
								setFlip(open ? null : key);
								speak(item.en);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-bold text-muted",
									children: [
										"Unit ",
										item.unit,
										" · ",
										item.pos,
										" · 错过 ",
										item.miss,
										" 次"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block font-display text-2xl font-bold",
									children: open ? item.en : item.cn
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-sm text-muted",
									children: open ? item.cn : "点开看英文，并听读音"
								})
							]
						}) }, key);
					})
				}),
				wrongList.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-4 min-h-12 w-full rounded-full bg-meadow font-bold text-cream",
					onClick: () => {
						const units = [...new Set(wrongList.map(([, item]) => item.unit))].sort((a, b) => a - b);
						({ ...data });
						patch({
							units,
							wrongOnly: true,
							includeReview: true
						});
						const nextPool = poolFor(units, true, true, data.wrong);
						setScreen("home");
						setStage(data.unlocked >= 2 ? 2 : 1);
						setBattle({
							stage: data.unlocked >= 2 ? 2 : 1,
							pool: nextPool
						});
					},
					children: "用错题再守一园"
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-end justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-bold",
						children: "选单元"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "inline-flex min-h-11 items-center gap-1 text-sm font-bold text-meadow",
						onClick: () => setScreen("review"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-4" }),
							"错题 ",
							wrongList.length
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2 sm:grid-cols-4",
					children: UNITS.map((unit) => {
						const on = data.units.includes(unit.id);
						const count = WORDS.filter((w) => w.unit === unit.id && !w.review).length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": on,
							onClick: () => toggleUnit(unit.id),
							className: `min-h-20 rounded-2xl border px-3 py-2 text-left ${on ? "border-meadow bg-leaf" : "border-line bg-cream-2"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center justify-between text-xs font-bold text-muted",
									children: [
										"Unit ",
										unit.id,
										on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 text-meadow" }) : null
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block font-bold",
									children: unit.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-0.5 block text-xs text-muted",
									children: [count, " 个新词"]
								})
							]
						}, unit.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: UNITS.filter((u) => data.units.includes(u.id)).map((u) => u.grammar).join("  ·  ")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": data.includeReview,
							onClick: () => patch({ includeReview: !data.includeReview }),
							className: `min-h-11 rounded-full border px-3 text-sm font-bold ${data.includeReview ? "border-meadow bg-leaf text-meadow" : "border-line bg-cream-2"}`,
							children: "附带小学已学词"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": data.wrongOnly,
							onClick: () => patch({ wrongOnly: !data.wrongOnly }),
							className: `min-h-11 rounded-full border px-3 text-sm font-bold ${data.wrongOnly ? "border-meadow bg-leaf text-meadow" : "border-line bg-cream-2"}`,
							children: "只练错题"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-bold text-meadow",
							onClick: () => {
								const sample = pool[0];
								if (sample) {
									unlockSound();
									speak(sample.en);
								}
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-4" }), "听一个词"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-6 font-display text-2xl font-bold",
					children: "选园子"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 grid gap-2 sm:grid-cols-3",
					children: STAGES.map((item) => {
						const locked = item.id > data.unlocked;
						const on = stage === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: locked,
							onClick: () => setStage(item.id),
							className: `min-h-24 rounded-2xl border px-3 py-3 text-left ${on && !locked ? "border-meadow bg-meadow text-cream" : "border-line bg-cream-2"} ${locked ? "opacity-60" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 font-display text-xl font-bold",
									children: [locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4" }) : null, item.name]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `mt-1 block text-sm ${on && !locked ? "text-cream/85" : "text-muted"}`,
									children: item.ask
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `mt-1 block text-xs ${on && !locked ? "text-cream/75" : "text-muted"}`,
									children: item.note
								})
							]
						}, item.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: pool.length < 4,
					onClick: () => {
						unlockSound();
						setBattle({
							stage,
							pool
						});
					},
					className: "mt-5 min-h-12 w-full rounded-full bg-gold text-lg font-bold text-ink disabled:opacity-50",
					children: pool.length < 4 ? "词太少了，再勾一个单元" : `开始${STAGES[stage - 1].name} · ${pool.length} 词`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-center text-xs text-muted",
					children: "词表来自你仓库里的《英语七年级下册 · 人教版》词汇表。答错不给阳光，要看讲解。"
				})
			] })
		})]
	});
}
export { Home as component };
