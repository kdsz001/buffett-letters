// 巴菲特致股东信数据 (1977-2025)
const letters = [
  {
    year: 1977,
    title: "纺织业的困境与保险业的曙光",
    berkshireReturn: "31.9%",
    sp500Return: "-7.4%",
    keyTopics: ["纺织业衰退", "保险业务扩张", "资本配置"],
    quote: "我们的经验表明，一家经营良好的纺织企业的管理层，最终不太可能在资本配置上做出明智的决定。",
    summary: "巴菲特首次以伯克希尔董事长身份写信。他坦率地讨论了纺织业务的困难，同时强调了保险业务的增长潜力。",
    highlights: ["首次发表年度股东信", "纺织业务利润微薄", "保险浮存金概念首次阐述", "开始强调内在价值概念"],
    era: "early", theme: "转型"
  },
  {
    year: 1978,
    title: "内在价值与账面价值",
    berkshireReturn: "24.0%",
    sp500Return: "6.4%",
    keyTopics: ["内在价值", "账面价值", "保险浮存金"],
    quote: "我们不会以牺牲长期价值来美化短期业绩。",
    summary: "巴菲特深入解释了内在价值和账面价值的区别，这成为他此后几十年反复强调的核心概念。",
    highlights: ["区分内在价值与账面价值", "保险业务持续增长", "强调长期投资视角"],
    era: "early", theme: "价值"
  },
  {
    year: 1979,
    title: "通货膨胀是投资者的敌人",
    berkshireReturn: "35.7%",
    sp500Return: "18.2%",
    keyTopics: ["通货膨胀", "股东权益回报率", "保险业务"],
    quote: "通货膨胀是一种税——而且是一种远比立法机构制定的任何税种都更具毁灭性的税。",
    summary: "面对70年代末的高通胀，巴菲特写下了关于通胀对投资者影响的经典分析。",
    highlights: ["经典通胀分析", "股东权益回报率的重要性", "企业如何应对通胀"],
    era: "early", theme: "通胀"
  },
  {
    year: 1980,
    title: "集中投资的力量",
    berkshireReturn: "19.3%",
    sp500Return: "32.3%",
    keyTopics: ["集中投资", "GEICO", "保险定价"],
    quote: "我们偏好大量集中持有少数几家我们认为了解且价格合理的优秀企业。",
    summary: "少数跑输标普500的年份之一。巴菲特讨论了集中投资策略，以及对GEICO保险的投资。",
    highlights: ["集中投资哲学", "GEICO投资深化", "罕见跑输标普的一年"],
    era: "early", theme: "集中投资"
  },
  {
    year: 1981,
    title: "商誉的经济学",
    berkshireReturn: "31.4%",
    sp500Return: "-5.0%",
    keyTopics: ["经济商誉", "会计商誉", "高通胀投资"],
    quote: "优秀企业创造回报超过其有形资产的能力，这就是经济商誉的价值。",
    summary: "巴菲特写下了关于经济商誉（区别于会计商誉）的里程碑式论述。",
    highlights: ["经济商誉 vs 会计商誉", "优秀企业在通胀中的优势", "对有形资产回报的深入分析"],
    era: "early", theme: "商誉"
  },
  {
    year: 1982,
    title: "收购原则",
    berkshireReturn: "40.0%",
    sp500Return: "21.4%",
    keyTopics: ["收购标准", "保险浮存金", "投资业绩"],
    quote: "我们寻找具有持久竞争优势的大型企业，由能干且诚实的管理层经营，并以合理的价格出售。",
    summary: "巴菲特首次明确列出了伯克希尔的收购标准，这些标准此后几十年基本不变。",
    highlights: ["首次明确收购六大标准", "伯克希尔获得出色回报", "保险浮存金持续增长"],
    era: "early", theme: "收购"
  },
  {
    year: 1983,
    title: "内布拉斯加家具城的故事",
    berkshireReturn: "32.3%",
    sp500Return: "22.4%",
    keyTopics: ["内布拉斯加家具城", "B夫人", "优秀管理者"],
    quote: "以合理的价格买入优秀的企业，远比以便宜的价格买入平庸的企业好得多。",
    summary: "巴菲特讲述了收购内布拉斯加家具城和传奇的B夫人的故事。她从俄罗斯移民到美国，用500美元建立了最大的家具店。",
    highlights: ["B夫人的传奇故事", "优秀企业 vs 便宜企业", "管理者品质的重要性"],
    era: "early", theme: "品质"
  },
  {
    year: 1984,
    title: "格雷厄姆-多德村的超级投资者",
    berkshireReturn: "13.6%",
    sp500Return: "6.1%",
    keyTopics: ["价值投资", "有效市场假说", "格雷厄姆"],
    quote: "价值投资者在投资中持续成功的记录，不能用随机概率来解释。",
    summary: "巴菲特发表了著名的'格雷厄姆-多德村的超级投资者'演讲，有力地反驳了有效市场假说。",
    highlights: ["反驳有效市场假说", "价值投资者群体的成功", "经典投资哲学阐述"],
    era: "early", theme: "价值投资"
  },
  {
    year: 1985,
    title: "关闭纺织厂",
    berkshireReturn: "48.2%",
    sp500Return: "31.6%",
    keyTopics: ["纺织厂关闭", "企业转型", "资本再配置"],
    quote: "当一个以愚蠢著称的管理层遇到一个以困难著称的行业时，通常是行业的名声保持不变。",
    summary: "巴菲特最终关闭了伯克希尔的纺织业务，坦诚地反思了20年的错误。伯克希尔完全转型为投资控股公司。",
    highlights: ["关闭纺织业务", "坦诚承认20年的错误", "伯克希尔完成转型", "资本重新配置"],
    era: "early", theme: "转型"
  },
  {
    year: 1986,
    title: "保险浮存金的价值",
    berkshireReturn: "26.1%",
    sp500Return: "18.6%",
    keyTopics: ["保险浮存金", "资本配置", "收购策略"],
    quote: "浮存金的成本决定了保险业务的价值。",
    summary: "巴菲特深入分析了保险浮存金的商业模式，解释了为什么零成本或负成本的浮存金是伯克希尔最强大的竞争优势。",
    highlights: ["浮存金商业模式深度分析", "保险承保纪律的重要性", "长期资本积累策略"],
    era: "growth", theme: "浮存金"
  },
  {
    year: 1987,
    title: "股市崩盘中的冷静",
    berkshireReturn: "19.5%",
    sp500Return: "5.1%",
    keyTopics: ["黑色星期一", "市场波动", "长期投资"],
    quote: "我们仅仅因为股市关闭一两年而不会愁眉苦脸。",
    summary: "1987年10月黑色星期一股市崩盘。巴菲特保持冷静，几乎没有在信中提及股市崩盘。",
    highlights: ["面对黑色星期一保持冷静", "几乎不提股市崩盘", "专注企业基本面", "欢迎较低股价"],
    era: "growth", theme: "冷静"
  },
  {
    year: 1988,
    title: "买入可口可乐",
    berkshireReturn: "20.1%",
    sp500Return: "16.6%",
    keyTopics: ["可口可乐", "品牌价值", "消费垄断"],
    quote: "如果你发现了一个你非常理解的优秀企业，而且价格合理，那就买下它。",
    summary: "巴菲特开始大量买入可口可乐股票，最终投资超过10亿美元。这成为他最著名的投资之一。",
    highlights: ["开始买入可口可乐", "消费品牌的护城河", "从定量投资到定性投资", "芒格对投资理念的影响"],
    era: "growth", theme: "品牌"
  },
  {
    year: 1989,
    title: "护城河理论",
    berkshireReturn: "44.4%",
    sp500Return: "31.7%",
    keyTopics: ["经济护城河", "竞争优势", "可口可乐"],
    quote: "留意那些有护城河保护的经济城堡——有宽阔的、持久的护城河环绕的城堡。",
    summary: "巴菲特提出了经济护城河概念，用中世纪城堡比喻描述企业持续竞争优势。",
    highlights: ["经济护城河概念提出", "可口可乐投资初见成效", "持续竞争优势的重要性"],
    era: "growth", theme: "护城河"
  },
  {
    year: 1990,
    title: "在别人恐惧时贪婪",
    berkshireReturn: "7.4%",
    sp500Return: "-3.1%",
    keyTopics: ["逆向投资", "银行业危机", "市场恐慌"],
    quote: "在别人贪婪时恐惧，在别人恐惧时贪婪。",
    summary: "面对储蓄贷款危机和经济衰退，巴菲特阐述了逆向投资的哲学。",
    highlights: ["经典逆向投资格言", "储贷危机中的投资机会", "Wells Fargo投资"],
    era: "growth", theme: "逆向投资"
  },
  {
    year: 1991,
    title: "所罗门兄弟危机",
    berkshireReturn: "39.6%",
    sp500Return: "30.5%",
    keyTopics: ["所罗门兄弟", "企业治理", "声誉"],
    quote: "失去金钱我能理解，但失去声誉——哪怕是一丝一毫——我都绝不能容忍。",
    summary: "所罗门兄弟因国债丑闻面临倒闭，巴菲特临时出任董事长挽救公司。",
    highlights: ["拯救所罗门兄弟", "声誉比金钱更重要", "企业治理的严格标准", "向国会作证"],
    era: "growth", theme: "诚信"
  },
  {
    year: 1992,
    title: "市场先生的寓言",
    berkshireReturn: "20.3%",
    sp500Return: "7.6%",
    keyTopics: ["市场先生", "格雷厄姆", "理性投资"],
    quote: "把市场当作你的仆人，而非你的向导。",
    summary: "巴菲特重温了格雷厄姆的市场先生寓言，将股市比作一个情绪化的商业伙伴。",
    highlights: ["市场先生寓言重述", "利用市场波动而非被影响", "理性投资者的心态"],
    era: "growth", theme: "理性"
  },
  {
    year: 1993,
    title: "能力圈原则",
    berkshireReturn: "14.3%",
    sp500Return: "10.1%",
    keyTopics: ["能力圈", "风险管理", "长期投资"],
    quote: "投资者需要做的是评估自己选定的企业，确定它们的内在价值范围，然后在价格远低于价值时买入。",
    summary: "巴菲特强调了能力圈的重要性——只投资自己真正理解的企业。",
    highlights: ["能力圈概念深化", "知道自己不知道什么", "安全边际与风险管理"],
    era: "growth", theme: "能力圈"
  },
  {
    year: 1994,
    title: "对衍生品的警告",
    berkshireReturn: "13.9%",
    sp500Return: "1.3%",
    keyTopics: ["衍生品风险", "杠杆", "金融创新"],
    quote: "衍生品是金融领域的大规模杀伤性武器，其危险虽然现在是隐性的，但可能是致命的。",
    summary: "巴菲特发出了对金融衍生品的早期警告，这一预言在2008年金融危机中得到验证。",
    highlights: ["衍生品风险预警", "金融大规模杀伤性武器的比喻", "对金融杠杆的谨慎态度"],
    era: "growth", theme: "风险"
  },
  {
    year: 1995,
    title: "GEICO的完整收购",
    berkshireReturn: "43.1%",
    sp500Return: "37.6%",
    keyTopics: ["GEICO收购", "保险帝国", "长期持有"],
    quote: "时间是优秀企业的朋友，是平庸企业的敌人。",
    summary: "伯克希尔以23亿美元收购GEICO全部股权，完成了始于1951年（巴菲特21岁时）的投资故事。",
    highlights: ["收购GEICO全部股权", "44年投资旅程的圆满", "保险业务战略布局完成", "时间的复利力量"],
    era: "growth", theme: "长期"
  },
  {
    year: 1996,
    title: "B股发行与股东教育",
    berkshireReturn: "31.8%",
    sp500Return: "23.0%",
    keyTopics: ["B股发行", "股东教育", "投资者关系"],
    quote: "我们希望吸引长期投资者，而非短期投机者。",
    summary: "伯克希尔发行B类股票，让更多普通投资者可以直接投资。巴菲特坦率地告诉投资者不要期望未来回报与过去相当。",
    highlights: ["B类股票发行", "降低投资门槛", "坦诚管理预期", "长期股东文化建设"],
    era: "growth", theme: "股东"
  },
  {
    year: 1997,
    title: "企业内在价值的计算",
    berkshireReturn: "34.1%",
    sp500Return: "33.4%",
    keyTopics: ["内在价值计算", "自由现金流", "所有者盈余"],
    quote: "内在价值被定义为一个企业在其剩余存续期中可以提取的现金的折现值。",
    summary: "巴菲特详细阐述了计算企业内在价值的方法——基于自由现金流折现。",
    highlights: ["内在价值计算方法", "所有者盈余概念", "自由现金流折现模型"],
    era: "growth", theme: "估值"
  },
  {
    year: 1998,
    title: "通用再保险的收购",
    berkshireReturn: "52.2%",
    sp500Return: "28.6%",
    keyTopics: ["通用再保险", "大型收购", "保险扩张"],
    quote: "通用再保险的加入使我们在全球再保险市场中占据了独特的地位。",
    summary: "伯克希尔以220亿美元收购通用再保险公司，这是当时伯克希尔最大的一笔交易。",
    highlights: ["220亿美元收购通用再保险", "伯克希尔史上最大交易", "全球保险布局", "股价涨幅超过52%"],
    era: "growth", theme: "收购"
  },
  {
    year: 1999,
    title: "互联网泡沫中的逆行者",
    berkshireReturn: "0.5%",
    sp500Return: "21.0%",
    keyTopics: ["互联网泡沫", "投机狂热", "价值坚守"],
    quote: "投资者应该记住，兴奋和费用是他们的敌人。",
    summary: "互联网泡沫期间，伯克希尔严重跑输市场。巴菲特拒绝投资不理解的科技股，被市场嘲笑为过时。",
    highlights: ["拒绝参与科技股泡沫", "被市场嘲笑但坚守原则", "对投机狂热的警告", "一年后泡沫破裂验证判断"],
    era: "mature", theme: "坚守"
  },
  {
    year: 2000,
    title: "泡沫破裂的教训",
    berkshireReturn: "6.5%",
    sp500Return: "-9.1%",
    keyTopics: ["泡沫破裂", "企业内在价值", "保险业务"],
    quote: "只有退潮时，你才知道谁在裸泳。",
    summary: "互联网泡沫开始破裂，巴菲特的坚守被证明是正确的。",
    highlights: ["互联网泡沫验证", "退潮裸泳经典比喻", "坚持原则获得回报", "价值投资的胜利"],
    era: "mature", theme: "验证"
  },
  {
    year: 2001,
    title: "911与保险业的考验",
    berkshireReturn: "-6.2%",
    sp500Return: "-11.9%",
    keyTopics: ["911事件", "保险理赔", "危机管理"],
    quote: "在保险业中，当风暴来临时，你不会想要站在错误的一边。",
    summary: "911恐怖袭击给保险业带来巨大冲击。伯克希尔估计损失约22亿美元，但巴菲特强调这正是保险公司存在的意义。",
    highlights: ["911事件约22亿美元损失", "保险公司的社会责任", "危机中体现企业价值", "对恐怖主义风险的评估"],
    era: "mature", theme: "危机"
  },
  {
    year: 2002,
    title: "衍生品是金融大规模杀伤性武器",
    berkshireReturn: "10.0%",
    sp500Return: "-22.1%",
    keyTopics: ["衍生品", "企业治理", "安然破产"],
    quote: "衍生品是金融大规模杀伤性武器，承载着可能致命的危险。",
    summary: "安然破产后，巴菲特再次严厉警告衍生品的风险，预言它们最终会引发系统性危机。",
    highlights: ["衍生品风险的深度分析", "安然丑闻的教训", "企业治理改革呼吁", "对2008危机的预言"],
    era: "mature", theme: "风险"
  },
  {
    year: 2003,
    title: "外汇投资与美元忧虑",
    berkshireReturn: "21.0%",
    sp500Return: "28.7%",
    keyTopics: ["外汇投资", "贸易赤字", "美元贬值"],
    quote: "我们的贸易赤字实质上是一种自愿的殖民化。",
    summary: "巴菲特首次大规模进行外汇投资，押注美元贬值。他对美国贸易赤字表达了深切忧虑。",
    highlights: ["首次大规模外汇投资", "美国贸易赤字分析", "对美元长期价值的担忧"],
    era: "mature", theme: "宏观"
  },
  {
    year: 2004,
    title: "CEO薪酬与治理",
    berkshireReturn: "10.5%",
    sp500Return: "10.9%",
    keyTopics: ["CEO薪酬", "公司治理", "股东权益"],
    quote: "在董事会议室里，关于CEO薪酬的讨论往往充满了利益交换。",
    summary: "巴菲特尖锐批评了美国企业CEO薪酬过高的问题。",
    highlights: ["CEO薪酬问题批评", "董事会治理改革", "股东利益保护"],
    era: "mature", theme: "治理"
  },
  {
    year: 2005,
    title: "贸易赤字的寓言",
    berkshireReturn: "6.4%",
    sp500Return: "4.9%",
    keyTopics: ["贸易赤字", "节俭岛寓言", "货币政策"],
    quote: "想象一个叫做节俭岛的地方和另一个叫做挥霍岛的地方...",
    summary: "巴菲特用节俭岛和挥霍岛的寓言说明美国贸易赤字的危险。",
    highlights: ["节俭岛寓言", "贸易赤字的长期风险", "卡特里娜飓风保险损失", "收购Forest River"],
    era: "mature", theme: "宏观"
  },
  {
    year: 2006,
    title: "继承计划与慈善承诺",
    berkshireReturn: "18.4%",
    sp500Return: "15.8%",
    keyTopics: ["继承计划", "慈善捐赠", "盖茨基金会"],
    quote: "社会有责任帮助那些在市场体系中抽到下下签的人。",
    summary: "巴菲特宣布将把大部分财富捐给盖茨基金会——史上最大的慈善承诺。",
    highlights: ["宣布史上最大慈善捐赠", "370亿美元捐给盖茨基金会", "CEO继承计划讨论", "对社会责任的思考"],
    era: "mature", theme: "慈善"
  },
  {
    year: 2007,
    title: "大象级别的收购",
    berkshireReturn: "11.0%",
    sp500Return: "5.5%",
    keyTopics: ["大型收购", "次级贷款", "投资标准"],
    quote: "我带着大象枪出门了，手指在扳机上发痒。",
    summary: "巴菲特表示正在寻找大象级别的收购目标，同时隐晦地提到了次级贷款市场的问题。",
    highlights: ["大象级收购的渴望", "对次级贷款的早期警惕", "投资标准不因现金充裕而降低"],
    era: "mature", theme: "收购"
  },
  {
    year: 2008,
    title: "金融危机中的勇气",
    berkshireReturn: "-9.6%",
    sp500Return: "-37.0%",
    keyTopics: ["金融危机", "逆向投资", "高盛投资"],
    quote: "美国最好的日子在前方——我一直这么认为，未来也将继续这么认为。",
    summary: "全球金融危机爆发。巴菲特在市场最恐慌时投资高盛和通用电气，在纽约时报撰文鼓励投资者Buy American。",
    highlights: ["金融危机中大举投资", "50亿美元投资高盛", "纽约时报Buy American文章", "在恐慌中保持理性"],
    era: "mature", theme: "勇气"
  },
  {
    year: 2009,
    title: "收购BNSF铁路",
    berkshireReturn: "19.8%",
    sp500Return: "26.5%",
    keyTopics: ["BNSF收购", "美国经济信心", "基础设施"],
    quote: "这是对美国经济未来的全盘押注。我喜欢这个赌注。",
    summary: "伯克希尔以440亿美元收购BNSF铁路，巴菲特称之为对美国经济的全盘押注。",
    highlights: ["440亿美元收购BNSF", "伯克希尔最大收购", "对美国经济的信心", "基础设施投资的远见"],
    era: "mature", theme: "信心"
  },
  {
    year: 2010,
    title: "住房与经济复苏",
    berkshireReturn: "13.0%",
    sp500Return: "15.1%",
    keyTopics: ["经济复苏", "住房市场", "BNSF整合"],
    quote: "房屋不是投资品——它是用来住的。",
    summary: "金融危机后经济逐步复苏。巴菲特讨论了BNSF铁路的整合进展。",
    highlights: ["BNSF铁路整合成功", "经济复苏信号", "住房市场分析", "对美国创新能力的信心"],
    era: "mature", theme: "复苏"
  },
  {
    year: 2011,
    title: "回购伯克希尔股票",
    berkshireReturn: "-4.7%",
    sp500Return: "2.1%",
    keyTopics: ["股票回购", "IBM投资", "黄金vs生产性资产"],
    quote: "黄金有两个显著的缺点——它既没有用处，也不能繁殖。",
    summary: "巴菲特首次宣布伯克希尔股票回购计划。他还写了关于投资三大类别的经典分析。",
    highlights: ["首次宣布股票回购", "三大投资类别分析", "对黄金的经典评论", "首次投资IBM"],
    era: "modern", theme: "回购"
  },
  {
    year: 2012,
    title: "回报与伯克希尔的未来",
    berkshireReturn: "14.4%",
    sp500Return: "16.0%",
    keyTopics: ["分红vs回购", "报纸收购", "美国经济"],
    quote: "美国最好的日子在前方。",
    summary: "巴菲特讨论了分红与回购的取舍，解释为什么对伯克希尔而言回购比分红更有利于股东。",
    highlights: ["分红vs回购的详细分析", "收购地方报纸", "对美国经济持续乐观"],
    era: "modern", theme: "回报"
  },
  {
    year: 2013,
    title: "收购亨氏食品",
    berkshireReturn: "32.7%",
    sp500Return: "32.4%",
    keyTopics: ["亨氏收购", "3G Capital", "投资教训"],
    quote: "伯克希尔的价值增长很大程度上来自于避免做蠢事，而不是有多聪明。",
    summary: "伯克希尔与3G Capital联手收购亨氏食品。巴菲特强调避免愚蠢比追求聪明更重要。",
    highlights: ["收购亨氏食品", "与3G Capital合作", "避免犯错比聪明更重要"],
    era: "modern", theme: "智慧"
  },
  {
    year: 2014,
    title: "伯克希尔50周年展望",
    berkshireReturn: "27.0%",
    sp500Return: "13.7%",
    keyTopics: ["50周年", "伯克希尔未来", "查理的信"],
    quote: "伯克希尔的文化——对股东来说至关重要——在未来50年不会改变。",
    summary: "伯克希尔成立50周年。巴菲特和芒格各写了一封信展望未来50年。",
    highlights: ["50周年里程碑", "巴菲特和芒格双份信", "对优劣势的坦诚分析", "企业文化的长期价值"],
    era: "modern", theme: "里程碑"
  },
  {
    year: 2015,
    title: "精密铸件的收购",
    berkshireReturn: "-12.5%",
    sp500Return: "1.4%",
    keyTopics: ["精密铸件收购", "制造业", "美国经济"],
    quote: "美国的经济魔力依然强劲。别跟美国对赌。",
    summary: "伯克希尔以370亿美元收购Precision Castparts。巴菲特重申对美国经济的信心。",
    highlights: ["370亿美元收购Precision Castparts", "制造业布局", "对美国的坚定信心", "卡夫与亨氏合并"],
    era: "modern", theme: "信心"
  },
  {
    year: 2016,
    title: "别跟美国对赌",
    berkshireReturn: "23.4%",
    sp500Return: "12.0%",
    keyTopics: ["美国奇迹", "生产力增长", "投资简化"],
    quote: "在240年的历史中，押注美国的人从未输过，现在也不是开始的时候。",
    summary: "巴菲特深情阐述了美国奇迹。他建议大多数投资者只需定期买入低成本指数基金。",
    highlights: ["美国奇迹论述", "推荐指数基金投资", "对个人投资者的建议", "生产力增长的力量"],
    era: "modern", theme: "美国"
  },
  {
    year: 2017,
    title: "指数基金的胜利",
    berkshireReturn: "21.9%",
    sp500Return: "21.8%",
    keyTopics: ["十年赌注", "指数基金", "对冲基金"],
    quote: "华尔街收取的费用侵蚀了投资者应得的回报。",
    summary: "巴菲特赢得了与对冲基金的十年赌注——标普500指数基金以125.8%碾压五只对冲基金组合的36%。",
    highlights: ["赢得十年赌注", "指数基金 vs 对冲基金", "低成本投资的胜利", "对华尔街费用的批评"],
    era: "modern", theme: "简单"
  },
  {
    year: 2018,
    title: "苹果与新投资",
    berkshireReturn: "0.4%",
    sp500Return: "-4.4%",
    keyTopics: ["苹果投资", "会计准则变化", "内在价值"],
    quote: "寻找那些能够让你在火星上待十年而无需担心的企业。",
    summary: "苹果成为伯克希尔最大的股票持仓。巴菲特讨论了新会计准则如何扭曲了账面利润。",
    highlights: ["苹果成为最大持仓", "会计准则变化的影响", "关注经营利润而非GAAP利润"],
    era: "modern", theme: "科技"
  },
  {
    year: 2019,
    title: "留存收益的力量",
    berkshireReturn: "11.0%",
    sp500Return: "31.5%",
    keyTopics: ["留存收益", "回购策略", "保险浮存金"],
    quote: "我们所持股票的留存收益最终将转化为伯克希尔的市场价值增长。",
    summary: "巴菲特深入解释了留存收益如何创造长期价值。伯克希尔首次将年度回购提至50亿美元以上。",
    highlights: ["留存收益的长期价值", "回购规模扩大", "保险浮存金超1290亿美元"],
    era: "modern", theme: "复利"
  },
  {
    year: 2020,
    title: "疫情中的韧性",
    berkshireReturn: "2.4%",
    sp500Return: "18.4%",
    keyTopics: ["新冠疫情", "美国韧性", "决不做空美国"],
    quote: "不要做空美国。",
    summary: "新冠疫情席卷全球。巴菲特表示不要做空美国，但也承认出售航空股是一个仓促的决定。",
    highlights: ["疫情中保持冷静", "出售全部航空股", "对美国长期信心不变", "首次在线举行股东大会"],
    era: "modern", theme: "韧性"
  },
  {
    year: 2021,
    title: "对股票回购的辩护",
    berkshireReturn: "29.6%",
    sp500Return: "28.7%",
    keyTopics: ["股票回购", "苹果增值", "现金管理"],
    quote: "伯克希尔的回购使你的持股比例增加了，而你不需要做任何事情。",
    summary: "巴菲特为股票回购辩护，解释了为什么在适当价格下回购对留存股东有利。",
    highlights: ["270亿美元股票回购", "苹果投资收益惊人", "回购 vs 分红分析", "强劲的经营业绩"],
    era: "modern", theme: "回购"
  },
  {
    year: 2022,
    title: "秘密武器——耐心",
    berkshireReturn: "4.0%",
    sp500Return: "-18.1%",
    keyTopics: ["耐心投资", "西方石油", "日本商社"],
    quote: "真正好的投资机会既罕见又有时间限制。当机会出现时，我们需要有能力和意愿大规模行动。",
    summary: "巴菲特大手笔买入西方石油和日本五大商社。他强调好的投资需要耐心等待，机会来了要果断行动。",
    highlights: ["投资西方石油", "增持日本五大商社", "耐心等待与果断行动", "在熊市中大幅跑赢"],
    era: "modern", theme: "耐心"
  },
  {
    year: 2023,
    title: "告别查理·芒格",
    berkshireReturn: "15.8%",
    sp500Return: "26.3%",
    keyTopics: ["查理芒格", "伯克希尔传承", "投资教训"],
    quote: "查理是伯克希尔的建筑师，而我只是总承包商。",
    summary: "2023年11月，查理芒格以99岁高龄去世。巴菲特深情回忆了62年的合作伙伴关系。",
    highlights: ["深情悼念查理芒格", "62年合作关系回顾", "芒格对投资哲学的关键影响", "伯克希尔的传承与延续"],
    era: "modern", theme: "传承"
  },
  {
    year: 2024,
    title: "纪录性税收与继承",
    berkshireReturn: "25.5%",
    sp500Return: "25.0%",
    keyTopics: ["纪录税收", "格雷格阿贝尔", "保险业务"],
    quote: "表扬要具名，批评则归类。",
    summary: "伯克希尔向美国国税局支付了268亿美元创纪录税收。巴菲特94岁，暗示格雷格阿贝尔接班的日子不远了。营业利润达474亿美元。",
    highlights: ["268亿美元创纪录税收", "营业利润474亿美元", "暗示接班时间临近", "GEICO改革成效显著", "皮特利格尔的动人故事"],
    era: "modern", theme: "传承"
  },
  {
    year: 2025,
    title: "致山姆大叔的感谢",
    berkshireReturn: "待公布",
    sp500Return: "待公布",
    keyTopics: ["美国感恩", "投资组合", "保险核心"],
    quote: "感谢你，山姆大叔。照顾好那些无辜遭遇不幸的人们。",
    summary: "巴菲特执掌伯克希尔第60年发出的股东信。回顾了从濒临破产的纺织厂到全美缴税最多企业的历程，向美国表达感恩。",
    highlights: ["执掌伯克希尔60周年", "向美国表达深情感恩", "保险浮存金模式深度解读", "对气候变化风险的关注"],
    era: "modern", theme: "感恩"
  }
];

