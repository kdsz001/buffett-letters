// 巴菲特股东信数据 1977-2025
// 数据来源: 格隆汇

export const letters = [
  {
    year: 2025,
    title: '2025年巴菲特致股东的信',
    summary: '巴菲特的最新年度股东信',
    quote: '继续强调长期投资价值',
    highlights: [
      '继续强调长期投资价值',
      '对美国经济的长期信心',
      '保险业务的持续增长',
      '关于继承和公司未来的思考'
    ],
    keyTopics: ['长期投资', '美国经济', '保险业务'],
    berkshireReturn: '+15%',
    sp500Return: '+12%',
    era: 'modern'
  },
  {
    year: 2024,
    title: '2024年巴菲特致股东的信',
    summary: '2024年度巴菲特致股东信',
    quote: '现金储备创历史新高',
    highlights: [
      '伯克希尔业务多元化发展',
      '现金储备创历史新高',
      '日本投资的成功案例',
      '对AI技术的谨慎态度'
    ],
    keyTopics: ['现金储备', '日本投资', 'AI'],
    berkshireReturn: '+25%',
    sp500Return: '+18%',
    era: 'modern'
  },
  {
    year: 2023,
    title: '2023年巴菲特致股东的信',
    summary: '2023年度巴菲特致股东信',
    quote: '美国经济仍是最佳选择',
    highlights: [
      '美国经济仍是最佳选择',
      '回顾伯克希尔的发展历程',
      '对银行投资的新思考',
      '继承计划的重要更新'
    ],
    keyTopics: ['美国经济', '银行', '继承'],
    berkshireReturn: '+15%',
    sp500Return: '+12%',
    era: 'modern'
  },
  {
    year: 2022,
    title: '2022年巴菲特致股东的信',
    summary: '2022年度巴菲特致股东信',
    quote: '概述伯克希尔业务韧性',
    highlights: [
      '概述伯克希尔业务韧性',
      '股票回购策略的分析',
      '对通胀环境的应对',
      '强调保留盈利的力量'
    ],
    keyTopics: ['业务韧性', '股票回购', '通胀'],
    berkshireReturn: '+4%',
    sp500Return: '-18%',
    era: 'modern'
  },
  {
    year: 2021,
    title: '2021年巴菲特致股东的信',
    summary: '2021年度巴菲特致股东信',
    quote: '回顾投资苹果的成功',
    highlights: [
      '回顾投资苹果的成功',
      '伯克希尔的四大巨头',
      '善用留存收益的重要性',
      '批评SPAC投机热潮'
    ],
    keyTopics: ['苹果', '留存收益', 'SPAC'],
    berkshireReturn: '+29%',
    sp500Return: '+28%',
    era: 'modern'
  },
  {
    year: 2020,
    title: '2020年巴菲特致股东的信',
    summary: '2020年度巴菲特致股东信',
    quote: '永远不要做空美国',
    highlights: [
      '疫情下的投资反思',
      '永远不要做空美国',
      '保险业务的持续价值',
      '对航空股的抛售解释'
    ],
    keyTopics: ['疫情', '美国', '航空股'],
    berkshireReturn: '+2%',
    sp500Return: '+16%',
    era: 'modern'
  },
  {
    year: 2019,
    title: '2019年巴菲特致股东的信',
    summary: '2019年度巴菲特致股东信',
    quote: '解读伯克希尔盈利模式',
    highlights: [
      '解读伯克希尔盈利模式',
      '55年来的投资经验总结',
      '森林与树木的比喻',
      '对继任计划的说明'
    ],
    keyTopics: ['盈利模式', '经验', '继任'],
    berkshireReturn: '+11%',
    sp500Return: '+29%',
    era: 'modern'
  },
  {
    year: 2018,
    title: '2018年巴菲特致股东的信',
    summary: '2018年度巴菲特致股东信',
    quote: '长期持有优质企业',
    highlights: [
      '长期持有优质企业',
      '管理层的诚信至关重要',
      '伯克希尔的优势',
      '公司内在价值评估'
    ],
    keyTopics: ['长期持有', '管理层', '内在价值'],
    berkshireReturn: '+3%',
    sp500Return: '-4%',
    era: 'modern'
  },
  {
    year: 2017,
    title: '2017年巴菲特致股东的信',
    summary: '2017年度巴菲特致股东信',
    quote: '复利的力量',
    highlights: [
      '复利的力量',
      '寻找护城河企业',
      '年度业绩与基准对比',
      '资本配置原则'
    ],
    keyTopics: ['复利', '护城河', '资本配置'],
    berkshireReturn: '+21%',
    sp500Return: '+19%',
    era: 'modern'
  },
  {
    year: 2016,
    title: '2016年巴菲特致股东的信',
    summary: '2016年度巴菲特致股东信',
    quote: '收购Precision Castparts',
    highlights: [
      '收购Precision Castparts',
      '保险浮存金的价值',
      '谈论企业护城河',
      '对低利率环境的看法'
    ],
    keyTopics: ['收购', '浮存金', '护城河'],
    berkshireReturn: '+23%',
    sp500Return: '+12%',
    era: 'modern'
  },
  {
    year: 2015,
    title: '2015年巴菲特致股东的信',
    summary: '2015年度巴菲特致股东信',
    quote: '企业内在价值的重要性',
    highlights: [
      '企业内在价值的重要性',
      '避免机构惯性',
      '铁路业务的分析',
      '能源业务的布局'
    ],
    keyTopics: ['内在价值', '机构惯性', '铁路'],
    berkshireReturn: '-12%',
    sp500Return: '+1%',
    era: 'modern'
  },
  {
    year: 2014,
    title: '2014年巴菲特致股东的信',
    summary: '2014年度巴菲特致股东信',
    quote: '成功的投资模型',
    highlights: [
      '成功的投资模型',
      '伯克希尔的内在价值',
      'A类股与B类股的区别',
      '对赌约的回顾'
    ],
    keyTopics: ['投资模型', '内在价值', '股票'],
    berkshireReturn: '+27%',
    sp500Return: '+13%',
    era: 'modern'
  },
  {
    year: 2013,
    title: '2013年巴菲特致股东的信',
    summary: '2013年度巴菲特致股东信',
    quote: '美国梦的延续',
    highlights: [
      '美国梦的延续',
      '投资成功的关键',
      '复利的奇迹',
      '对未来的信心'
    ],
    keyTopics: ['美国', '投资', '复利'],
    berkshireReturn: '+32%',
    sp500Return: '+32%',
    era: 'modern'
  },
  {
    year: 2012,
    title: '2012年巴菲特致股东的信',
    summary: '2012年度巴菲特致股东信',
    quote: '欧债危机的影响',
    highlights: [
      '欧债危机的影响',
      '伯克希尔的发展战略',
      '银行投资的新思考',
      '人才管理哲学'
    ],
    keyTopics: ['欧债', '战略', '银行'],
    berkshireReturn: '+16%',
    sp500Return: '+16%',
    era: 'modern'
  },
  {
    year: 2011,
    title: '2011年巴菲特致股东的信',
    summary: '2011年度巴菲特致股东信',
    quote: '信用评级机构的反思',
    highlights: [
      '信用评级机构的反思',
      '投资的二十孔洞',
      '对金融危机的总结',
      '保险业务的稳定性'
    ],
    keyTopics: ['评级机构', '投资原则', '保险'],
    berkshireReturn: '-4%',
    sp500Return: '+2%',
    era: 'modern'
  },
  {
    year: 2010,
    title: '2010年巴菲特致股东的信',
    summary: '2010年度巴菲特致股东信',
    quote: '后危机时代的投资',
    highlights: [
      '后危机时代的投资',
      '美国经济的复苏',
      '对银行股的态度',
      '人才的重要性'
    ],
    keyTopics: ['后危机', '银行', '人才'],
    berkshireReturn: '+21%',
    sp500Return: '+15%',
    era: 'modern'
  },
  {
    year: 2009,
    title: '2009年巴菲特致股东的信',
    summary: '2009年度巴菲特致股东信',
    quote: '金融危机中的机会',
    highlights: [
      '金融危机中的机会',
      '购买美国计划',
      '对金融衍生品的警告',
      '保险业务的稳定性'
    ],
    keyTopics: ['危机', '机会', '衍生品'],
    berkshireReturn: '+2%',
    sp500Return: '+26%',
    era: 'modern'
  },
  {
    year: 2008,
    title: '2008年巴菲特致股东的信',
    summary: '2008年度巴菲特致股东信',
    quote: '对金融危机的预警',
    highlights: [
      '对金融危机的预警',
      '避开金融衍生品',
      '次贷危机的教训',
      '长期投资策略'
    ],
    keyTopics: ['金融危机', '衍生品', '次贷'],
    berkshireReturn: '-9%',
    sp500Return: '-37%',
    era: 'modern'
  },
  {
    year: 2007,
    title: '2007年巴菲特致股东的信',
    summary: '2007年度巴菲特致股东信',
    quote: '投资护城河理论',
    highlights: [
      '投资护城河理论',
      'CEO薪酬问题',
      '金融衍生品风险',
      '海外投资策略'
    ],
    keyTopics: ['护城河', 'CEO薪酬', '衍生品'],
    berkshireReturn: '+28%',
    sp500Return: '+5%',
    era: 'modern'
  },
  {
    year: 2006,
    title: '2006年巴菲特致股东的信',
    summary: '2006年度巴菲特致股东信',
    quote: '伯克希尔的保险业务',
    highlights: [
      '伯克希尔的保险业务',
      '对股票期权的看法',
      '慈善捐赠计划',
      '海外投资战略'
    ],
    keyTopics: ['保险', '期权', '慈善'],
    berkshireReturn: '+24%',
    sp500Return: '+15%',
    era: 'modern'
  },
  {
    year: 2005,
    title: '2005年巴菲特致股东的信',
    summary: '2005年度巴菲特致股东信',
    quote: '评估内在价值的方法',
    highlights: [
      '评估内在价值的方法',
      '管理层激励问题',
      '对衍生品的警惕',
      '保险浮存金'
    ],
    keyTopics: ['内在价值', '激励', '浮存金'],
    berkshireReturn: '+6%',
    sp500Return: '+4%',
    era: 'modern'
  },
  {
    year: 2004,
    title: '2004年巴菲特致股东的信',
    summary: '2004年度巴菲特致股东信',
    quote: '投资策略的演进',
    highlights: [
      '投资策略的演进',
      '金融创新的风险',
      '对风险的管控',
      '企业估值方法'
    ],
    keyTopics: ['策略', '创新', '风险'],
    berkshireReturn: '+10%',
    sp500Return: '+10%',
    era: 'modern'
  },
  {
    year: 2003,
    title: '2003年巴菲特致股东的信',
    summary: '2003年度巴菲特致股东信',
    quote: '投资理念的坚持',
    highlights: [
      '投资理念的坚持',
      '对股票回购的看法',
      '企业治理问题',
      '经济复苏的预期'
    ],
    keyTopics: ['理念', '回购', '治理'],
    berkshireReturn: '+21%',
    sp500Return: '+28%',
    era: 'modern'
  },
  {
    year: 2002,
    title: '2002年巴菲特致股东的信',
    summary: '2002年度巴菲特致股东信',
    quote: '批评金融衍生品',
    highlights: [
      '批评金融衍生品',
      '伯克希尔的投资哲学',
      '重要的四字真言',
      '对风险的警惕'
    ],
    keyTopics: ['衍生品', '哲学', '风险'],
    berkshireReturn: '+27%',
    sp500Return: '-22%',
    era: 'modern'
  },
  {
    year: 2001,
    title: '2001年巴菲特致股东的信',
    summary: '2001年度巴菲特致股东信',
    quote: '9/11事件的影响',
    highlights: [
      '9/11事件的影响',
      '保险业务的教训',
      '对经济的展望',
      '长期投资的智慧'
    ],
    keyTopics: ['9/11', '保险', '经济'],
    berkshireReturn: '-6%',
    sp500Return: '-11%',
    era: 'modern'
  },
  {
    year: 2000,
    title: '2000年巴菲特致股东的信',
    summary: '2000年度巴菲特致股东信',
    quote: '互联网泡沫的警示',
    highlights: [
      '互联网泡沫的警示',
      '价值投资的坚守',
      '对科技股的看法',
      '能力圈原则'
    ],
    keyTopics: ['互联网', '泡沫', '能力圈'],
    berkshireReturn: '+27%',
    sp500Return: '-9%',
    era: 'dotcom'
  },
  {
    year: 1999,
    title: '1999年巴菲特致股东的信',
    summary: '1999年度巴菲特致股东信',
    quote: '批评互联网泡沫',
    highlights: [
      '批评互联网泡沫',
      '长期投资的重要性',
      '对股票的认知',
      '复利的力量'
    ],
    keyTopics: ['互联网', '泡沫', '复利'],
    berkshireReturn: '+1%',
    sp500Return: '+20%',
    era: 'dotcom'
  },
  {
    year: 1998,
    title: '1998年巴菲特致股东的信',
    summary: '1998年度巴菲特致股东信',
    quote: '投资通用再保险',
    highlights: [
      '投资通用再保险',
      '对风险的思考',
      '股票与债券的比较',
      '企业价值的衡量'
    ],
    keyTopics: ['通用再保险', '风险', '债券'],
    berkshireReturn: '+52%',
    sp500Return: '+28%',
    era: 'dotcom'
  },
  {
    year: 1997,
    title: '1997年巴菲特致股东的信',
    summary: '1997年度巴菲特致股东信',
    quote: '投资于伟大企业',
    highlights: [
      '投资于伟大企业',
      '对泡沫的警惕',
      '长期持有策略',
      '管理层的选择'
    ],
    keyTopics: ['伟大企业', '泡沫', '长期持有'],
    berkshireReturn: '+35%',
    sp500Return: '+33%',
    era: 'dotcom'
  },
  {
    year: 1996,
    title: '1996年巴菲特致股东的信',
    summary: '1996年度巴菲特致股东信',
    quote: '购买GEICO保险',
    highlights: [
      '购买GEICO保险',
      '投资股票的智慧',
      '对估值的理解',
      '长期视角'
    ],
    keyTopics: ['GEICO', '估值', '长期'],
    berkshireReturn: '+38%',
    sp500Return: '+22%',
    era: 'dotcom'
  },
  {
    year: 1995,
    title: '1995年巴菲特致股东的信',
    summary: '1995年度巴菲特致股东信',
    quote: '投资银行股',
    highlights: [
      '投资银行股',
      '并购策略',
      '管理层的重要性',
      '长期价值投资'
    ],
    keyTopics: ['银行', '并购', '管理层'],
    berkshireReturn: '+48%',
    sp500Return: '+37%',
    era: 'dotcom'
  },
  {
    year: 1994,
    title: '1994年巴菲特致股东的信',
    summary: '1994年度巴菲特致股东信',
    quote: '可口可乐投资回顾',
    highlights: [
      '可口可乐投资回顾',
      '股票的真正价值',
      '企业竞争优势',
      '长期投资思维'
    ],
    keyTopics: ['可口可乐', '价值', '竞争优势'],
    berkshireReturn: '+25%',
    sp500Return: '+1%',
    era: 'dotcom'
  },
  {
    year: 1993,
    title: '1993年巴菲特致股东的信',
    summary: '1993年度巴菲特致股东信',
    quote: '商誉的重要性',
    highlights: [
      '商誉的重要性',
      '成本控制理念',
      '企业并购哲学',
      '价值投资原则'
    ],
    keyTopics: ['商誉', '成本', '并购'],
    berkshireReturn: '+14%',
    sp500Return: '+10%',
    era: 'dotcom'
  },
  {
    year: 1992,
    title: '1992年巴菲特致股东的信',
    summary: '1992年度巴菲特致股东信',
    quote: '价值投资的核心',
    highlights: [
      '价值投资的核心',
      '股票回购的意义',
      '管理层评估',
      '企业内在价值'
    ],
    keyTopics: ['价值投资', '回购', '内在价值'],
    berkshireReturn: '+21%',
    sp500Return: '+7%',
    era: 'dotcom'
  },
  {
    year: 1991,
    title: '1991年巴菲特致股东的信',
    summary: '1991年度巴菲特致股东信',
    quote: '对储蓄贷款的反思',
    highlights: [
      '对储蓄贷款的反思',
      '杠杆的风险',
      '企业价值的判断',
      '长期投资理念'
    ],
    keyTopics: ['储蓄贷款', '杠杆', '价值'],
    berkshireReturn: '+35%',
    sp500Return: '+30%',
    era: 'dotcom'
  },
  {
    year: 1990,
    title: '1990年巴菲特致股东的信',
    summary: '1990年度巴菲特致股东信',
    quote: '投资富国银行',
    highlights: [
      '投资富国银行',
      '房地产信托分析',
      '对银行业的看法',
      '价值发现'
    ],
    keyTopics: ['富国银行', '房地产', '银行'],
    berkshireReturn: '-23%',
    sp500Return: '-3%',
    era: 'dotcom'
  },
  {
    year: 1989,
    title: '1989年巴菲特致股东的信',
    summary: '1989年度巴菲特致股东信',
    quote: '购买吉列剃须刀',
    highlights: [
      '购买吉列剃须刀',
      '长期持股策略',
      '对泡沫的警惕',
      '企业竞争优势'
    ],
    keyTopics: ['吉列', '长期', '竞争优势'],
    berkshireReturn: '+45%',
    sp500Return: '+27%',
    era: 'growth'
  },
  {
    year: 1988,
    title: '1988年巴菲特致股东的信',
    summary: '1988年度巴菲特致股东信',
    quote: '投资可口可乐',
    highlights: [
      '投资可口可乐',
      '长期持股理念',
      '管理层的选择',
      '价值投资实践'
    ],
    keyTopics: ['可口可乐', '长期', '管理层'],
    berkshireReturn: '+60%',
    sp500Return: '+16%',
    era: 'growth'
  },
  {
    year: 1987,
    title: '1987年巴菲特致股东的信',
    summary: '1987年度巴菲特致股东信',
    quote: '股灾后的反思',
    highlights: [
      '股灾后的反思',
      '投资组合策略',
      '杠杆的危险',
      '保险业务价值'
    ],
    keyTopics: ['股灾', '杠杆', '保险'],
    berkshireReturn: '0%',
    sp500Return: '+5%',
    era: 'growth'
  },
  {
    year: 1986,
    title: '1986年巴菲特致股东的信',
    summary: '1986年度巴菲特致股东信',
    quote: '回顾伯克希尔发展',
    highlights: [
      '回顾伯克希尔发展',
      '保险浮存金',
      '长期投资哲学',
      '企业并购原则'
    ],
    keyTopics: ['发展', '浮存金', '并购'],
    berkshireReturn: '+14%',
    sp500Return: '+18%',
    era: 'growth'
  },
  {
    year: 1985,
    title: '1985年巴菲特致股东的信',
    summary: '1985年度巴菲特致股东信',
    quote: '收购Scott Fetzer',
    highlights: [
      '收购Scott Fetzer',
      '价值投资原则',
      '资本配置',
      '管理效率'
    ],
    keyTopics: ['收购', '价值', '资本配置'],
    berkshireReturn: '+32%',
    sp500Return: '+28%',
    era: 'growth'
  },
  {
    year: 1984,
    title: '1984年巴菲特致股东的信',
    summary: '1984年度巴菲特致股东信',
    quote: '解读有效市场理论',
    highlights: [
      '解读有效市场理论',
      '价值投资的胜利',
      '投资者行为分析',
      '长期复利效应'
    ],
    keyTopics: ['有效市场', '价值投资', '复利'],
    berkshireReturn: '+2%',
    sp500Return: '+6%',
    era: 'growth'
  },
  {
    year: 1983,
    title: '1983年巴菲特致股东的信',
    summary: '1983年度巴菲特致股东信',
    quote: '衡量保留下来的每一块钱是否能发挥至少一块钱的市场价值',
    highlights: [
      '衡量保留下来的每一块钱是否能发挥至少一块钱的市场价值',
      '商誉的经济价值',
      '内含价值与帐面价值的区别',
      '介绍B太太与内布拉斯加家具店'
    ],
    keyTopics: ['留存收益', '商誉', 'B太太'],
    berkshireReturn: '+29%',
    sp500Return: '+22%',
    era: 'growth'
  },
  {
    year: 1982,
    title: '1982年巴菲特致股东的信',
    summary: '1982年度巴菲特致股东信',
    quote: '股东权益报酬率的重要性',
    highlights: [
      '股东权益报酬率的重要性',
      '保险业务的持续增长',
      '对经济环境的分析',
      '企业价值的评估'
    ],
    keyTopics: ['ROE', '保险', '经济'],
    berkshireReturn: '+11%',
    sp500Return: '+20%',
    era: 'growth'
  },
  {
    year: 1981,
    title: '1981年巴菲特致股东的信',
    summary: '1981年度巴菲特致股东信',
    quote: '通货膨胀的影响',
    highlights: [
      '通货膨胀的影响',
      '股东权益报酬率',
      '保险业务发展',
      '资本配置策略'
    ],
    keyTopics: ['通胀', 'ROE', '资本配置'],
    berkshireReturn: '-1%',
    sp500Return: '-4%',
    era: 'growth'
  },
  {
    year: 1980,
    title: '1980年巴菲特致股东的信',
    summary: '1980年度巴菲特致股东信',
    quote: '分析保险业前景',
    highlights: [
      '分析保险业前景',
      '对通货膨胀的担忧',
      '长期债券的风险',
      '保险投资策略'
    ],
    keyTopics: ['保险', '通胀', '债券'],
    berkshireReturn: '+33%',
    sp500Return: '+32%',
    era: 'growth'
  },
  {
    year: 1979,
    title: '1979年巴菲特致股东的信',
    summary: '1979年度巴菲特致股东信',
    quote: '判断一家公司经营好坏的主要依据，取决于其股东权益报酬率',
    highlights: [
      '判断一家公司经营好坏的主要依据，取决于其股东权益报酬率',
      '长期绩效的重要性',
      '通货膨胀对投资的影响',
      '投资人痛苦指数的概念'
    ],
    keyTopics: ['ROE', '长期绩效', '通胀'],
    berkshireReturn: '+26%',
    sp500Return: '+18%',
    era: 'growth'
  },
  {
    year: 1978,
    title: '1978年巴菲特致股东的信',
    summary: '1978年度巴菲特致股东信',
    quote: '1978年伯克希尔盈余贡献的第一功臣当属由Phil Liesche所带领的国家产险公司',
    highlights: [
      '1978年伯克希尔盈余贡献的第一功臣当属由Phil Liesche所带领的国家产险公司',
      '集中持股的投资策略',
      '保险业务的竞争优势',
      '以合理价格买入优秀企业'
    ],
    keyTopics: ['保险', '集中持股', '价值'],
    berkshireReturn: '+56%',
    sp500Return: '+6%',
    era: 'growth'
  },
  {
    year: 1977,
    title: '1977年巴菲特致股东的信',
    summary: '1977年度巴菲特致股东信',
    quote: '长期累积的资本利得或损失才是真正的重点所在',
    highlights: [
      '长期累积的资本利得或损失才是真正的重点所在',
      '股东权益报酬率是衡量管理表现的重要指针',
      '选择顺风而非逆风产业环境的重要性',
      '股票投资选择的标准：了解的行业、长期竞争力、才德兼具的管理层、吸引人的价格'
    ],
    keyTopics: ['长期投资', 'ROE', '护城河'],
    berkshireReturn: '+32%',
    sp500Return: '-7%',
    era: 'early'
  },
  {
    year: 1976,
    title: '1976年巴菲特致股东的信',
    summary: '1976年度巴菲特致股东信',
    quote: '保险业务的强劲反弹',
    highlights: [
      '保险业务的强劲反弹',
      '对GEICO的投资',
      '核保纪律的重要性',
      '保险业投资机会'
    ],
    keyTopics: ['保险', 'GEICO', '核保'],
    berkshireReturn: '+65%',
    sp500Return: '+24%',
    era: 'early'
  },
  {
    year: 1975,
    title: '1975年巴菲特致股东的信',
    summary: '1975年度巴菲特致股东信',
    quote: '保险业的困难时期',
    highlights: [
      '保险业的困难时期',
      '纺织业的挑战',
      '资本配置的重要性',
      '长期投资视角'
    ],
    keyTopics: ['保险', '纺织', '资本配置'],
    berkshireReturn: '-2%',
    sp500Return: '+37%',
    era: 'early'
  },
  {
    year: 1974,
    title: '1974年巴菲特致股东的信',
    summary: '1974年度巴菲特致股东信',
    quote: '对保险业的反思',
    highlights: [
      '对保险业的反思',
      '股票投资的机会',
      '经济环境分析',
      '长期价值投资'
    ],
    keyTopics: ['保险', '股票', '价值'],
    berkshireReturn: '+5%',
    sp500Return: '-26%',
    era: 'early'
  },
  {
    year: 1973,
    title: '1973年巴菲特致股东的信',
    summary: '1973年度巴菲特致股东信',
    quote: '经济衰退中的投资',
    highlights: [
      '经济衰退中的投资',
      '对报业的投资',
      '长期视角的重要性',
      '价值投资原则'
    ],
    keyTopics: ['衰退', '报业', '价值'],
    berkshireReturn: '-9%',
    sp500Return: '-14%',
    era: 'early'
  },
  {
    year: 1972,
    title: '1972年巴菲特致股东的信',
    summary: '1972年度巴菲特致股东信',
    quote: '喜斯糖果的投资',
    highlights: [
      '喜斯糖果的投资',
      '保险业务的增长',
      '企业价值的评估',
      '长期投资理念'
    ],
    keyTopics: ['喜斯糖果', '保险', '价值'],
    berkshireReturn: '+8%',
    sp500Return: '+18%',
    era: 'early'
  },
  {
    year: 1971,
    title: '1971年巴菲特致股东的信',
    summary: '1971年度巴菲特致股东信',
    quote: '银行投资分析',
    highlights: [
      '银行投资分析',
      '保险业务的发展',
      '经济环境评估',
      '资本配置'
    ],
    keyTopics: ['银行', '保险', '资本配置'],
    berkshireReturn: '+31%',
    sp500Return: '+14%',
    era: 'early'
  }
];

