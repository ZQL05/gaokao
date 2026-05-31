/**
 * 全国高校数据扩展 - 西南、西北地区院校
 * 以及最终的 UNIVERSITIES 合并数组
 */

// ===== 西南地区 ======================================
// ----- 重庆 -----
const UNIVERSITIES_CHONGQING = [
  {
    id: 401, name: '重庆大学', province: '重庆', location: '重庆', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.cqu.edu.cn',
    desc: '重庆市唯一985高校，以建筑、土木、机械为特色。',
    historyScore: { science: { min: 620, avg: 638, max: 660, rank: 5500 }, arts: { min: 590, avg: 602, max: 620, rank: 2500 } },
    majors: [
      { name: '建筑学', scienceScore: 648, artsScore: null, plan: 40, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '土木工程', scienceScore: 642, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '机械工程', scienceScore: 638, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '电气工程及其自动化', scienceScore: 645, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 642, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '经济学', scienceScore: 632, artsScore: 600, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 402, name: '西南大学', province: '重庆', location: '重庆', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.swu.edu.cn',
    desc: '教育部直属211综合大学，由原西南师范大学和西南农业大学合并组建。',
    historyScore: { science: { min: 580, avg: 595, max: 618, rank: 17000 }, arts: { min: 575, avg: 588, max: 605, rank: 3800 } },
    majors: [
      { name: '心理学', scienceScore: 608, artsScore: 595, plan: 40, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '教育学', scienceScore: 595, artsScore: 590, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '蚕学', scienceScore: 588, artsScore: null, plan: 20, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '食品科学与工程', scienceScore: 590, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 592, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 595, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 403, name: '西南政法大学', province: '重庆', location: '重庆', tier: '省属重点', type: '政法',
    batch: '本科一批', tags: ['省属重点','政法院校'],
    ownership: '公办', level: '本科', website: 'https://www.swupl.edu.cn',
    desc: '中国法学教育的重镇之一，五院四系之一。',
    historyScore: { science: { min: 590, avg: 605, max: 625, rank: 14000 }, arts: { min: 585, avg: 598, max: 618, rank: 3000 } },
    majors: [
      { name: '法学', scienceScore: 618, artsScore: 605, plan: 100, fee: 5600, years: 4, desc: '国家一流专业' },
      { name: '侦查学', scienceScore: 598, artsScore: 588, plan: 30, fee: 5600, years: 4, desc: '' },
      { name: '新闻学', scienceScore: 595, artsScore: 590, plan: 20, fee: 5600, years: 4, desc: '' },
      { name: '经济学', scienceScore: 595, artsScore: 590, plan: 20, fee: 5600, years: 4, desc: '' },
    ]
  },
  {
    id: 404, name: '重庆医科大学', province: '重庆', location: '重庆', tier: '省属重点', type: '医药',
    batch: '本科一批', tags: ['省属重点','医药院校'],
    ownership: '公办', level: '本科', website: 'https://www.cqmu.edu.cn',
    desc: '西南地区重要的医药院校。',
    historyScore: { science: { min: 600, avg: 618, max: 645, rank: 10000 }, arts: null },
    majors: [
      { name: '临床医学', scienceScore: 635, artsScore: null, plan: 120, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '儿科学', scienceScore: 630, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '特色专业' },
      { name: '护理学', scienceScore: 602, artsScore: null, plan: 50, fee: 6000, years: 4, desc: '' },
      { name: '医学检验技术', scienceScore: 612, artsScore: null, plan: 30, fee: 6000, years: 4, desc: '' },
    ]
  },
  {
    id: 405, name: '重庆邮电大学', province: '重庆', location: '重庆', tier: '省属重点', type: '理工',
    batch: '本科一批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.cqupt.edu.cn',
    desc: '以通信、计算机为特色的省属重点院校。',
    historyScore: { science: { min: 575, avg: 590, max: 612, rank: 19000 }, arts: { min: 550, avg: 560, max: 575, rank: 7500 } },
    majors: [
      { name: '通信工程', scienceScore: 600, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '计算机科学与技术', scienceScore: 598, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '自动化', scienceScore: 588, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '软件工程', scienceScore: 595, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 406, name: '重庆交通大学', province: '重庆', location: '重庆', tier: '省属', type: '理工',
    batch: '本科二批', tags: ['省属'],
    ownership: '公办', level: '本科', website: 'https://www.cqjtu.edu.cn',
    desc: '以交通为特色的省属理工院校。',
    historyScore: { science: { min: 520, avg: 535, max: 560, rank: 68000 }, arts: { min: 530, avg: 540, max: 555, rank: 12000 } },
    majors: [
      { name: '土木工程', scienceScore: 542, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '交通运输', scienceScore: 545, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '港口航道与海岸工程', scienceScore: 538, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 407, name: '重庆师范大学', province: '重庆', location: '重庆', tier: '省属', type: '师范',
    batch: '本科二批', tags: ['省属','师范院校'],
    ownership: '公办', level: '本科', website: 'https://www.cqnu.edu.cn',
    desc: '重庆市属师范院校。',
    historyScore: { science: { min: 505, avg: 518, max: 542, rank: 82000 }, arts: { min: 522, avg: 535, max: 555, rank: 14000 } },
    majors: [
      { name: '汉语言文学', scienceScore: null, artsScore: 540, plan: 50, fee: 5300, years: 4, desc: '' },
      { name: '小学教育', scienceScore: 515, artsScore: 532, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '数学与应用数学', scienceScore: 522, artsScore: null, plan: 40, fee: 5300, years: 4, desc: '' },
    ]
  },
];

// ----- 贵州 -----
const UNIVERSITIES_GUIZHOU = [
  {
    id: 411, name: '贵州大学', province: '贵州', location: '贵阳', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','贵州省属'],
    ownership: '公办', level: '本科', website: 'https://www.gzu.edu.cn',
    desc: '贵州省唯一211综合性大学。',
    historyScore: { science: { min: 535, avg: 550, max: 575, rank: 52000 }, arts: { min: 550, avg: 562, max: 580, rank: 7500 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 558, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '植物保护', scienceScore: 545, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '汉语言文学', scienceScore: null, artsScore: 565, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '机械设计制造及其自动化', scienceScore: 552, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 412, name: '贵州师范大学', province: '贵州', location: '贵阳', tier: '省属', type: '师范',
    batch: '本科二批', tags: ['省属','师范院校'],
    ownership: '公办', level: '本科',
    desc: '贵州省属师范院校。',
    historyScore: { science: { min: 485, avg: 500, max: 525, rank: 100000 }, arts: { min: 505, avg: 518, max: 535, rank: 19000 } },
    majors: [
      { name: '汉语言文学', scienceScore: null, artsScore: 522, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '数学与应用数学', scienceScore: 505, artsScore: null, plan: 40, fee: 5300, years: 4, desc: '' },
    ]
  },
];

// ----- 云南 -----
const UNIVERSITIES_YUNNAN = [
  {
    id: 421, name: '云南大学', province: '云南', location: '昆明', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','云南省属'],
    ownership: '公办', level: '本科', website: 'https://www.ynu.edu.cn',
    desc: '云南省唯一211综合性大学。',
    historyScore: { science: { min: 560, avg: 575, max: 600, rank: 28000 }, arts: { min: 568, avg: 580, max: 598, rank: 4500 } },
    majors: [
      { name: '生态学', scienceScore: 582, artsScore: null, plan: 20, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '民族学', scienceScore: null, artsScore: 585, plan: 20, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '计算机科学与技术', scienceScore: 580, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 582, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 422, name: '昆明理工大学', province: '云南', location: '昆明', tier: '省属重点', type: '理工',
    batch: '本科二批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.kust.edu.cn',
    desc: '云南省属重点理工院校。',
    historyScore: { science: { min: 530, avg: 545, max: 572, rank: 58000 }, arts: { min: 535, avg: 545, max: 562, rank: 11000 } },
    majors: [
      { name: '冶金工程', scienceScore: 548, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '机械工程', scienceScore: 542, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 550, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '建筑学', scienceScore: 548, artsScore: null, plan: 20, fee: 6000, years: 5, desc: '' },
    ]
  },
  {
    id: 423, name: '云南师范大学', province: '云南', location: '昆明', tier: '省属', type: '师范',
    batch: '本科二批', tags: ['省属','师范院校'],
    ownership: '公办', level: '本科',
    desc: '云南省属师范院校。',
    historyScore: { science: { min: 495, avg: 510, max: 535, rank: 92000 }, arts: { min: 515, avg: 528, max: 545, rank: 17000 } },
    majors: [
      { name: '汉语言文学', scienceScore: null, artsScore: 532, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '教育学', scienceScore: 505, artsScore: 525, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
];

// ----- 西藏 -----
const UNIVERSITIES_TIBET = [
  {
    id: 431, name: '西藏大学', province: '西藏', location: '拉萨', tier: '211', type: '综合',
    batch: '本科二批', tags: ['211','双一流','西藏属'],
    ownership: '公办', level: '本科', website: 'https://www.utibet.edu.cn',
    desc: '西藏自治区唯一211综合性大学。',
    historyScore: { science: { min: 450, avg: 470, max: 500, rank: 130000 }, arts: { min: 470, avg: 485, max: 505, rank: 30000 } },
    majors: [
      { name: '藏语言文学', scienceScore: null, artsScore: 490, plan: 30, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '生态学', scienceScore: 472, artsScore: null, plan: 20, fee: 5300, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 468, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
];

// ===== 西北地区 ======================================
// ----- 陕西 -----
const UNIVERSITIES_SHAANXI = [
  {
    id: 441, name: '西安交通大学', province: '陕西', location: '西安', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属','C9联盟'],
    ownership: '公办', level: '本科', website: 'https://www.xjtu.edu.cn',
    desc: 'C9联盟成员，西北地区最顶尖的综合性大学。',
    historyScore: { science: { min: 660, avg: 675, max: 695, rank: 1500 }, arts: { min: 610, avg: 620, max: 635, rank: 1500 } },
    majors: [
      { name: '电气工程及其自动化', scienceScore: 682, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '机械工程', scienceScore: 675, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '能源与动力工程', scienceScore: 672, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 680, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '临床医学', scienceScore: 675, artsScore: null, plan: 50, fee: 6000, years: 5, desc: '' },
      { name: '人工智能', scienceScore: 682, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
      { name: '工商管理', scienceScore: 668, artsScore: 618, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 442, name: '西北工业大学', province: '陕西', location: '西安', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','工信部直属'],
    ownership: '公办', level: '本科', website: 'https://www.nwpu.edu.cn',
    desc: '国防七子之一，以航空、航天、航海为特色的顶尖工科院校。',
    historyScore: { science: { min: 650, avg: 665, max: 685, rank: 2500 }, arts: { min: 595, avg: 605, max: 620, rank: 2400 } },
    majors: [
      { name: '航空航天工程', scienceScore: 675, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '王牌专业' },
      { name: '材料科学与工程', scienceScore: 668, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 670, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '自动化', scienceScore: 662, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '机械工程', scienceScore: 660, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 443, name: '西安电子科技大学', province: '陕西', location: '西安', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.xidian.edu.cn',
    desc: '中国电子信息技术领域的顶尖学府。',
    historyScore: { science: { min: 640, avg: 655, max: 675, rank: 3500 }, arts: { min: 575, avg: 585, max: 600, rank: 4000 } },
    majors: [
      { name: '通信工程', scienceScore: 665, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '电子信息工程', scienceScore: 660, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 662, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '网络空间安全', scienceScore: 658, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '微电子科学与工程', scienceScore: 655, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 444, name: '西北大学', province: '陕西', location: '西安', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','陕西省属'],
    ownership: '公办', level: '本科', website: 'https://www.nwu.edu.cn',
    desc: '陕西省属211综合性大学。',
    historyScore: { science: { min: 595, avg: 610, max: 632, rank: 13000 }, arts: { min: 580, avg: 592, max: 610, rank: 3200 } },
    majors: [
      { name: '考古学', scienceScore: null, artsScore: 600, plan: 15, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '地质学', scienceScore: 618, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 615, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '经济学', scienceScore: 608, artsScore: 592, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 445, name: '陕西师范大学', province: '陕西', location: '西安', tier: '211', type: '师范',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.snnu.edu.cn',
    desc: '教育部直属211师范院校。',
    historyScore: { science: { min: 580, avg: 595, max: 618, rank: 17000 }, arts: { min: 575, avg: 588, max: 605, rank: 3800 } },
    majors: [
      { name: '汉语言文学', scienceScore: null, artsScore: 595, plan: 40, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '教育学', scienceScore: 592, artsScore: 590, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '化学', scienceScore: 595, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '地理学', scienceScore: 592, artsScore: null, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 446, name: '长安大学', province: '陕西', location: '西安', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.xahu.edu.cn',
    desc: '以公路交通为特色的教育部直属211高校。',
    historyScore: { science: { min: 580, avg: 595, max: 618, rank: 17000 }, arts: { min: 560, avg: 570, max: 585, rank: 5500 } },
    majors: [
      { name: '道路桥梁与渡河工程', scienceScore: 608, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '交通运输', scienceScore: 602, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '土木工程', scienceScore: 598, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 447, name: '西北农林科技大学', province: '陕西', location: '杨凌', tier: '985', type: '农林',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.nwsuaf.edu.cn',
    desc: '中国农林领域顶尖的985高校。',
    historyScore: { science: { min: 580, avg: 595, max: 618, rank: 17000 }, arts: { min: 565, avg: 575, max: 590, rank: 5500 } },
    majors: [
      { name: '农学', scienceScore: 602, artsScore: null, plan: 50, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '植物保护', scienceScore: 595, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '动物医学', scienceScore: 598, artsScore: null, plan: 30, fee: 5300, years: 5, desc: '' },
      { name: '食品科学与工程', scienceScore: 595, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 448, name: '陕西科技大学', province: '陕西', location: '西安', tier: '省属重点', type: '理工',
    batch: '本科二批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.sust.edu.cn',
    desc: '以轻工为特色的省属重点院校。',
    historyScore: { science: { min: 510, avg: 525, max: 550, rank: 75000 }, arts: { min: 520, avg: 530, max: 545, rank: 15000 } },
    majors: [
      { name: '轻化工程', scienceScore: 532, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '食品科学与工程', scienceScore: 525, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '机械设计制造及其自动化', scienceScore: 528, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 449, name: '西安外国语大学', province: '陕西', location: '西安', tier: '省属', type: '语言',
    batch: '本科二批', tags: ['省属'],
    ownership: '公办', level: '本科', website: 'https://www.xisu.edu.cn',
    desc: '西北地区外语类院校。',
    historyScore: { science: { min: 520, avg: 535, max: 558, rank: 68000 }, arts: { min: 542, avg: 555, max: 572, rank: 8500 } },
    majors: [
      { name: '英语', scienceScore: 538, artsScore: 560, plan: 50, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '俄语', scienceScore: null, artsScore: 555, plan: 20, fee: 5300, years: 4, desc: '' },
      { name: '日语', scienceScore: null, artsScore: 550, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
];

// ----- 甘肃 -----
const UNIVERSITIES_GANSU = [
  {
    id: 451, name: '兰州大学', province: '甘肃', location: '兰州', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.lzu.edu.cn',
    desc: '西北地区顶尖综合性大学，中国最西部的985高校。',
    historyScore: { science: { min: 610, avg: 625, max: 648, rank: 8500 }, arts: { min: 590, avg: 602, max: 620, rank: 2500 } },
    majors: [
      { name: '草学', scienceScore: 628, artsScore: null, plan: 20, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '物理学', scienceScore: 630, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '核工程与核技术', scienceScore: 628, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 628, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '化学', scienceScore: 625, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '经济学', scienceScore: 618, artsScore: 600, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 452, name: '西北师范大学', province: '甘肃', location: '兰州', tier: '省属重点', type: '师范',
    batch: '本科二批', tags: ['省属重点','师范院校'],
    ownership: '公办', level: '本科', website: 'https://www.nwnu.edu.cn',
    desc: '甘肃省属重点师范大学。',
    historyScore: { science: { min: 500, avg: 515, max: 540, rank: 85000 }, arts: { min: 520, avg: 532, max: 550, rank: 15000 } },
    majors: [
      { name: '教育学', scienceScore: 518, artsScore: 535, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 538, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '数学与应用数学', scienceScore: 518, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
];

// ----- 青海 -----
const UNIVERSITIES_QINGHAI = [
  {
    id: 461, name: '青海大学', province: '青海', location: '西宁', tier: '211', type: '综合',
    batch: '本科二批', tags: ['211','双一流','青海省属'],
    ownership: '公办', level: '本科', website: 'https://www.qhu.edu.cn',
    desc: '青海省唯一211综合性大学。',
    historyScore: { science: { min: 470, avg: 488, max: 518, rank: 115000 }, arts: { min: 492, avg: 505, max: 525, rank: 24000 } },
    majors: [
      { name: '临床医学', scienceScore: 502, artsScore: null, plan: 50, fee: 6000, years: 5, desc: '' },
      { name: '草业科学', scienceScore: 488, artsScore: null, plan: 20, fee: 5300, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 492, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
];

// ----- 宁夏 -----
const UNIVERSITIES_NINGXIA = [
  {
    id: 471, name: '宁夏大学', province: '宁夏', location: '银川', tier: '211', type: '综合',
    batch: '本科二批', tags: ['211','双一流','宁夏属'],
    ownership: '公办', level: '本科', website: 'https://www.nxu.edu.cn',
    desc: '宁夏回族自治区唯一211高校。',
    historyScore: { science: { min: 480, avg: 495, max: 520, rank: 105000 }, arts: { min: 502, avg: 515, max: 535, rank: 20000 } },
    majors: [
      { name: '草学', scienceScore: 498, artsScore: null, plan: 20, fee: 5300, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 500, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 518, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
];

// ----- 新疆 -----
const UNIVERSITIES_XINJIANG = [
  {
    id: 481, name: '新疆大学', province: '新疆', location: '乌鲁木齐', tier: '211', type: '综合',
    batch: '本科二批', tags: ['211','双一流','新疆属'],
    ownership: '公办', level: '本科', website: 'https://www.xju.edu.cn',
    desc: '新疆维吾尔自治区唯一211综合性大学。',
    historyScore: { science: { min: 470, avg: 488, max: 515, rank: 115000 }, arts: { min: 495, avg: 508, max: 528, rank: 23000 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 495, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '少数民族语言文学', scienceScore: null, artsScore: 512, plan: 20, fee: 5300, years: 4, desc: '' },
      { name: '资源勘查工程', scienceScore: 488, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 482, name: '石河子大学', province: '新疆', location: '石河子', tier: '211', type: '综合',
    batch: '本科二批', tags: ['211','双一流','新疆生产建设兵团'],
    ownership: '公办', level: '本科', website: 'https://www.shzu.edu.cn',
    desc: '新疆生产建设兵团所属211综合性大学。',
    historyScore: { science: { min: 460, avg: 478, max: 505, rank: 125000 }, arts: { min: 485, avg: 498, max: 518, rank: 26000 } },
    majors: [
      { name: '临床医学', scienceScore: 492, artsScore: null, plan: 50, fee: 6000, years: 5, desc: '' },
      { name: '农学', scienceScore: 478, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '会计学', scienceScore: 475, artsScore: 495, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
];

// ===== 海外合作院校 =====
const UNIVERSITIES_INTL = [
  {
    id: 501, name: '西交利物浦大学', province: '江苏', location: '苏州', tier: '中外合作', type: '综合',
    batch: '本科一批', tags: ['中外合作','独立法人'],
    ownership: '中外合作', level: '本科', website: 'https://www.xjtlu.edu.cn',
    desc: '西安交通大学与英国利物浦大学合作创办的独立法人中外合作大学。',
    historyScore: { science: { min: 560, avg: 575, max: 600, rank: 28000 }, arts: { min: 558, avg: 568, max: 585, rank: 6000 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 578, artsScore: null, plan: 30, fee: 88000, years: 4, desc: '全英文授课' },
      { name: '经济与金融', scienceScore: 575, artsScore: 572, plan: 30, fee: 88000, years: 4, desc: '' },
      { name: '电气工程', scienceScore: 580, artsScore: null, plan: 30, fee: 88000, years: 4, desc: '' },
    ]
  },
  {
    id: 502, name: '宁波诺丁汉大学', province: '浙江', location: '宁波', tier: '中外合作', type: '综合',
    batch: '本科一批', tags: ['中外合作','独立法人'],
    ownership: '中外合作', level: '本科', website: 'https://www.nottingham.edu.cn',
    desc: '英国诺丁汉大学与浙江万里学院合作创办的中外合作大学。',
    historyScore: { science: { min: 550, avg: 565, max: 588, rank: 38000 }, arts: { min: 555, avg: 565, max: 580, rank: 7000 } },
    majors: [
      { name: '国际商务', scienceScore: 568, artsScore: 568, plan: 20, fee: 100000, years: 4, desc: '全英文授课' },
      { name: '计算机科学', scienceScore: 572, artsScore: null, plan: 20, fee: 100000, years: 4, desc: '' },
    ]
  },
];

// ===== 四川院校 =====
const UNIVERSITIES_SICHUAN = [
  // 四川原系统35所院校核心数据
  {
    id: 1, name: '四川大学', province: '四川', location: '成都', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.scu.edu.cn',
    desc: '教育部直属全国重点大学，中国西部的重点建设的高水平研究型综合大学。',
    historyScore: { science: { min: 635, avg: 652, max: 680, rank: 8000 }, arts: { min: 600, avg: 615, max: 635, rank: 1500 } },
    majors: [
      { name: '口腔医学', scienceScore: 675, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '国家一流专业' },
      { name: '临床医学', scienceScore: 660, artsScore: null, plan: 120, fee: 6000, years: 5, desc: '' },
      { name: '计算机科学与技术', scienceScore: 650, artsScore: null, plan: 100, fee: 5200, years: 4, desc: '' },
      { name: '电子信息类', scienceScore: 645, artsScore: null, plan: 80, fee: 5200, years: 4, desc: '' },
      { name: '法学', scienceScore: 635, artsScore: 605, plan: 50, fee: 4800, years: 4, desc: '' },
      { name: '经济学类', scienceScore: 638, artsScore: 600, plan: 40, fee: 4800, years: 4, desc: '' },
    ]
  },
  {
    id: 2, name: '电子科技大学', province: '四川', location: '成都', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.uestc.edu.cn',
    desc: '教育部直属985高校，被誉为"中国电子类院校的排头兵"。',
    historyScore: { science: { min: 650, avg: 665, max: 685, rank: 5000 }, arts: null },
    majors: [
      { name: '电子信息工程', scienceScore: 660, artsScore: null, plan: 150, fee: 5200, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 668, artsScore: null, plan: 120, fee: 5200, years: 4, desc: '' },
      { name: '通信工程', scienceScore: 658, artsScore: null, plan: 100, fee: 5200, years: 4, desc: '' },
      { name: '微电子科学与工程', scienceScore: 655, artsScore: null, plan: 80, fee: 5200, years: 4, desc: '' },
      { name: '人工智能', scienceScore: 665, artsScore: null, plan: 60, fee: 5200, years: 4, desc: '' },
    ]
  },
  {
    id: 3, name: '西南财经大学', province: '四川', location: '成都', tier: '211', type: '财经',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.swufe.edu.cn',
    desc: '教育部直属211财经院校。',
    historyScore: { science: { min: 610, avg: 625, max: 650, rank: 18000 }, arts: { min: 590, avg: 605, max: 625, rank: 2500 } },
    majors: [
      { name: '金融学', scienceScore: 630, artsScore: 605, plan: 100, fee: 5200, years: 4, desc: '' },
      { name: '会计学', scienceScore: 625, artsScore: 600, plan: 80, fee: 5200, years: 4, desc: '' },
      { name: '经济学', scienceScore: 620, artsScore: 595, plan: 60, fee: 5200, years: 4, desc: '' },
    ]
  },
  {
    id: 4, name: '西南交通大学', province: '四川', location: '成都', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.swjtu.edu.cn',
    desc: '中国轨道交通领域最高学府。',
    historyScore: { science: { min: 600, avg: 615, max: 645, rank: 21000 }, arts: { min: 575, avg: 585, max: 600, rank: 4500 } },
    majors: [
      { name: '交通运输类', scienceScore: 620, artsScore: null, plan: 120, fee: 5200, years: 4, desc: '' },
      { name: '土木工程', scienceScore: 605, artsScore: null, plan: 150, fee: 5200, years: 4, desc: '' },
      { name: '电气工程及其自动化', scienceScore: 615, artsScore: null, plan: 100, fee: 5200, years: 4, desc: '' },
    ]
  },
  {
    id: 5, name: '四川农业大学', province: '四川', location: '雅安', tier: '211', type: '农林',
    batch: '本科一批', tags: ['211','双一流'],
    ownership: '公办', level: '本科', website: 'https://www.sicau.edu.cn',
    desc: '国家"211工程"建设高校。',
    historyScore: { science: { min: 555, avg: 570, max: 600, rank: 45000 }, arts: { min: 555, avg: 565, max: 585, rank: 8000 } },
    majors: [
      { name: '农学', scienceScore: 558, artsScore: null, plan: 90, fee: 5200, years: 4, desc: '' },
      { name: '动物医学', scienceScore: 565, artsScore: null, plan: 80, fee: 5200, years: 5, desc: '' },
    ]
  },
  {
    id: 6, name: '成都理工大学', province: '四川', location: '成都', tier: '双一流', type: '理工',
    batch: '本科一批', tags: ['双一流','省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.cdut.edu.cn',
    desc: '国家"双一流"建设高校，以地质、能源为特色。',
    historyScore: { science: { min: 550, avg: 565, max: 595, rank: 48000 }, arts: { min: 550, avg: 560, max: 580, rank: 9000 } },
    majors: [
      { name: '地质学', scienceScore: 558, artsScore: null, plan: 60, fee: 5200, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 568, artsScore: null, plan: 80, fee: 5200, years: 4, desc: '' },
    ]
  },
  {
    id: 7, name: '西南石油大学', province: '四川', location: '成都', tier: '省属重点', type: '理工',
    batch: '本科一批', tags: ['省属重点','双一流学科'],
    ownership: '公办', level: '本科', website: 'https://www.swpu.edu.cn',
    desc: '以石油天然气为特色的省属重点大学。',
    historyScore: { science: { min: 530, avg: 545, max: 575, rank: 60000 }, arts: { min: 535, avg: 545, max: 565, rank: 12000 } },
    majors: [
      { name: '石油工程', scienceScore: 555, artsScore: null, plan: 120, fee: 5200, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 548, artsScore: null, plan: 60, fee: 5200, years: 4, desc: '' },
    ]
  },
  {
    id: 8, name: '四川师范大学', province: '四川', location: '成都', tier: '省属重点', type: '师范',
    batch: '本科一批', tags: ['省属重点','师范院校'],
    ownership: '公办', level: '本科', website: 'https://www.sicnu.edu.cn',
    desc: '四川省属重点师范大学。',
    historyScore: { science: { min: 525, avg: 540, max: 570, rank: 65000 }, arts: { min: 540, avg: 550, max: 575, rank: 10000 } },
    majors: [
      { name: '汉语言文学', scienceScore: null, artsScore: 560, plan: 120, fee: 4800, years: 4, desc: '' },
      { name: '数学与应用数学', scienceScore: 548, artsScore: null, plan: 100, fee: 5200, years: 4, desc: '' },
    ]
  },
  {
    id: 9, name: '成都中医药大学', province: '四川', location: '成都', tier: '省属重点', type: '医药',
    batch: '本科一批', tags: ['省属重点','双一流学科'],
    ownership: '公办', level: '本科', website: 'https://www.cdutcm.edu.cn',
    desc: '国家"双一流"学科建设高校。',
    historyScore: { science: { min: 540, avg: 558, max: 590, rank: 53000 }, arts: { min: 540, avg: 552, max: 575, rank: 10000 } },
    majors: [
      { name: '中医学', scienceScore: 575, artsScore: 565, plan: 100, fee: 6000, years: 5, desc: '' },
      { name: '中西医临床医学', scienceScore: 565, artsScore: 555, plan: 80, fee: 6000, years: 5, desc: '' },
    ]
  },
  {
    id: 10, name: '西南科技大学', province: '四川', location: '绵阳', tier: '省属重点', type: '理工',
    batch: '本科二批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.swust.edu.cn',
    desc: '以工为主，军民融合特色鲜明的省属重点大学。',
    historyScore: { science: { min: 520, avg: 535, max: 560, rank: 70000 }, arts: { min: 530, avg: 540, max: 560, rank: 12000 } },
    majors: [
      { name: '材料科学与工程', scienceScore: 528, artsScore: null, plan: 80, fee: 5200, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 540, artsScore: null, plan: 70, fee: 5200, years: 4, desc: '' },
    ]
  },
  {
    id: 11, name: '西华大学', province: '四川', location: '成都', tier: '省属', type: '综合',
    batch: '本科二批', tags: ['省属'],
    ownership: '公办', level: '本科', website: 'https://www.xhu.edu.cn',
    desc: '四川省属综合性大学。',
    historyScore: { science: { min: 510, avg: 525, max: 550, rank: 78000 }, arts: { min: 525, avg: 535, max: 555, rank: 14000 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 530, artsScore: null, plan: 70, fee: 5200, years: 4, desc: '' },
      { name: '车辆工程', scienceScore: 520, artsScore: null, plan: 80, fee: 5200, years: 4, desc: '' },
    ]
  },
  {
    id: 12, name: '成都大学', province: '四川', location: '成都', tier: '省属', type: '综合',
    batch: '本科二批', tags: ['省属'],
    ownership: '公办', level: '本科', website: 'https://www.cdu.edu.cn',
    desc: '成都市重点建设的综合性大学。',
    historyScore: { science: { min: 505, avg: 518, max: 545, rank: 85000 }, arts: { min: 520, avg: 530, max: 555, rank: 16000 } },
    majors: [
      { name: '临床医学', scienceScore: 540, artsScore: null, plan: 80, fee: 6000, years: 5, desc: '' },
      { name: '计算机科学与技术', scienceScore: 520, artsScore: null, plan: 60, fee: 5200, years: 4, desc: '' },
    ]
  },
  {
    id: 13, name: '西南医科大学', province: '四川', location: '泸州', tier: '省属', type: '医药',
    batch: '本科一批', tags: ['省属','医药院校'],
    ownership: '公办', level: '本科', website: 'https://www.swmu.edu.cn',
    desc: '以医学为主的省属医药院校。',
    historyScore: { science: { min: 555, avg: 570, max: 600, rank: 45000 }, arts: { min: 540, avg: 550, max: 570, rank: 10000 } },
    majors: [
      { name: '临床医学', scienceScore: 585, artsScore: null, plan: 200, fee: 6000, years: 5, desc: '' },
      { name: '麻醉学', scienceScore: 575, artsScore: null, plan: 60, fee: 6000, years: 5, desc: '' },
    ]
  },
  {
    id: 14, name: '成都信息工程大学', province: '四川', location: '成都', tier: '省属', type: '理工',
    batch: '本科一批', tags: ['省属','气象特色'],
    ownership: '公办', level: '本科', website: 'https://www.cuit.edu.cn',
    desc: '以气象科技、信息技术为特色的理工院校。',
    historyScore: { science: { min: 525, avg: 538, max: 560, rank: 67000 }, arts: { min: 525, avg: 535, max: 550, rank: 14000 } },
    majors: [
      { name: '大气科学', scienceScore: 550, artsScore: null, plan: 80, fee: 5200, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 542, artsScore: null, plan: 80, fee: 5200, years: 4, desc: '' },
    ]
  },
  {
    id: 15, name: '川北医学院', province: '四川', location: '南充', tier: '省属', type: '医药',
    batch: '本科二批', tags: ['省属','医药院校'],
    ownership: '公办', level: '本科', website: 'https://www.nsmc.edu.cn',
    desc: '以医学为主的四川省属高等医学院校。',
    historyScore: { science: { min: 535, avg: 550, max: 575, rank: 58000 }, arts: { min: 530, avg: 540, max: 560, rank: 13000 } },
    majors: [
      { name: '临床医学', scienceScore: 565, artsScore: null, plan: 180, fee: 6000, years: 5, desc: '' },
      { name: '医学影像学', scienceScore: 558, artsScore: null, plan: 70, fee: 6000, years: 5, desc: '' },
    ]
  },
  {
    id: 16, name: '四川轻化工大学', province: '四川', location: '自贡', tier: '省属', type: '理工',
    batch: '本科二批', tags: ['省属'],
    ownership: '公办', level: '本科', website: 'https://www.suse.edu.cn',
    desc: '以轻工、化工为特色的省属理工院校。',
    historyScore: { science: { min: 495, avg: 508, max: 530, rank: 95000 }, arts: { min: 508, avg: 518, max: 535, rank: 20000 } },
    majors: [
      { name: '化学工程与工艺', scienceScore: 500, artsScore: null, plan: 80, fee: 5200, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 508, artsScore: null, plan: 60, fee: 5200, years: 4, desc: '' },
    ]
  },
  {
    id: 17, name: '成都工业学院', province: '四川', location: '成都', tier: '省属', type: '理工',
    batch: '本科二批', tags: ['省属','工科院校'],
    ownership: '公办', level: '本科', website: 'https://www.cdtu.edu.cn',
    desc: '四川省属工科院校。',
    historyScore: { science: { min: 492, avg: 505, max: 525, rank: 98000 }, arts: { min: 502, avg: 512, max: 528, rank: 21000 } },
    majors: [
      { name: '机械工程', scienceScore: 500, artsScore: null, plan: 80, fee: 5200, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 508, artsScore: null, plan: 60, fee: 5200, years: 4, desc: '' },
    ]
  },
  {
    id: 18, name: '成都医学院', province: '四川', location: '成都', tier: '省属', type: '医药',
    batch: '本科二批', tags: ['省属','医药院校'],
    ownership: '公办', level: '本科', website: 'https://www.cmc.edu.cn',
    desc: '四川省属医药院校。',
    historyScore: { science: { min: 515, avg: 530, max: 560, rank: 72000 }, arts: { min: 510, avg: 520, max: 540, rank: 19000 } },
    majors: [
      { name: '临床医学', scienceScore: 552, artsScore: null, plan: 120, fee: 6000, years: 5, desc: '' },
      { name: '护理学', scienceScore: 518, artsScore: 515, plan: 80, fee: 6000, years: 4, desc: '' },
    ]
  },
  {
    id: 19, name: '中国民用航空飞行学院', province: '四川', location: '广汉', tier: '省属', type: '理工',
    batch: '本科二批', tags: ['部属','民航特色'],
    ownership: '公办', level: '本科', website: 'https://www.cafuc.edu.cn',
    desc: '全球飞行训练规模最大的飞行院校。',
    historyScore: { science: { min: 500, avg: 515, max: 545, rank: 88000 }, arts: { min: 505, avg: 515, max: 535, rank: 20000 } },
    majors: [
      { name: '交通运输', scienceScore: 520, artsScore: 520, plan: 80, fee: 5200, years: 4, desc: '' },
      { name: '飞行器动力工程', scienceScore: 515, artsScore: null, plan: 60, fee: 5200, years: 4, desc: '' },
    ]
  },
];

// ====== 合并所有院校数据 ======
const UNIVERSITIES = [
  ...UNIVERSITIES_BEIJING,
  ...UNIVERSITIES_TIANJIN,
  ...UNIVERSITIES_HEBEI,
  ...UNIVERSITIES_SHANXI,
  ...UNIVERSITIES_NMG,
  ...UNIVERSITIES_LIAONING,
  ...UNIVERSITIES_JILIN,
  ...UNIVERSITIES_HEILONGJIANG,
  ...UNIVERSITIES_SHANGHAI,
  ...UNIVERSITIES_JIANGSU,
  ...UNIVERSITIES_ZHEJIANG,
  ...UNIVERSITIES_ANHUI,
  ...UNIVERSITIES_FUJIAN,
  ...UNIVERSITIES_JIANGXI,
  ...UNIVERSITIES_SHANDONG,
  ...UNIVERSITIES_HENAN,
  ...UNIVERSITIES_HUBEI,
  ...UNIVERSITIES_HUNAN,
  ...UNIVERSITIES_GUANGDONG,
  ...UNIVERSITIES_GUANGXI,
  ...UNIVERSITIES_HAINAN,
  ...UNIVERSITIES_CHONGQING,
  ...UNIVERSITIES_GUIZHOU,
  ...UNIVERSITIES_YUNNAN,
  ...UNIVERSITIES_TIBET,
  ...UNIVERSITIES_SICHUAN,
  ...UNIVERSITIES_SHAANXI,
  ...UNIVERSITIES_GANSU,
  ...UNIVERSITIES_QINGHAI,
  ...UNIVERSITIES_NINGXIA,
  ...UNIVERSITIES_XINJIANG,
  ...UNIVERSITIES_INTL,
];
