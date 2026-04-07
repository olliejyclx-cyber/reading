const STORAGE_KEYS = {
  selectedEmotion: 'reading:selectedEmotion',
  favorites: 'reading:favorites',
  pollVotes: 'reading:pollVotes',
  quizAnswers: 'reading:quizAnswers',
  findDiffFound: 'reading:findDiffFound',
  interestBooks: 'reading:interestBooks',
  readingProgress: 'reading:readingProgress',
  readingSession: 'reading:readingSession',
  dailyChecks: 'reading:dailyChecks',
}

const EMOTIONS = [
  { id: 'any', label: '随便看看' },
  { id: 'fun', label: '想找乐子' },
  { id: 'adventure', label: '想冒险' },
  { id: 'mystery', label: '想解谜' },
  { id: 'daydream', label: '想发呆' },
  { id: 'understood', label: '想被理解' },
  { id: 'win', label: '想赢一次' },
  { id: 'brain', label: '想看脑洞' },
]

const BOOKS = {
  chocofactory: {
    id: 'chocofactory',
    title: '查理和巧克力工厂',
    author: '罗尔德·达尔',
    recommended: '桥梁书/青少年版（有插图更好）',
  },
  matilda: {
    id: 'matilda',
    title: '玛蒂尔达',
    author: '罗尔德·达尔',
    recommended: '桥梁书/青少年版',
  },
  wildrobot: {
    id: 'wildrobot',
    title: '荒野机器人',
    author: '彼得·布朗',
    recommended: '青少年版（配插图或有声更顺）',
  },
  wonder: {
    id: 'wonder',
    title: '奇迹男孩',
    author: 'R.J. 帕拉西奥',
    recommended: '青少年版（章节短、好推进）',
  },
  percy: {
    id: 'percy',
    title: '波西·杰克逊',
    author: '雷克·莱尔顿',
    recommended: '适读译本/分级阅读版本',
  },
  diary: {
    id: 'diary',
    title: '小屁孩日记',
    author: '杰夫·金尼',
    recommended: '系列随便挑一本，从最薄的开始',
  },
  boxcar: {
    id: 'boxcar',
    title: '棚车少年',
    author: '格特鲁德·钱德勒·华纳',
    recommended: '桥梁书版本',
  },
  totto: {
    id: 'totto',
    title: '窗边的小豆豆',
    author: '黑柳彻子',
    recommended: '带注释/插图的适读版',
  },
  majump: {
    id: 'majump',
    title: '淘气包马小跳',
    author: '杨红樱',
    recommended: '系列任选，先读最感兴趣的主题',
  },
  smilecat: {
    id: 'smilecat',
    title: '笑猫日记',
    author: '杨红樱',
    recommended: '系列任选（更适合日常碎片读）',
  },
  zhyj: {
    id: 'zhyj',
    title: '皮皮鲁/鲁西西（童话体系）',
    author: '郑渊洁',
    recommended: '选短篇合集更容易上手',
  },
  caofangzi: {
    id: 'caofangzi',
    title: '草房子',
    author: '曹文轩',
    recommended: '青少年版/带导读的版本',
  },
  alice: {
    id: 'alice',
    title: '爱丽丝漫游奇境',
    author: '刘易斯·卡罗尔',
    recommended: '青少年改写版优先，再挑战原版',
  },
  robinson: {
    id: 'robinson',
    title: '鲁滨逊漂流记',
    author: '丹尼尔·笛福',
    recommended: '青少年改写版优先',
  },
  niels: {
    id: 'niels',
    title: '尼尔斯骑鹅旅行记',
    author: '塞尔玛·拉格洛夫',
    recommended: '适读版/改写版优先',
  },
  harry: {
    id: 'harry',
    title: '哈利·波特',
    author: 'J.K. 罗琳',
    recommended: '适读译本/分级版本，配有声更顺',
  },
  charlotte: {
    id: 'charlotte',
    title: '夏洛的网',
    author: 'E.B. 怀特',
    recommended: '适读版/亲子共读都合适',
  },
  original: {
    id: 'original',
    title: '情绪小故事（原创）',
    author: '好奇故事盒',
    recommended: '继续在站内刷类似主题',
  },
}

const CARDS = [
  {
    id: 'c1',
    title: '如果你进了巧克力工厂，第一件事会偷吃吗？',
    body: '想象一下：一扇门推开，空气里都是巧克力味，河流居然也是甜的。可这地方不是“随便吃”的乐园——每条规则后面都藏着后果。有人忍不住尝一口，有人想把好东西全带走，结果事情开始失控。查理为什么能一路走到最后？也许不是因为他最聪明，而是他最会忍住那一下。',
    emotions: ['fun', 'brain'],
    approach: '代入',
    bookId: 'chocofactory',
    interaction: {
      type: 'poll',
      question: '你会选哪种？',
      options: [
        { id: 'a', label: '先尝一口再说' },
        { id: 'b', label: '先问清规则' },
        { id: 'c', label: '先观察别人' },
      ],
      baseVotes: { a: 31, b: 44, c: 25 },
      after: '去看看“谁先出事”以及查理最后看到了什么。',
    },
  },
  {
    id: 'c2',
    title: '如果大人不讲理，你会怎么“反击”？',
    body: '有个小女孩爱读书，脑子转得飞快，可她的家人偏偏不把她当回事：说她多管闲事、嫌她太安静、甚至故意让她难堪。她一开始只是忍着，后来发现：原来“聪明”也可以是一种力量——不一定靠吵架，而是用办法让坏人露馅、让好人被看见。她到底做了什么，让那些大人第一次开始害怕？',
    emotions: ['understood', 'brain'],
    approach: '争议',
    bookId: 'matilda',
    interaction: {
      type: 'quiz',
      question: '她的“反击”更像哪种？',
      options: [
        { id: 'a', label: '吵回去' },
        { id: 'b', label: '设计小恶作剧' },
        { id: 'c', label: '找大人告状' },
      ],
      answerId: 'b',
      reveal:
        '更像是“用小恶作剧让坏人露馅”。不是为了逞强，而是让不讲理的人自己出丑。去整本里看她第一次出手的那一幕。',
    },
  },
  {
    id: 'c3',
    title: '如果你醒来发现自己不是人，而是一台机器人？',
    body: '一台机器人漂到了荒岛上，周围只有风、树和一群把它当怪物的动物。它不会找食物，也不懂“朋友”是什么，却必须学会在野外活下去。更难的是：它捡到了一只需要被照顾的小生命——可岛上的规则从来不温柔。一个“按程序做事”的机器，要怎么学会“像妈妈一样”去爱？',
    emotions: ['adventure', 'understood'],
    approach: '设定',
    bookId: 'wildrobot',
    interaction: {
      type: 'poll',
      question: '你觉得它最先该学会什么？',
      options: [
        { id: 'a', label: '生存技能' },
        { id: 'b', label: '动物语言' },
        { id: 'c', label: '照顾宝宝' },
      ],
      baseVotes: { a: 42, b: 23, c: 35 },
      after: '去看它第一次被动物们接受的瞬间。',
    },
  },
  {
    id: 'c4',
    title: '如果你长得和别人不一样，你还敢去新学校吗？',
    body: '第一次进教室时，所有人的眼神像一束束手电筒照过来：好奇、害怕、躲闪、装作没看见。你明明只是想当个普通同学，却总被当成“特别的人”。他最难受的不是脸上的样子，而是别人对他的态度会一秒变来变去。可也有人开始靠近他：不是同情，而是把他当朋友。那一刻，他终于觉得自己“可以在这里”。',
    emotions: ['understood'],
    approach: '代入',
    bookId: 'wonder',
    interaction: {
      type: 'poll',
      question: '遇到新同学很特别，你会？',
      options: [
        { id: 'a', label: '主动打招呼' },
        { id: 'b', label: '先观察' },
        { id: 'c', label: '假装没看见' },
      ],
      baseVotes: { a: 38, b: 46, c: 16 },
      after: '去看看他和朋友之间那次误会怎么解开。',
    },
  },
  {
    id: 'c5',
    title: '如果你突然发现：神话不是故事，是你家的“亲戚”？',
    body: '他本来只是个总惹麻烦的男孩：上课走神、考试糟糕，还经常觉得自己“不对劲”。直到某天，危险像从故事里跳出来一样追着他跑，他才发现：原来世界里藏着另一套规则——神话生物真的存在，而他可能也不是普通人。最吓人的不是怪物，而是：你根本不知道谁能信。',
    emotions: ['adventure', 'mystery'],
    approach: '设定',
    bookId: 'percy',
    interaction: {
      type: 'quiz',
      question: '你觉得“最可信的人”可能是谁？',
      options: [
        { id: 'a', label: '老师' },
        { id: 'b', label: '最好的朋友' },
        { id: 'c', label: '一直照顾你的人' },
      ],
      answerId: 'c',
      reveal: '很多冒险故事里，真正可靠的往往是那个一直默默在你身边的人。去整本里看他第一次被“护住”的那一段。',
    },
  },
  {
    id: 'c6',
    title: '如果全班都在笑你，你要装酷还是装傻？',
    body: '他每天都在想一件事：怎么在学校“别太丢脸”。可越想控制形象，越容易翻车：想当班里最酷的人，结果闹出更大的笑话；想和最受欢迎的人做朋友，反而把真正的朋友弄丢。最好笑的是：他明明写的是“日记”，却像在偷偷给自己找借口。你一边想吐槽他，一边又觉得：这不就是我们吗？',
    emotions: ['fun', 'understood'],
    approach: '代入',
    bookId: 'diary',
    interaction: {
      type: 'poll',
      question: '你更能忍受哪种尴尬？',
      options: [
        { id: 'a', label: '当众出丑' },
        { id: 'b', label: '被同学误会' },
        { id: 'c', label: '好朋友生气' },
      ],
      baseVotes: { a: 37, b: 29, c: 34 },
      after: '去看看他这次“装酷计划”是怎么崩的。',
    },
  },
  {
    id: 'c7',
    title: '如果你和兄弟姐妹突然“没人管”了，你会怎么活下去？',
    body: '四个孩子躲进一节废弃车厢：没有大人、没有现成的饭、也没有“明天怎么办”的答案。他们得分工：谁找食物，谁找床铺，谁想办法不被发现。最厉害的不是他们多能干，而是他们在害怕时还能互相照顾。可问题来了：如果有人想把你们带走，你会相信那是好事吗？',
    emotions: ['adventure', 'mystery'],
    approach: '代入',
    bookId: 'boxcar',
    interaction: {
      type: 'poll',
      question: '第一天你会先做什么？',
      options: [
        { id: 'a', label: '找吃的' },
        { id: 'b', label: '找住的' },
        { id: 'c', label: '找安全路线' },
      ],
      baseVotes: { a: 41, b: 39, c: 20 },
      after: '去看他们把“破车厢”变成家的方法。',
    },
  },
  {
    id: 'c8',
    title: '如果学校不让你做自己，你还想上学吗？',
    body: '她总被说“太吵、太闹、不守规矩”，甚至被原来的学校赶走。可到了新学校，校长第一句话不是批评，而是认真听她说话，还问她：你最喜欢什么？这里的教室像一节节小车厢，午饭要有“海的味道”和“山的味道”，连“淘气”都能变成优点。原来被理解的感觉是这样的——你会不会也想去这种学校？',
    emotions: ['understood', 'fun'],
    approach: '代入',
    bookId: 'totto',
    interaction: {
      type: 'poll',
      question: '你更想要哪种老师？',
      options: [
        { id: 'a', label: '严格盯着你' },
        { id: 'b', label: '先听你说完' },
        { id: 'c', label: '只夸不管' },
      ],
      baseVotes: { a: 18, b: 67, c: 15 },
      after: '去看她第一次在“车厢教室”里发生的事。',
    },
  },
  {
    id: 'c9',
    title: '如果你总被说“调皮”，你会怎么证明自己？',
    body: '马小跳不是故意捣乱，他只是脑子里总有很多主意：别人走直线，他偏要绕个弯；别人怕犯错，他觉得试一试才知道。问题是，大人只看到“结果”，看不到他想帮忙的心。一次班级活动里，大家都以为他要闯祸，没想到最后最关键的那一下，反而是他救场。你觉得“调皮”和“聪明”之间差的是什么？',
    emotions: ['fun', 'win'],
    approach: '争议',
    bookId: 'majump',
    interaction: {
      type: 'poll',
      question: '你觉得他更像？',
      options: [
        { id: 'a', label: '捣蛋鬼' },
        { id: 'b', label: '点子王' },
        { id: 'c', label: '心软的英雄' },
      ],
      baseVotes: { a: 22, b: 54, c: 24 },
      after: '去看他那次“救场”到底怎么做到的。',
    },
  },
  {
    id: 'c10',
    title: '如果你能听懂动物说话，你最想问什么？',
    body: '这只猫会笑，还像个观察员：它看见人类的忙、急、爱面子，也看见小朋友的委屈和想被抱一抱。最奇怪的是：动物有时候比人更懂“怎么安慰人”。某天，一个小朋友假装没事，可笑猫一眼就看出来他在难过。它没讲大道理，只做了一件小事，就让对方心里松了一点点。你猜它做了什么？',
    emotions: ['understood', 'daydream'],
    approach: '设定',
    bookId: 'smilecat',
    interaction: {
      type: 'quiz',
      question: '它更可能怎么安慰？',
      options: [
        { id: 'a', label: '讲道理' },
        { id: 'b', label: '默默陪着' },
        { id: 'c', label: '逗你笑' },
      ],
      answerId: 'b',
      reveal: '很多时候，最有效的安慰不是讲道理，而是“在旁边”。去整本里看看那件“小事”。',
    },
  },
  {
    id: 'c11',
    title: '如果家里突然多了一条“奇怪规则”，你敢不敢破？',
    body: '有些故事最吓人也最有趣的地方在于：规则看起来很正常，但越遵守越不对劲。主角一开始也想当个“乖孩子”，可他发现：如果大家都装作没看见，怪事就会越来越离谱。于是他决定做第一个提问的人：为什么必须这样？谁规定的？如果我不照做会怎样？结果，他真的把隐藏在规则后面的秘密撬开了。',
    emotions: ['brain', 'mystery'],
    approach: '争议',
    bookId: 'zhyj',
    interaction: {
      type: 'poll',
      question: '遇到不合理规则你会？',
      options: [
        { id: 'a', label: '先忍忍' },
        { id: 'b', label: '偷偷不照做' },
        { id: 'c', label: '当面问为什么' },
      ],
      baseVotes: { a: 21, b: 41, c: 38 },
      after: '去看他第一次提问后发生了什么反转。',
    },
  },
  {
    id: 'c12',
    title: '如果你最在意的朋友突然“变得很奇怪”，你还会靠近吗？',
    body: '在一个看起来很平静的地方，孩子们的心事却一点也不小：有人突然变得沉默，有人拼命逞强，有人明明害怕却假装不在乎。主角发现：朋友的“奇怪”不是装出来的，而是他正在经历一件不想让别人知道的难事。你可以选择装作不知道，或者选择靠近——但靠近可能会让你也难过。你会怎么选？',
    emotions: ['understood'],
    approach: '代入',
    bookId: 'caofangzi',
    interaction: {
      type: 'poll',
      question: '你会？',
      options: [
        { id: 'a', label: '直接问清楚' },
        { id: 'b', label: '默默陪着' },
        { id: 'c', label: '假装没发现' },
      ],
      baseVotes: { a: 27, b: 58, c: 15 },
      after: '去看他做出选择的那一段。',
    },
  },
  {
    id: 'c13',
    title: '如果你救了一只野生动物，它会记得你吗？',
    body: '你以为“救”就是把它带回家，可对野生动物来说，被带走可能更可怕：它要学会自己找食物、躲开危险、回到属于它的地方。故事里的孩子本来只想做件好事，却发现“放手”也需要勇气。他最难的选择不是救不救，而是：什么时候该把它送回森林。你觉得真正的善良是什么？',
    emotions: ['understood', 'brain'],
    approach: '争议',
    bookId: 'original',
    interaction: {
      type: 'poll',
      question: '你更赞同？',
      options: [
        { id: 'a', label: '一直养着最安全' },
        { id: 'b', label: '教它生存再放回' },
        { id: 'c', label: '交给专业机构' },
      ],
      baseVotes: { a: 19, b: 53, c: 28 },
      after: '去整本故事里看那次“放手”的瞬间。',
    },
  },
  {
    id: 'c14',
    title: '如果你掉进一个“逻辑全反着来”的世界，你会先信谁？',
    body: '这里的人说话像谜语：喝了会变大，吃了会变小；开会的人一边跑一边开会；连一句简单的回答都能被扭成另一种意思。你越想讲道理，越发现“道理”在这里不管用。爱丽丝一开始只想回家，可她慢慢学会：在怪世界里生存，靠的不是争赢，而是保持清醒，别被带着跑。',
    emotions: ['brain', 'daydream'],
    approach: '设定',
    bookId: 'alice',
    interaction: {
      type: 'findDiff',
      prompt: '找不同：两张图里有 3 个地方不一样（点右边那张）。',
      scene: 'teaparty',
      targets: ['diff-hat', 'diff-cup', 'diff-cat'],
      after: '去看看她遇到“最会把话说乱”的那个人时发生了什么。',
    },
  },
  {
    id: 'c15',
    title: '荒岛第一天：找吃的还是找住的？',
    body: '海浪停下后，你一个人站在岛上：没有手机、没有超市、没有人来救你。你能听见自己的心跳变大。鲁滨逊先做的不是“英雄动作”，而是最现实的选择：怎样让今晚不至于冻醒？怎样让明天还有力气？他一步步把恐惧拆成小问题解决，最后才变成别人眼里的“强大”。你会从哪个小问题开始？',
    emotions: ['adventure', 'win'],
    approach: '代入',
    bookId: 'robinson',
    interaction: {
      type: 'poll',
      question: '你会先做？',
      options: [
        { id: 'a', label: '生火与住处' },
        { id: 'b', label: '找水和食物' },
        { id: 'c', label: '先探路找人' },
      ],
      baseVotes: { a: 45, b: 44, c: 11 },
      after: '去看他怎么把“恐惧”变成“计划”。',
    },
  },
  {
    id: 'c16',
    title: '如果你突然变得像拇指那么小，你还敢出门吗？',
    body: '当你变小后，原来熟悉的院子也会变成“危险世界”：一只猫像老虎，一道门槛像山。尼尔斯本来爱捣蛋，还不太尊重动物，结果命运给他开了个巨大玩笑——他不得不跟着大雁飞上天空，看见自己以前从没看见的地方。旅行不只是看风景，更像一场“把人变好的训练”。他会在路上学会什么？',
    emotions: ['adventure', 'brain'],
    approach: '设定',
    bookId: 'niels',
    interaction: {
      type: 'quiz',
      question: '你觉得变小后最危险的是？',
      options: [
        { id: 'a', label: '动物' },
        { id: 'b', label: '人类工具' },
        { id: 'c', label: '迷路找不到家' },
      ],
      answerId: 'b',
      reveal: '在“变小”的视角里，最可怕的往往是人类随手放的东西。去整本里看他第一次发现这一点的瞬间。',
    },
  },
  {
    id: 'c17',
    title: '如果你收到一封“你其实属于另一个世界”的信，你会信吗？',
    body: '你一直觉得自己不重要，甚至有点多余。突然有一天，信一封封飞来：有人坚持要告诉你——你并不普通，你有一段被隐藏的过去，还有一个你从没去过的世界在等你。最刺激的不是魔法，而是：你终于找到“我是谁”的答案。可答案也带着危险：总有人不想让你知道真相。',
    emotions: ['brain', 'adventure'],
    approach: '设定',
    bookId: 'harry',
    interaction: {
      type: 'findDiff',
      prompt: '找不同：两张图里有 3 个地方不一样（点右边那张）。',
      scene: 'letter',
      targets: ['diff-owl', 'diff-letter', 'diff-scarf'],
      after: '去看他第一次走进那个世界时的震撼场面。',
    },
  },
  {
    id: 'c18',
    title: '如果你最好的朋友注定要离开，你还会和它做朋友吗？',
    body: '有一只小猪本来差点活不下去，后来遇到了一只看起来不起眼的蜘蛛。蜘蛛没说“我会一直陪你”，但它做了更难的事：用自己的办法，让所有人重新看见这只小猪的价值。你以为这是一个“动物故事”，读着读着却会发现：它在讲友谊、告别和成长。最温柔的地方也最扎心——因为它真的会发生。',
    emotions: ['understood', 'daydream'],
    approach: '代入',
    bookId: 'charlotte',
    interaction: {
      type: 'poll',
      question: '你更相信哪种友谊？',
      options: [
        { id: 'a', label: '天天黏在一起' },
        { id: 'b', label: '关键时刻站出来' },
        { id: 'c', label: '不说但一直记得' },
      ],
      baseVotes: { a: 19, b: 53, c: 28 },
      after: '去看蜘蛛第一次“出手”救朋友那一段。',
    },
  },
  {
    id: 'c19',
    title: '如果今天什么都不想做，你允许自己“发呆”吗？',
    body: '有个小孩把作业摊开，又合上；把玩具拿出来，又放回去。他不是懒，也不是坏心情，只是脑子像被棉花塞住：不想说话、不想解释、不想被催。后来他发现：发呆不是浪费时间，有时候是大脑在偷偷整理自己。于是他给自己定了一个小规则：发呆 10 分钟，然后只做一件最小的事。那一件事是什么，才是今天的胜利。',
    emotions: ['daydream', 'understood'],
    approach: '代入',
    bookId: 'original',
    interaction: {
      type: 'poll',
      question: '你发呆后更想做？',
      options: [
        { id: 'a', label: '听故事' },
        { id: 'b', label: '画两笔' },
        { id: 'c', label: '出门走走' },
      ],
      baseVotes: { a: 38, b: 27, c: 35 },
      after: '往下刷，会遇到更像你的那一张。',
    },
  },
  {
    id: 'c20',
    title: '如果你总是输，你还想继续玩吗？',
    body: '他每次都输：输在反应慢一点点，输在规则没听懂，输在别人更会“装没事”。他开始怀疑：是不是我就不行？后来一个朋友说：那我们把游戏改一下——不比谁最快，只比谁发现了新办法。于是他第一次赢了：不是赢别人，而是赢回了“我愿意再试一次”的心情。你有没有也想赢回来的东西？',
    emotions: ['win', 'understood'],
    approach: '代入',
    bookId: 'original',
    interaction: {
      type: 'poll',
      question: '你更想赢哪种？',
      options: [
        { id: 'a', label: '赢比赛' },
        { id: 'b', label: '赢回自信' },
        { id: 'c', label: '赢回朋友' },
      ],
      baseVotes: { a: 27, b: 56, c: 17 },
      after: '下一张卡会给你一个“稳赢的小挑战”，但不是考试那种。',
    },
  },
]