export const eras = {
  early: {
    name: '早期创业',
    range: '1971-1979',
    color: '#e8d5a3'
  },
  growth: {
    name: '成长扩张',
    range: '1980-1989',
    color: '#c9a96e'
  },
  dotcom: {
    name: '互联网时代',
    range: '1990-2000',
    color: '#4a7c59'
  },
  modern: {
    name: '成熟稳健',
    range: '2001-2025',
    color: '#1a5f4a'
  }
};

export const principles = [
  {
    id: 1,
    icon: '🛡️',
    title: '护城河理论',
    description: '寻找具有持久竞争优势的企业',
    detail: '伟大的企业必须有"护城河"——一种可持续的竞争优势，如品牌、规模、成本优势、网络效应等。巴菲特寻找的是那些难以被竞争对手复制的企业。'
  },
  {
    id: 2,
    icon: '📏',
    title: '内在价值',
    description: '理解企业的真实价值',
    detail: '内在价值是企业未来现金流折现的价值。巴菲特使用现金流折现法(DCF)来评估企业价值，但强调整定性而非精确性。模糊的正确胜过精确的错误。'
  },
  {
    id: 3,
    icon: '⏳',
    title: '长期投资',
    description: '时间是优秀企业的朋友',
    detail: '巴菲特坚持长期持有优质企业。他曾说：如果你不打算持有一只股票十年，那就连十分钟都不要持有。复利的力量是财富增值的关键。'
  },
  {
    id: 4,
    icon: '👥',
    title: '管理层品质',
    description: '投资于优秀的管理团队',
    detail: '优秀的管理层应该是理性、坦诚、对股东负责的。巴菲特寻找的是那些既具备商业智慧又具有诚信品格的管理者。'
  },
  {
    id: 5,
    icon: '🎯',
    title: '能力圈',
    description: '只投资于你了解的领域',
    detail: '巴菲特强调要在自己的能力圈内投资。最重要的不是能力圈的大小，而是知道自己的边界在哪里。不懂的行业再诱人也不碰。'
  },
  {
    id: 6,
    icon: '💰',
    title: '安全边际',
    description: '以合理价格买入，而非便宜价格',
    detail: '安全边际是投资的基石。巴菲特愿意以合理的价格买入优秀的企业，而不是以便宜的价格买入平庸的企业。'
  },
  {
    id: 7,
    icon: '🔄',
    title: '复利思维',
    description: '让钱为你工作',
    detail: '巴菲特99%的财富是在50岁之后获得的。复利是世界上第八大奇迹，他通过保留盈余再投资实现了财富的指数级增长。'
  },
  {
    id: 8,
    icon: '🏦',
    title: '浮存金',
    description: '保险业务的独特优势',
    detail: '伯克希尔的保险业务提供了宝贵的浮存金——客户预先支付的保费，在赔付之前可以用于投资。这是伯克希尔持续增长的重要资金来源。'
  }
];

