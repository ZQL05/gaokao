/**
 * 四川高考志愿填报模拟系统 - 全国院校数据库
 * 包含全国各省份公办/民办/本专科院校数据
 * 数据基于近年高考录取情况整理，仅供模拟参考
 */

// ====== 省控线（四川省） ======
const PROVINCE_CONTROL_LINES = {
  science: {
    '2024': { batch1: 539, batch2: 459, specialist: 150 },
    '2023': { batch1: 520, batch2: 433, specialist: 150 },
    '2022': { batch1: 515, batch2: 426, specialist: 150 },
  },
  arts: {
    '2024': { batch1: 529, batch2: 457, specialist: 150 },
    '2023': { batch1: 527, batch2: 458, specialist: 150 },
    '2022': { batch1: 538, batch2: 466, specialist: 150 },
  }
};

// ====== 工具函数 ======
function getUniversitiesByBatch(batch) {
  return UNIVERSITIES.filter(u => u.batch === batch);
}
function getAllBatches() {
  return [...new Set(UNIVERSITIES.map(u => u.batch))];
}
function getUniversityById(id) {
  return UNIVERSITIES.find(u => u.id === id);
}
function searchUniversities(keyword) {
  const kw = keyword.toLowerCase();
  return UNIVERSITIES.filter(u =>
    u.name.includes(kw) || u.province?.includes(kw) ||
    u.location.includes(kw) || u.type.includes(kw) ||
    (u.tags || []).some(t => t.includes(kw))
  );
}
function filterUniversitiesByScore(score, subject, batch) {
  const key = subject === 'science' ? 'science' : 'arts';
  return UNIVERSITIES.filter(u => {
    const h = u.historyScore;
    if (!h || !h[key]) return false;
    return score >= h[key].min - 30 && score <= h[key].max + 10;
  });
}

// ====== 全国高校数据 ======
// 按省份/地区组织
// 格式: { id, name, province, location, tier, type, batch, tags, ownership, level, historyScore, majors, ... }

let _nextId = 1000;