const PUBLIC_DOMAIN_BOOK_IDS = new Set(['alice', 'robinson'])

const READING_PLANS = {
  chocofactory: {
    default: [
      {
        title: '第1天：门一开，规则就出现了',
        source: '改写选段（尽量保留原作节奏与氛围，非原文）',
        blocks: [
          '你推开那扇门，第一秒闻到的不是巧克力，是一种“想立刻冲进去”的兴奋。每个人都觉得：只要我快一点，就能先得到最好、最甜、最稀有的那一份。',
          '可这个工厂奇怪的地方在于：它看起来像乐园，实际上却处处都在问你一个问题——当你特别想要的时候，你能不能忍住那一下？',
          '有人把“规矩”当笑话：反正这里都是糖，偷吃一口算什么。也有人把“规矩”当挑战：我只要更聪明一点，就能既拿到好东西，又不被发现。',
          '最危险的从来不是机器，而是人的自信：觉得“我不会出事”。于是第一位不肯等的人出现了，他的脚步比别人快一点点，他的手比别人伸得更远一点点。',
          '一开始还像是小小的得意：别人还在看，他已经尝到了。可下一秒，整个空间忽然变得很安静——不是因为大家懂事了，是因为大家在等：会不会真的出事？',
          '如果你也在现场，你会提醒他吗？还是会想：我才不当那个扫兴的人。你会不会也在心里悄悄记下：下次我试试更“安全”的办法？',
          '当第一个麻烦出现时，所有人都会给它找解释：运气不好、太粗心、被针对。可你会隐约感觉到：也许这地方一直在看着你，只是你刚刚才开始注意。',
          '今天停在这里：你已经知道“故事的糖”不是免费的。明天你会看到更难的考验——不是冲动，而是比较。',
        ],
      },
      {
        title: '第2天：想赢的人，最容易被抓住',
        source: '改写选段（尽量保留原作节奏与氛围，非原文）',
        blocks: [
          '经历过一次“出事”，按理说大家会更小心。但人的脑子很会安慰自己：刚才那是他不够聪明，换成我，我一定能掌控。',
          '更糟的是，当你把它当成比赛，就会开始盯着别人：他拿了什么、她得到了什么、为什么不是我。你不再享受故事，只想赢过旁边的人。',
          '于是有人开始挑战规则的边缘：先试探一点点，再多一点点。每一步看起来都合理，因为他总能给自己找到理由。',
          '身边的大人也会帮忙把理由说得更漂亮：孩子嘛，就喜欢。可在这个地方，“喜欢”不是免罚券，“大人说可以”也不是。',
          '越急的人越听不见提醒。你会发现他不是坏，他只是太想证明：我比你们都厉害、我比你们都该得到。',
          '查理最不一样的地方，可能不是他更善良，而是他更慢。他慢到能看见别人看不见的细节：谁在逞强，谁在装镇定，谁的眼睛已经被欲望推着走。',
          '当第二个麻烦发生时，大家会更慌：因为这一次不是“意外”，更像是“必然”。你甚至会开始怀疑：这是不是在挑选什么？',
          '今天停在这里：明天只剩更少的人时，安静会变得更大声——你会听见自己心里那句最真实的话。',
        ],
      },
      {
        title: '第3天：最后留下的那个人',
        source: '改写选段（尽量保留原作节奏与氛围，非原文）',
        blocks: [
          '当人少下来，气氛会突然变得不一样。每个人都笑得更用力，可每个人都在偷偷算：下一次会不会轮到我？',
          '有人学会“装乖”：不抢、不争、不说话，以为只要不出头就不会出事。可故事最狠的地方在于：它不只抓冲动，也抓虚伪。',
          '查理做的事看起来很小：他会把“得到”往后放，把“会不会伤到别人”往前挪一点点。他不是圣人，他也想要，只是他不愿意用不好的方式。',
          '当走到某个转折点，你会发现这个世界突然安静下来：像一场热闹的考验终于收卷，轮到你交出“你是谁”。',
          '你已经读完 3 天、共 45 分钟的精彩选段。现在出现“去读整本”的提示不是催促，是为了把你已经产生的问题接住。',
          '你可能最想知道：查理到底得到了什么？那不是一块糖，也不是一张奖券，而是一个会改变人生的位置。',
          '去找你喜欢的适读版，把整本读完。你会发现：越到最后，故事越不是在讲糖，而是在讲“人”。',
        ],
      },
    ],
  },
  matilda: {
    default: [
      {
        title: '第1天：被小看的人，先学会把自己藏好',
        source: '改写选段（尽量保留原作节奏与氛围，非原文）',
        blocks: [
          '有些大人不是不爱你，而是根本懒得懂你：你读书，他们说你装；你安静，他们嫌你怪；你反驳，他们说你顶嘴。',
          '她很早就明白一个现实：如果你每次都用嘴解释，解释到最后只会更委屈。于是她把自己藏进书里，像把门从里面锁上。',
          '书给她的不是“知识点”，而是一种更大的世界：在那个世界里，聪明的人可以用办法，而不是用吼。',
          '她开始观察：谁最喜欢欺负人？谁最会装好人？谁看起来很强，其实最怕丢脸？她不急着反击，她先把地图画出来。',
          '当第一次不公平落到她身上，她心里当然冒火。但她没有把火全喷出去，她把火收起来，压成一颗很小的火星：等需要的时候再点。',
          '今天停在这里：你会感觉到她的聪明不是“炫耀”，而是“自救”。明天会出现一个更难的问题：聪明到底该用来干嘛？',
        ],
      },
      {
        title: '第2天：聪明不是武器，是方向盘',
        source: '改写选段（尽量保留原作节奏与氛围，非原文）',
        blocks: [
          '当你发现自己有办法，你会突然很想证明：我比你强。证明这件事会让人上瘾，因为它能把委屈瞬间变成爽。',
          '可她很快发现：如果我只是把别人弄丢脸，我就会越来越像我讨厌的大人。那不是胜利，是换一种方式受伤。',
          '于是她学会把聪明当方向盘：往“让坏事停下来”的方向打，而不是往“让我爽一下”的方向打。',
          '她的每个小计划都像一面镜子：照出那些自以为不会被看穿的人。最有趣的是，坏人越装得正常，越容易被自己绊倒。',
          '你会看到她也会犹豫：做不做？会不会太过？但她每次都回到同一个问题：我想守住什么？我想让什么变得更好？',
          '今天停在这里：当对手开始认真盯上她时，她会做出一个更危险、也更成熟的选择。',
        ],
      },
      {
        title: '第3天：把命运挪开一点点',
        source: '改写选段（尽量保留原作节奏与氛围，非原文）',
        blocks: [
          '有些人出生就很顺，有些人出生就一直被压着。她慢慢明白：出生不是你选的，但你能选的是——你要不要一直缩着。',
          '她不靠吵闹改变命运，她靠一次次“更聪明的选择”把门缝挪大一点点：今天多争取一点尊重，明天多保护一个好人。',
          '当事情走到最紧张的时刻，你会看见一种很爽的瞬间：不是打败谁，而是让大家终于看清真相。',
          '你已经读完 45 分钟的精彩选段。现在去读整本会更顺，因为你已经在追一个答案：她最后到底把自己带去了哪里？',
          '去找适读版把整本读完，你会发现：最厉害的反击不是赢了那一次，而是你从此不再被轻易弄倒。',
        ],
      },
    ],
  },
  wonder: {
    default: [
      {
        title: '第1天：走进教室的那一刻',
        source: '改写选段（尽量保留原作节奏与氛围，非原文）',
        blocks: [
          '第一次进教室时，你会觉得每一道目光都像手电筒照过来：有人好奇，有人害怕，有人假装没看见。',
          '你明明只是想当个普通同学，却总被当成“特别的人”。最累的不是身体，是你不知道该怎么放置自己。',
          '你会遇到三种反应：绕开你的人、对你热情到像演戏的人、以及愿意把你当成同学的人。',
          '最让人难受的时刻往往很小：你走过去，别人突然安静；你坐下来，旁边的座位空了一格。',
          '可故事也会给你一个小小的亮点：有人叫你的名字，不躲闪。那一秒你会觉得，世界好像没那么冷。',
          '今天停在这里：明天会出现友谊里最常见也最难的事——误会。',
        ],
      },
      {
        title: '第2天：误会像雾，但可以吹散',
        source: '改写选段（尽量保留原作节奏与氛围，非原文）',
        blocks: [
          '朋友之间最可怕的不是吵架，是误会。误会像雾：你看不清对方，也看不清自己。',
          '你会开始猜：他是不是在背后笑我？他是不是只是同情？越猜越累，累到想逃。',
          '有的人会在你面前很好，在别人面前换一张脸。你会想：到底哪个才是真他？',
          '故事里最珍贵的一幕，是有人愿意承认“我做错了”。承认不是丢脸，是把雾吹散。',
          '你也会学会一句很难说出口的话：“我现在不太好受。”不是控诉，只是把感受放出来。',
          '今天停在这里：明天会出现一个更大的场景——当很多人都在看时，你还敢不敢站在朋友旁边？',
        ],
      },
      {
        title: '第3天：站在旁边，就是一种勇敢',
        source: '改写选段（尽量保留原作节奏与氛围，非原文）',
        blocks: [
          '当坏话出现时，沉默最安全，但也最孤单。站出来最勇敢，但也最冒险。',
          '群体的眼光很重，它会把人压得想躲起来。你甚至会开始怀疑：是不是我真的不配？',
          '这时候朋友做的事往往很简单：站在你旁边。不是打架，也不是演讲，而是让你知道你不孤单。',
          '你会发现尊重不是突然出现的，它是被做出来的：有人先做对的事，其他人才敢跟着做对。',
          '你已经读完 45 分钟精彩选段。现在去读整本会更顺，因为你会想追：他最后是怎么在学校“站稳”的？',
        ],
      },
    ],
  },
  harry: {
    default: [
      {
        title: '第1天：那封不肯消失的信',
        source: '改写选段（尽量保留原作节奏与氛围，非原文）',
        blocks: [
          '信一封封来，你越躲，它越出现。像是有人坚持要把一个秘密塞进你的手里。',
          '你一直被当成“多余的人”。突然有人说：你属于另一个地方。你第一反应不是开心，是害怕：如果这是真的，那我以前的生活算什么？',
          '当一个陌生人叫出你的名字，还知道你不知道的事，你会怎么选？跟他走，可能是陷阱；不走，你又会永远卡在原地。',
          '故事最刺激的不是魔法，是“身份”：原来你不是你以为的那个人。',
          '今天停在门口：门里是新世界，门外是旧生活。明天，你会真正踏进去。',
        ],
      },
      {
        title: '第2天：新世界也有规则与偏见',
        source: '改写选段（尽量保留原作节奏与氛围，非原文）',
        blocks: [
          '新世界看起来闪闪发亮：会动的东西、奇怪的商店、从没见过的交通方式。可你很快发现：这里也有规矩，而且更复杂。',
          '有人会因为你“是谁”而靠近你，也有人会因为同一个原因讨厌你。你还没做错什么，就已经被贴了标签。',
          '你第一次交到朋友时很开心，但同时也会慌：如果他们知道更多真相，还会不会站在你这边？',
          '你开始意识到：光有天赋不够，你要学会选择；光想当好人不够，你要学会保护自己。',
          '今天停在一个小悬念：你发现一件事不对劲，可你不确定该不该说出来。',
        ],
      },
      {
        title: '第3天：你敢不敢在关键时刻站出来？',
        source: '改写选段（尽量保留原作节奏与氛围，非原文）',
        blocks: [
          '当你怀疑某件事会出大麻烦时，你会告诉大人吗？告诉了可能被当成胡说；不告诉可能真的出事。',
          '他和朋友们决定自己去查。不是因为他们爱冒险，而是因为他们觉得：如果我们不做，没人会马上做。',
          '他们会走偏、会犯错、会差点闯祸。可成长本来就不是一次就对，而是一边害怕一边修正。',
          '你会看到真正的勇敢：不是不怕，而是怕也要往前。因为身后站着朋友。',
          '你已经读完 45 分钟精彩选段。现在去读整本会更顺，因为你已经在追一个谜：谁在撒谎？谁在保护你？',
        ],
      },
    ],
  },
  original: {
    default: [
      {
        title: '第1天：先让自己好一点',
        source: '原创选段',
        blocks: [
          '你今天可能不想努力。不是懒，是累。累到连“开始”都困难。',
          '你不用一次解决全部，只要先让自己舒服一点点：喝点水、伸个懒腰、把桌面清出一小块。',
          '然后你只做一件很小的事，小到一定能做到：读一段、画两笔、听一页。',
          '当你做完这一件，小胜利会出现：你会发现自己没有被卡住，你只是需要更小的起点。',
          '今天停在这里：你已经开始了，这比你想象得更厉害。',
        ],
      },
      {
        title: '第2天：把“想赢”变成“想试”',
        source: '原创选段',
        blocks: [
          '当你总是输，会很想把自己藏起来。可藏起来的代价是：你越来越不敢试。',
          '你可以换一种比赛：不比结果，只比“我试了没有”。试一次，就给自己一个小小的点头。',
          '把目标改小：今天 15 分钟就够。明天再 15 分钟。后天再 15 分钟。',
          '你不是在拼成绩，你是在拼“敢继续”。',
          '今天停在这里：明天，给自己一个更大的故事。',
        ],
      },
      {
        title: '第3天：45 分钟之后，去读整本',
        source: '原创选段',
        blocks: [
          '你已经连续读了 3 天。你可能发现：阅读不是靠逼，是靠故事把你拉着走。',
          '当你开始期待下一段时，阅读就从任务变成兴趣。兴趣会让你自己找时间。',
          '现在选一本你真的想追完的书。不要选“别人说必须读”的。',
          '如果担心太难，就先选适读版/青少年版。读顺了，再挑战更难的版本。',
          '你已经完成 45 分钟精彩选段。现在出现“去读整本”的提示，是为了把兴趣接住。',
        ],
      },
    ],
  },
  alice: {
    default: [
      {
        title: 'Day 1: Down the Rabbit-Hole',
        source: "Project Gutenberg eBook #11 — Alice's Adventures in Wonderland (Lewis Carroll)",
        blocks: [
          'Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, “and what is the use of a book,” thought Alice “without pictures or conversations?”',
          'So she was considering in her own mind (as well as she could, for the hot day made her feel very sleepy and stupid), whether the pleasure of making a daisy-chain would be worth the trouble of getting up and picking the daisies, when suddenly a White Rabbit with pink eyes ran close by her.',
          'There was nothing so _very_ remarkable in that; nor did Alice think it so _very_ much out of the way to hear the Rabbit say to itself, “Oh dear! Oh dear! I shall be late!”',
          'But when the Rabbit actually _took a watch out of its waistcoat-pocket_, and looked at it, and then hurried on, Alice started to her feet, for it flashed across her mind that she had never before seen a rabbit with either a waistcoat-pocket, or a watch to take out of it.',
          'In another moment down went Alice after it, never once considering how in the world she was to get out again.',
          'The rabbit-hole went straight on like a tunnel for some way, and then dipped suddenly down, so suddenly that Alice had not a moment to think about stopping herself before she found herself falling down a very deep well.',
          'Either the well was very deep, or she fell very slowly, for she had plenty of time as she went down to look about her and to wonder what was going to happen next.',
          '“Well!” thought Alice to herself, “after such a fall as this, I shall think nothing of tumbling down stairs! How brave they’ll all think me at home!”',
          'Down, down, down. Would the fall _never_ come to an end?',
        ],
      },
      {
        title: 'Day 2: The hall, the key, and “DRINK ME”',
        source: "Project Gutenberg eBook #11 — Alice's Adventures in Wonderland (Lewis Carroll)",
        blocks: [
          'She found herself in a long, low hall, which was lit up by a row of lamps hanging from the roof.',
          'There were doors all round the hall, but they were all locked; and when Alice had been all the way down one side and up the other, trying every door, she walked sadly down the middle, wondering how she was ever to get out again.',
          'Suddenly she came upon a little three-legged table, all made of solid glass; there was nothing on it except a tiny golden key.',
          'Behind a low curtain she found a little door about fifteen inches high: she tried the little golden key in the lock, and to her great delight it fitted!',
          'Alice opened the door and found that it led into a small passage, not much larger than a rat-hole: she knelt down and looked along the passage into the loveliest garden you ever saw.',
          'This time she found a little bottle on it, (“which certainly was not here before,” said Alice,) and round the neck of the bottle was a paper label, with the words “DRINK ME,” beautifully printed on it in large letters.',
          'It was all very well to say “Drink me,” but the wise little Alice was not going to do _that_ in a hurry.',
          '“What a curious feeling!” said Alice; “I must be shutting up like a telescope.”',
          'Soon her eye fell on a little glass box that was lying under the table: she opened it, and found in it a very small cake, on which the words “EAT ME” were beautifully marked in currants.',
        ],
      },
      {
        title: 'Day 3: A Mad Tea-Party',
        source: "Project Gutenberg eBook #11 — Alice's Adventures in Wonderland (Lewis Carroll)",
        blocks: [
          'There was a table set out under a tree in front of the house, and the March Hare and the Hatter were having tea at it: a Dormouse was sitting between them, fast asleep.',
          'The table was a large one, but the three were all crowded together at one corner of it: “No room! No room!” they cried out when they saw Alice coming.',
          '“Have some wine,” the March Hare said in an encouraging tone. Alice looked all round the table, but there was nothing on it but tea.',
          'The Hatter was the first to break the silence. “What day of the month is it?” he said, turning to Alice: he had taken his watch out of his pocket, and was looking at it uneasily.',
          '“Two days wrong!” sighed the Hatter. “I told you butter wouldn’t suit the works!”',
          '“Why is a raven like a writing-desk?”',
          '“I haven’t the slightest idea,” said the Hatter.',
          '“If you knew Time as well as I do,” said the Hatter, “you wouldn’t talk about wasting _it_. It’s _him_.”',
          '“It’s always six o’clock now.”',
        ],
      },
    ],
  },
  robinson: {
    default: [
      {
        title: 'Day 1: Start in Life',
        source: 'Project Gutenberg eBook #521 — The Life and Adventures of Robinson Crusoe (Daniel Defoe)',
        blocks: [
          'I was born in the year 1632, in the city of York, of a good family, though not of that country, my father being a foreigner of Bremen, who settled first at Hull.',
          'Being the third son of the family and not bred to any trade, my head began to be filled very early with rambling thoughts.',
          'My father, a wise and grave man, gave me serious and excellent counsel against what he foresaw was my design.',
          'He told me it was the middle state, or what might be called the upper station of low life, which he had found, by long experience, was the best state in the world, the most suited to human happiness.',
          'After this he pressed me earnestly, and in the most affectionate manner, not to precipitate myself into miseries.',
          'But alas! a few days wore it all off; and, in short, to prevent any of my father’s further importunities, in a few weeks after I resolved to run quite away from him.',
          'In an ill hour, God knows, on the 1st of September 1651, I went on board a ship bound for London.',
        ],
      },
      {
        title: 'Day 2: First storm at sea',
        source: 'Project Gutenberg eBook #521 — The Life and Adventures of Robinson Crusoe (Daniel Defoe)',
        blocks: [
          'The ship was no sooner out of the Humber than the wind began to blow and the sea to rise in a most frightful manner; and, as I had never been at sea before, I was most inexpressibly sick in body and terrified in mind.',
          'I began now seriously to reflect upon what I had done, and how justly I was overtaken by the judgment of Heaven for my wicked leaving my father’s house.',
          'In this agony of mind, I made many vows and resolutions that if it would please God to spare my life in this one voyage, if ever I got once my foot upon dry land again, I would go directly home to my father, and never set it into a ship again while I lived.',
          'But towards night the weather cleared up, the wind was quite over, and a charming fine evening followed.',
          'To make short this sad part of my story, we went the way of all sailors; the punch was made and I was made half drunk with it: and in that one night’s wickedness I drowned all my repentance.',
        ],
      },
      {
        title: 'Day 3: Wrecked on a Desert Island',
        source: 'Project Gutenberg eBook #521 — The Life and Adventures of Robinson Crusoe (Daniel Defoe)',
        blocks: [
          'In this distress, the wind still blowing very hard, one of our men early in the morning cried out, “Land!”',
          'We had no sooner run out of the cabin to look out, in hopes of seeing whereabouts in the world we were, than the ship struck upon a sand.',
          'It is not easy for any one who has not been in the like condition to describe or conceive the consternation of men in such circumstances.',
          'After we had rowed, or rather driven about a league and a half, a raging wave, mountain-like, came rolling astern of us, and plainly bade us expect the _coup de grâce_.',
          'It took us with such a fury, that it overset the boat at once; and separating us as well from the boat as from one another, gave us no time to say, “O God!”',
          'Nothing can describe the confusion of thought which I felt when I sank into the water.',
          'The last time of these had well-nigh been fatal to me; for the sea having hurried me along as before, landed me, or rather dashed me, against a piece of rock.',
          'I was now landed and safe on shore, and began to look up and thank God that my life was saved.',
        ],
      },
    ],
    'c15:a': [
      {
        title: 'Day 1: Start in Life',
        source: 'Project Gutenberg eBook #521 — The Life and Adventures of Robinson Crusoe (Daniel Defoe)',
        blocks: [
          'I was born in the year 1632, in the city of York, of a good family, though not of that country, my father being a foreigner of Bremen, who settled first at Hull.',
          'Being the third son of the family and not bred to any trade, my head began to be filled very early with rambling thoughts.',
          'My father, a wise and grave man, gave me serious and excellent counsel against what he foresaw was my design.',
          'He told me it was the middle state, or what might be called the upper station of low life, which he had found, by long experience, was the best state in the world, the most suited to human happiness.',
          'After this he pressed me earnestly, and in the most affectionate manner, not to precipitate myself into miseries.',
          'But alas! a few days wore it all off; and, in short, to prevent any of my father’s further importunities, in a few weeks after I resolved to run quite away from him.',
          'In an ill hour, God knows, on the 1st of September 1651, I went on board a ship bound for London.',
        ],
      },
      {
        title: 'Day 2: First storm at sea',
        source: 'Project Gutenberg eBook #521 — The Life and Adventures of Robinson Crusoe (Daniel Defoe)',
        blocks: [
          'The ship was no sooner out of the Humber than the wind began to blow and the sea to rise in a most frightful manner; and, as I had never been at sea before, I was most inexpressibly sick in body and terrified in mind.',
          'I began now seriously to reflect upon what I had done, and how justly I was overtaken by the judgment of Heaven for my wicked leaving my father’s house.',
          'In this agony of mind, I made many vows and resolutions that if it would please God to spare my life in this one voyage, if ever I got once my foot upon dry land again, I would go directly home to my father, and never set it into a ship again while I lived.',
          'But towards night the weather cleared up, the wind was quite over, and a charming fine evening followed.',
          'To make short this sad part of my story, we went the way of all sailors; the punch was made and I was made half drunk with it: and in that one night’s wickedness I drowned all my repentance.',
        ],
      },
      {
        title: 'Day 3: Making a shelter',
        source: 'Project Gutenberg eBook #521 — The Life and Adventures of Robinson Crusoe (Daniel Defoe)',
        blocks: [
          'My thoughts were now wholly employed about securing myself against either savages, if any should appear, or wild beasts, if any were in the island; and I had many thoughts of the method how to do this, and what kind of dwelling to make—whether I should make me a cave in the earth, or a tent upon the earth; and, in short, I resolved upon both.',
          'In search of a place proper for this, I found a little plain on the side of a rising hill, whose front towards this little plain was steep as a house-side, so that nothing could come down upon me from the top.',
          'On the flat of the green, just before this hollow place, I resolved to pitch my tent.',
          'Before I set up my tent I drew a half-circle before the hollow place, which took in about ten yards in its semi-diameter from the rock.',
          'In this half-circle I pitched two rows of strong stakes, driving them into the ground till they stood very firm like piles, the biggest end being out of the ground above five feet and a half, and sharpened on the top.',
          'Then I took the pieces of cable which I had cut in the ship, and laid them in rows, one upon another, within the circle, between these two rows of stakes, up to the top.',
          'The entrance into this place I made to be, not by a door, but by a short ladder to go over the top; which ladder, when I was in, I lifted over after me.',
          'Into this fence or fortress, with infinite labour, I carried all my riches, all my provisions, ammunition, and stores.',
        ],
      },
    ],
    'c15:b': [
      {
        title: 'Day 1: Start in Life',
        source: 'Project Gutenberg eBook #521 — The Life and Adventures of Robinson Crusoe (Daniel Defoe)',
        blocks: [
          'I was born in the year 1632, in the city of York, of a good family, though not of that country, my father being a foreigner of Bremen, who settled first at Hull.',
          'Being the third son of the family and not bred to any trade, my head began to be filled very early with rambling thoughts.',
          'My father, a wise and grave man, gave me serious and excellent counsel against what he foresaw was my design.',
          'He told me it was the middle state, or what might be called the upper station of low life, which he had found, by long experience, was the best state in the world, the most suited to human happiness.',
          'After this he pressed me earnestly, and in the most affectionate manner, not to precipitate myself into miseries.',
          'But alas! a few days wore it all off; and, in short, to prevent any of my father’s further importunities, in a few weeks after I resolved to run quite away from him.',
          'In an ill hour, God knows, on the 1st of September 1651, I went on board a ship bound for London.',
        ],
      },
      {
        title: 'Day 2: First storm at sea',
        source: 'Project Gutenberg eBook #521 — The Life and Adventures of Robinson Crusoe (Daniel Defoe)',
        blocks: [
          'The ship was no sooner out of the Humber than the wind began to blow and the sea to rise in a most frightful manner; and, as I had never been at sea before, I was most inexpressibly sick in body and terrified in mind.',
          'I began now seriously to reflect upon what I had done, and how justly I was overtaken by the judgment of Heaven for my wicked leaving my father’s house.',
          'In this agony of mind, I made many vows and resolutions that if it would please God to spare my life in this one voyage, if ever I got once my foot upon dry land again, I would go directly home to my father, and never set it into a ship again while I lived.',
          'But towards night the weather cleared up, the wind was quite over, and a charming fine evening followed.',
          'To make short this sad part of my story, we went the way of all sailors; the punch was made and I was made half drunk with it: and in that one night’s wickedness I drowned all my repentance.',
        ],
      },
      {
        title: 'Day 3: Water and food',
        source: 'Project Gutenberg eBook #521 — The Life and Adventures of Robinson Crusoe (Daniel Defoe)',
        blocks: [
          'I began to look round me, to see what kind of place I was in, and what was next to be done; and I soon found my comforts abate, and that, in a word, I had a dreadful deliverance; for I was wet, had no clothes to shift me, nor anything either to eat or drink to comfort me.',
          'All the remedy that offered to my thoughts at that time was to get up into a thick bushy tree, where I resolved to sit all night, and consider the next day what death I should die, for as yet I saw no prospect of life.',
          'I walked about a furlong from the shore, to see if I could find any fresh water to drink, which I did, to my great joy; and having drank, and put a little tobacco into my mouth to prevent hunger, I went to the tree.',
          'In the interval of time while this was doing, I went out once at least every day with my gun, as well to divert myself as to see if I could kill anything fit for food.',
          'The first time I went out, I presently discovered that there were goats in the island, which was a great satisfaction to me; but then it was attended with this misfortune to me—viz. that they were so shy, so subtle, and so swift of foot, that it was the most difficult thing in the world to come at them.',
          'The first shot I made among these creatures, I killed a she-goat, which had a little kid by her, which she gave suck to, which grieved me heartily.',
          'I confess I had not entertained any notion of my ammunition being destroyed at one blast; and this made the thoughts of it so surprising to me, when it lightened and thundered.',
        ],
      },
    ],
    'c15:c': [
      {
        title: 'Day 1: Start in Life',
        source: 'Project Gutenberg eBook #521 — The Life and Adventures of Robinson Crusoe (Daniel Defoe)',
        blocks: [
          'I was born in the year 1632, in the city of York, of a good family, though not of that country, my father being a foreigner of Bremen, who settled first at Hull.',
          'Being the third son of the family and not bred to any trade, my head began to be filled very early with rambling thoughts.',
          'My father, a wise and grave man, gave me serious and excellent counsel against what he foresaw was my design.',
          'He told me it was the middle state, or what might be called the upper station of low life, which he had found, by long experience, was the best state in the world, the most suited to human happiness.',
          'After this he pressed me earnestly, and in the most affectionate manner, not to precipitate myself into miseries.',
          'But alas! a few days wore it all off; and, in short, to prevent any of my father’s further importunities, in a few weeks after I resolved to run quite away from him.',
          'In an ill hour, God knows, on the 1st of September 1651, I went on board a ship bound for London.',
        ],
      },
      {
        title: 'Day 2: First storm at sea',
        source: 'Project Gutenberg eBook #521 — The Life and Adventures of Robinson Crusoe (Daniel Defoe)',
        blocks: [
          'The ship was no sooner out of the Humber than the wind began to blow and the sea to rise in a most frightful manner; and, as I had never been at sea before, I was most inexpressibly sick in body and terrified in mind.',
          'I began now seriously to reflect upon what I had done, and how justly I was overtaken by the judgment of Heaven for my wicked leaving my father’s house.',
          'In this agony of mind, I made many vows and resolutions that if it would please God to spare my life in this one voyage, if ever I got once my foot upon dry land again, I would go directly home to my father, and never set it into a ship again while I lived.',
          'But towards night the weather cleared up, the wind was quite over, and a charming fine evening followed.',
          'To make short this sad part of my story, we went the way of all sailors; the punch was made and I was made half drunk with it: and in that one night’s wickedness I drowned all my repentance.',
        ],
      },
      {
        title: 'Day 3: Looking around the island',
        source: 'Project Gutenberg eBook #521 — The Life and Adventures of Robinson Crusoe (Daniel Defoe)',
        blocks: [
          'There was a hill not above a mile from me, which rose up very steep and high, and which seemed to overtop some other hills, which lay as in a ridge from it northward.',
          'I took out one of the fowling-pieces, and one of the pistols, and a horn of powder; and thus armed, I travelled for discovery up to the top of that hill.',
          'After I had with great labour and difficulty got to the top, I saw my fate, to my great affliction—viz. that I was in an island environed every way with the sea: no land to be seen except some rocks, which lay a great way off; and two small islands, less than this, which lay about three leagues to the west.',
          'I found also that the island I was in was barren, and, as I saw good reason to believe, uninhabited except by wild beasts, of whom, however, I saw none.',
          'Yet I saw abundance of fowls, but knew not their kinds; neither when I killed them could I tell what was fit for food, and what not.',
          'Contented with this discovery, I came back to my raft, and fell to work to bring my cargo on shore, which took me up the rest of that day.',
          'What to do with myself at night I knew not, nor indeed where to rest, for I was afraid to lie down on the ground.',
        ],
      },
    ],
  },
}