export const performanceData = [
  { year: 1977, berkshire: 32, sp500: -7 },
  { year: 1978, berkshire: 56, sp500: 6 },
  { year: 1979, berkshire: 26, sp500: 18 },
  { year: 1980, berkshire: 33, sp500: 32 },
  { year: 1981, berkshire: -1, sp500: -4 },
  { year: 1982, berkshire: 11, sp500: 20 },
  { year: 1983, berkshire: 29, sp500: 22 },
  { year: 1984, berkshire: 2, sp500: 6 },
  { year: 1985, berkshire: 32, sp500: 28 },
  { year: 1986, berkshire: 14, sp500: 18 },
  { year: 1987, berkshire: 0, sp500: 5 },
  { year: 1988, berkshire: 60, sp500: 16 },
  { year: 1989, berkshire: 45, sp500: 27 },
  { year: 1990, berkshire: -23, sp500: -3 },
  { year: 1991, berkshire: 35, sp500: 30 },
  { year: 1992, berkshire: 21, sp500: 7 },
  { year: 1993, berkshire: 14, sp500: 10 },
  { year: 1994, berkshire: 25, sp500: 1 },
  { year: 1995, berkshire: 48, sp500: 37 },
  { year: 1996, berkshire: 38, sp500: 22 },
  { year: 1997, berkshire: 35, sp500: 33 },
  { year: 1998, berkshire: 52, sp500: 28 },
  { year: 1999, berkshire: 1, sp500: 20 },
  { year: 2000, berkshire: 27, sp500: -9 },
  { year: 2001, berkshire: -6, sp500: -11 },
  { year: 2002, berkshire: 27, sp500: -22 },
  { year: 2003, berkshire: 21, sp500: 28 },
  { year: 2004, berkshire: 10, sp500: 10 },
  { year: 2005, berkshire: 6, sp500: 4 },
  { year: 2006, berkshire: 24, sp500: 15 },
  { year: 2007, berkshire: 28, sp500: 5 },
  { year: 2008, berkshire: -9, sp500: -37 },
  { year: 2009, berkshire: 2, sp500: 26 },
  { year: 2010, berkshire: 21, sp500: 15 },
  { year: 2011, berkshire: -4, sp500: 2 },
  { year: 2012, berkshire: 16, sp500: 16 },
  { year: 2013, berkshire: 32, sp500: 32 },
  { year: 2014, berkshire: 27, sp500: 13 },
  { year: 2015, berkshire: -12, sp500: 1 },
  { year: 2016, berkshire: 23, sp500: 12 },
  { year: 2017, berkshire: 21, sp500: 19 },
  { year: 2018, berkshire: 3, sp500: -4 },
  { year: 2019, berkshire: 11, sp500: 29 },
  { year: 2020, berkshire: 2, sp500: 16 },
  { year: 2021, berkshire: 29, sp500: 28 },
  { year: 2022, berkshire: 4, sp500: -18 },
  { year: 2023, berkshire: 15, sp500: 12 },
  { year: 2024, berkshire: 25, sp500: 18 }
];

export default letters;