// 华北地区 ============================================
// ----- 北京 (985/211集中地) -----
const UNIVERSITIES_BEIJING = [
  {
    id: 101, name: '北京大学', province: '北京', location: '北京', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属','C9联盟'],
    ownership: '公办', level: '本科', website: 'https://www.pku.edu.cn',
    desc: '中国最顶尖的综合性大学之一，C9联盟成员，文理医工协调发展。',
    historyScore: { science: { min: 690, avg: 698, max: 710, rank: 100 }, arts: { min: 640, avg: 655, max: 670, rank: 50 } },
    majors: [
      { name: '数学类', scienceScore: 698, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '物理学类', scienceScore: 695, artsScore: null, plan: 25, fee: 5300, years: 4, desc: '国家基础科学基地' },
      { name: '化学类', scienceScore: 692, artsScore: null, plan: 25, fee: 5300, years: 4, desc: '' },
      { name: '计算机类', scienceScore: 700, artsScore: null, plan: 40, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '经济学类', scienceScore: 695, artsScore: 648, plan: 30, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '法学', scienceScore: 692, artsScore: 650, plan: 30, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '中国语言文学', scienceScore: null, artsScore: 652, plan: 20, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '临床医学', scienceScore: 700, artsScore: null, plan: 50, fee: 6000, years: 8, desc: '本博连读' },
    ]
  },
  {
    id: 102, name: '清华大学', province: '北京', location: '北京', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属','C9联盟'],
    ownership: '公办', level: '本科', website: 'https://www.tsinghua.edu.cn',
    desc: '中国最顶尖的工科院校，被誉为"红色工程师的摇篮"。',
    historyScore: { science: { min: 695, avg: 705, max: 720, rank: 50 }, arts: { min: 660, avg: 672, max: 685, rank: 10 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 708, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '电子信息类', scienceScore: 705, artsScore: null, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '自动化', scienceScore: 702, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '建筑学', scienceScore: 698, artsScore: null, plan: 20, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '经济与金融', scienceScore: 700, artsScore: 668, plan: 20, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '临床医学', scienceScore: 705, artsScore: null, plan: 30, fee: 6000, years: 8, desc: '协和合办' },
    ]
  },
  {
    id: 103, name: '中国人民大学', province: '北京', location: '北京', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.ruc.edu.cn',
    desc: '中国人文社会科学领域最顶尖的学府。',
    historyScore: { science: { min: 680, avg: 690, max: 705, rank: 400 }, arts: { min: 635, avg: 648, max: 660, rank: 100 } },
    majors: [
      { name: '经济学', scienceScore: 690, artsScore: 648, plan: 30, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '金融学', scienceScore: 695, artsScore: 650, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '法学', scienceScore: 688, artsScore: 645, plan: 40, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '新闻传播学', scienceScore: 685, artsScore: 640, plan: 25, fee: 5300, years: 4, desc: '' },
      { name: '统计学', scienceScore: 692, artsScore: null, plan: 20, fee: 5300, years: 4, desc: '国家一流专业' },
    ]
  },
  {
    id: 104, name: '北京航空航天大学', province: '北京', location: '北京', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','工信部直属'],
    ownership: '公办', level: '本科', website: 'https://www.buaa.edu.cn',
    desc: '新中国第一所航空航天高等学府，国防七子之一。',
    historyScore: { science: { min: 670, avg: 682, max: 698, rank: 1000 }, arts: { min: 610, avg: 620, max: 635, rank: 1500 } },
    majors: [
      { name: '航空航天工程', scienceScore: 685, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '计算机科学与技术', scienceScore: 682, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '电子信息工程', scienceScore: 678, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '软件工程', scienceScore: 676, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '自动化', scienceScore: 675, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 105, name: '北京理工大学', province: '北京', location: '北京', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','工信部直属'],
    ownership: '公办', level: '本科', website: 'https://www.bit.edu.cn',
    desc: '中国共产党创办的第一所理工科大学，国防七子之一。',
    historyScore: { science: { min: 660, avg: 672, max: 690, rank: 1800 }, arts: { min: 600, avg: 610, max: 625, rank: 2200 } },
    majors: [
      { name: '车辆工程', scienceScore: 675, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '兵器科学与技术', scienceScore: 670, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '王牌专业' },
      { name: '计算机科学与技术', scienceScore: 678, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '电子信息工程', scienceScore: 672, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '自动化', scienceScore: 668, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 106, name: '北京师范大学', province: '北京', location: '北京', tier: '985', type: '师范',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.bnu.edu.cn',
    desc: '中国最顶尖的师范类大学，以教师教育、文理基础学科为特色。',
    historyScore: { science: { min: 650, avg: 665, max: 680, rank: 2500 }, arts: { min: 615, avg: 628, max: 645, rank: 1000 } },
    majors: [
      { name: '教育学', scienceScore: 658, artsScore: 630, plan: 40, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '心理学', scienceScore: 668, artsScore: 635, plan: 30, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '数学与应用数学', scienceScore: 660, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 632, plan: 40, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '历史学', scienceScore: null, artsScore: 620, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 107, name: '中国农业大学', province: '北京', location: '北京', tier: '985', type: '农林',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.cau.edu.cn',
    desc: '中国农业领域的最高学府。',
    historyScore: { science: { min: 630, avg: 645, max: 665, rank: 5000 }, arts: { min: 585, avg: 595, max: 610, rank: 3000 } },
    majors: [
      { name: '农学', scienceScore: 640, artsScore: null, plan: 60, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '生物科学', scienceScore: 648, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '食品科学与工程', scienceScore: 645, artsScore: null, plan: 50, fee: 5300, years: 4, desc: '' },
      { name: '动物医学', scienceScore: 638, artsScore: null, plan: 40, fee: 5300, years: 5, desc: '' },
      { name: '经济学类', scienceScore: 635, artsScore: 588, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 108, name: '中央民族大学', province: '北京', location: '北京', tier: '985', type: '民族',
    batch: '本科一批', tags: ['985','211','双一流A类','国家民委直属'],
    ownership: '公办', level: '本科', website: 'https://www.muc.edu.cn',
    desc: '中国民族类最高学府。',
    historyScore: { science: { min: 615, avg: 630, max: 650, rank: 8000 }, arts: { min: 590, avg: 600, max: 620, rank: 2500 } },
    majors: [
      { name: '民族学', scienceScore: null, artsScore: 602, plan: 30, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '社会学', scienceScore: 618, artsScore: 595, plan: 25, fee: 5300, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 598, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '法学', scienceScore: 620, artsScore: 595, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 109, name: '北京交通大学', province: '北京', location: '北京', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.bjtu.edu.cn',
    desc: '教育部直属211高校，以交通科学与技术为特色。',
    historyScore: { science: { min: 630, avg: 645, max: 665, rank: 5000 }, arts: { min: 585, avg: 595, max: 610, rank: 3000 } },
    majors: [
      { name: '交通运输', scienceScore: 652, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '计算机科学与技术', scienceScore: 648, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '通信工程', scienceScore: 642, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '土木工程', scienceScore: 635, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '经济学', scienceScore: 632, artsScore: 590, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 110, name: '北京科技大学', province: '北京', location: '北京', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.ustb.edu.cn',
    desc: '以冶金、材料为特色的全国重点大学。',
    historyScore: { science: { min: 620, avg: 635, max: 655, rank: 6500 }, arts: { min: 575, avg: 585, max: 600, rank: 4000 } },
    majors: [
      { name: '材料科学与工程', scienceScore: 642, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '冶金工程', scienceScore: 630, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '特色专业' },
      { name: '计算机科学与技术', scienceScore: 640, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '机械工程', scienceScore: 628, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '自动化', scienceScore: 632, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 111, name: '北京邮电大学', province: '北京', location: '北京', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.bupt.edu.cn',
    desc: '中国信息通信领域的最高学府，"信息黄埔"。',
    historyScore: { science: { min: 640, avg: 655, max: 675, rank: 3500 }, arts: { min: 580, avg: 590, max: 605, rank: 3500 } },
    majors: [
      { name: '通信工程', scienceScore: 662, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '计算机科学与技术', scienceScore: 660, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '电子信息工程', scienceScore: 655, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '软件工程', scienceScore: 652, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '信息安全', scienceScore: 658, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 112, name: '北京化工大学', province: '北京', location: '北京', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.buct.edu.cn',
    desc: '以化工为特色的211重点大学。',
    historyScore: { science: { min: 600, avg: 615, max: 640, rank: 12000 }, arts: { min: 565, avg: 575, max: 590, rank: 5500 } },
    majors: [
      { name: '化学工程与工艺', scienceScore: 625, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '高分子材料与工程', scienceScore: 620, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 618, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '自动化', scienceScore: 610, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 113, name: '北京工业大学', province: '北京', location: '北京', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','北京市属'],
    ownership: '公办', level: '本科', website: 'https://www.bjut.edu.cn',
    desc: '北京市属211重点大学。',
    historyScore: { science: { min: 600, avg: 615, max: 635, rank: 12000 }, arts: { min: 565, avg: 575, max: 590, rank: 5500 } },
    majors: [
      { name: '土木工程', scienceScore: 618, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '计算机科学与技术', scienceScore: 622, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '机械工程', scienceScore: 608, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '电子信息工程', scienceScore: 615, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 114, name: '北京外国语大学', province: '北京', location: '北京', tier: '211', type: '语言',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.bfsu.edu.cn',
    desc: '中国外语类最高学府，开设百余种外语专业。',
    historyScore: { science: { min: 635, avg: 648, max: 665, rank: 4000 }, arts: { min: 610, avg: 622, max: 640, rank: 1500 } },
    majors: [
      { name: '英语', scienceScore: 642, artsScore: 625, plan: 50, fee: 6000, years: 4, desc: '国家特色专业' },
      { name: '翻译', scienceScore: 648, artsScore: 630, plan: 30, fee: 6000, years: 4, desc: '' },
      { name: '外交学', scienceScore: null, artsScore: 628, plan: 20, fee: 6000, years: 4, desc: '' },
      { name: '德语', scienceScore: null, artsScore: 620, plan: 20, fee: 6000, years: 4, desc: '' },
      { name: '法语', scienceScore: null, artsScore: 618, plan: 20, fee: 6000, years: 4, desc: '' },
    ]
  },
  {
    id: 115, name: '中国传媒大学', province: '北京', location: '北京', tier: '211', type: '语言',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.cuc.edu.cn',
    desc: '中国传媒领域的最高学府。',
    historyScore: { science: { min: 615, avg: 630, max: 650, rank: 8000 }, arts: { min: 600, avg: 612, max: 630, rank: 2000 } },
    majors: [
      { name: '新闻学', scienceScore: 630, artsScore: 618, plan: 30, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '广播电视编导', scienceScore: null, artsScore: null, plan: 30, fee: 10000, years: 4, desc: '', artOnly: true },
      { name: '播音与主持艺术', scienceScore: null, artsScore: null, plan: 30, fee: 10000, years: 4, desc: '', artOnly: true },
      { name: '广告学', scienceScore: 622, artsScore: 608, plan: 25, fee: 5300, years: 4, desc: '' },
      { name: '传播学', scienceScore: 625, artsScore: 610, plan: 25, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 116, name: '中央财经大学', province: '北京', location: '北京', tier: '211', type: '财经',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.cufe.edu.cn',
    desc: '中国财经类顶尖学府之一。',
    historyScore: { science: { min: 650, avg: 665, max: 682, rank: 2500 }, arts: { min: 620, avg: 635, max: 652, rank: 800 } },
    majors: [
      { name: '金融学', scienceScore: 672, artsScore: 640, plan: 40, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '会计学', scienceScore: 668, artsScore: 635, plan: 40, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '财政学', scienceScore: 660, artsScore: 628, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '经济学', scienceScore: 662, artsScore: 630, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '统计学', scienceScore: 658, artsScore: null, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 117, name: '对外经济贸易大学', province: '北京', location: '北京', tier: '211', type: '财经',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.uibe.edu.cn',
    desc: '中国对外经贸领域的顶尖学府。',
    historyScore: { science: { min: 640, avg: 655, max: 672, rank: 3500 }, arts: { min: 612, avg: 625, max: 642, rank: 1200 } },
    majors: [
      { name: '国际经济与贸易', scienceScore: 660, artsScore: 630, plan: 40, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '金融学', scienceScore: 662, artsScore: 632, plan: 35, fee: 5300, years: 4, desc: '' },
      { name: '会计学', scienceScore: 655, artsScore: 625, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '商务英语', scienceScore: null, artsScore: 622, plan: 20, fee: 6000, years: 4, desc: '' },
    ]
  },
  {
    id: 118, name: '中国政法大学', province: '北京', location: '北京', tier: '211', type: '政法',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.cupl.edu.cn',
    desc: '中国法学教育的最高学府。',
    historyScore: { science: { min: 640, avg: 655, max: 672, rank: 3500 }, arts: { min: 615, avg: 628, max: 645, rank: 1000 } },
    majors: [
      { name: '法学', scienceScore: 660, artsScore: 635, plan: 80, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '政治学', scienceScore: null, artsScore: 618, plan: 20, fee: 5300, years: 4, desc: '' },
      { name: '社会学', scienceScore: null, artsScore: 612, plan: 20, fee: 5300, years: 4, desc: '' },
      { name: '侦查学', scienceScore: 642, artsScore: null, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 119, name: '华北电力大学', province: '北京', location: '北京', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.ncepu.edu.cn',
    desc: '中国电力行业人才的摇篮。',
    historyScore: { science: { min: 610, avg: 625, max: 650, rank: 9000 }, arts: { min: 570, avg: 580, max: 595, rank: 4500 } },
    majors: [
      { name: '电气工程及其自动化', scienceScore: 640, artsScore: null, plan: 80, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '能源与动力工程', scienceScore: 625, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '自动化', scienceScore: 618, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 620, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 120, name: '北京体育大学', province: '北京', location: '北京', tier: '211', type: '体育',
    batch: '本科一批', tags: ['211','双一流','国家体育总局直属'],
    ownership: '公办', level: '本科', website: 'https://www.bsu.edu.cn',
    desc: '中国体育领域的最高学府。',
    historyScore: null,
    majors: [
      { name: '体育教育', scienceScore: null, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家特色专业', artOnly: true },
      { name: '运动训练', scienceScore: null, artsScore: null, plan: 80, fee: 5500, years: 4, desc: '', artOnly: true },
      { name: '新闻学', scienceScore: null, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '', artOnly: true },
    ]
  },
  // 北京民办院校
  {
    id: 121, name: '北京城市学院', province: '北京', location: '北京', tier: '民办', type: '综合',
    batch: '本科二批', tags: ['民办','市属'],
    ownership: '民办', level: '本科', website: 'https://www.bcu.edu.cn',
    desc: '北京市属民办普通本科院校。',
    historyScore: { science: { min: 470, avg: 495, max: 520, rank: 110000 }, arts: { min: 485, avg: 500, max: 518, rank: 26000 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 498, artsScore: null, plan: 60, fee: 18000, years: 4, desc: '' },
      { name: '会计学', scienceScore: 485, artsScore: 498, plan: 40, fee: 18000, years: 4, desc: '' },
      { name: '英语', scienceScore: null, artsScore: 495, plan: 30, fee: 18000, years: 4, desc: '' },
      { name: '土木工程', scienceScore: 488, artsScore: null, plan: 40, fee: 18000, years: 4, desc: '' },
    ]
  },
  // 北京专科院校
  {
    id: 122, name: '北京电子科技职业学院', province: '北京', location: '北京', tier: '专科', type: '理工',
    batch: '专科批', tags: ['专科','公办'],
    ownership: '公办', level: '专科', website: 'https://www.bpi.edu.cn',
    desc: '北京市属公办专科院校。',
    historyScore: { science: { min: 300, avg: 350, max: 400, rank: 200000 }, arts: { min: 300, avg: 350, max: 400, rank: 80000 } },
    majors: [
      { name: '电子信息工程技术', scienceScore: 360, artsScore: null, plan: 60, fee: 8000, years: 3, desc: '' },
      { name: '会计', scienceScore: null, artsScore: null, plan: 40, fee: 8000, years: 3, desc: '' },
      { name: '汽车检测与维修', scienceScore: 345, artsScore: null, plan: 50, fee: 8000, years: 3, desc: '' },
    ]
  },
];

// ----- 天津 -----
const UNIVERSITIES_TIANJIN = [
  {
    id: 131, name: '南开大学', province: '天津', location: '天津', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.nankai.edu.cn',
    desc: '中国著名综合性大学，周恩来总理母校。',
    historyScore: { science: { min: 655, avg: 668, max: 685, rank: 2200 }, arts: { min: 620, avg: 635, max: 652, rank: 800 } },
    majors: [
      { name: '数学类', scienceScore: 672, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '金融学', scienceScore: 668, artsScore: 638, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '化学', scienceScore: 665, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '历史学', scienceScore: null, artsScore: 630, plan: 20, fee: 5300, years: 4, desc: '' },
      { name: '经济学', scienceScore: 662, artsScore: 635, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 132, name: '天津大学', province: '天津', location: '天津', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.tju.edu.cn',
    desc: '中国第一所现代大学，以工科见长。',
    historyScore: { science: { min: 650, avg: 665, max: 682, rank: 2500 }, arts: { min: 605, avg: 615, max: 630, rank: 1800 } },
    majors: [
      { name: '建筑学', scienceScore: 672, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '水利工程', scienceScore: 660, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '机械工程', scienceScore: 658, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '电子信息工程', scienceScore: 662, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '化学工程与工艺', scienceScore: 655, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 133, name: '天津医科大学', province: '天津', location: '天津', tier: '211', type: '医药',
    batch: '本科一批', tags: ['211','双一流','天津市属'],
    ownership: '公办', level: '本科', website: 'https://www.tmu.edu.cn',
    desc: '天津市属211医药院校。',
    historyScore: { science: { min: 620, avg: 638, max: 660, rank: 5500 }, arts: { min: 575, avg: 585, max: 600, rank: 4000 } },
    majors: [
      { name: '临床医学', scienceScore: 650, artsScore: null, plan: 80, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '护理学', scienceScore: 625, artsScore: 580, plan: 40, fee: 6000, years: 4, desc: '' },
      { name: '药学', scienceScore: 630, artsScore: null, plan: 40, fee: 6000, years: 4, desc: '' },
      { name: '医学影像学', scienceScore: 640, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '' },
    ]
  },
  {
    id: 134, name: '天津财经大学', province: '天津', location: '天津', tier: '省属', type: '财经',
    batch: '本科一批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.tjufe.edu.cn',
    desc: '以财经管理为特色的天津市属重点大学。',
    historyScore: { science: { min: 575, avg: 590, max: 610, rank: 22000 }, arts: { min: 565, avg: 578, max: 595, rank: 5000 } },
    majors: [
      { name: '金融学', scienceScore: 598, artsScore: 585, plan: 50, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '会计学', scienceScore: 595, artsScore: 582, plan: 50, fee: 5300, years: 4, desc: '' },
      { name: '统计学', scienceScore: 588, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '国际经济与贸易', scienceScore: 580, artsScore: 570, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 135, name: '天津外国语大学', province: '天津', location: '天津', tier: '省属', type: '语言',
    batch: '本科二批', tags: ['省属'],
    ownership: '公办', level: '本科', website: 'https://www.tjfsu.edu.cn',
    desc: '天津市属外语类院校。',
    historyScore: { science: { min: 530, avg: 545, max: 568, rank: 55000 }, arts: { min: 545, avg: 555, max: 575, rank: 9000 } },
    majors: [
      { name: '英语', scienceScore: 545, artsScore: 560, plan: 50, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '德语', scienceScore: null, artsScore: 555, plan: 20, fee: 5300, years: 4, desc: '' },
      { name: '日语', scienceScore: null, artsScore: 552, plan: 25, fee: 5300, years: 4, desc: '' },
      { name: '翻译', scienceScore: 550, artsScore: 562, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  // 天津民办
  {
    id: 136, name: '天津仁爱学院', province: '天津', location: '天津', tier: '民办', type: '综合',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科', website: 'https://www.tjrac.edu.cn',
    desc: '民办本科院校。',
    historyScore: { science: { min: 460, avg: 478, max: 505, rank: 120000 }, arts: { min: 478, avg: 490, max: 510, rank: 28000 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 482, artsScore: null, plan: 50, fee: 16000, years: 4, desc: '' },
      { name: '会计学', scienceScore: 470, artsScore: 488, plan: 40, fee: 16000, years: 4, desc: '' },
    ]
  },
];

// ----- 河北 -----
const UNIVERSITIES_HEBEI = [
  {
    id: 141, name: '燕山大学', province: '河北', location: '秦皇岛', tier: '省属重点', type: '理工',
    batch: '本科一批', tags: ['省属重点','国防科工局共建'],
    ownership: '公办', level: '本科', website: 'https://www.ysu.edu.cn',
    desc: '河北省属重点大学，以机械工程为特色。',
    historyScore: { science: { min: 580, avg: 595, max: 620, rank: 18000 }, arts: { min: 565, avg: 575, max: 590, rank: 5500 } },
    majors: [
      { name: '机械工程', scienceScore: 602, artsScore: null, plan: 80, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '材料科学与工程', scienceScore: 595, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 598, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '自动化', scienceScore: 590, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '工商管理', scienceScore: 582, artsScore: 570, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 142, name: '河北工业大学', province: '河北', location: '天津', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','河北省属'],
    ownership: '公办', level: '本科', website: 'https://www.hebut.edu.cn',
    desc: '河北省属211高校，校址在天津，以工科为主。',
    historyScore: { science: { min: 600, avg: 615, max: 638, rank: 12000 }, arts: { min: 570, avg: 580, max: 595, rank: 4500 } },
    majors: [
      { name: '电气工程及其自动化', scienceScore: 625, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '化学工程与工艺', scienceScore: 612, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '机械工程', scienceScore: 615, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '材料科学与工程', scienceScore: 608, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 143, name: '河北大学', province: '河北', location: '保定', tier: '省属重点', type: '综合',
    batch: '本科一批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.hbu.edu.cn',
    desc: '河北省属重点综合性大学。',
    historyScore: { science: { min: 545, avg: 560, max: 585, rank: 40000 }, arts: { min: 555, avg: 565, max: 580, rank: 7000 } },
    majors: [
      { name: '汉语言文学', scienceScore: null, artsScore: 570, plan: 50, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '新闻学', scienceScore: 555, artsScore: 565, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 562, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '经济统计学', scienceScore: 555, artsScore: 560, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 144, name: '河北师范大学', province: '河北', location: '石家庄', tier: '省属重点', type: '师范',
    batch: '本科一批', tags: ['省属重点','师范院校'],
    ownership: '公办', level: '本科', website: 'https://www.hebtu.edu.cn',
    desc: '河北省属重点师范大学。',
    historyScore: { science: { min: 530, avg: 545, max: 570, rank: 55000 }, arts: { min: 545, avg: 558, max: 575, rank: 8500 } },
    majors: [
      { name: '数学与应用数学', scienceScore: 550, artsScore: null, plan: 60, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '教育学', scienceScore: 535, artsScore: 555, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 560, plan: 60, fee: 5300, years: 4, desc: '' },
      { name: '英语', scienceScore: 540, artsScore: 555, plan: 40, fee: 5300, years: 4, desc: '' },
    ]
  },
  // 河北民办
  {
    id: 145, name: '河北传媒学院', province: '河北', location: '石家庄', tier: '民办', type: '艺术',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科', website: 'https://www.hebic.cn',
    desc: '民办传媒类本科院校。',
    historyScore: { science: { min: 445, avg: 465, max: 490, rank: 135000 }, arts: { min: 465, avg: 480, max: 500, rank: 32000 } },
    majors: [
      { name: '广播电视编导', scienceScore: null, artsScore: null, plan: 40, fee: 16000, years: 4, desc: '', artOnly: true },
      { name: '播音与主持艺术', scienceScore: null, artsScore: null, plan: 30, fee: 16000, years: 4, desc: '', artOnly: true },
      { name: '新闻学', scienceScore: 465, artsScore: 480, plan: 20, fee: 15000, years: 4, desc: '' },
    ]
  },
  // 河北专科
  {
    id: 146, name: '河北工业职业技术学院', province: '河北', location: '石家庄', tier: '专科', type: '理工',
    batch: '专科批', tags: ['专科','公办'],
    ownership: '公办', level: '专科', website: 'https://www.hbcit.edu.cn',
    desc: '河北省公办专科院校。',
    historyScore: { science: { min: 280, avg: 330, max: 380, rank: 220000 }, arts: { min: 280, avg: 330, max: 380, rank: 85000 } },
    majors: [
      { name: '机械制造与自动化', scienceScore: 340, artsScore: null, plan: 60, fee: 7000, years: 3, desc: '' },
      { name: '计算机应用技术', scienceScore: 350, artsScore: null, plan: 50, fee: 7000, years: 3, desc: '' },
    ]
  },
];

// ----- 山西 -----
const UNIVERSITIES_SHANXI = [
  {
    id: 151, name: '山西大学', province: '山西', location: '太原', tier: '双一流', type: '综合',
    batch: '本科一批', tags: ['双一流','省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.sxu.edu.cn',
    desc: '山西省属重点综合性大学。',
    historyScore: { science: { min: 540, avg: 555, max: 580, rank: 45000 }, arts: { min: 550, avg: 562, max: 580, rank: 7500 } },
    majors: [
      { name: '物理学', scienceScore: 562, artsScore: null, plan: 40, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '计算机科学与技术', scienceScore: 558, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 565, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '哲学', scienceScore: null, artsScore: 558, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 152, name: '太原理工大学', province: '山西', location: '太原', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','山西省属'],
    ownership: '公办', level: '本科', website: 'https://www.tyut.edu.cn',
    desc: '山西省唯一211高校，以工科为主。',
    historyScore: { science: { min: 580, avg: 595, max: 620, rank: 18000 }, arts: { min: 555, avg: 565, max: 580, rank: 6500 } },
    majors: [
      { name: '化学工程与工艺', scienceScore: 598, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '机械设计制造及其自动化', scienceScore: 595, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '采矿工程', scienceScore: 585, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 600, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 153, name: '中北大学', province: '山西', location: '太原', tier: '省属', type: '理工',
    batch: '本科二批', tags: ['省属','军工特色'],
    ownership: '公办', level: '本科', website: 'https://www.nuc.edu.cn',
    desc: '山西省属理工院校，军工特色鲜明。',
    historyScore: { science: { min: 510, avg: 525, max: 550, rank: 75000 }, arts: { min: 520, avg: 530, max: 545, rank: 15000 } },
    majors: [
      { name: '兵器科学与技术', scienceScore: 535, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '特色专业' },
      { name: '机械工程', scienceScore: 525, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 530, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 154, name: '山西医科大学', province: '山西', location: '太原', tier: '省属', type: '医药',
    batch: '本科二批', tags: ['省属','医药院校'],
    ownership: '公办', level: '本科', website: 'https://www.sxmu.edu.cn',
    desc: '山西省属医药院校。',
    historyScore: { science: { min: 530, avg: 548, max: 580, rank: 58000 }, arts: { min: 530, avg: 540, max: 560, rank: 12000 } },
    majors: [
      { name: '临床医学', scienceScore: 565, artsScore: null, plan: 100, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '麻醉学', scienceScore: 555, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '' },
      { name: '护理学', scienceScore: 532, artsScore: 535, plan: 60, fee: 6000, years: 4, desc: '' },
      { name: '药学', scienceScore: 540, artsScore: null, plan: 40, fee: 6000, years: 4, desc: '' },
    ]
  },
  // 山西民办/专科
  {
    id: 155, name: '山西工商学院', province: '山西', location: '太原', tier: '民办', type: '财经',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科', website: 'https://www.sxtbu.edu.cn',
    desc: '民办本科财经类院校。',
    historyScore: { science: { min: 435, avg: 455, max: 480, rank: 140000 }, arts: { min: 455, avg: 470, max: 490, rank: 35000 } },
    majors: [
      { name: '会计学', scienceScore: 462, artsScore: 475, plan: 50, fee: 15000, years: 4, desc: '' },
      { name: '工商管理', scienceScore: 452, artsScore: 468, plan: 40, fee: 15000, years: 4, desc: '' },
    ]
  },
];

// ----- 内蒙古 -----
const UNIVERSITIES_NMG = [
  {
    id: 161, name: '内蒙古大学', province: '内蒙古', location: '呼和浩特', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','内蒙古属'],
    ownership: '公办', level: '本科', website: 'https://www.imu.edu.cn',
    desc: '内蒙古唯一211高校。',
    historyScore: { science: { min: 530, avg: 548, max: 575, rank: 58000 }, arts: { min: 545, avg: 555, max: 575, rank: 8500 } },
    majors: [
      { name: '生物学', scienceScore: 555, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '国家一流专业' },
      { name: '蒙古语言文学', scienceScore: null, artsScore: 560, plan: 30, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '计算机科学与技术', scienceScore: 550, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '经济学', scienceScore: 540, artsScore: 548, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 162, name: '内蒙古科技大学', province: '内蒙古', location: '包头', tier: '省属', type: '理工',
    batch: '本科二批', tags: ['省属'],
    ownership: '公办', level: '本科', website: 'https://www.imust.cn',
    desc: '以冶金、矿业为特色的省属院校。',
    historyScore: { science: { min: 470, avg: 485, max: 510, rank: 110000 }, arts: { min: 485, avg: 495, max: 510, rank: 26000 } },
    majors: [
      { name: '冶金工程', scienceScore: 492, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '机械设计制造及其自动化', scienceScore: 488, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '土木工程', scienceScore: 480, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 163, name: '内蒙古工业大学', province: '内蒙古', location: '呼和浩特', tier: '省属', type: '理工',
    batch: '本科二批', tags: ['省属'],
    ownership: '公办', level: '本科', website: 'https://www.imut.edu.cn',
    desc: '内蒙古自治区属理工院校。',
    historyScore: { science: { min: 460, avg: 478, max: 500, rank: 125000 }, arts: { min: 478, avg: 488, max: 505, rank: 29000 } },
    majors: [
      { name: '机械工程', scienceScore: 485, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '能源与动力工程', scienceScore: 480, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '化学工程与工艺', scienceScore: 478, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
];

// 东北地区 ============================================
// ----- 辽宁 -----
const UNIVERSITIES_LIAONING = [
  {
    id: 171, name: '大连理工大学', province: '辽宁', location: '大连', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.dlut.edu.cn',
    desc: '东北地区顶尖工科院校。',
    historyScore: { science: { min: 640, avg: 655, max: 675, rank: 3500 }, arts: { min: 590, avg: 600, max: 615, rank: 2500 } },
    majors: [
      { name: '化学工程与工艺', scienceScore: 658, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '机械设计制造及其自动化', scienceScore: 655, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '船舶与海洋工程', scienceScore: 660, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '特色专业' },
      { name: '计算机科学与技术', scienceScore: 658, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '土木工程', scienceScore: 650, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 172, name: '东北大学', province: '辽宁', location: '沈阳', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.neu.edu.cn',
    desc: '东北地区老牌工科强校。',
    historyScore: { science: { min: 625, avg: 640, max: 660, rank: 5200 }, arts: { min: 580, avg: 590, max: 605, rank: 3500 } },
    majors: [
      { name: '自动化', scienceScore: 648, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '计算机科学与技术', scienceScore: 645, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '冶金工程', scienceScore: 635, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '机械工程', scienceScore: 638, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 173, name: '辽宁大学', province: '辽宁', location: '沈阳', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','辽宁省属'],
    ownership: '公办', level: '本科', website: 'https://www.lnu.edu.cn',
    desc: '辽宁省属211综合性大学。',
    historyScore: { science: { min: 575, avg: 590, max: 610, rank: 20000 }, arts: { min: 565, avg: 578, max: 595, rank: 5000 } },
    majors: [
      { name: '经济学', scienceScore: 595, artsScore: 585, plan: 30, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '金融学', scienceScore: 598, artsScore: 588, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '法学', scienceScore: 588, artsScore: 580, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 575, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 174, name: '大连海事大学', province: '辽宁', location: '大连', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','交通运输部直属'],
    ownership: '公办', level: '本科', website: 'https://www.dlmu.edu.cn',
    desc: '中国海事领域最高学府。',
    historyScore: { science: { min: 590, avg: 605, max: 625, rank: 15000 }, arts: { min: 568, avg: 578, max: 595, rank: 4500 } },
    majors: [
      { name: '航海技术', scienceScore: 608, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '轮机工程', scienceScore: 600, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '交通运输', scienceScore: 610, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '法学（海商法）', scienceScore: 605, artsScore: 580, plan: 30, fee: 5300, years: 4, desc: '特色方向' },
    ]
  },
  {
    id: 175, name: '东北财经大学', province: '辽宁', location: '大连', tier: '省属重点', type: '财经',
    batch: '本科一批', tags: ['省属重点','财经院校'],
    ownership: '公办', level: '本科', website: 'https://www.dufe.edu.cn',
    desc: '中国财经类院校中的佼佼者。',
    historyScore: { science: { min: 600, avg: 615, max: 635, rank: 11000 }, arts: { min: 580, avg: 592, max: 610, rank: 3200 } },
    majors: [
      { name: '会计学', scienceScore: 622, artsScore: 598, plan: 50, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '财政学', scienceScore: 615, artsScore: 592, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '金融学', scienceScore: 620, artsScore: 595, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '统计学', scienceScore: 610, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 176, name: '中国医科大学', province: '辽宁', location: '沈阳', tier: '省属重点', type: '医药',
    batch: '本科一批', tags: ['省属重点','医药院校'],
    ownership: '公办', level: '本科', website: 'https://www.cmu.edu.cn',
    desc: '中国共产党最早创建的医学院校。',
    historyScore: { science: { min: 610, avg: 628, max: 655, rank: 7000 }, arts: null },
    majors: [
      { name: '临床医学', scienceScore: 645, artsScore: null, plan: 120, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '麻醉学', scienceScore: 632, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '' },
      { name: '医学影像学', scienceScore: 628, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '' },
      { name: '法医学', scienceScore: 620, artsScore: null, plan: 20, fee: 6000, years: 5, desc: '' },
    ]
  },
  // 辽宁民办
  {
    id: 177, name: '大连东软信息学院', province: '辽宁', location: '大连', tier: '民办', type: '理工',
    batch: '本科二批', tags: ['民办','IT特色'],
    ownership: '民办', level: '本科', website: 'https://www.neusoft.edu.cn',
    desc: '以IT教育为特色的民办本科院校。',
    historyScore: { science: { min: 450, avg: 470, max: 495, rank: 130000 }, arts: { min: 468, avg: 485, max: 505, rank: 30000 } },
    majors: [
      { name: '软件工程', scienceScore: 478, artsScore: null, plan: 80, fee: 20000, years: 4, desc: '特色专业' },
      { name: '计算机科学与技术', scienceScore: 475, artsScore: null, plan: 60, fee: 20000, years: 4, desc: '' },
      { name: '数字媒体技术', scienceScore: 468, artsScore: null, plan: 40, fee: 20000, years: 4, desc: '' },
      { name: '电子商务', scienceScore: 458, artsScore: 480, plan: 30, fee: 20000, years: 4, desc: '' },
    ]
  },
  // 辽宁专科
  {
    id: 178, name: '辽宁省交通高等专科学校', province: '辽宁', location: '沈阳', tier: '专科', type: '理工',
    batch: '专科批', tags: ['专科','公办'],
    ownership: '公办', level: '专科', website: 'https://www.lncc.edu.cn',
    desc: '辽宁省公办专科院校。',
    historyScore: { science: { min: 300, avg: 350, max: 400, rank: 200000 }, arts: { min: 300, avg: 340, max: 390, rank: 82000 } },
    majors: [
      { name: '道路桥梁工程技术', scienceScore: 365, artsScore: null, plan: 60, fee: 7000, years: 3, desc: '' },
      { name: '汽车检测与维修', scienceScore: 355, artsScore: null, plan: 50, fee: 7000, years: 3, desc: '' },
    ]
  },
];

// ----- 吉林 -----
const UNIVERSITIES_JILIN = [
  {
    id: 181, name: '吉林大学', province: '吉林', location: '长春', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.jlu.edu.cn',
    desc: '中国办学规模最大的综合性大学之一。',
    historyScore: { science: { min: 620, avg: 638, max: 660, rank: 5500 }, arts: { min: 590, avg: 602, max: 620, rank: 2500 } },
    majors: [
      { name: '车辆工程', scienceScore: 648, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '临床医学', scienceScore: 650, artsScore: null, plan: 80, fee: 6000, years: 5, desc: '白求恩医学部' },
      { name: '计算机科学与技术', scienceScore: 640, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '法学', scienceScore: 638, artsScore: 605, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '化学', scienceScore: 635, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '国家基础科学基地' },
    ]
  },
  {
    id: 182, name: '东北师范大学', province: '吉林', location: '长春', tier: '211', type: '师范',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.nenu.edu.cn',
    desc: '教育部直属211师范院校。',
    historyScore: { science: { min: 590, avg: 605, max: 625, rank: 15000 }, arts: { min: 575, avg: 585, max: 600, rank: 4000 } },
    majors: [
      { name: '教育学', scienceScore: 600, artsScore: 588, plan: 40, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '心理学', scienceScore: 605, artsScore: 585, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 590, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '数学与应用数学', scienceScore: 608, artsScore: null, plan: 40, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 183, name: '长春理工大学', province: '吉林', location: '长春', tier: '省属重点', type: '理工',
    batch: '本科二批', tags: ['省属重点','光电特色'],
    ownership: '公办', level: '本科', website: 'https://www.cust.edu.cn',
    desc: '以光电技术为特色的省属重点大学。',
    historyScore: { science: { min: 520, avg: 535, max: 560, rank: 68000 }, arts: { min: 528, avg: 538, max: 555, rank: 13000 } },
    majors: [
      { name: '光电信息科学与工程', scienceScore: 548, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '计算机科学与技术', scienceScore: 540, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '机械设计制造及其自动化', scienceScore: 532, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '电子信息工程', scienceScore: 535, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 184, name: '延边大学', province: '吉林', location: '延吉', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','吉林省属'],
    ownership: '公办', level: '本科', website: 'https://www.ybu.edu.cn',
    desc: '吉林省属211综合性大学。',
    historyScore: { science: { min: 530, avg: 545, max: 570, rank: 58000 }, arts: { min: 545, avg: 555, max: 575, rank: 8500 } },
    majors: [
      { name: '朝鲜语', scienceScore: null, artsScore: 562, plan: 30, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '临床医学', scienceScore: 555, artsScore: null, plan: 50, fee: 6000, years: 5, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 555, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  // 吉林民办
  {
    id: 185, name: '长春财经学院', province: '吉林', location: '长春', tier: '民办', type: '财经',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科', website: 'https://www.ccufe.edu.cn',
    desc: '民办财经类本科院校。',
    historyScore: { science: { min: 430, avg: 448, max: 475, rank: 148000 }, arts: { min: 450, avg: 465, max: 485, rank: 36000 } },
    majors: [
      { name: '会计学', scienceScore: 455, artsScore: 470, plan: 50, fee: 15000, years: 4, desc: '' },
      { name: '金融学', scienceScore: 450, artsScore: 465, plan: 40, fee: 15000, years: 4, desc: '' },
    ]
  },
];

// ----- 黑龙江 -----
const UNIVERSITIES_HEILONGJIANG = [
  {
    id: 191, name: '哈尔滨工业大学', province: '黑龙江', location: '哈尔滨', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','工信部直属','C9联盟'],
    ownership: '公办', level: '本科', website: 'https://www.hit.edu.cn',
    desc: '中国顶尖工科院校，C9联盟成员，航天领域的翘楚。',
    historyScore: { science: { min: 660, avg: 675, max: 695, rank: 1500 }, arts: { min: 600, avg: 610, max: 625, rank: 2200 } },
    majors: [
      { name: '航天工程', scienceScore: 680, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '计算机科学与技术', scienceScore: 678, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '机械工程', scienceScore: 672, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '自动化', scienceScore: 670, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '材料科学与工程', scienceScore: 668, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '通信工程', scienceScore: 675, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 192, name: '哈尔滨工程大学', province: '黑龙江', location: '哈尔滨', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','工信部直属'],
    ownership: '公办', level: '本科', website: 'https://www.hrbeu.edu.cn',
    desc: '国防七子之一，以船舶和海洋工程为特色。',
    historyScore: { science: { min: 610, avg: 625, max: 650, rank: 9000 }, arts: { min: 570, avg: 580, max: 595, rank: 4500 } },
    majors: [
      { name: '船舶与海洋工程', scienceScore: 638, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '水声工程', scienceScore: 632, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '特色专业' },
      { name: '核工程与核技术', scienceScore: 635, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 628, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 193, name: '东北林业大学', province: '黑龙江', location: '哈尔滨', tier: '211', type: '农林',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.nefu.edu.cn',
    desc: '教育部直属211农林院校。',
    historyScore: { science: { min: 555, avg: 570, max: 595, rank: 35000 }, arts: { min: 555, avg: 565, max: 580, rank: 7000 } },
    majors: [
      { name: '林学', scienceScore: 578, artsScore: null, plan: 40, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '森林工程', scienceScore: 572, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '野生动物与自然保护区管理', scienceScore: 568, artsScore: null, plan: 20, fee: 5300, years: 4, desc: '' },
      { name: '会计学', scienceScore: 568, artsScore: 562, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 194, name: '东北农业大学', province: '黑龙江', location: '哈尔滨', tier: '211', type: '农林',
    batch: '本科一批', tags: ['211','双一流','黑龙江省属'],
    ownership: '公办', level: '本科', website: 'https://www.neau.edu.cn',
    desc: '黑龙江省属211农林院校。',
    historyScore: { science: { min: 550, avg: 565, max: 590, rank: 40000 }, arts: { min: 550, avg: 560, max: 575, rank: 8000 } },
    majors: [
      { name: '农学', scienceScore: 570, artsScore: null, plan: 50, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '食品科学与工程', scienceScore: 568, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '动物医学', scienceScore: 565, artsScore: null, plan: 40, fee: 5300, years: 5, desc: '' },
      { name: '会计学', scienceScore: 560, artsScore: 558, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 195, name: '哈尔滨医科大学', province: '黑龙江', location: '哈尔滨', tier: '省属重点', type: '医药',
    batch: '本科一批', tags: ['省属重点','医药院校'],
    ownership: '公办', level: '本科', website: 'https://www.hrbmu.edu.cn',
    desc: '黑龙江省属重点医药院校。',
    historyScore: { science: { min: 590, avg: 608, max: 635, rank: 14000 }, arts: null },
    majors: [
      { name: '临床医学', scienceScore: 625, artsScore: null, plan: 100, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '麻醉学', scienceScore: 615, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '' },
      { name: '药学', scienceScore: 600, artsScore: null, plan: 40, fee: 6000, years: 4, desc: '' },
      { name: '预防医学', scienceScore: 595, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '' },
    ]
  },
  {
    id: 196, name: '黑龙江大学', province: '黑龙江', location: '哈尔滨', tier: '省属重点', type: '综合',
    batch: '本科一批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.hlju.edu.cn',
    desc: '黑龙江省属重点综合性大学。',
    historyScore: { science: { min: 520, avg: 535, max: 560, rank: 68000 }, arts: { min: 538, avg: 548, max: 565, rank: 10500 } },
    majors: [
      { name: '俄语', scienceScore: null, artsScore: 555, plan: 40, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '汉语言文学', scienceScore: null, artsScore: 550, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 538, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '法学', scienceScore: 530, artsScore: 545, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  // 黑龙江民办/专科
  {
    id: 197, name: '哈尔滨华德学院', province: '黑龙江', location: '哈尔滨', tier: '民办', type: '理工',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科', website: 'https://www.hhdu.edu.cn',
    desc: '民办本科理工院校。',
    historyScore: { science: { min: 420, avg: 440, max: 470, rank: 155000 }, arts: { min: 440, avg: 455, max: 478, rank: 40000 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 448, artsScore: null, plan: 40, fee: 16000, years: 4, desc: '' },
      { name: '土木工程', scienceScore: 440, artsScore: null, plan: 40, fee: 16000, years: 4, desc: '' },
    ]
  },
  {
    id: 198, name: '黑龙江建筑职业技术学院', province: '黑龙江', location: '哈尔滨', tier: '专科', type: '理工',
    batch: '专科批', tags: ['专科','公办'],
    ownership: '公办', level: '专科', website: 'https://www.hict.org.cn',
    desc: '公办专科院校，建筑类特色。',
    historyScore: { science: { min: 260, avg: 310, max: 370, rank: 230000 }, arts: { min: 270, avg: 320, max: 370, rank: 90000 } },
    majors: [
      { name: '建筑工程技术', scienceScore: 320, artsScore: null, plan: 60, fee: 7000, years: 3, desc: '' },
      { name: '工程造价', scienceScore: 330, artsScore: null, plan: 40, fee: 7000, years: 3, desc: '' },
    ]
  },
];

// 华东地区 ============================================
// ----- 上海 -----
const UNIVERSITIES_SHANGHAI = [
  {
    id: 201, name: '复旦大学', province: '上海', location: '上海', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属','C9联盟'],
    ownership: '公办', level: '本科', website: 'https://www.fudan.edu.cn',
    desc: '中国顶尖综合性大学之一，C9联盟成员。',
    historyScore: { science: { min: 682, avg: 692, max: 708, rank: 300 }, arts: { min: 638, avg: 650, max: 665, rank: 60 } },
    majors: [
      { name: '经济学类', scienceScore: 695, artsScore: 652, plan: 30, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '临床医学', scienceScore: 695, artsScore: null, plan: 60, fee: 6500, years: 8, desc: '本博连读' },
      { name: '新闻传播学', scienceScore: 688, artsScore: 645, plan: 20, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 690, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '法学', scienceScore: 685, artsScore: 642, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 202, name: '上海交通大学', province: '上海', location: '上海', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属','C9联盟'],
    ownership: '公办', level: '本科', website: 'https://www.sjtu.edu.cn',
    desc: '中国顶尖高校之一，以工科、医学见长。',
    historyScore: { science: { min: 685, avg: 695, max: 712, rank: 200 }, arts: { min: 635, avg: 645, max: 660, rank: 100 } },
    majors: [
      { name: '电子信息类（IEEE试点班）', scienceScore: 700, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '王牌专业' },
      { name: '人工智能', scienceScore: 698, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
      { name: '临床医学', scienceScore: 698, artsScore: null, plan: 60, fee: 6500, years: 8, desc: '本博连读' },
      { name: '机械工程', scienceScore: 692, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '船舶与海洋工程', scienceScore: 688, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 203, name: '同济大学', province: '上海', location: '上海', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.tongji.edu.cn',
    desc: '以土木建筑和德国特色著称的顶尖工科院校。',
    historyScore: { science: { min: 660, avg: 675, max: 695, rank: 1500 }, arts: { min: 610, avg: 620, max: 635, rank: 1500 } },
    majors: [
      { name: '土木工程', scienceScore: 680, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '建筑学', scienceScore: 682, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '交通工程', scienceScore: 672, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 672, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '车辆工程', scienceScore: 675, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 204, name: '华东师范大学', province: '上海', location: '上海', tier: '985', type: '师范',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.ecnu.edu.cn',
    desc: '中国最顶尖的师范院校之一。',
    historyScore: { science: { min: 645, avg: 660, max: 678, rank: 3000 }, arts: { min: 615, avg: 628, max: 645, rank: 1000 } },
    majors: [
      { name: '教育学', scienceScore: 655, artsScore: 630, plan: 30, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '心理学', scienceScore: 662, artsScore: 632, plan: 30, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '汉语言文学', scienceScore: null, artsScore: 635, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '数学与应用数学', scienceScore: 658, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '软件工程', scienceScore: 655, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 205, name: '上海财经大学', province: '上海', location: '上海', tier: '211', type: '财经',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.shufe.edu.cn',
    desc: '中国财经类顶尖学府。',
    historyScore: { science: { min: 655, avg: 670, max: 688, rank: 2000 }, arts: { min: 625, avg: 638, max: 655, rank: 700 } },
    majors: [
      { name: '会计学', scienceScore: 678, artsScore: 642, plan: 40, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '金融学', scienceScore: 680, artsScore: 645, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '经济学', scienceScore: 672, artsScore: 638, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '统计学', scienceScore: 668, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 206, name: '华东理工大学', province: '上海', location: '上海', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.ecust.edu.cn',
    desc: '以化工为特色的211重点大学。',
    historyScore: { science: { min: 620, avg: 635, max: 655, rank: 6500 }, arts: { min: 575, avg: 585, max: 600, rank: 4000 } },
    majors: [
      { name: '化学工程与工艺', scienceScore: 642, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '制药工程', scienceScore: 638, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '高分子材料与工程', scienceScore: 635, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 635, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 207, name: '上海外国语大学', province: '上海', location: '上海', tier: '211', type: '语言',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.shisu.edu.cn',
    desc: '中国外语类顶尖学府。',
    historyScore: { science: { min: 630, avg: 645, max: 662, rank: 4500 }, arts: { min: 610, avg: 622, max: 640, rank: 1500 } },
    majors: [
      { name: '英语', scienceScore: 645, artsScore: 628, plan: 40, fee: 6000, years: 4, desc: '国家特色专业' },
      { name: '翻译', scienceScore: 650, artsScore: 632, plan: 20, fee: 6000, years: 4, desc: '' },
      { name: '德语', scienceScore: null, artsScore: 625, plan: 20, fee: 6000, years: 4, desc: '' },
      { name: '日语', scienceScore: null, artsScore: 620, plan: 20, fee: 6000, years: 4, desc: '' },
    ]
  },
  {
    id: 208, name: '东华大学', province: '上海', location: '上海', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.dhu.edu.cn',
    desc: '以纺织、服装为特色的211高校。',
    historyScore: { science: { min: 600, avg: 615, max: 635, rank: 11000 }, arts: { min: 570, avg: 580, max: 595, rank: 4500 } },
    majors: [
      { name: '纺织工程', scienceScore: 620, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '材料科学与工程', scienceScore: 615, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 618, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 209, name: '上海大学', province: '上海', location: '上海', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','上海市属'],
    ownership: '公办', level: '本科', website: 'https://www.shu.edu.cn',
    desc: '上海市属211综合性大学。',
    historyScore: { science: { min: 610, avg: 625, max: 648, rank: 8500 }, arts: { min: 580, avg: 590, max: 605, rank: 3200 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 632, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '通信工程', scienceScore: 628, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '金融学', scienceScore: 625, artsScore: 595, plan: 20, fee: 5500, years: 4, desc: '' },
      { name: '社会学', scienceScore: null, artsScore: 590, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 210, name: '上海建桥学院', province: '上海', location: '上海', tier: '民办', type: '综合',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科', website: 'https://www.gench.edu.cn',
    desc: '上海民办本科院校。',
    historyScore: { science: { min: 465, avg: 485, max: 510, rank: 115000 }, arts: { min: 485, avg: 498, max: 515, rank: 27000 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 492, artsScore: null, plan: 50, fee: 20000, years: 4, desc: '' },
      { name: '会计学', scienceScore: 482, artsScore: 495, plan: 40, fee: 20000, years: 4, desc: '' },
      { name: '新闻学', scienceScore: null, artsScore: 492, plan: 20, fee: 20000, years: 4, desc: '' },
    ]
  },
  {
    id: 211, name: '上海工艺美术职业学院', province: '上海', location: '上海', tier: '专科', type: '艺术',
    batch: '专科批', tags: ['专科','公办'],
    ownership: '公办', level: '专科', website: 'https://www.gymy.cn',
    desc: '上海公办艺术类专科院校。',
    historyScore: { science: { min: 250, avg: 300, max: 360, rank: 240000 }, arts: { min: 280, avg: 330, max: 380, rank: 85000 } },
    majors: [
      { name: '工艺美术品设计', scienceScore: null, artsScore: null, plan: 30, fee: 8000, years: 3, desc: '', artOnly: true },
      { name: '环境艺术设计', scienceScore: null, artsScore: null, plan: 30, fee: 8000, years: 3, desc: '', artOnly: true },
    ]
  },
];

// ----- 江苏 -----
const UNIVERSITIES_JIANGSU = [
  {
    id: 221, name: '南京大学', province: '江苏', location: '南京', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属','C9联盟'],
    ownership: '公办', level: '本科', website: 'https://www.nju.edu.cn',
    desc: '中国顶尖综合性大学之一，C9联盟成员。',
    historyScore: { science: { min: 672, avg: 685, max: 700, rank: 600 }, arts: { min: 632, avg: 645, max: 660, rank: 120 } },
    majors: [
      { name: '天文学', scienceScore: 690, artsScore: null, plan: 15, fee: 5500, years: 4, desc: '王牌专业' },
      { name: '计算机科学与技术', scienceScore: 688, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '经济学类', scienceScore: 682, artsScore: 648, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 642, plan: 20, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '临床医学', scienceScore: 685, artsScore: null, plan: 30, fee: 6500, years: 5, desc: '' },
    ]
  },
  {
    id: 222, name: '东南大学', province: '江苏', location: '南京', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.seu.edu.cn',
    desc: '以建筑、土木、电子为特色的顶尖工科院校。',
    historyScore: { science: { min: 650, avg: 665, max: 685, rank: 2200 }, arts: { min: 605, avg: 615, max: 630, rank: 1800 } },
    majors: [
      { name: '建筑学', scienceScore: 672, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '土木工程', scienceScore: 665, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '电子信息工程', scienceScore: 668, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 665, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '交通工程', scienceScore: 660, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 223, name: '南京航空航天大学', province: '江苏', location: '南京', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','工信部直属'],
    ownership: '公办', level: '本科', website: 'https://www.nuaa.edu.cn',
    desc: '国防七子之一，以航空航天为特色。',
    historyScore: { science: { min: 630, avg: 645, max: 665, rank: 4500 }, arts: { min: 580, avg: 590, max: 605, rank: 3500 } },
    majors: [
      { name: '飞行器设计与工程', scienceScore: 655, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '机械工程', scienceScore: 645, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 648, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '自动化', scienceScore: 642, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 224, name: '南京理工大学', province: '江苏', location: '南京', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','工信部直属'],
    ownership: '公办', level: '本科', website: 'https://www.njust.edu.cn',
    desc: '国防七子之一，以兵器科学为特色。',
    historyScore: { science: { min: 620, avg: 635, max: 655, rank: 6500 }, arts: { min: 575, avg: 585, max: 600, rank: 4000 } },
    majors: [
      { name: '兵器科学与技术', scienceScore: 648, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '王牌专业' },
      { name: '计算机科学与技术', scienceScore: 640, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '电子信息工程', scienceScore: 638, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '机械工程', scienceScore: 632, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 225, name: '苏州大学', province: '江苏', location: '苏州', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','江苏省属'],
    ownership: '公办', level: '本科', website: 'https://www.suda.edu.cn',
    desc: '江苏省属211综合性大学。',
    historyScore: { science: { min: 610, avg: 625, max: 648, rank: 8500 }, arts: { min: 585, avg: 595, max: 612, rank: 3000 } },
    majors: [
      { name: '临床医学', scienceScore: 635, artsScore: null, plan: 60, fee: 6000, years: 5, desc: '' },
      { name: '法学', scienceScore: 628, artsScore: 598, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 628, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '纺织工程', scienceScore: 618, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 226, name: '河海大学', province: '江苏', location: '南京', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.hhu.edu.cn',
    desc: '以水利工程为特色的211重点大学。',
    historyScore: { science: { min: 600, avg: 615, max: 638, rank: 11000 }, arts: { min: 570, avg: 580, max: 595, rank: 4500 } },
    majors: [
      { name: '水利水电工程', scienceScore: 628, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '港口航道与海岸工程', scienceScore: 622, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 618, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '土木工程', scienceScore: 615, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 227, name: '江南大学', province: '江苏', location: '无锡', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.jiangnan.edu.cn',
    desc: '以食品科学和轻工为特色的211高校。',
    historyScore: { science: { min: 590, avg: 605, max: 625, rank: 14000 }, arts: { min: 570, avg: 580, max: 595, rank: 4500 } },
    majors: [
      { name: '食品科学与工程', scienceScore: 618, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '生物工程', scienceScore: 610, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 608, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 228, name: '中国矿业大学', province: '江苏', location: '徐州', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.cumt.edu.cn',
    desc: '以矿业工程为特色的211高校。',
    historyScore: { science: { min: 580, avg: 595, max: 618, rank: 18000 }, arts: { min: 560, avg: 570, max: 585, rank: 5500 } },
    majors: [
      { name: '采矿工程', scienceScore: 602, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '安全工程', scienceScore: 598, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '机械工程', scienceScore: 592, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 598, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 229, name: '南京师范大学', province: '江苏', location: '南京', tier: '211', type: '师范',
    batch: '本科一批', tags: ['211','双一流','江苏省属'],
    ownership: '公办', level: '本科', website: 'https://www.njnu.edu.cn',
    desc: '江苏省属211师范院校。',
    historyScore: { science: { min: 585, avg: 600, max: 620, rank: 16000 }, arts: { min: 575, avg: 588, max: 605, rank: 3800 } },
    majors: [
      { name: '教育学', scienceScore: 598, artsScore: 590, plan: 30, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '汉语言文学', scienceScore: null, artsScore: 595, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '心理学', scienceScore: 602, artsScore: 588, plan: 20, fee: 5300, years: 4, desc: '' },
      { name: '地理学', scienceScore: 595, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 230, name: '南京邮电大学', province: '江苏', location: '南京', tier: '省属重点', type: '理工',
    batch: '本科一批', tags: ['省属重点','双一流学科'],
    ownership: '公办', level: '本科', website: 'https://www.njupt.edu.cn',
    desc: '以通信电子信息为特色的省属重点大学。',
    historyScore: { science: { min: 585, avg: 600, max: 622, rank: 16000 }, arts: { min: 558, avg: 568, max: 585, rank: 6000 } },
    majors: [
      { name: '通信工程', scienceScore: 610, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '计算机科学与技术', scienceScore: 608, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '电子信息工程', scienceScore: 605, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '自动化', scienceScore: 598, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 231, name: '南京信息工程大学', province: '江苏', location: '南京', tier: '省属重点', type: '理工',
    batch: '本科一批', tags: ['省属重点','双一流学科'],
    ownership: '公办', level: '本科', website: 'https://www.nuist.edu.cn',
    desc: '以大气科学为特色的省属重点大学。',
    historyScore: { science: { min: 570, avg: 585, max: 608, rank: 22000 }, arts: { min: 555, avg: 565, max: 580, rank: 7000 } },
    majors: [
      { name: '大气科学', scienceScore: 598, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '计算机科学与技术', scienceScore: 588, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '电子信息工程', scienceScore: 582, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '会计学', scienceScore: 575, artsScore: 562, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 232, name: '南京医科大学', province: '江苏', location: '南京', tier: '省属重点', type: '医药',
    batch: '本科一批', tags: ['省属重点','双一流学科'],
    ownership: '公办', level: '本科', website: 'https://www.njmu.edu.cn',
    desc: '江苏省属重点医药院校。',
    historyScore: { science: { min: 600, avg: 618, max: 645, rank: 10000 }, arts: null },
    majors: [
      { name: '临床医学', scienceScore: 635, artsScore: null, plan: 100, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '口腔医学', scienceScore: 640, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '' },
      { name: '预防医学', scienceScore: 612, artsScore: null, plan: 40, fee: 6000, years: 5, desc: '' },
      { name: '护理学', scienceScore: 602, artsScore: null, plan: 40, fee: 6000, years: 4, desc: '' },
    ]
  },
  {
    id: 233, name: '南京传媒学院', province: '江苏', location: '南京', tier: '民办', type: '艺术',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科', website: 'https://www.cucn.edu.cn',
    desc: '民办传媒类本科院校。',
    historyScore: { science: { min: 460, avg: 478, max: 500, rank: 120000 }, arts: { min: 478, avg: 490, max: 510, rank: 28000 } },
    majors: [
      { name: '广播电视编导', scienceScore: null, artsScore: null, plan: 40, fee: 18000, years: 4, desc: '', artOnly: true },
      { name: '播音与主持艺术', scienceScore: null, artsScore: null, plan: 30, fee: 18000, years: 4, desc: '', artOnly: true },
      { name: '新闻学', scienceScore: 480, artsScore: 492, plan: 20, fee: 16000, years: 4, desc: '' },
    ]
  },
  {
    id: 234, name: '南京铁道职业技术学院', province: '江苏', location: '南京', tier: '专科', type: '理工',
    batch: '专科批', tags: ['专科','公办'],
    ownership: '公办', level: '专科', website: 'https://www.njty.edu.cn',
    desc: '轨道交通特色专科院校。',
    historyScore: { science: { min: 350, avg: 390, max: 430, rank: 180000 }, arts: { min: 340, avg: 380, max: 420, rank: 72000 } },
    majors: [
      { name: '铁道交通运营管理', scienceScore: 400, artsScore: null, plan: 60, fee: 7000, years: 3, desc: '' },
      { name: '城市轨道交通车辆技术', scienceScore: 395, artsScore: null, plan: 50, fee: 7000, years: 3, desc: '' },
      { name: '通信技术', scienceScore: 390, artsScore: null, plan: 30, fee: 7000, years: 3, desc: '' },
    ]
  },
];

// ----- 浙江 -----
const UNIVERSITIES_ZHEJIANG = [
  {
    id: 241, name: '浙江大学', province: '浙江', location: '杭州', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属','C9联盟'],
    ownership: '公办', level: '本科', website: 'https://www.zju.edu.cn',
    desc: '中国顶尖综合性大学之一，C9联盟成员，被誉为"东方剑桥"。',
    historyScore: { science: { min: 678, avg: 690, max: 708, rank: 400 }, arts: { min: 635, avg: 648, max: 662, rank: 80 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 695, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '临床医学', scienceScore: 692, artsScore: null, plan: 60, fee: 6000, years: 5, desc: '' },
      { name: '人工智能', scienceScore: 695, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
      { name: '经济学', scienceScore: 688, artsScore: 650, plan: 20, fee: 5500, years: 4, desc: '' },
      { name: '软件工程', scienceScore: 690, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 242, name: '浙江工业大学', province: '浙江', location: '杭州', tier: '省属重点', type: '理工',
    batch: '本科一批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.zjut.edu.cn',
    desc: '浙江省属重点理工院校。',
    historyScore: { science: { min: 580, avg: 595, max: 618, rank: 17000 }, arts: { min: 565, avg: 575, max: 590, rank: 5500 } },
    majors: [
      { name: '化学工程与工艺', scienceScore: 602, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '机械工程', scienceScore: 595, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 600, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '自动化', scienceScore: 592, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 243, name: '宁波大学', province: '浙江', location: '宁波', tier: '双一流', type: '综合',
    batch: '本科一批', tags: ['双一流','省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.nbu.edu.cn',
    desc: '浙江省属重点综合性大学，双一流学科建设高校。',
    historyScore: { science: { min: 570, avg: 585, max: 608, rank: 22000 }, arts: { min: 565, avg: 575, max: 590, rank: 5500 } },
    majors: [
      { name: '水产养殖', scienceScore: 588, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '经济学', scienceScore: 588, artsScore: 578, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 590, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '法学', scienceScore: 582, artsScore: 575, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 244, name: '杭州电子科技大学', province: '浙江', location: '杭州', tier: '省属重点', type: '理工',
    batch: '本科一批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.hdu.edu.cn',
    desc: '以电子信息为特色的省属重点院校。',
    historyScore: { science: { min: 575, avg: 590, max: 612, rank: 19000 }, arts: { min: 560, avg: 570, max: 585, rank: 6000 } },
    majors: [
      { name: '电子信息工程', scienceScore: 598, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '计算机科学与技术', scienceScore: 600, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '通信工程', scienceScore: 595, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '会计学', scienceScore: 585, artsScore: 572, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 245, name: '浙江理工大学', province: '浙江', location: '杭州', tier: '省属重点', type: '理工',
    batch: '本科一批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.zstu.edu.cn',
    desc: '以纺织、服装为特色的省属重点院校。',
    historyScore: { science: { min: 560, avg: 575, max: 600, rank: 28000 }, arts: { min: 558, avg: 568, max: 582, rank: 6200 } },
    majors: [
      { name: '纺织工程', scienceScore: 580, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '计算机科学与技术', scienceScore: 582, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '机械设计制造及其自动化', scienceScore: 575, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 246, name: '浙江师范大学', province: '浙江', location: '金华', tier: '省属重点', type: '师范',
    batch: '本科一批', tags: ['省属重点','师范院校'],
    ownership: '公办', level: '本科', website: 'https://www.zjnu.edu.cn',
    desc: '浙江省属重点师范大学。',
    historyScore: { science: { min: 550, avg: 565, max: 590, rank: 38000 }, arts: { min: 560, avg: 570, max: 585, rank: 6000 } },
    majors: [
      { name: '学前教育', scienceScore: 558, artsScore: 568, plan: 40, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '汉语言文学', scienceScore: null, artsScore: 575, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '数学与应用数学', scienceScore: 568, artsScore: null, plan: 40, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 247, name: '浙江树人学院', province: '浙江', location: '杭州', tier: '民办', type: '综合',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科', website: 'https://www.zjsru.edu.cn',
    desc: '浙江民办本科院校。',
    historyScore: { science: { min: 455, avg: 472, max: 495, rank: 130000 }, arts: { min: 472, avg: 485, max: 505, rank: 30000 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 478, artsScore: null, plan: 40, fee: 18000, years: 4, desc: '' },
      { name: '工商管理', scienceScore: 465, artsScore: 480, plan: 30, fee: 18000, years: 4, desc: '' },
    ]
  },
  {
    id: 248, name: '浙江金融职业学院', province: '浙江', location: '杭州', tier: '专科', type: '财经',
    batch: '专科批', tags: ['专科','公办'],
    ownership: '公办', level: '专科', website: 'https://www.zjfc.edu.cn',
    desc: '浙江省公办金融类专科院校。',
    historyScore: { science: { min: 330, avg: 370, max: 410, rank: 190000 }, arts: { min: 350, avg: 390, max: 430, rank: 70000 } },
    majors: [
      { name: '金融管理', scienceScore: 380, artsScore: 395, plan: 60, fee: 7000, years: 3, desc: '' },
      { name: '会计', scienceScore: 375, artsScore: 390, plan: 50, fee: 7000, years: 3, desc: '' },
    ]
  },
];

// ----- 安徽 -----
const UNIVERSITIES_ANHUI = [
  {
    id: 251, name: '中国科学技术大学', province: '安徽', location: '合肥', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','中科院直属','C9联盟'],
    ownership: '公办', level: '本科', website: 'https://www.ustc.edu.cn',
    desc: '中国科学院直属顶尖理工院校，C9联盟成员。',
    historyScore: { science: { min: 678, avg: 690, max: 708, rank: 400 }, arts: null },
    majors: [
      { name: '物理学类', scienceScore: 695, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '国家基础科学基地' },
      { name: '计算机科学与技术', scienceScore: 695, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '数学类', scienceScore: 692, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
      { name: '化学类', scienceScore: 688, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 252, name: '合肥工业大学', province: '安徽', location: '合肥', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.hfut.edu.cn',
    desc: '教育部直属211工科院校。',
    historyScore: { science: { min: 600, avg: 615, max: 638, rank: 11000 }, arts: { min: 565, avg: 575, max: 590, rank: 5500 } },
    majors: [
      { name: '车辆工程', scienceScore: 625, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '机械设计制造及其自动化', scienceScore: 618, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 618, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '电气工程及其自动化', scienceScore: 620, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 253, name: '安徽大学', province: '安徽', location: '合肥', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','安徽省属'],
    ownership: '公办', level: '本科', website: 'https://www.ahu.edu.cn',
    desc: '安徽省属211综合性大学。',
    historyScore: { science: { min: 570, avg: 585, max: 608, rank: 22000 }, arts: { min: 565, avg: 578, max: 595, rank: 5000 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 592, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '电子科学与技术', scienceScore: 588, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 582, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '经济学', scienceScore: 582, artsScore: 578, plan: 20, fee: 5300, years: 4, desc: '' },
      { name: '法学', scienceScore: 580, artsScore: 575, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 254, name: '安徽师范大学', province: '安徽', location: '芜湖', tier: '省属重点', type: '师范',
    batch: '本科二批', tags: ['省属重点','师范院校'],
    ownership: '公办', level: '本科', website: 'https://www.ahnu.edu.cn',
    desc: '安徽省属重点师范大学。',
    historyScore: { science: { min: 525, avg: 540, max: 565, rank: 62000 }, arts: { min: 538, avg: 550, max: 568, rank: 9500 } },
    majors: [
      { name: '汉语言文学', scienceScore: null, artsScore: 555, plan: 50, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '数学与应用数学', scienceScore: 548, artsScore: null, plan: 50, fee: 5300, years: 4, desc: '' },
      { name: '化学', scienceScore: 540, artsScore: null, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '教育学', scienceScore: 530, artsScore: 545, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 255, name: '安徽医科大学', province: '安徽', location: '合肥', tier: '省属', type: '医药',
    batch: '本科二批', tags: ['省属','医药院校'],
    ownership: '公办', level: '本科', website: 'https://www.ahmu.edu.cn',
    desc: '安徽省属医药院校。',
    historyScore: { science: { min: 540, avg: 558, max: 585, rank: 48000 }, arts: { min: 535, avg: 545, max: 565, rank: 11000 } },
    majors: [
      { name: '临床医学', scienceScore: 575, artsScore: null, plan: 80, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '口腔医学', scienceScore: 580, artsScore: null, plan: 20, fee: 6000, years: 5, desc: '' },
      { name: '药学', scienceScore: 555, artsScore: null, plan: 40, fee: 6000, years: 4, desc: '' },
      { name: '护理学', scienceScore: 542, artsScore: 540, plan: 50, fee: 6000, years: 4, desc: '' },
    ]
  },
  {
    id: 256, name: '安徽新华学院', province: '安徽', location: '合肥', tier: '民办', type: '综合',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科', website: 'https://www.axhu.edu.cn',
    desc: '安徽民办本科院校。',
    historyScore: { science: { min: 435, avg: 452, max: 478, rank: 145000 }, arts: { min: 455, avg: 470, max: 488, rank: 35000 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 458, artsScore: null, plan: 40, fee: 16000, years: 4, desc: '' },
      { name: '会计学', scienceScore: 450, artsScore: 468, plan: 30, fee: 16000, years: 4, desc: '' },
    ]
  },
];

// ----- 福建 -----
const UNIVERSITIES_FUJIAN = [
  {
    id: 261, name: '厦门大学', province: '福建', location: '厦门', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.xmu.edu.cn',
    desc: '中国最美大学之一，东南沿海顶尖综合性大学。',
    historyScore: { science: { min: 650, avg: 665, max: 682, rank: 2500 }, arts: { min: 620, avg: 635, max: 652, rank: 800 } },
    majors: [
      { name: '经济学类', scienceScore: 668, artsScore: 638, plan: 40, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '会计学', scienceScore: 672, artsScore: 640, plan: 30, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '化学类', scienceScore: 660, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '海洋科学', scienceScore: 655, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
      { name: '法学', scienceScore: 658, artsScore: 632, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 262, name: '福州大学', province: '福建', location: '福州', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','福建省属'],
    ownership: '公办', level: '本科', website: 'https://www.fzu.edu.cn',
    desc: '福建省属211工科院校。',
    historyScore: { science: { min: 590, avg: 605, max: 625, rank: 14000 }, arts: { min: 570, avg: 580, max: 595, rank: 4500 } },
    majors: [
      { name: '化学工程与工艺', scienceScore: 612, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '电气工程及其自动化', scienceScore: 610, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 612, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '会计学', scienceScore: 600, artsScore: 582, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 263, name: '福建师范大学', province: '福建', location: '福州', tier: '省属重点', type: '师范',
    batch: '本科一批', tags: ['省属重点','师范院校'],
    ownership: '公办', level: '本科', website: 'https://www.fjnu.edu.cn',
    desc: '福建省属重点师范大学。',
    historyScore: { science: { min: 555, avg: 570, max: 595, rank: 32000 }, arts: { min: 565, avg: 578, max: 595, rank: 5000 } },
    majors: [
      { name: '汉语言文学', scienceScore: null, artsScore: 582, plan: 50, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '教育学', scienceScore: 562, artsScore: 575, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '地理科学', scienceScore: 568, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 264, name: '华侨大学', province: '福建', location: '泉州', tier: '省属', type: '综合',
    batch: '本科二批', tags: ['中央统战部直属'],
    ownership: '公办', level: '本科', website: 'https://www.hqu.edu.cn',
    desc: '中央统战部直属综合性大学，以侨为特色。',
    historyScore: { science: { min: 530, avg: 545, max: 570, rank: 58000 }, arts: { min: 545, avg: 555, max: 572, rank: 8000 } },
    majors: [
      { name: '旅游管理', scienceScore: 540, artsScore: 552, plan: 30, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '机械工程', scienceScore: 542, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 548, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  // 福建民办
  {
    id: 265, name: '厦门工学院', province: '福建', location: '厦门', tier: '民办', type: '理工',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科', website: 'https://www.xit.edu.cn',
    desc: '民办本科理工院校。',
    historyScore: { science: { min: 445, avg: 462, max: 488, rank: 138000 }, arts: { min: 462, avg: 478, max: 498, rank: 32000 } },
    majors: [
      { name: '机械工程', scienceScore: 468, artsScore: null, plan: 40, fee: 17000, years: 4, desc: '' },
      { name: '财务管理', scienceScore: 458, artsScore: 475, plan: 30, fee: 17000, years: 4, desc: '' },
    ]
  },
];

// ----- 江西 -----
const UNIVERSITIES_JIANGXI = [
  {
    id: 271, name: '南昌大学', province: '江西', location: '南昌', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','江西省属'],
    ownership: '公办', level: '本科', website: 'https://www.ncu.edu.cn',
    desc: '江西省唯一211综合性大学。',
    historyScore: { science: { min: 570, avg: 585, max: 610, rank: 22000 }, arts: { min: 565, avg: 578, max: 595, rank: 5000 } },
    majors: [
      { name: '临床医学', scienceScore: 598, artsScore: null, plan: 80, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '材料科学与工程', scienceScore: 588, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 590, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 580, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '新闻学', scienceScore: 578, artsScore: 575, plan: 20, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 272, name: '江西财经大学', province: '江西', location: '南昌', tier: '省属重点', type: '财经',
    batch: '本科一批', tags: ['省属重点','财经院校'],
    ownership: '公办', level: '本科', website: 'https://www.jxufe.edu.cn',
    desc: '中国知名财经院校之一。',
    historyScore: { science: { min: 560, avg: 575, max: 600, rank: 28000 }, arts: { min: 562, avg: 575, max: 592, rank: 5200 } },
    majors: [
      { name: '会计学', scienceScore: 585, artsScore: 582, plan: 50, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '金融学', scienceScore: 582, artsScore: 580, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '统计学', scienceScore: 575, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '经济学', scienceScore: 578, artsScore: 575, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 273, name: '江西师范大学', province: '江西', location: '南昌', tier: '省属重点', type: '师范',
    batch: '本科二批', tags: ['省属重点','师范院校'],
    ownership: '公办', level: '本科', website: 'https://www.jxnu.edu.cn',
    desc: '江西省属重点师范大学。',
    historyScore: { science: { min: 520, avg: 535, max: 560, rank: 68000 }, arts: { min: 538, avg: 550, max: 568, rank: 9500 } },
    majors: [
      { name: '汉语言文学', scienceScore: null, artsScore: 555, plan: 50, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '数学与应用数学', scienceScore: 540, artsScore: null, plan: 50, fee: 5300, years: 4, desc: '' },
      { name: '英语', scienceScore: 535, artsScore: 550, plan: 40, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 274, name: '华东交通大学', province: '江西', location: '南昌', tier: '省属', type: '理工',
    batch: '本科二批', tags: ['省属'],
    ownership: '公办', level: '本科', website: 'https://www.ecjtu.edu.cn',
    desc: '以交通为特色的省属理工院校。',
    historyScore: { science: { min: 510, avg: 525, max: 550, rank: 75000 }, arts: { min: 520, avg: 532, max: 548, rank: 15000 } },
    majors: [
      { name: '交通运输', scienceScore: 535, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '土木工程', scienceScore: 525, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '机械设计制造及其自动化', scienceScore: 528, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
    ]
  },
  // 江西民办/专科
  {
    id: 275, name: '江西科技学院', province: '江西', location: '南昌', tier: '民办', type: '综合',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科', website: 'https://www.jxut.edu.cn',
    desc: '民办本科院校。',
    historyScore: { science: { min: 430, avg: 448, max: 475, rank: 148000 }, arts: { min: 450, avg: 465, max: 485, rank: 36000 } },
    majors: [
      { name: '汽车服务工程', scienceScore: 452, artsScore: null, plan: 40, fee: 15000, years: 4, desc: '' },
      { name: '会计学', scienceScore: 448, artsScore: 465, plan: 30, fee: 15000, years: 4, desc: '' },
    ]
  },
];

// ----- 山东 -----
const UNIVERSITIES_SHANDONG = [
  {
    id: 281, name: '山东大学', province: '山东', location: '济南', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.sdu.edu.cn',
    desc: '中国历史最悠久的大学之一，综合性研究型大学。',
    historyScore: { science: { min: 640, avg: 655, max: 675, rank: 3500 }, arts: { min: 605, avg: 618, max: 635, rank: 1600 } },
    majors: [
      { name: '临床医学', scienceScore: 665, artsScore: null, plan: 80, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '数学与应用数学', scienceScore: 660, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '计算机科学与技术', scienceScore: 655, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '经济学类', scienceScore: 650, artsScore: 620, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '中国语言文学', scienceScore: null, artsScore: 618, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 282, name: '中国海洋大学', province: '山东', location: '青岛', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.ouc.edu.cn',
    desc: '以海洋和水产为特色的顶尖综合性大学。',
    historyScore: { science: { min: 620, avg: 635, max: 655, rank: 6500 }, arts: { min: 590, avg: 600, max: 618, rank: 2500 } },
    majors: [
      { name: '海洋科学', scienceScore: 648, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '水产养殖', scienceScore: 638, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '药学', scienceScore: 635, artsScore: null, plan: 30, fee: 6000, years: 4, desc: '' },
      { name: '法学', scienceScore: 632, artsScore: 600, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 283, name: '中国石油大学（华东）', province: '山东', location: '青岛', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.upc.edu.cn',
    desc: '教育部直属211工科院校，石油行业人才的摇篮。',
    historyScore: { science: { min: 590, avg: 605, max: 628, rank: 14000 }, arts: { min: 560, avg: 570, max: 585, rank: 5500 } },
    majors: [
      { name: '石油工程', scienceScore: 618, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '化学工程与工艺', scienceScore: 608, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '机械工程', scienceScore: 602, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 608, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 284, name: '山东师范大学', province: '山东', location: '济南', tier: '省属重点', type: '师范',
    batch: '本科一批', tags: ['省属重点','师范院校'],
    ownership: '公办', level: '本科', website: 'https://www.sdnu.edu.cn',
    desc: '山东省属重点师范大学。',
    historyScore: { science: { min: 555, avg: 570, max: 595, rank: 32000 }, arts: { min: 560, avg: 572, max: 590, rank: 5500 } },
    majors: [
      { name: '教育学', scienceScore: 568, artsScore: 575, plan: 40, fee: 5300, years: 4, desc: '国家特色专业' },
      { name: '汉语言文学', scienceScore: null, artsScore: 580, plan: 50, fee: 5300, years: 4, desc: '' },
      { name: '数学与应用数学', scienceScore: 575, artsScore: null, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '英语', scienceScore: 568, artsScore: 572, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 285, name: '青岛大学', province: '山东', location: '青岛', tier: '省属重点', type: '综合',
    batch: '本科二批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.qdu.edu.cn',
    desc: '山东省属重点综合性大学。',
    historyScore: { science: { min: 540, avg: 555, max: 580, rank: 45000 }, arts: { min: 552, avg: 562, max: 580, rank: 7200 } },
    majors: [
      { name: '临床医学', scienceScore: 572, artsScore: null, plan: 60, fee: 6000, years: 5, desc: '' },
      { name: '计算机科学与技术', scienceScore: 558, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '国际经济与贸易', scienceScore: 548, artsScore: 560, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 286, name: '山东科技大学', province: '山东', location: '青岛', tier: '省属重点', type: '理工',
    batch: '本科二批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.sdust.edu.cn',
    desc: '以矿业、测绘为特色的省属重点院校。',
    historyScore: { science: { min: 535, avg: 550, max: 575, rank: 52000 }, arts: { min: 540, avg: 550, max: 565, rank: 9500 } },
    majors: [
      { name: '测绘工程', scienceScore: 555, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '国家特色专业' },
      { name: '采矿工程', scienceScore: 548, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 558, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  // 山东民办/专科
  {
    id: 287, name: '青岛滨海学院', province: '山东', location: '青岛', tier: '民办', type: '综合',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科', website: 'https://www.binhaicollege.com',
    desc: '山东省民办本科院校。',
    historyScore: { science: { min: 440, avg: 458, max: 482, rank: 142000 }, arts: { min: 458, avg: 472, max: 492, rank: 34000 } },
    majors: [
      { name: '护理学', scienceScore: 462, artsScore: 475, plan: 30, fee: 16000, years: 4, desc: '' },
      { name: '会计学', scienceScore: 455, artsScore: 470, plan: 30, fee: 16000, years: 4, desc: '' },
    ]
  },
  {
    id: 288, name: '山东商业职业技术学院', province: '山东', location: '济南', tier: '专科', type: '财经',
    batch: '专科批', tags: ['专科','公办'],
    ownership: '公办', level: '专科', website: 'https://www.sict.edu.cn',
    desc: '山东省公办财经类专科院校。',
    historyScore: { science: { min: 300, avg: 350, max: 400, rank: 200000 }, arts: { min: 310, avg: 360, max: 410, rank: 78000 } },
    majors: [
      { name: '会计', scienceScore: 365, artsScore: 375, plan: 60, fee: 7000, years: 3, desc: '' },
      { name: '市场营销', scienceScore: 350, artsScore: 360, plan: 40, fee: 7000, years: 3, desc: '' },
    ]
  },
];

// 中南地区 ============================================
// ----- 河南 -----
const UNIVERSITIES_HENAN = [
  {
    id: 301, name: '郑州大学', province: '河南', location: '郑州', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','教育部共建'],
    ownership: '公办', level: '本科', website: 'https://www.zzu.edu.cn',
    desc: '河南省唯一211综合性大学。',
    historyScore: { science: { min: 580, avg: 595, max: 620, rank: 17000 }, arts: { min: 575, avg: 588, max: 605, rank: 3800 } },
    majors: [
      { name: '临床医学', scienceScore: 610, artsScore: null, plan: 100, fee: 6000, years: 5, desc: '国家特色专业' },
      { name: '计算机科学与技术', scienceScore: 600, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '材料科学与工程', scienceScore: 592, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 302, name: '河南大学', province: '河南', location: '开封', tier: '双一流', type: '综合',
    batch: '本科一批', tags: ['双一流','省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.henu.edu.cn',
    desc: '河南省属重点综合性大学。',
    historyScore: { science: { min: 550, avg: 565, max: 590, rank: 38000 }, arts: { min: 560, avg: 572, max: 590, rank: 5500 } },
    majors: [
      { name: '生物学', scienceScore: 572, artsScore: null, plan: 30, fee: 5300, years: 4, desc: '双一流学科' },
      { name: '汉语言文学', scienceScore: null, artsScore: 578, plan: 40, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 303, name: '河南科技大学', province: '河南', location: '洛阳', tier: '省属', type: '理工',
    batch: '本科二批', tags: ['省属'],
    ownership: '公办', level: '本科', website: 'https://www.haust.edu.cn',
    desc: '河南省属理工院校。',
    historyScore: { science: { min: 500, avg: 515, max: 540, rank: 85000 }, arts: { min: 515, avg: 525, max: 542, rank: 17000 } },
    majors: [
      { name: '机械设计制造及其自动化', scienceScore: 522, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '车辆工程', scienceScore: 525, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 304, name: '郑州工商学院', province: '河南', location: '郑州', tier: '民办', type: '综合',
    batch: '本科二批', tags: ['民办'],
    ownership: '民办', level: '本科',
    desc: '河南省民办本科院校。',
    historyScore: { science: { min: 435, avg: 455, max: 478, rank: 140000 }, arts: { min: 455, avg: 470, max: 488, rank: 35000 } },
    majors: [
      { name: '会计学', scienceScore: 460, artsScore: 475, plan: 40, fee: 15000, years: 4, desc: '' },
      { name: '土木工程', scienceScore: 455, artsScore: null, plan: 40, fee: 15000, years: 4, desc: '' },
    ]
  },
];

// ----- 湖北 -----
const UNIVERSITIES_HUBEI = [
  {
    id: 311, name: '武汉大学', province: '湖北', location: '武汉', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.whu.edu.cn',
    desc: '中国最美丽的大学之一。',
    historyScore: { science: { min: 660, avg: 675, max: 695, rank: 1500 }, arts: { min: 625, avg: 640, max: 658, rank: 500 } },
    majors: [
      { name: '法学', scienceScore: 678, artsScore: 645, plan: 30, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '测绘工程', scienceScore: 672, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '世界第一' },
      { name: '计算机科学与技术', scienceScore: 678, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '临床医学', scienceScore: 672, artsScore: null, plan: 50, fee: 6000, years: 5, desc: '' },
    ]
  },
  {
    id: 312, name: '华中科技大学', province: '湖北', location: '武汉', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.hust.edu.cn',
    desc: '中国工科顶尖学府。',
    historyScore: { science: { min: 655, avg: 670, max: 690, rank: 2000 }, arts: { min: 602, avg: 612, max: 628, rank: 2000 } },
    majors: [
      { name: '机械工程', scienceScore: 675, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '临床医学', scienceScore: 678, artsScore: null, plan: 80, fee: 6000, years: 5, desc: '' },
      { name: '计算机科学与技术', scienceScore: 675, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 313, name: '武汉理工大学', province: '湖北', location: '武汉', tier: '211', type: '理工',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.whut.edu.cn',
    desc: '以材料、交通为特色的211高校。',
    historyScore: { science: { min: 610, avg: 625, max: 648, rank: 8500 }, arts: { min: 570, avg: 580, max: 595, rank: 4500 } },
    majors: [
      { name: '材料科学与工程', scienceScore: 635, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '国家一流专业' },
      { name: '车辆工程', scienceScore: 632, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 628, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 314, name: '华中师范大学', province: '湖北', location: '武汉', tier: '211', type: '师范',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.ccnu.edu.cn',
    desc: '教育部直属211师范院校。',
    historyScore: { science: { min: 590, avg: 605, max: 625, rank: 14000 }, arts: { min: 580, avg: 592, max: 610, rank: 3200 } },
    majors: [
      { name: '心理学', scienceScore: 608, artsScore: 595, plan: 25, fee: 5300, years: 4, desc: '' },
      { name: '汉语言文学', scienceScore: null, artsScore: 600, plan: 30, fee: 5300, years: 4, desc: '' },
      { name: '教育学', scienceScore: 605, artsScore: 598, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 315, name: '中南财经政法大学', province: '湖北', location: '武汉', tier: '211', type: '财经',
    batch: '本科一批', tags: ['211','双一流','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.zuel.edu.cn',
    desc: '财经政法类211院校。',
    historyScore: { science: { min: 605, avg: 620, max: 640, rank: 10000 }, arts: { min: 590, avg: 602, max: 620, rank: 2800 } },
    majors: [
      { name: '会计学', scienceScore: 628, artsScore: 608, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '金融学', scienceScore: 625, artsScore: 605, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 316, name: '武汉职业技术学院', province: '湖北', location: '武汉', tier: '专科', type: '理工',
    batch: '专科批', tags: ['专科','公办'],
    ownership: '公办', level: '专科',
    desc: '湖北省公办专科院校。',
    historyScore: { science: { min: 310, avg: 360, max: 410, rank: 195000 }, arts: { min: 320, avg: 370, max: 420, rank: 75000 } },
    majors: [
      { name: '电子信息工程技术', scienceScore: 375, artsScore: null, plan: 50, fee: 7000, years: 3, desc: '' },
    ]
  },
];

// ----- 湖南 -----
const UNIVERSITIES_HUNAN = [
  {
    id: 321, name: '中南大学', province: '湖南', location: '长沙', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.csu.edu.cn',
    desc: '以医学和工科见长的985高校。',
    historyScore: { science: { min: 640, avg: 655, max: 675, rank: 3500 }, arts: { min: 600, avg: 610, max: 625, rank: 2200 } },
    majors: [
      { name: '临床医学', scienceScore: 668, artsScore: null, plan: 80, fee: 6000, years: 5, desc: '' },
      { name: '计算机科学与技术', scienceScore: 660, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '材料科学与工程', scienceScore: 658, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 322, name: '湖南大学', province: '湖南', location: '长沙', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.hnu.edu.cn',
    desc: '千年学府，岳麓书院所在地。',
    historyScore: { science: { min: 635, avg: 650, max: 670, rank: 4000 }, arts: { min: 598, avg: 608, max: 622, rank: 2400 } },
    majors: [
      { name: '机械工程', scienceScore: 655, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '土木工程', scienceScore: 652, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 323, name: '湖南师范大学', province: '湖南', location: '长沙', tier: '211', type: '师范',
    batch: '本科一批', tags: ['211','双一流','湖南省属'],
    ownership: '公办', level: '本科', website: 'https://www.hunnu.edu.cn',
    desc: '湖南省属211师范院校。',
    historyScore: { science: { min: 570, avg: 585, max: 608, rank: 22000 }, arts: { min: 575, avg: 588, max: 605, rank: 3800 } },
    majors: [
      { name: '汉语言文学', scienceScore: null, artsScore: 592, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '英语', scienceScore: 580, artsScore: 588, plan: 40, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 324, name: '湘潭大学', province: '湖南', location: '湘潭', tier: '双一流', type: '综合',
    batch: '本科一批', tags: ['双一流','省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.xtu.edu.cn',
    desc: '湖南省属重点综合性大学。',
    historyScore: { science: { min: 555, avg: 570, max: 595, rank: 32000 }, arts: { min: 560, avg: 572, max: 590, rank: 5500 } },
    majors: [
      { name: '数学类', scienceScore: 578, artsScore: null, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '法学', scienceScore: 570, artsScore: 575, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 325, name: '长沙医学院', province: '湖南', location: '长沙', tier: '民办', type: '医药',
    batch: '本科二批', tags: ['民办','医药院校'],
    ownership: '民办', level: '本科',
    desc: '民办医药类本科院校。',
    historyScore: { science: { min: 465, avg: 485, max: 515, rank: 115000 }, arts: { min: 475, avg: 488, max: 508, rank: 30000 } },
    majors: [
      { name: '临床医学', scienceScore: 502, artsScore: null, plan: 60, fee: 22000, years: 5, desc: '' },
      { name: '护理学', scienceScore: 488, artsScore: 492, plan: 50, fee: 20000, years: 4, desc: '' },
    ]
  },
];

// ----- 广东 -----
const UNIVERSITIES_GUANGDONG = [
  {
    id: 331, name: '中山大学', province: '广东', location: '广州', tier: '985', type: '综合',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.sysu.edu.cn',
    desc: '中国南方最顶尖的综合性大学。',
    historyScore: { science: { min: 655, avg: 670, max: 688, rank: 2000 }, arts: { min: 620, avg: 635, max: 652, rank: 800 } },
    majors: [
      { name: '临床医学', scienceScore: 680, artsScore: null, plan: 80, fee: 6000, years: 5, desc: '' },
      { name: '计算机科学与技术', scienceScore: 672, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
      { name: '经济学类', scienceScore: 672, artsScore: 638, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 332, name: '华南理工大学', province: '广东', location: '广州', tier: '985', type: '理工',
    batch: '本科一批', tags: ['985','211','双一流A类','教育部直属'],
    ownership: '公办', level: '本科', website: 'https://www.scut.edu.cn',
    desc: '华南地区顶尖工科院校。',
    historyScore: { science: { min: 645, avg: 660, max: 678, rank: 3000 }, arts: { min: 600, avg: 610, max: 625, rank: 2200 } },
    majors: [
      { name: '建筑学', scienceScore: 668, artsScore: null, plan: 30, fee: 6000, years: 5, desc: '' },
      { name: '计算机科学与技术', scienceScore: 665, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 333, name: '暨南大学', province: '广东', location: '广州', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','中央统战部直属'],
    ownership: '公办', level: '本科', website: 'https://www.jnu.edu.cn',
    desc: '中国第一所华侨学府。',
    historyScore: { science: { min: 610, avg: 625, max: 648, rank: 8500 }, arts: { min: 595, avg: 608, max: 625, rank: 2600 } },
    majors: [
      { name: '新闻学', scienceScore: 628, artsScore: 612, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '金融学', scienceScore: 632, artsScore: 615, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 334, name: '华南师范大学', province: '广东', location: '广州', tier: '211', type: '师范',
    batch: '本科一批', tags: ['211','双一流','广东省属'],
    ownership: '公办', level: '本科', website: 'https://www.scnu.edu.cn',
    desc: '广东省属211师范院校。',
    historyScore: { science: { min: 585, avg: 600, max: 622, rank: 16000 }, arts: { min: 580, avg: 592, max: 610, rank: 3200 } },
    majors: [
      { name: '心理学', scienceScore: 612, artsScore: 598, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '教育学', scienceScore: 598, artsScore: 592, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
  {
    id: 335, name: '深圳大学', province: '广东', location: '深圳', tier: '省属', type: '综合',
    batch: '本科一批', tags: ['省属','特区大学'],
    ownership: '公办', level: '本科', website: 'https://www.szu.edu.cn',
    desc: '深圳特区综合性大学。',
    historyScore: { science: { min: 600, avg: 615, max: 638, rank: 11000 }, arts: { min: 580, avg: 592, max: 610, rank: 3200 } },
    majors: [
      { name: '计算机科学与技术', scienceScore: 625, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
      { name: '金融学', scienceScore: 618, artsScore: 598, plan: 30, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 336, name: '南方科技大学', province: '广东', location: '深圳', tier: '双一流', type: '理工',
    batch: '本科一批', tags: ['双一流','深圳市属'],
    ownership: '公办', level: '本科', website: 'https://www.sustech.edu.cn',
    desc: '深圳市创办的新型研究型大学。',
    historyScore: { science: { min: 640, avg: 655, max: 672, rank: 3500 }, arts: null },
    majors: [
      { name: '计算机科学与技术', scienceScore: 662, artsScore: null, plan: 30, fee: 5500, years: 4, desc: '' },
      { name: '物理学', scienceScore: 658, artsScore: null, plan: 20, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 337, name: '广东工业大学', province: '广东', location: '广州', tier: '省属重点', type: '理工',
    batch: '本科二批', tags: ['省属重点'],
    ownership: '公办', level: '本科', website: 'https://www.gdut.edu.cn',
    desc: '广东省属重点理工院校。',
    historyScore: { science: { min: 540, avg: 555, max: 580, rank: 45000 }, arts: { min: 538, avg: 548, max: 565, rank: 10500 } },
    majors: [
      { name: '机械设计制造及其自动化', scienceScore: 562, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 562, artsScore: null, plan: 50, fee: 5500, years: 4, desc: '' },
    ]
  },
  {
    id: 338, name: '深圳职业技术学院', province: '广东', location: '深圳', tier: '专科', type: '理工',
    batch: '专科批', tags: ['专科','公办'],
    ownership: '公办', level: '专科', website: 'https://www.szpt.edu.cn',
    desc: '全国顶尖的专科院校之一。',
    historyScore: { science: { min: 370, avg: 410, max: 450, rank: 170000 }, arts: { min: 380, avg: 420, max: 460, rank: 65000 } },
    majors: [
      { name: '电子信息工程技术', scienceScore: 425, artsScore: null, plan: 60, fee: 8000, years: 3, desc: '' },
      { name: '计算机应用技术', scienceScore: 430, artsScore: null, plan: 50, fee: 8000, years: 3, desc: '' },
    ]
  },
];

// ----- 广西 -----
const UNIVERSITIES_GUANGXI = [
  {
    id: 341, name: '广西大学', province: '广西', location: '南宁', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','广西属'],
    ownership: '公办', level: '本科', website: 'https://www.gxu.edu.cn',
    desc: '广西唯一211综合性大学。',
    historyScore: { science: { min: 530, avg: 545, max: 570, rank: 58000 }, arts: { min: 550, avg: 562, max: 580, rank: 7500 } },
    majors: [
      { name: '土木工程', scienceScore: 552, artsScore: null, plan: 60, fee: 5500, years: 4, desc: '' },
      { name: '计算机科学与技术', scienceScore: 550, artsScore: null, plan: 40, fee: 5500, years: 4, desc: '' },
    ]
  },
];

// ----- 海南 -----
const UNIVERSITIES_HAINAN = [
  {
    id: 351, name: '海南大学', province: '海南', location: '海口', tier: '211', type: '综合',
    batch: '本科一批', tags: ['211','双一流','海南省属'],
    ownership: '公办', level: '本科', website: 'https://www.hainanu.edu.cn',
    desc: '海南省唯一211综合性大学。',
    historyScore: { science: { min: 530, avg: 545, max: 570, rank: 58000 }, arts: { min: 545, avg: 555, max: 575, rank: 8500 } },
    majors: [
      { name: '法学', scienceScore: 548, artsScore: 560, plan: 40, fee: 5300, years: 4, desc: '' },
      { name: '旅游管理', scienceScore: 535, artsScore: 552, plan: 30, fee: 5300, years: 4, desc: '' },
    ]
  },
];