function getReadingVariantKey(bookId) {
  const interest = getInterestBooks()[bookId]
  const fromCardId = interest && typeof interest.fromCardId === 'string' ? interest.fromCardId : ''
  if (!fromCardId) return 'default'
  const card = CARDS.find((c) => c.id === fromCardId)
  if (!card || !card.interaction) return 'default'

  if (card.interaction.type === 'poll') {
    const chosen = getPollVotes()[fromCardId]
    if (chosen) return `${fromCardId}:${chosen}`
  }
  if (card.interaction.type === 'quiz') {
    const chosen = getQuizAnswers()[fromCardId]
    if (chosen) return `${fromCardId}:${chosen}`
  }
  if (card.interaction.type === 'findDiff') {
    const all = getFindDiffFound()
    const found = Array.isArray(all[fromCardId]) ? all[fromCardId] : []
    if (found.length >= (card.interaction.targets?.length || 3)) return `${fromCardId}:done`
  }
  return 'default'
}

function generateAdaptedPlan(bookId) {
  const book = BOOKS[bookId]
  const title = book ? book.title : '这本书'
  const interest = getInterestBooks()[bookId]
  const fromCardId = interest && typeof interest.fromCardId === 'string' ? interest.fromCardId : ''
  const card = fromCardId ? CARDS.find((c) => c.id === fromCardId) : undefined
  const hook = card ? card.title : `你为什么会想读《${title}》？`
  const hint = card ? card.body : ''

  return [
    {
      title: `第1天：从一个问题开始`,
      source: '改写选段（尽量保留原作氛围，非原文）',
      blocks: [
        `今天从这个问题开始：${hook}`,
        hint ? `你刚刚读到的那张卡里，最关键的感觉是：${hint}` : `你可能已经被《${title}》里的某个设定吸引住了。`,
        '接下来的 15 分钟，我们不急着讲完“发生了什么”，而是把你最想追下去的那条线先拉出来。',
        '故事里总会有一个选择：看起来都很合理，但每一种都会带来不同后果。',
        '你会看到主角第一次遇到困难时的反应：有人逞强，有人躲避，有人先观察。',
        '精彩往往在细节里：一句话、一个动作、一个没说出口的心思，决定了后面会发生什么。',
        '今天停在一个悬念上：你已经有了“我想知道接下来会怎样”的感觉。',
      ],
    },
    {
      title: `第2天：冲突升级`,
      source: '改写选段（尽量保留原作氛围，非原文）',
      blocks: [
        '第二天的 15 分钟，会把事情推得更紧：你以为的问题只是开始，真正的麻烦在后面。',
        '你会看到关系变化：朋友变得不确定，规则变得更难，误会开始出现。',
        '主角会犯错，甚至会把事情弄得更糟。可这正是好故事：错误让你更想追。',
        '你会开始站队：你更认同谁？你觉得谁在说谎？谁其实是在保护别人？',
        '今天停在一个更大的问题：如果是你，你会怎么选？',
      ],
    },
    {
      title: `第3天：把线收回来`,
      source: '改写选段（尽量保留原作氛围，非原文）',
      blocks: [
        '第三天会把前两天埋下的线收回来：你会突然懂一些前面的细节。',
        '你会看到一个决定：它不一定最爽，但会改变主角之后的路。',
        '到这里，你已经读完 45 分钟精彩选段。',
        '现在出现“去读整本”的提示，不是任务，而是因为你已经有了想追下去的问题。',
        `去找适读版/青少年版把《${title}》读完，把答案自己读出来。`,
      ],
    },
  ]
}

