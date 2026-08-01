(function (global) {
  const colors = ['#e15b4a', '#168b80', '#356ac3', '#8060b6', '#d98223', '#ce4776'];
  const soft = ['#ffe8e3', '#e2f5f0', '#e5edff', '#eee8fb', '#fff0d8', '#fde8f0'];
  const catalog = [
    ['a-or-an', 'A 还是 An', '英语启蒙', 'Aa', '给单词挑选正确的冠词。', 'choice'],
    ['adjective-match', '形容词配对', '英语启蒙', '✦', '把形容词和它的意思配在一起。', 'match'],
    ['alphabet-order', '字母排队', '英语启蒙', 'ABC', '按字母顺序点亮单词。', 'order'],
    ['animal-parade', '动物大游行', '生活观察', '🐾', '认识身边的小动物和它们的习性。', 'choice'],
    ['around-the-house', '房间探险', '生活观察', '⌂', '在房间里找出正确的物品。', 'match'],
    ['best-title', '标题小编辑', '阅读理解', '▤', '为小故事选一个最合适的标题。', 'choice'],
    ['body-builder', '身体小百科', '生活观察', '◉', '认识身体部位和它们的作用。', 'choice'],
    ['calendar-quest', '日历侦探', '生活观察', '▦', '点出日期、星期和季节的规律。', 'order'],
    ['capital-letter', '大写字母站', '英语启蒙', 'A', '找出句子开头需要的大写字母。', 'choice'],
    ['category-catch', '分类收集员', '逻辑分类', '⬡', '把属于同一类的词语全部找出来。', 'collect'],
    ['cause-and-effect', '因果连线', '逻辑分类', '↔', '配对事情和它产生的结果。', 'match'],
    ['clock-talk', '时钟会说话', '生活观察', '◷', '看指针，点出正确的时间。', 'choice'],
    ['color-lab', '颜色实验室', '视觉观察', '●', '记住颜色和它们的组合。', 'memory'],
    ['compound-factory', '合成词工厂', '英语启蒙', '▦', '把两个词拼成一个新词。', 'build'],
    ['contraction-match', '缩写配对', '英语启蒙', '↔', '把完整表达和缩写形式配对。', 'match'],
    ['conversation-coach', '对话接球手', '沟通表达', '☏', '为每句对话选择自然的回应。', 'choice'],
    ['double-letter', '双字母侦探', '英语启蒙', 'WW', '找出需要双写字母的单词。', 'choice'],
    ['dress-for-weather', '天气穿搭师', '生活观察', '☼', '根据天气为人物选择合适的衣服。', 'choice'],
    ['fact-or-opinion', '事实还是观点', '阅读理解', '◐', '判断句子是事实还是个人看法。', 'choice'],
    ['feelings-reader', '表情阅读器', '沟通表达', '☺', '读懂表情和语气背后的心情。', 'match'],
    ['final-word-quest', '终极词语关', '综合挑战', '★', '五种点击玩法混合的最终挑战。', 'collect'],
    ['follow-instructions', '指令跟随者', '逻辑分类', '☞', '按顺序完成每一条小指令。', 'order'],
    ['food-market', '食物小市场', '生活观察', '🍎', '在食物市场里挑出正确的食材。', 'choice'],
    ['greeting-time', '问候时间', '沟通表达', '☀', '根据场景选择合适的问候语。', 'choice'],
    ['homophone-hunt', '同音词寻宝', '英语启蒙', '≋', '翻牌找到读音相同的词。', 'memory'],
    ['is-are', 'Is 还是 Are', '英语启蒙', 'I/A', '给句子选出正确的 be 动词。', 'choice'],
    ['job-match', '职业配对屋', '生活观察', '⚒', '把职业和它的工作配在一起。', 'match'],
    ['mini-mysteries', '迷你推理社', '逻辑分类', '?', '从线索里点出唯一的答案。', 'choice'],
    ['missing-letters', '缺字母补全', '英语启蒙', '_', '点击正确字母补全单词。', 'spell'],
    ['nature-trail', '自然小径', '生活观察', '♧', '认识植物、地形和自然现象。', 'choice'],
    ['odd-word-out', '找出不同类', '逻辑分类', '⊘', '四个词里找出不属于同一类的那个。', 'choice'],
    ['on-the-move', '交通出发啦', '生活观察', '➜', '认识各种交通工具和行进方向。', 'match'],
    ['one-or-many', '一个还是多个', '英语启蒙', '1+', '判断单数和复数的正确形式。', 'choice'],
    ['opposite-match', '反义词碰面', '英语启蒙', '↕', '点出意思相反的词语。', 'match'],
    ['polite-words', '礼貌用语屋', '沟通表达', '♡', '在日常场景里使用礼貌表达。', 'choice'],
    ['prefix-power', '前缀魔法', '英语启蒙', '+', '给词根加上合适的前缀。', 'build'],
    ['preposition-place', '位置小侦察', '逻辑分类', '⌖', '判断物品在上、下、里或旁边。', 'choice'],
    ['pronoun-power', '代词换位赛', '英语启蒙', '我', '为句子选择准确的人称代词。', 'choice'],
    ['question-builder', '问题拼装厂', '沟通表达', '?', '把词语按顺序拼成一个问题。', 'build'],
    ['read-and-find', '阅读找一找', '阅读理解', '⌕', '读完短句后点出对应的细节。', 'choice'],
    ['rhyming-pairs', '押韵小舞台', '英语启蒙', '♫', '配对结尾读音相近的单词。', 'match'],
    ['school-bag', '书包整理员', '生活观察', '▣', '找出上学会用到的物品。', 'collect'],
    ['sentence-builder', '句子搭建师', '英语启蒙', '↔', '把单词按正确顺序拼成句子。', 'build'],
    ['shape-shop', '形状商店', '视觉观察', '△', '观察轮廓，选出对应的形状。', 'choice'],
    ['sign-detective', '标志侦探', '生活观察', '⚑', '看懂常见标志和它们的含义。', 'choice'],
    ['silent-letter', '隐藏字母', '英语启蒙', '·', '发现单词中不发音的字母。', 'spell'],
    ['spell-animals', '动物拼写岛', '英语启蒙', '🐶', '按字母顺序拼出动物名字。', 'spell'],
    ['spell-food', '食物拼写摊', '英语启蒙', '🍞', '按字母顺序拼出食物名字。', 'spell'],
    ['spell-places', '地点拼写图', '英语启蒙', '⌂', '拼出教室、公园等地点。', 'spell'],
    ['spell-school', '校园拼写屋', '英语启蒙', '✎', '拼出文具和校园里的词。', 'spell'],
    ['story-steps', '故事排排看', '阅读理解', '▤', '把故事情节按发生顺序排好。', 'order'],
    ['suffix-studio', '后缀工作室', '英语启蒙', '∞', '给词根加上合适的后缀。', 'build'],
    ['syllable-count', '音节拍一拍', '英语启蒙', '∿', '数一数单词里有几个音节。', 'choice'],
    ['synonym-switch', '近义词切换', '英语启蒙', '≈', '找出意思相近的另一个词。', 'match'],
    ['tiny-riddles', '小小谜语局', '阅读理解', '❖', '读谜面，点出谜底。', 'choice'],
    ['true-or-false', '真假判断所', '逻辑分类', '✓', '判断一句话是真还是假。', 'choice'],
    ['verb-time', '动作时间机', '英语启蒙', '↻', '选择动作发生的时间。', 'choice'],
    ['weather-watch', '天气观察站', '生活观察', '☁', '看云朵和风向，点出天气。', 'choice'],
    ['who-said-it', '这句话谁说的', '阅读理解', '“', '根据线索找出说话的人。', 'match'],
    ['word-families', '词语大家庭', '英语启蒙', '⌘', '找到拥有相同词根的词。', 'collect']
  ];

  const choiceSets = [
    [['哪一个是水果？', '苹果', '桌子', '鞋子', '铅笔'], ['会飞的动物是？', '小鸟', '大象', '乌龟', '长颈鹿'], ['三角形有几条边？', '3', '2', '4', '5'], ['白天之后是？', '夜晚', '春天', '中午', '昨天'], ['下雨天需要？', '雨伞', '太阳镜', '泳衣', '扇子']],
    [['哪一个最轻？', '羽毛', '石头', '书包', '桌子'], ['哪一个可以吃？', '面包', '蜡笔', '纽扣', '尺子'], ['谁在医院工作？', '医生', '厨师', '司机', '画家'], ['哪一个是冷的？', '冰块', '火焰', '热汤', '阳光'], ['秋天常见的颜色是？', '金黄', '粉紫', '深蓝', '亮红']],
    [['“happy”的反义词是？', 'sad', 'fast', 'small', 'clean'], ['“big”的反义词是？', 'small', 'long', 'loud', 'warm'], ['“猫”用英文怎么说？', 'cat', 'cap', 'cut', 'car'], ['“谢谢”用英文怎么说？', 'thank you', 'hello', 'sorry', 'please'], ['数字 5 的英文是？', 'five', 'four', 'fine', 'fire']],
    [['一天有几小时？', '24', '12', '10', '60'], ['一周有几天？', '7', '5', '8', '12'], ['哪个月份在六月后面？', '七月', '五月', '八月', '一月'], ['太阳从哪里升起？', '东方', '西方', '南方', '北方'], ['一打有多少个？', '12', '10', '8', '20']],
    [['哪个词拼写正确？', 'school', 'scholl', 'shcool', 'scool'], ['哪个词表示“红色”？', 'red', 'read', 'ride', 'road'], ['哪一个是复数？', 'books', 'book', 'a book', 'one book'], ['句首通常用什么字母？', '大写', '小写', '数字', '符号'], ['“跑”的英文是？', 'run', 'rain', 'ring', 'ran']]
  ];
  const matchSets = [
    [['猫', '喵喵叫'], ['狗', '汪汪叫'], ['牛', '哞哞叫']],
    [['太阳', '白天'], ['月亮', '夜晚'], ['雨伞', '下雨']],
    [['医生', '医院'], ['老师', '学校'], ['厨师', '厨房']],
    [['大', '小'], ['快', '慢'], ['高', '矮']],
    [['书', '阅读'], ['画笔', '画画'], ['球鞋', '运动']]
  ];
  const orderSets = [
    ['第一步', '第二步', '第三步', '第四步'],
    ['春天', '夏天', '秋天', '冬天'],
    ['1', '2', '3', '4', '5'],
    ['早餐', '午餐', '下午茶', '晚餐'],
    ['起床', '刷牙', '吃饭', '出门']
  ];
  const spellWords = ['APPLE', 'TIGER', 'SCHOOL', 'FLOWER', 'ORANGE', 'PLANET', 'PENCIL', 'SUMMER', 'RABBIT', 'MARKET'];
  const buildSets = [
    ['我 喜欢 画画'], ['小鸟 在 天上 飞'], ['今天 天气 很 好'], ['我们 一起 玩吧'], ['书包 在 桌子上']
  ];
  const collectSets = [
    ['苹果', '香蕉', '铅笔', '西瓜', '尺子', '橙子'],
    ['猫', '狗', '椅子', '兔子', '狮子', '书本'],
    ['红色', '跑步', '蓝色', '开心', '绿色', '跳跃'],
    ['学校', '公园', '厨房', '大象', '医院', '商店'],
    ['圆形', '正方形', '三角形', '牛奶', '星星', '长方形']
  ];
  const memorySets = [
    [['太阳', '☀'], ['月亮', '☾'], ['星星', '★']],
    [['红色', '红'], ['蓝色', '蓝'], ['绿色', '绿']],
    [['猫', '🐱'], ['狗', '🐶'], ['兔子', '🐰']],
    [['一', '1'], ['二', '2'], ['三', '3']],
    [['苹果', '🍎'], ['面包', '🍞'], ['蛋糕', '🍰']]
  ];

  function makeLevels(index, type) {
    const levels = [];
    for (let level = 0; level < 5; level++) {
      const seed = (index + level) % 5;
      if (type === 'choice') {
        const row = choiceSets[index % choiceSets.length][level];
        levels.push({ type, prompt: row[0], answer: row[1], options: row.slice(1) });
      } else if (type === 'match') {
        levels.push({ type, prompt: '把两边有关联的内容配成一对。', pairs: matchSets[seed] });
      } else if (type === 'order') {
        levels.push({ type, prompt: '请按正确顺序依次点击。', items: orderSets[seed] });
      } else if (type === 'spell') {
        const answer = spellWords[(index + level) % spellWords.length];
        levels.push({ type, prompt: `按顺序点击字母，拼出：${answer.toLowerCase()}`, answer, visual: '⌨' });
      } else if (type === 'build') {
        levels.push({ type, prompt: '按正确顺序拼出完整句子。', answer: buildSets[seed][0] });
      } else if (type === 'collect') {
        const options = collectSets[seed];
        levels.push({ type, prompt: '把属于目标类别的内容全部点出来。', options, answers: options.filter((_, item) => item % 2 === 0) });
      } else {
        levels.push({ type: 'memory', prompt: '翻开卡片，找到所有相同的配对。', pairs: memorySets[seed] });
      }
    }
    return levels;
  }

  global.GAMES = catalog.map((entry, index) => {
    const [slug, title, category, icon, description, type] = entry;
    const colorIndex = index % colors.length;
    return { id: index + 1, slug, title, category, icon, description, type, color: colors[colorIndex], soft: soft[colorIndex], levels: makeLevels(index, type) };
  });
})(window);