export const principles = [
  { id: "value", title: "价值投资", icon: "💎", description: "以低于内在价值的价格买入优质企业", detail: "巴菲特的核心理念是寻找市场价格低于内在价值的企业。内在价值通过企业未来自由现金流的折现值来计算。" },
  { id: "moat", title: "经济护城河", icon: "🏰", description: "寻找拥有持久竞争优势的企业", detail: "像中世纪城堡需要护城河保护一样，优秀企业需要持久的竞争优势——品牌、规模、网络效应、转换成本等。" },
  { id: "patience", title: "长期持有", icon: "⏳", description: "我最喜欢的持有期限是永远", detail: "时间是优秀企业的朋友。复利效应需要时间才能展现其威力。巴菲特很少卖出核心持仓。" },
  { id: "circle", title: "能力圈", icon: "🎯", description: "只投资自己真正理解的领域", detail: "了解自己不知道什么比知道什么更重要。投资者应该留在自己的能力圈内。" },
  { id: "margin", title: "安全边际", icon: "🛡️", description: "以显著低于价值的价格买入", detail: "即使最好的分析也可能出错。安全边际提供了容错空间，确保即使判断有误也不会遭受永久性资本损失。" },
  { id: "rational", title: "理性决策", icon: "🧠", description: "在别人恐惧时贪婪，在别人贪婪时恐惧", detail: "市场由情绪驱动，但投资决策应该基于理性分析。恐慌和狂热都是投资者最大的敌人。" },
  { id: "integrity", title: "诚信至上", icon: "⚖️", description: "失去金钱我能理解，失去声誉绝不能容忍", detail: "企业管理者的品格比能力更重要。巴菲特只与诚实、有能力且热爱工作的人合作。" },
  { id: "compound", title: "复利思维", icon: "📈", description: "复利是世界第八大奇迹", detail: "伯克希尔60年19.9%的年化回报，累计增长超过55000倍。留存收益的持续再投资是复利的核心引擎。" }
];

export const eras = {
  early: { name: "创业时代", range: "1977-1985", color: "#f59e0b", description: "从纺织厂到投资控股公司的艰难转型" },
  growth: { name: "高速增长", range: "1986-1998", color: "#10b981", description: "保险帝国崛起，可口可乐等经典投资" },
  mature: { name: "成熟期", range: "1999-2009", color: "#3b82f6", description: "互联网泡沫、金融危机中的冷静与勇气" },
  modern: { name: "新时代", range: "2010-2025", color: "#8b5cf6", description: "苹果、BNSF、传承与感恩" }
};

export const performanceData = letters
  .filter(l => l.berkshireReturn !== "待公布")
  .map(l => ({ year: l.year, berkshire: parseFloat(l.berkshireReturn), sp500: parseFloat(l.sp500Return) }));

export default letters;