function getReadingPlanInfo(bookId) {
  const variants = READING_PLANS[bookId]
  const kind = PUBLIC_DOMAIN_BOOK_IDS.has(bookId) ? 'public_domain' : 'adapted'
  if (!variants) return { plan: generateAdaptedPlan(bookId), kind: 'generated_adapted', variantKey: 'generated' }

  const variantKey = getReadingVariantKey(bookId)
  const plan = variants[variantKey] || variants.default
  if (!plan || !Array.isArray(plan) || plan.length !== 3) return { plan: generateAdaptedPlan(bookId), kind: 'generated_adapted', variantKey: 'generated' }

  return { plan, kind, variantKey }
}

function getDailyChecksAll() {
  return loadJson(STORAGE_KEYS.dailyChecks, {})
}

function setDailyChecksAll(all) {
  saveJson(STORAGE_KEYS.dailyChecks, all)
}

function saveDailyCheck({ bookId, date, dayIndex, answers }) {
  const all = getDailyChecksAll()
  const key = `${bookId}:${date}:${dayIndex}`
  all[key] = { bookId, date, dayIndex, answers, updatedAt: Date.now() }
  setDailyChecksAll(all)
}

function getDailyCheckConfig(bookId, dayIndex, planInfo) {
  const isPD = planInfo.kind === 'public_domain'
  const book = BOOKS[bookId]
  const title = book ? book.title : '这本书'

  if (isPD && bookId === 'alice') {
    if (dayIndex === 0) {
      return {
        mcq: [
          {
            id: 'q1',
            q: '爱丽丝一开始为什么觉得无聊？',
            options: ['姐姐的书没有图也没有对话', '她忘记带点心了', '她想回家睡觉'],
          },
          {
            id: 'q2',
            q: '白兔做了哪件“很奇怪”的事？',
            options: ['从背心口袋里掏出表看时间', '把帽子扔进湖里', '在树上唱歌'],
          },
          {
            id: 'q3',
            q: '爱丽丝接下来做了什么？',
            options: ['追着白兔跑进了兔子洞', '回家找姐姐', '坐下继续编花环'],
          },
        ],
        open: {
          id: 'open',
          q: '如果你是爱丽丝，你会追上去吗？为什么？',
        },
      }
    }
    if (dayIndex === 1) {
      return {
        mcq: [
          { id: 'q1', q: '大厅里最重要的东西之一是什么？', options: ['一把小金钥匙', '一顶大王冠', '一只会说话的猫'] },
          { id: 'q2', q: '瓶子上写着什么？', options: ['DRINK ME', 'RUN AWAY', 'DO NOT TOUCH'] },
          { id: 'q3', q: '爱丽丝最想去哪里？', options: ['那座美丽的花园', '王后的城堡', '学校教室'] },
        ],
        open: { id: 'open', q: '你觉得“变大/变小”像不像生活里的一种感受？举一个例子。' },
      }
    }
    return {
      mcq: [
        { id: 'q1', q: '茶会里出现了哪些角色？', options: ['帽匠、三月兔、睡鼠', '国王、骑士、龙', '老师、医生、警察'] },
        { id: 'q2', q: '帽匠问了一个什么样的问题？', options: ['谜语（乌鸦像写字台）', '数学题', '地理题'] },
        { id: 'q3', q: '他们的时间有什么怪事？', options: ['总是“茶时间”', '总是下雨', '总是天黑'] },
      ],
      open: { id: 'open', q: '这一天最让你觉得好笑或奇怪的地方是什么？' },
    }
  }

  if (isPD && bookId === 'robinson') {
    if (dayIndex === 0) {
      return {
        mcq: [
          { id: 'q1', q: '鲁滨逊出生在哪座城市？', options: ['York', 'London', 'Paris'] },
          { id: 'q2', q: '父亲最建议他选择哪一种生活状态？', options: ['中等的生活（middle state）', '一定要当海盗', '一定要当国王'] },
          { id: 'q3', q: '他最后做了什么决定？', options: ['不听劝出海', '留在家读书', '搬去隔壁镇'] },
        ],
        open: { id: 'open', q: '你同意“中等的生活最适合幸福”吗？你怎么理解？' },
      }
    }
    if (dayIndex === 1) {
      return {
        mcq: [
          { id: 'q1', q: '出海后他身体和心里最明显的感受是什么？', options: ['晕船又害怕', '非常兴奋', '一点感觉也没有'] },
          { id: 'q2', q: '风暴里他许下了什么承诺？', options: ['上岸就回家，不再出海', '要成为最强水手', '要去找宝藏'] },
          { id: 'q3', q: '后来是什么让他把誓言忘掉了？', options: ['喝酒作乐', '写日记', '练游泳'] },
        ],
        open: { id: 'open', q: '如果你在风暴里许下了一个承诺，你会用什么办法让自己不忘记？' },
      }
    }
    return {
      mcq: [
        { id: 'q1', q: '他们在危险里最担心的是什么？', options: ['船会沉 / 人会死', '会迟到', '会考试不及格'] },
        { id: 'q2', q: '鲁滨逊最终是怎么活下来的？', options: ['被海浪冲上岸，抓住机会喘气逃离', '有人开车来接', '他会飞'] },
        { id: 'q3', q: '上岸后他马上具备了什么？', options: ['几乎什么都没有，只能先想办法活', '一套豪华房子', '一支军队'] },
      ],
      open: { id: 'open', q: '你觉得“活下来最先要解决的第一件小事”是什么？为什么？' },
    }
  }

  const hook = (() => {
    const interest = getInterestBooks()[bookId]
    const fromCardId = interest && typeof interest.fromCardId === 'string' ? interest.fromCardId : ''
    const card = fromCardId ? CARDS.find((c) => c.id === fromCardId) : undefined
    return card ? card.title : `你今天读的《${title}》`
  })()

  return {
    mcq: [
      { id: 'q1', q: '今天这段阅读更像什么感觉？', options: ['紧张（想知道下一步）', '温柔（被理解）', '好笑（想吐槽）'] },
      { id: 'q2', q: '主角最可能遇到的难题是什么？', options: ['做选择', '被误会', '被规则卡住'] },
      { id: 'q3', q: `如果要用一句话概括今天：${hook}，你更想选哪句？`, options: ['“我想继续看下去”', '“我觉得一般”', '“我有点看不懂”'] },
    ],
    open: { id: 'open', q: '用 2–3 句话写下：今天最关键的一幕/一句话是什么？它让你想到什么？' },
  }
}

function $(sel, root = document) {
  return root.querySelector(sel)
}

function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n))
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function getSelectedEmotion() {
  return localStorage.getItem(STORAGE_KEYS.selectedEmotion) || 'any'
}

function setSelectedEmotion(id) {
  localStorage.setItem(STORAGE_KEYS.selectedEmotion, id)
}

function getFavoritesSet() {
  const arr = loadJson(STORAGE_KEYS.favorites, [])
  return new Set(Array.isArray(arr) ? arr : [])
}

function setFavoritesSet(set) {
  saveJson(STORAGE_KEYS.favorites, Array.from(set))
}

function toggleFavorite(cardId) {
  const s = getFavoritesSet()
  if (s.has(cardId)) s.delete(cardId)
  else s.add(cardId)
  setFavoritesSet(s)
  return s.has(cardId)
}

function getPollVotes() {
  return loadJson(STORAGE_KEYS.pollVotes, {})
}

function setPollVote(cardId, optionId) {
  const votes = getPollVotes()
  votes[cardId] = optionId
  saveJson(STORAGE_KEYS.pollVotes, votes)
}

function getQuizAnswers() {
  return loadJson(STORAGE_KEYS.quizAnswers, {})
}

function setQuizAnswer(cardId, optionId) {
  const answers = getQuizAnswers()
  answers[cardId] = optionId
  saveJson(STORAGE_KEYS.quizAnswers, answers)
}

function getFindDiffFound() {
  return loadJson(STORAGE_KEYS.findDiffFound, {})
}

function setFindDiffFound(cardId, foundIds) {
  const all = getFindDiffFound()
  all[cardId] = foundIds
  saveJson(STORAGE_KEYS.findDiffFound, all)
}

function getInterestBooks() {
  return loadJson(STORAGE_KEYS.interestBooks, {})
}

function upsertInterestBook(bookId, fromCardId) {
  const b = BOOKS[bookId]
  if (!b) return
  const all = getInterestBooks()
  all[bookId] = {
    bookId,
    title: b.title,
    author: b.author,
    recommended: b.recommended,
    fromCardId,
    updatedAt: Date.now(),
  }
  saveJson(STORAGE_KEYS.interestBooks, all)
}

function ymd(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function todayYmd() {
  return ymd(new Date())
}

function addDays(ymdStr, days) {
  const d = new Date(`${ymdStr}T00:00:00`)
  d.setDate(d.getDate() + days)
  return ymd(d)
}

function getReadingProgressAll() {
  return loadJson(STORAGE_KEYS.readingProgress, {})
}

function setReadingProgressAll(all) {
  saveJson(STORAGE_KEYS.readingProgress, all)
}

function getBookReadingProgress(bookId) {
  const all = getReadingProgressAll()
  const raw = all[bookId]
  if (!raw || typeof raw !== 'object') return { completedDays: 0 }
  const completedDays = Number.isFinite(raw.completedDays) ? raw.completedDays : 0
  return {
    startDate: typeof raw.startDate === 'string' ? raw.startDate : undefined,
    lastCompletedDate: typeof raw.lastCompletedDate === 'string' ? raw.lastCompletedDate : undefined,
    completedDays: clamp(completedDays, 0, 3),
  }
}

function setBookReadingProgress(bookId, progress) {
  const all = getReadingProgressAll()
  all[bookId] = progress
  setReadingProgressAll(all)
}

function getReadingSessionAll() {
  return loadJson(STORAGE_KEYS.readingSession, {})
}

function setReadingSessionAll(all) {
  saveJson(STORAGE_KEYS.readingSession, all)
}

function getReadingSession(bookId) {
  const all = getReadingSessionAll()
  const raw = all[bookId]
  if (!raw || typeof raw !== 'object') return undefined
  return {
    date: typeof raw.date === 'string' ? raw.date : undefined,
    dayIndex: Number.isFinite(raw.dayIndex) ? raw.dayIndex : 0,
    blockIndex: Number.isFinite(raw.blockIndex) ? raw.blockIndex : 0,
  }
}

function setReadingSession(bookId, session) {
  const all = getReadingSessionAll()
  all[bookId] = session
  setReadingSessionAll(all)
}

function clearReadingSession(bookId) {
  const all = getReadingSessionAll()
  delete all[bookId]
  setReadingSessionAll(all)
}

function detectTextLang(s) {
  if (/[\u4e00-\u9fff]/.test(s)) return 'zh'
  return 'en'
}

function splitIntoSentences(text, lang) {
  const t = String(text || '').trim()
  if (!t) return []
  if (lang === 'zh') {
    return t
      .split(/(?<=[。！？])\s*/g)
      .map((s) => s.trim())
      .filter(Boolean)
  }
  return t
    .split(/(?<=[.!?])\s+/g)
    .map((s) => s.trim())
    .filter(Boolean)
}

function countUnits(text, lang) {
  const t = String(text || '').trim()
  if (!t) return 0
  if (lang === 'zh') return (t.match(/[\u4e00-\u9fff]/g) || []).length
  return t.split(/\s+/).filter(Boolean).length
}

function splitChunkInHalf(chunk, lang) {
  const t = String(chunk || '').trim()
  if (!t) return []
  if (lang === 'zh') {
    const mid = Math.floor(t.length / 2)
    const left = t.slice(0, mid).trim()
    const right = t.slice(mid).trim()
    return [left, right].filter(Boolean)
  }
  const parts = t.split(/\s+/).filter(Boolean)
  const mid = Math.floor(parts.length / 2)
  const left = parts.slice(0, mid).join(' ').trim()
  const right = parts.slice(mid).join(' ').trim()
  return [left, right].filter(Boolean)
}

function normalizeBlocks(blocks, { minBlocks = 12, maxBlocks = 18 } = {}) {
  const rawBlocks = Array.isArray(blocks) ? blocks.map((b) => String(b || '').trim()).filter(Boolean) : []
  if (rawBlocks.length === 0) return []

  const lang = detectTextLang(rawBlocks.join(' '))
  const unitMin = lang === 'zh' ? 90 : 35
  const unitMax = lang === 'zh' ? 160 : 65

  const sentences = []
  for (const b of rawBlocks) {
    for (const s of splitIntoSentences(b, lang)) sentences.push(s)
  }
  if (sentences.length === 0) return rawBlocks

  const chunks = []
  let buf = ''
  for (const s of sentences) {
    const next = buf ? `${buf} ${s}` : s
    const u = countUnits(next, lang)
    if (u > unitMax && buf) {
      chunks.push(buf.trim())
      buf = s
    } else {
      buf = next
    }
    if (countUnits(buf, lang) >= unitMin) {
      chunks.push(buf.trim())
      buf = ''
    }
  }
  if (buf) chunks.push(buf.trim())

  let safe = chunks.filter(Boolean)

  let guard = 2000
  while (safe.length > maxBlocks && guard-- > 0) {
    let idx = 0
    let min = Infinity
    for (let i = 0; i < safe.length; i++) {
      const u = countUnits(safe[i], lang)
      if (u < min) {
        min = u
        idx = i
      }
    }
    const mergeWith = idx === 0 ? 1 : idx - 1
    if (mergeWith < 0 || mergeWith >= safe.length) break
    const a = safe[Math.min(idx, mergeWith)]
    const b = safe[Math.max(idx, mergeWith)]
    const merged = `${a} ${b}`.trim()
    const start = Math.min(idx, mergeWith)
    safe.splice(start, 2, merged)
  }

  guard = 2000
  while (safe.length < minBlocks && guard-- > 0) {
    let idx = 0
    let max = -1
    for (let i = 0; i < safe.length; i++) {
      const u = countUnits(safe[i], lang)
      if (u > max) {
        max = u
        idx = i
      }
    }
    const parts = splitChunkInHalf(safe[idx], lang)
    if (parts.length < 2) break
    safe.splice(idx, 1, parts[0], parts[1])
  }

  return safe.slice(0, maxBlocks)
}

function getReadingState(bookId) {
  const t = todayYmd()
  const p = getBookReadingProgress(bookId)

  if (!p.completedDays || p.completedDays <= 0) {
    return { today: t, progress: { completedDays: 0 }, dayIndex: 0, canReadToday: true, alreadyDoneToday: false, broken: false }
  }

  const expectedToday = p.startDate ? addDays(p.startDate, p.completedDays) : undefined

  if (p.lastCompletedDate === t) {
    return { today: t, progress: p, dayIndex: p.completedDays, canReadToday: false, alreadyDoneToday: true, broken: false }
  }

  if (expectedToday && t === expectedToday) {
    return { today: t, progress: p, dayIndex: p.completedDays, canReadToday: true, alreadyDoneToday: false, broken: false }
  }

  if (expectedToday && t > expectedToday) {
    return { today: t, progress: p, dayIndex: 0, canReadToday: true, alreadyDoneToday: false, broken: true }
  }

  return { today: t, progress: p, dayIndex: p.completedDays, canReadToday: false, alreadyDoneToday: false, broken: false }
}

function formatTime(t) {
  const d = new Date(t)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${y}-${m}-${day} ${hh}:${mm}`
}

function getRoute() {
  const raw = (location.hash || '#/').slice(1)
  const path = raw.startsWith('/') ? raw : `/${raw}`
  const parts = path.split('/').filter(Boolean)
  if (parts.length === 0) return { name: 'home' }
  if (parts[0] === 'discover') return { name: 'discover' }
  if (parts[0] === 'favorites') return { name: 'favorites' }
  if (parts[0] === 'parent') return { name: 'parent' }
  if (parts[0] === 'card' && parts[1]) return { name: 'card', id: parts[1] }
  if (parts[0] === 'read' && parts[1]) return { name: 'read', id: parts[1] }
  return { name: 'home' }
}

function navigate(hash) {
  location.hash = hash
}

function renderLayout({ title, contentHtml }) {
  const app = $('#app')
  app.innerHTML = `
    <div class="container">
      <div class="header">
        <a class="brand" href="#/">好奇故事盒</a>
      </div>
      ${title ? `<div class="heroTitle">${escapeHtml(title)}</div>` : ''}
      ${contentHtml}
    </div>
    <div class="toast" id="toast"></div>
  `
}

function toast(msg) {
  const el = $('#toast')
  if (!el) return
  el.textContent = msg
  el.classList.add('toastShow')
  window.clearTimeout(toast._t)
  toast._t = window.setTimeout(() => el.classList.remove('toastShow'), 1400)
}

function renderHome() {
  const selected = getSelectedEmotion()
  const selectedLabel = (EMOTIONS.find((e) => e.id === selected) || EMOTIONS[0]).label
  renderLayout({
    contentHtml: `
      <div class="heroTitle">你现在想看哪种故事？</div>
      <div class="lead muted">
        选一个心情/好奇，我们给你 100–300 字的小片段。你要是喜欢，会进入连续 3 天、每天约 15 分钟的精彩片段阅读，读满 45 分钟再提示去读整本（优先适读版）。
      </div>

      <div class="card" style="margin-top:16px">
        <div class="cardTitle">我现在想...</div>
        <div class="chips" id="home-emotions"></div>
        <div class="row">
          <button class="btn" id="home-go">开始刷故事</button>
          <button class="btn btnSecondary" id="home-random">我就随便看看</button>
        </div>
        <div class="kicker" style="margin-top:10px">当前：${escapeHtml(selectedLabel)}</div>
      </div>
    `,
  })

  const wrap = $('#home-emotions')
  wrap.innerHTML = EMOTIONS.map((e) => {
    const active = e.id === selected ? 'chip chipActive' : 'chip'
    return `<button class="${active}" data-emotion="${e.id}">${escapeHtml(e.label)}</button>`
  }).join('')

  wrap.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-emotion]')
    if (!btn) return
    const id = btn.getAttribute('data-emotion')
    setSelectedEmotion(id)
    renderHome()
  })

  $('#home-go').addEventListener('click', () => navigate('#/discover'))
  $('#home-random').addEventListener('click', () => {
    setSelectedEmotion('any')
    navigate('#/discover')
  })
}

function getCardsForEmotion(emotionId) {
  if (emotionId === 'any') return CARDS.slice()
  return CARDS.filter((c) => c.emotions.includes(emotionId))
}

function renderDiscover() {
  const selected = getSelectedEmotion()
  const list = getCardsForEmotion(selected)
  const favorites = getFavoritesSet()
  const selectedLabel = (EMOTIONS.find((e) => e.id === selected) || EMOTIONS[0]).label

  renderLayout({
    title: '发现',
    contentHtml: `
      <div class="pill">你现在：${escapeHtml(selectedLabel)}</div>
      <div class="chips" id="discover-emotions"></div>

      <div class="list" id="discover-list"></div>
    `,
  })

  const chips = $('#discover-emotions')
  chips.innerHTML = EMOTIONS.map((e) => {
    const active = e.id === selected ? 'chip chipActive' : 'chip'
    return `<button class="${active}" data-emotion="${e.id}">${escapeHtml(e.label)}</button>`
  }).join('')

  chips.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-emotion]')
    if (!btn) return
    const id = btn.getAttribute('data-emotion')
    setSelectedEmotion(id)
    renderDiscover()
  })

  const listEl = $('#discover-list')
  listEl.innerHTML = list
    .map((c) => {
      const book = BOOKS[c.bookId]
      const fav = favorites.has(c.id)
      const snippet = c.body.length > 90 ? `${c.body.slice(0, 90)}…` : c.body
      return `
        <div class="card" data-card="${c.id}">
          <div class="itemTop">
            <div>
              <div class="itemTitle">${escapeHtml(c.title)}</div>
              <div class="kicker" style="margin-top:6px">${escapeHtml(book.title)} · ${escapeHtml(book.author)}</div>
            </div>
            <span class="badge">${escapeHtml(c.approach)}</span>
          </div>
          <div class="cardBody">${escapeHtml(snippet)}</div>
          <div class="row">
            <button class="btn" data-open="${c.id}">打开</button>
            <button class="btn btnSecondary" data-fav="${c.id}">${fav ? '已喜欢' : '喜欢'}</button>
          </div>
        </div>
      `
    })
    .join('')

  listEl.addEventListener('click', (ev) => {
    const openBtn = ev.target.closest('button[data-open]')
    if (openBtn) {
      navigate(`#/card/${openBtn.getAttribute('data-open')}`)
      return
    }
    const favBtn = ev.target.closest('button[data-fav]')
    if (favBtn) {
      const id = favBtn.getAttribute('data-fav')
      const now = toggleFavorite(id)
      favBtn.textContent = now ? '已喜欢' : '喜欢'
      toast(now ? '已加入“我喜欢”' : '已移出“我喜欢”')
    }
  })
}

function computePollResult({ baseVotes, chosenId, options }) {
  const counts = {}
  for (const o of options) counts[o.id] = baseVotes[o.id] || 0
  if (chosenId && counts[chosenId] != null) counts[chosenId] += 1
  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1
  const rows = options.map((o) => {
    const pct = Math.round((counts[o.id] / total) * 100)
    return { id: o.id, label: o.label, pct, count: counts[o.id] }
  })
  return { total, rows }
}

function renderFindDiffScene(scene, foundSet) {
  if (scene === 'teaparty') {
    const left = `
      <svg class="diffSvg" viewBox="0 0 420 260" role="img" aria-label="左图">
        <rect x="0" y="0" width="420" height="260" fill="rgba(255,255,255,0.6)"></rect>
        <circle cx="80" cy="180" r="42" fill="rgba(217,119,6,0.18)" stroke="rgba(31,41,55,0.22)" stroke-width="2"></circle>
        <rect x="150" y="150" width="190" height="70" rx="18" fill="rgba(31,41,55,0.06)" stroke="rgba(31,41,55,0.16)" stroke-width="2"></rect>
        <rect x="160" y="90" width="80" height="44" rx="16" fill="rgba(22,163,74,0.12)" stroke="rgba(31,41,55,0.18)" stroke-width="2"></rect>
        <rect x="260" y="94" width="110" height="40" rx="18" fill="rgba(217,119,6,0.10)" stroke="rgba(31,41,55,0.18)" stroke-width="2"></rect>
        <path d="M165 196c20-18 40-18 60 0" stroke="rgba(31,41,55,0.28)" stroke-width="4" fill="none" stroke-linecap="round"></path>
        <circle cx="320" cy="175" r="18" fill="rgba(31,41,55,0.08)"></circle>
      </svg>
    `
    const right = `
      <svg class="diffSvg" viewBox="0 0 420 260" role="img" aria-label="右图（点不同处）" id="diff-right">
        <rect x="0" y="0" width="420" height="260" fill="rgba(255,255,255,0.6)"></rect>
        <circle cx="80" cy="180" r="42" fill="rgba(217,119,6,0.18)" stroke="rgba(31,41,55,0.22)" stroke-width="2"></circle>
        <rect x="150" y="150" width="190" height="70" rx="18" fill="rgba(31,41,55,0.06)" stroke="rgba(31,41,55,0.16)" stroke-width="2"></rect>
        <rect x="160" y="90" width="80" height="44" rx="16" fill="rgba(22,163,74,0.12)" stroke="rgba(31,41,55,0.18)" stroke-width="2"></rect>
        <rect x="260" y="94" width="110" height="40" rx="18" fill="rgba(217,119,6,0.10)" stroke="rgba(31,41,55,0.18)" stroke-width="2"></rect>
        <path d="M165 196c20-18 40-18 60 0" stroke="rgba(31,41,55,0.28)" stroke-width="4" fill="none" stroke-linecap="round"></path>
        <circle cx="320" cy="175" r="18" fill="rgba(31,41,55,0.08)"></circle>
        <g id="diff-hat" style="cursor:pointer">
          <path d="M46 120c16-10 46-10 62 0" stroke="rgba(31,41,55,0.45)" stroke-width="5" stroke-linecap="round"></path>
          <path d="M62 118c6-18 24-18 30 0" stroke="rgba(31,41,55,0.45)" stroke-width="5" stroke-linecap="round"></path>
        </g>
        <g id="diff-cup" style="cursor:pointer">
          <rect x="280" y="158" width="56" height="36" rx="12" fill="rgba(217,119,6,0.18)" stroke="rgba(31,41,55,0.22)" stroke-width="2"></rect>
          <path d="M336 168c10 0 14 5 14 10s-4 10-14 10" stroke="rgba(31,41,55,0.22)" stroke-width="3" fill="none" stroke-linecap="round"></path>
        </g>
        <g id="diff-cat" style="cursor:pointer">
          <circle cx="200" cy="60" r="16" fill="rgba(31,41,55,0.10)" stroke="rgba(31,41,55,0.22)" stroke-width="2"></circle>
          <path d="M188 48l-8-10M212 48l8-10" stroke="rgba(31,41,55,0.22)" stroke-width="3" stroke-linecap="round"></path>
        </g>
      </svg>
    `
    return { left, right }
  }

  const left = `
    <svg class="diffSvg" viewBox="0 0 420 260" role="img" aria-label="左图">
      <rect x="0" y="0" width="420" height="260" fill="rgba(255,255,255,0.6)"></rect>
      <rect x="40" y="70" width="340" height="160" rx="18" fill="rgba(31,41,55,0.05)" stroke="rgba(31,41,55,0.16)" stroke-width="2"></rect>
      <rect x="70" y="100" width="120" height="26" rx="10" fill="rgba(217,119,6,0.16)" stroke="rgba(31,41,55,0.14)" stroke-width="2"></rect>
      <rect x="70" y="136" width="180" height="26" rx="10" fill="rgba(22,163,74,0.10)" stroke="rgba(31,41,55,0.14)" stroke-width="2"></rect>
      <rect x="70" y="172" width="240" height="26" rx="10" fill="rgba(31,41,55,0.06)" stroke="rgba(31,41,55,0.14)" stroke-width="2"></rect>
      <circle cx="338" cy="118" r="20" fill="rgba(217,119,6,0.12)" stroke="rgba(31,41,55,0.16)" stroke-width="2"></circle>
    </svg>
  `
  const right = `
    <svg class="diffSvg" viewBox="0 0 420 260" role="img" aria-label="右图（点不同处）" id="diff-right">
      <rect x="0" y="0" width="420" height="260" fill="rgba(255,255,255,0.6)"></rect>
      <rect x="40" y="70" width="340" height="160" rx="18" fill="rgba(31,41,55,0.05)" stroke="rgba(31,41,55,0.16)" stroke-width="2"></rect>
      <rect x="70" y="100" width="120" height="26" rx="10" fill="rgba(217,119,6,0.16)" stroke="rgba(31,41,55,0.14)" stroke-width="2"></rect>
      <rect x="70" y="136" width="180" height="26" rx="10" fill="rgba(22,163,74,0.10)" stroke="rgba(31,41,55,0.14)" stroke-width="2"></rect>
      <rect x="70" y="172" width="240" height="26" rx="10" fill="rgba(31,41,55,0.06)" stroke="rgba(31,41,55,0.14)" stroke-width="2"></rect>
      <circle cx="338" cy="118" r="20" fill="rgba(217,119,6,0.12)" stroke="rgba(31,41,55,0.16)" stroke-width="2"></circle>
      <g id="diff-owl" style="cursor:pointer">
        <circle cx="338" cy="118" r="20" fill="rgba(22,163,74,0.14)" stroke="rgba(31,41,55,0.18)" stroke-width="2"></circle>
        <circle cx="332" cy="116" r="3" fill="rgba(31,41,55,0.35)"></circle>
        <circle cx="346" cy="116" r="3" fill="rgba(31,41,55,0.35)"></circle>
      </g>
      <g id="diff-letter" style="cursor:pointer">
        <rect x="250" y="186" width="92" height="30" rx="10" fill="rgba(217,119,6,0.18)" stroke="rgba(31,41,55,0.18)" stroke-width="2"></rect>
        <path d="M260 192l36 18 36-18" stroke="rgba(31,41,55,0.22)" stroke-width="3" fill="none" stroke-linecap="round"></path>
      </g>
      <g id="diff-scarf" style="cursor:pointer">
        <path d="M120 78c26 0 44 12 52 22" stroke="rgba(225,29,72,0.35)" stroke-width="8" stroke-linecap="round"></path>
        <path d="M144 92c-10 22-26 30-44 36" stroke="rgba(225,29,72,0.35)" stroke-width="8" stroke-linecap="round"></path>
      </g>
    </svg>
  `
  return { left, right }
}

function markDiffFound(svgRoot, id) {
  const el = svgRoot.querySelector(`#${CSS.escape(id)}`)
  if (!el) return
  const rect = el.getBBox()
  const ring = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
  ring.setAttribute('x', rect.x - 6)
  ring.setAttribute('y', rect.y - 6)
  ring.setAttribute('width', rect.width + 12)
  ring.setAttribute('height', rect.height + 12)
  ring.setAttribute('rx', 14)
  ring.setAttribute('fill', 'none')
  ring.setAttribute('stroke', 'rgba(22,163,74,0.55)')
  ring.setAttribute('stroke-width', '4')
  svgRoot.appendChild(ring)
}

function resetBookReading(bookId) {
  setBookReadingProgress(bookId, { completedDays: 0 })
  clearReadingSession(bookId)
}

function renderRead(bookId) {
  const book = BOOKS[bookId]
  if (!book) {
    renderLayout({
      title: '找不到这本书',
      contentHtml: `<div class="card"><div class="cardBody">返回 <a href="#/discover" class="btn btnGhost">发现</a></div></div>`,
    })
    return
  }

  const state0 = getReadingState(bookId)
  if (state0.broken) {
    resetBookReading(bookId)
  }
  const state = getReadingState(bookId)
  const completedDays = state.progress.completedDays || 0
  const totalMinutes = completedDays * 15
  const doneAll = completedDays >= 3
  const planInfo = getReadingPlanInfo(bookId)
  const plan = planInfo.plan || generateAdaptedPlan(bookId)

  if (doneAll) {
    renderLayout({
      title: '精彩片段（已完成）',
      contentHtml: `
        <div class="pill">你已经读了 ${totalMinutes} / 45 分钟</div>
        <div class="card" style="margin-top:14px">
          <div class="cardTitle">你已经把“兴趣”接住了</div>
          <div class="cardBody">
            现在去读整本会更顺：你不是从头硬读，而是带着问题去追故事。
          </div>
          <div class="divider"></div>
          <div class="cardTitle">去读整本（适读版优先）</div>
          <div class="cardBody">建议：${escapeHtml(book.recommended)}</div>
          <div class="row">
            <button class="btn" id="read-copy">复制给家长</button>
            <button class="btn btnSecondary" id="read-back">返回发现</button>
          </div>
        </div>
      `,
    })

    $('#read-back').addEventListener('click', () => navigate('#/discover'))
    $('#read-copy').addEventListener('click', async () => {
      const text = `孩子刚发现了一本有意思的故事《${book.title}》，帮他找到整本继续读吧。建议从：${book.recommended} 开始。`
      try {
        await navigator.clipboard.writeText(text)
        toast('已复制给家长')
      } catch {
        toast('复制失败（可能未授权）')
      }
    })
    return
  }

  const dayIndex = clamp(state.dayIndex, 0, 2)
  const day = plan[dayIndex]
  const blocks = normalizeBlocks(Array.isArray(day.blocks) ? day.blocks : [])
  const blockTotal = blocks.length || 1

  const session = getReadingSession(bookId)
  const canResume = session && session.date === state.today && session.dayIndex === dayIndex
  const blockIndex = canResume ? clamp(session.blockIndex, 0, blockTotal - 1) : 0
  if (state.canReadToday && !canResume) {
    setReadingSession(bookId, { date: state.today, dayIndex, blockIndex: 0 })
  }

  const locked = !state.canReadToday
  const headerPill =
    completedDays <= 0
      ? `今天开始：第 1 / 3 天（约 15 分钟）`
      : `你已经读了 ${totalMinutes} / 45 分钟 · 今天：第 ${dayIndex + 1} / 3 天（约 15 分钟）`

  renderLayout({
    title: '精彩片段',
    contentHtml: `
      <div class="pill">${escapeHtml(headerPill)}</div>
      ${
        state0.broken
          ? `<div class="dangerBox" style="margin-top:12px">
              你断了一天。为了“连续 3 天”的体验，我们从第 1 天重新开始也可以。你随时能再点“我想继续读”。
            </div>`
          : ''
      }

      <div class="card" style="margin-top:14px">
        <div class="cardTitle">${escapeHtml(day.title)}</div>
        ${day.source ? `<div class="kicker" style="margin-top:8px">来源：${escapeHtml(day.source)}</div>` : ''}
        <div class="kicker" style="margin-top:10px">进度：第 ${locked ? blockTotal : blockIndex + 1} / ${blockTotal} 段</div>
        <div class="progressBar" style="margin-top:8px">
          <div class="progressFill" style="width:${locked ? 100 : Math.round(((blockIndex + 1) / blockTotal) * 100)}%"></div>
        </div>
        <div class="divider"></div>
        ${
          locked
            ? `<div class="cardBody">今天的 15 分钟已经读完了。明天再来读下一段。</div>`
            : `<div style="font-size:14px; line-height:1.9; color: var(--text)">${escapeHtml(blocks[blockIndex] || '')}</div>`
        }

        <div class="row" style="margin-top:14px">
          <button class="btn btnGhost" id="read-back">返回发现</button>
          ${
            locked
              ? ''
              : `<button class="btn btnSecondary" id="read-prev" ${blockIndex <= 0 ? 'disabled' : ''}>上一段</button>
                 ${
                   blockIndex >= blockTotal - 1
                    ? `<button class="btn" id="read-open-check">今天读完</button>`
                     : `<button class="btn" id="read-next">下一段</button>`
                 }`
          }
        </div>
        ${
          locked || blockIndex < blockTotal - 1
            ? ''
            : `<div class="divider"></div>
               <div class="cardTitle">今日小问答</div>
               <div class="cardBody">做完这 4 个问题，算今天读完（不是考试，只是帮你把故事记住一点点）。</div>
               <div id="read-check"></div>
               <div class="row" style="margin-top:12px">
                 <button class="btn" id="read-submit-check">提交并完成今天</button>
                 <button class="btn btnSecondary" id="read-skip-check">跳过并完成今天</button>
               </div>`
        }
        <div class="kicker" style="margin-top:10px">
          ${planInfo.kind === 'public_domain' ? '提示：这里为公版原文节选。' : '提示：这里为改写选段（尽量保留原作氛围）。'}
        </div>
      </div>
    `,
  })

  $('#read-back').addEventListener('click', () => navigate('#/discover'))

  if (locked) return

  const prev = $('#read-prev')
  if (prev) {
    prev.addEventListener('click', () => {
      const nextIndex = clamp(blockIndex - 1, 0, blockTotal - 1)
      setReadingSession(bookId, { date: state.today, dayIndex, blockIndex: nextIndex })
      renderRead(bookId)
    })
  }

  const next = $('#read-next')
  if (next) {
    next.addEventListener('click', () => {
      const nextIndex = clamp(blockIndex + 1, 0, blockTotal - 1)
      setReadingSession(bookId, { date: state.today, dayIndex, blockIndex: nextIndex })
      renderRead(bookId)
    })
  }

  function completeToday() {
    const t = todayYmd()
    const p = getBookReadingProgress(bookId)
    const nextCompleted = clamp((p.completedDays || 0) + 1, 0, 3)
    const startDate = p.startDate || t
    setBookReadingProgress(bookId, { startDate, lastCompletedDate: t, completedDays: nextCompleted })
    clearReadingSession(bookId)
    const existing = getInterestBooks()[bookId]
    upsertInterestBook(bookId, existing && typeof existing.fromCardId === 'string' ? existing.fromCardId : '')
    toast('今天完成啦')
    renderRead(bookId)
  }

  const openCheckBtn = $('#read-open-check')
  if (openCheckBtn) {
    openCheckBtn.addEventListener('click', () => {
      const checkWrap = $('#read-check')
      if (checkWrap) checkWrap.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const checkWrap = $('#read-check')
  if (checkWrap) {
    const cfg = getDailyCheckConfig(bookId, dayIndex, planInfo)
    checkWrap.innerHTML = `
      ${cfg.mcq
        .map((q) => {
          return `
            <div style="margin-top:10px">
              <div class="kicker">${escapeHtml(q.q)}</div>
              <div class="choiceGrid" style="margin-top:8px">
                ${q.options
                  .map((opt, idx) => {
                    const id = `${q.id}_${idx}`
                    return `
                      <label class="choiceBtn" style="display:block">
                        <input type="radio" name="${escapeHtml(q.id)}" value="${escapeHtml(opt)}" style="margin-right:8px" />
                        ${escapeHtml(opt)}
                      </label>
                    `
                  })
                  .join('')}
              </div>
            </div>
          `
        })
        .join('')}
      <div style="margin-top:12px">
        <div class="kicker">${escapeHtml(cfg.open.q)}</div>
        <textarea id="read-open-answer" class="textarea" rows="4" placeholder="写两三句话就行"></textarea>
      </div>
    `

    const submit = $('#read-submit-check')
    if (submit) {
      submit.addEventListener('click', () => {
        const answers = {}
        for (const q of cfg.mcq) {
          const picked = document.querySelector(`input[name="${CSS.escape(q.id)}"]:checked`)
          answers[q.id] = picked ? picked.value : ''
        }
        const openEl = $('#read-open-answer')
        answers[cfg.open.id] = openEl ? String(openEl.value || '').trim() : ''
        saveDailyCheck({ bookId, date: state.today, dayIndex, answers })
        completeToday()
      })
    }

    const skip = $('#read-skip-check')
    if (skip) {
      skip.addEventListener('click', () => completeToday())
    }
  }
}

function renderCardDetail(cardId) {
  const card = CARDS.find((c) => c.id === cardId)
  if (!card) {
    renderLayout({
      title: '找不到这张卡',
      contentHtml: `<div class="card"><div class="cardBody">返回 <a href="#/discover" class="btn btnGhost">发现</a></div></div>`,
    })
    return
  }

  const favorites = getFavoritesSet()
  const fav = favorites.has(card.id)
  const book = BOOKS[card.bookId]
  const readingState = getReadingState(card.bookId)
  const completedDays = readingState.progress.completedDays || 0
  const totalMinutes = completedDays * 15
  const unlockedWholeBook = completedDays >= 3

  renderLayout({
    title: '故事卡',
    contentHtml: `
      <div class="card">
        <div class="itemTop">
          <div class="itemTitle">${escapeHtml(card.title)}</div>
          <span class="badge">${escapeHtml(card.approach)}</span>
        </div>
        <div class="kicker" style="margin-top:8px">${escapeHtml(book.title)} · ${escapeHtml(book.author)}</div>
        <div class="divider"></div>
        <div style="font-size:14px; line-height:1.8; color: var(--text)">${escapeHtml(card.body)}</div>

        <div class="row">
          <button class="btn btnSecondary" id="detail-fav">${fav ? '已喜欢' : '喜欢'}</button>
          <button class="btn btnGhost" id="detail-back">返回发现</button>
        </div>

        <div class="divider"></div>
        <div id="interaction"></div>

        <div class="divider"></div>
        ${
          unlockedWholeBook
            ? `<div class="cardTitle">你已经读了 ${totalMinutes} / 45 分钟</div>
               <div class="cardBody">现在再去读整本会更顺：你已经有想追下去的问题了。</div>
               <div class="divider"></div>
               <div class="cardTitle">去读整本（适读版优先）</div>
               <div class="cardBody">建议：${escapeHtml(book.recommended)}</div>
               <div class="row">
                 <button class="btn btnSecondary" id="detail-copy">复制给家长</button>
                 <button class="btn" id="detail-read">继续读更多</button>
               </div>`
            : `<div class="cardTitle">精彩片段阅读（连续 3 天）</div>
               <div class="cardBody">
                 每天约 15 分钟，连续 3 天读完 45 分钟后，再出现“去读整本”的提示。
               </div>
               <div class="resultBox" style="margin-top:12px">
                 已读：${totalMinutes} / 45 分钟
                 ${
                   readingState.alreadyDoneToday
                     ? ' · 今天已读完'
                     : readingState.canReadToday
                       ? ` · 今天读第 ${readingState.dayIndex + 1} 天`
                       : ''
                 }
               </div>
               <div class="row">
                 <button class="btn" id="detail-read">
                   ${readingState.canReadToday ? '开始今天的 15 分钟' : '今天已读完，明天再来'}
                 </button>
                 <button class="btn btnSecondary" id="detail-fav2">${fav ? '已喜欢' : '喜欢'}</button>
               </div>
               ${
                  readingState.broken
                    ? `<div class="kicker" style="margin-top:10px">你断了一天。点“开始今天的 15 分钟”会从第 1 天重新开始。</div>`
                    : `<div class="kicker" style="margin-top:10px">提示：优先使用公版作品的原文选段；如果不是公版，则提供尽量保留原作氛围的改写选段。</div>`
               }`
        }
      </div>
    `,
  })

  $('#detail-back').addEventListener('click', () => navigate('#/discover'))
  $('#detail-fav').addEventListener('click', () => {
    const now = toggleFavorite(card.id)
    $('#detail-fav').textContent = now ? '已喜欢' : '喜欢'
    toast(now ? '已加入“我喜欢”' : '已移出“我喜欢”')
  })

  const fav2 = $('#detail-fav2')
  if (fav2) {
    fav2.addEventListener('click', () => {
      const now = toggleFavorite(card.id)
      fav2.textContent = now ? '已喜欢' : '喜欢'
      $('#detail-fav').textContent = now ? '已喜欢' : '喜欢'
      toast(now ? '已加入“我喜欢”' : '已移出“我喜欢”')
    })
  }

  const readBtn = $('#detail-read')
  if (readBtn) {
    readBtn.addEventListener('click', () => {
      upsertInterestBook(card.bookId, card.id)
      navigate(`#/read/${card.bookId}`)
    })
  }

  const copyBtn = $('#detail-copy')
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = `孩子刚发现了一本有意思的故事《${book.title}》，帮他找到整本继续读吧。建议从：${book.recommended} 开始。`
      try {
        await navigator.clipboard.writeText(text)
        toast('已复制给家长')
      } catch {
        toast('复制失败（可能未授权）')
      }
    })
  }

  const wrap = $('#interaction')
  if (card.interaction.type === 'poll') {
    const voteMap = getPollVotes()
    const chosen = voteMap[card.id]
    const { rows, total } = computePollResult({
      baseVotes: card.interaction.baseVotes,
      chosenId: chosen,
      options: card.interaction.options,
    })
    wrap.innerHTML = `
      <div class="cardTitle">${escapeHtml(card.interaction.question)}</div>
      <div class="choiceGrid" id="poll-choices">
        ${card.interaction.options
          .map((o) => {
            const active = chosen === o.id ? 'choiceBtn choiceActive' : 'choiceBtn'
            return `<button class="${active}" data-opt="${o.id}">${escapeHtml(o.label)}</button>`
          })
          .join('')}
      </div>
      ${
        chosen
          ? `<div class="resultBox">
              <div class="kicker">其他小朋友的投票结果（示意）：</div>
              <div style="margin-top:8px; display:grid; gap:10px">
                ${rows
                  .map((r) => {
                    return `
                      <div>
                        <div class="kicker">${escapeHtml(r.label)} · ${r.pct}%</div>
                        <div class="progressBar"><div class="progressFill" style="width:${clamp(r.pct, 0, 100)}%"></div></div>
                      </div>
                    `
                  })
                  .join('')}
              </div>
              <div class="kicker" style="margin-top:10px">总计：${total} 票（含你的 1 票）</div>
              <div style="margin-top:10px">${escapeHtml(card.interaction.after)}</div>
            </div>`
          : ''
      }
    `
    $('#poll-choices').addEventListener('click', (ev) => {
      const btn = ev.target.closest('button[data-opt]')
      if (!btn) return
      setPollVote(card.id, btn.getAttribute('data-opt'))
      renderCardDetail(card.id)
      toast('投票成功')
    })
    return
  }

  if (card.interaction.type === 'quiz') {
    const answers = getQuizAnswers()
    const chosen = answers[card.id]
    const correct = chosen ? chosen === card.interaction.answerId : false
    wrap.innerHTML = `
      <div class="cardTitle">${escapeHtml(card.interaction.question)}</div>
      <div class="choiceGrid" id="quiz-choices">
        ${card.interaction.options
          .map((o) => {
            const active = chosen === o.id ? 'choiceBtn choiceActive' : 'choiceBtn'
            return `<button class="${active}" data-opt="${o.id}">${escapeHtml(o.label)}</button>`
          })
          .join('')}
      </div>
      ${
        chosen
          ? `<div class="resultBox">
              <div class="kicker">${correct ? '你猜对了。' : '你猜完了。'}</div>
              <div style="margin-top:8px">${escapeHtml(card.interaction.reveal)}</div>
            </div>`
          : ''
      }
    `
    $('#quiz-choices').addEventListener('click', (ev) => {
      const btn = ev.target.closest('button[data-opt]')
      if (!btn) return
      setQuizAnswer(card.id, btn.getAttribute('data-opt'))
      renderCardDetail(card.id)
      toast('已提交')
    })
    return
  }

  if (card.interaction.type === 'findDiff') {
    const all = getFindDiffFound()
    const found = Array.isArray(all[card.id]) ? all[card.id] : []
    const foundSet = new Set(found)
    const done = card.interaction.targets.every((t) => foundSet.has(t))
    const { left, right } = renderFindDiffScene(card.interaction.scene, foundSet)
    wrap.innerHTML = `
      <div class="cardTitle">${escapeHtml(card.interaction.prompt)}</div>
      <div class="kicker" style="margin-top:8px">进度：${foundSet.size} / ${card.interaction.targets.length}</div>
      <div class="diffWrap">
        <div>
          <div class="kicker" style="margin-bottom:6px">左图</div>
          ${left}
        </div>
        <div>
          <div class="kicker" style="margin-bottom:6px">右图（点不同处）</div>
          ${right}
        </div>
      </div>
      ${
        done
          ? `<div class="resultBox" style="margin-top:12px">
              <div class="kicker">你找完啦。</div>
              <div style="margin-top:8px">${escapeHtml(card.interaction.after)}</div>
            </div>`
          : ''
      }
    `

    const svg = $('#diff-right')
    for (const t of card.interaction.targets) {
      if (foundSet.has(t)) markDiffFound(svg, t)
    }

    svg.addEventListener('click', (ev) => {
      const g = ev.target.closest('g[id]')
      if (!g) {
        toast('不是这里')
        return
      }
      const id = g.getAttribute('id')
      if (!card.interaction.targets.includes(id)) {
        toast('不是这个')
        return
      }
      if (foundSet.has(id)) {
        toast('这个已经找过啦')
        return
      }
      foundSet.add(id)
      setFindDiffFound(card.id, Array.from(foundSet))
      renderCardDetail(card.id)
      toast('找到了 1 处')
    })
  }
}

function renderFavorites() {
  const favorites = getFavoritesSet()
  const list = CARDS.filter((c) => favorites.has(c.id))
  renderLayout({
    title: '我喜欢',
    contentHtml: `
      <div class="pill">你喜欢的故事卡会留在这里。</div>
      ${
        list.length === 0
          ? `<div class="card" style="margin-top:14px">
              <div class="cardTitle">还没有喜欢的卡</div>
              <div class="cardBody">去“发现”里点一下喜欢就可以收藏。</div>
              <div class="row"><button class="btn" id="fav-go">去发现</button></div>
            </div>`
          : `<div class="list" id="fav-list">
              ${list
                .map((c) => {
                  const b = BOOKS[c.bookId]
                  return `
                    <div class="card">
                      <div class="itemTop">
                        <div>
                          <div class="itemTitle">${escapeHtml(c.title)}</div>
                          <div class="kicker" style="margin-top:6px">${escapeHtml(b.title)} · ${escapeHtml(b.author)}</div>
                        </div>
                        <span class="badge">${escapeHtml(c.approach)}</span>
                      </div>
                      <div class="row">
                        <button class="btn" data-open="${c.id}">打开</button>
                        <button class="btn btnSecondary" data-unfav="${c.id}">取消喜欢</button>
                      </div>
                    </div>
                  `
                })
                .join('')}
            </div>`
      }
    `,
  })

  const go = $('#fav-go')
  if (go) go.addEventListener('click', () => navigate('#/discover'))

  const listEl = $('#fav-list')
  if (!listEl) return
  listEl.addEventListener('click', (ev) => {
    const openBtn = ev.target.closest('button[data-open]')
    if (openBtn) {
      navigate(`#/card/${openBtn.getAttribute('data-open')}`)
      return
    }
    const unf = ev.target.closest('button[data-unfav]')
    if (unf) {
      toggleFavorite(unf.getAttribute('data-unfav'))
      renderFavorites()
      toast('已取消喜欢')
    }
  })
}

function renderParent() {
  const all = getInterestBooks()
  const rows = Object.values(all).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
  renderLayout({
    title: '家长模式',
    contentHtml: `
      <div class="pill">提示文案只围绕孩子兴趣，不贩卖焦虑。</div>
      <div class="lead muted">
        这里会显示孩子点过“我想继续读”的书。你可以帮他找适读版/青少年版继续读。
      </div>

      ${
        rows.length === 0
          ? `<div class="card" style="margin-top:14px">
              <div class="cardTitle">还没有记录</div>
              <div class="cardBody">孩子在卡片里点“开始今天的 15 分钟”后，这里会出现。</div>
              <div class="row"><button class="btn" id="parent-go">去发现</button></div>
            </div>`
          : `<div class="list" id="parent-list">
              ${rows
                .map((r) => {
                  const p = getBookReadingProgress(r.bookId)
                  const minutes = (p.completedDays || 0) * 15
                  const done = minutes >= 45
                  const text = done
                    ? `孩子刚发现了一本有意思的故事《${r.title}》，帮他找到整本继续读吧。建议从：${r.recommended} 开始。`
                    : `孩子正在读《${r.title}》的精彩片段（已读 ${minutes}/45 分钟）。等读满 45 分钟后，再帮他找整本更顺。当前建议版本：${r.recommended}`
                  return `
                    <div class="card">
                      <div class="itemTop">
                        <div>
                          <div class="itemTitle">${escapeHtml(r.title)}</div>
                          <div class="kicker" style="margin-top:6px">${escapeHtml(r.author || '')}</div>
                        </div>
                        <span class="badge">${escapeHtml(formatTime(r.updatedAt))}</span>
                      </div>
                      <div class="resultBox" style="margin-top:10px">${escapeHtml(text)}</div>
                      <div class="row">
                        <button class="btn btnSecondary" data-open="${escapeHtml(r.fromCardId)}">打开孩子看过的卡</button>
                        <button class="btn" data-copy="${escapeHtml(r.bookId)}">复制话术</button>
                      </div>
                    </div>
                  `
                })
                .join('')}
            </div>`
      }

      <div class="card" style="margin-top:14px">
        <div class="cardTitle">版权与合规提醒</div>
        <div class="cardBody">
          现代/当代作品通常有版权：本站只做短拆解与兴趣引导，不提供长段原文与未经授权插图。
        </div>
      </div>
    `,
  })

  const go = $('#parent-go')
  if (go) go.addEventListener('click', () => navigate('#/discover'))

  const listEl = $('#parent-list')
  if (listEl) {
    listEl.addEventListener('click', async (ev) => {
      const openBtn = ev.target.closest('button[data-open]')
      if (openBtn) {
        navigate(`#/card/${openBtn.getAttribute('data-open')}`)
        return
      }
      const copyBtn = ev.target.closest('button[data-copy]')
      if (copyBtn) {
        const bookId = copyBtn.getAttribute('data-copy')
        const all = getInterestBooks()
        const r = all[bookId]
        if (!r) return
        const p = getBookReadingProgress(bookId)
        const minutes = (p.completedDays || 0) * 15
        const done = minutes >= 45
        const text = done
          ? `孩子刚发现了一本有意思的故事《${r.title}》，帮他找到整本继续读吧。建议从：${r.recommended} 开始。`
          : `孩子正在读《${r.title}》的精彩片段（已读 ${minutes}/45 分钟）。等读满 45 分钟后，再帮他找整本更顺。当前建议版本：${r.recommended}`
        try {
          await navigator.clipboard.writeText(text)
          toast('已复制')
        } catch {
          toast('复制失败（可能未授权）')
        }
      }
    })
  }
}

function render() {
  const route = getRoute()
  if (route.name === 'home') renderHome()
  else if (route.name === 'discover') renderDiscover()
  else if (route.name === 'favorites') renderFavorites()
  else if (route.name === 'parent') renderParent()
  else if (route.name === 'card') renderCardDetail(route.id)
  else if (route.name === 'read') renderRead(route.id)
  else renderHome()
}

window.addEventListener('hashchange', render)
render()
