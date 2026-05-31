/**
 * 四川高考志愿填报模拟系统 - 主应用逻辑
 */

// ====== 全局状态 ======
const AppState = {
  currentPage: 'home',
  student: {
    name: '',
    subject: 'science',  // 'science' | 'arts'
    totalScore: 0,
    scores: { chinese: 0, math: 0, english: 0, comprehensive: 0 },
    year: '2024'
  },
  // 志愿表：批次 -> 志愿列表
  volunteers: {
    '本科一批': [],
    '本科二批': [],
    '专科批': []
  },
  // 当前正在编辑的批次
  currentBatch: '本科一批',
  // 模拟结果
  simulationResult: null,
  // 筛选条件
  filters: {
    keyword: '',
    batch: '全部',
    type: '全部',
    location: '全部',
    tier: '全部'
  }
};

// ====== 工具函数 ======
function getSubjectLabel(subject) {
  return subject === 'science' ? '理科' : '文科';
}

function getScoreKey(subject) {
  return subject === 'science' ? 'scienceScore' : 'artsScore';
}

function getScoreValue(major, subject) {
  const key = getScoreKey(subject);
  return major[key];
}

function formatMoney(amount) {
  return '¥' + amount.toLocaleString() + '/年';
}

function getLevelColor(level) {
  switch (level) {
    case '冲刺': return '#e74c3c';
    case '稳妥': return '#f39c12';
    case '保底': return '#27ae60';
    default: return '#666';
  }
}

// ====== 页面导航 ======
function navigateTo(page, data) {
  AppState.currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.add('active');
  }

  // 更新导航栏
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navLink = document.querySelector(`.nav-links a[data-page="${page}"]`);
  if (navLink) navLink.classList.add('active');

  // 页面加载时渲染
  switch (page) {
    case 'home':
      renderHome();
      break;
    case 'input':
      renderInputPage();
      break;
    case 'browse':
      renderBrowsePage();
      break;
    case 'recommend':
      renderRecommendationAnalysis();
      break;
    case 'apply':
      renderApplyPage();
      break;
    case 'result':
      renderResultPage(data);
      break;
  }

  // 滚动到顶部
  window.scrollTo(0, 0);
}

// ====== 首页渲染 ======
function renderHome() {
  // Home is mostly static HTML, no dynamic rendering needed
}

// ====== 信息录入页面 ======
function renderInputPage() {
  const s = AppState.student;
  document.getElementById('input-name').value = s.name || '';
  document.getElementById('input-subject').value = s.subject;
  document.getElementById('input-total').value = s.totalScore || '';
  document.getElementById('input-chinese').value = s.scores.chinese || '';
  document.getElementById('input-math').value = s.scores.math || '';
  document.getElementById('input-english').value = s.scores.english || '';
  document.getElementById('input-comprehensive').value = s.scores.comprehensive || '';
  document.getElementById('input-year').value = s.year;
}

// 保存信息
function saveStudentInfo() {
  const name = document.getElementById('input-name').value.trim();
  if (!name) {
    showToast('请输入考生姓名', 'warning');
    return false;
  }

  const total = parseInt(document.getElementById('input-total').value);
  if (isNaN(total) || total < 0 || total > 750) {
    showToast('请输入有效的总分（0-750）', 'warning');
    return false;
  }

  AppState.student.name = name;
  AppState.student.subject = document.getElementById('input-subject').value;
  AppState.student.totalScore = total;
  AppState.student.year = document.getElementById('input-year').value;

  AppState.student.scores = {
    chinese: parseInt(document.getElementById('input-chinese').value) || 0,
    math: parseInt(document.getElementById('input-math').value) || 0,
    english: parseInt(document.getElementById('input-english').value) || 0,
    comprehensive: parseInt(document.getElementById('input-comprehensive').value) || 0
  };

  showToast('信息已保存 ✅', 'success');
  return true;
}

// ====== 浏览院校页面 ======
function renderBrowsePage() {
  applyFilters();
}

function applyFilters() {
  const keyword = document.getElementById('filter-keyword')?.value?.toLowerCase() || '';
  const batch = document.getElementById('filter-batch')?.value || '全部';
  const type = document.getElementById('filter-type')?.value || '全部';
  const location = document.getElementById('filter-location')?.value || '全部';
  const tier = document.getElementById('filter-tier')?.value || '全部';

  let filtered = [...UNIVERSITIES];

  if (keyword) {
    filtered = filtered.filter(u =>
      u.name.toLowerCase().includes(keyword) ||
      u.nameEn?.toLowerCase().includes(keyword) ||
      u.type.toLowerCase().includes(keyword) ||
      u.location.toLowerCase().includes(keyword)
    );
  }
  if (batch !== '全部') filtered = filtered.filter(u => u.batch === batch);
  if (type !== '全部') filtered = filtered.filter(u => u.type === type);
  if (location !== '全部') filtered = filtered.filter(u => u.location === location);
  if (tier !== '全部') filtered = filtered.filter(u => u.tier === tier);

  renderUniversityList(filtered);
}

function renderUniversityList(universities) {
  const container = document.getElementById('university-list');
  if (!container) return;

  if (universities.length === 0) {
    container.innerHTML = '<div class="empty-state">📚 没有找到匹配的院校</div>';
    return;
  }

  container.innerHTML = universities.map(uni => {
    const h = uni.historyScore;
    const key = AppState.student.subject;
    const scoreInfo = h && h[key]
      ? `<div class="uni-score-info">
          <span class="score-min">最低 ${h[key].min}</span>
          <span class="score-avg">平均 ${h[key].avg}</span>
          <span class="score-max">最高 ${h[key].max}</span>
         </div>`
      : '<div class="uni-score-info"><span>无统考数据</span></div>';

    const majorCount = uni.majors.length;
    const tagsHtml = (uni.tags || []).map(t => `<span class="tag tag-${uni.tier}">${t}</span>`).join('');

    return `
      <div class="uni-card" onclick="showUniversityDetail(${uni.id})">
        <div class="uni-card-header">
          <h3 class="uni-name">${uni.name}</h3>
          <span class="uni-tier tier-${uni.tier}">${uni.tier}</span>
        </div>
        <div class="uni-card-body">
          <div class="uni-meta">
            <span>📍 ${uni.location}</span>
            <span>🏫 ${uni.type}</span>
            <span>📋 ${uni.batch}</span>
            <span>📚 ${majorCount}个专业</span>
          </div>
          ${scoreInfo}
          <div class="uni-tags">${tagsHtml}</div>
        </div>
      </div>
    `;
  }).join('');
}

// 院校详情弹窗
function showUniversityDetail(id) {
  const uni = getUniversityById(id);
  if (!uni) return;

  const key = AppState.student.subject;
  const h = uni.historyScore;
  const scoreInfo = h && h[key] ? `
    <div class="detail-score-section">
      <h4>📊 近年录取分数（${getSubjectLabel(AppState.student.subject)}）</h4>
      <div class="score-chart">
        <div class="score-item">
          <label>最低分</label>
          <span class="value">${h[key].min}</span>
        </div>
        <div class="score-item">
          <label>平均分</label>
          <span class="value">${h[key].avg}</span>
        </div>
        <div class="score-item">
          <label>最高分</label>
          <span class="value">${h[key].max}</span>
        </div>
        <div class="score-item">
          <label>估计排名</label>
          <span class="value">~${h[key].rank}名</span>
        </div>
      </div>
      ${AppState.student.totalScore ? `
        <div class="score-compare">
          您的分数（${AppState.student.totalScore}分）与该院校平均分差距：
          <span class="diff ${AppState.student.totalScore >= h[key].avg ? 'positive' : 'negative'}">
            ${AppState.student.totalScore >= h[key].avg ? '+' : ''}${(AppState.student.totalScore - h[key].avg).toFixed(0)}分
          </span>
        </div>
      ` : ''}
    </div>
  ` : '<div class="detail-score-section"><p>暂无统考录取数据</p></div>';

  const majorsHtml = uni.majors.map(m => {
    const s = getScoreValue(m, AppState.student.subject);
    const isAvailable = s !== null && s !== undefined && !m.artOnly;
    return `
      <div class="major-item ${!isAvailable ? 'unavailable' : ''}" onclick="${isAvailable ? `addToVolunteer(${uni.id}, '${m.name.replace(/'/g, "\\'")}')` : ''}">
        <div class="major-left">
          <span class="major-name">${m.name}</span>
          ${m.desc ? `<span class="major-desc">${m.desc}</span>` : ''}
          ${m.special ? `<span class="major-special">${m.special}</span>` : ''}
        </div>
        <div class="major-right">
          ${isAvailable ? `<span class="major-score">${s}分</span>` : '<span class="major-score na">无需统考</span>'}
          <span class="major-plan">计划${m.plan}人</span>
          <span class="major-fee">${formatMoney(m.fee)}</span>
          ${m.years > 4 ? `<span class="major-years">${m.years}年</span>` : ''}
          ${isAvailable ? '<span class="add-btn" title="加入志愿">+</span>' : ''}
        </div>
      </div>
    `;
  }).join('');

  const tagsHtml = (uni.tags || []).map(t => `<span class="tag tag-${uni.tier}">${t}</span>`).join('');

  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content detail-modal">
      <div class="modal-header">
        <div class="modal-title-group">
          <h2>${uni.name}</h2>
          <span class="uni-tier tier-${uni.tier}">${uni.tier}</span>
        </div>
        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">✕</button>
      </div>
      <div class="modal-body">
        <div class="detail-meta">
          <span>📍 ${uni.location}</span>
          <span>🏫 ${uni.type}</span>
          <span>📋 ${uni.batch}</span>
          <div class="detail-tags">${tagsHtml}</div>
        </div>
        <p class="detail-desc">${uni.desc}</p>
        ${scoreInfo}
        <div class="detail-majors-section">
          <h4>📚 招生专业</h4>
          <p class="major-hint">${AppState.student.subject === 'science' ? '显示理科招生专业' : '显示文科招生专业'}（点击专业可快速加入志愿表）</p>
          ${majorsHtml}
        </div>
        ${uni.scholarship ? `<div class="detail-scholarship"><h4>🏆 奖助学金</h4><p>${uni.scholarship}</p></div>` : ''}
        ${uni.website ? `<div class="detail-website"><h4>🌐 官网</h4><a href="${uni.website}" target="_blank">${uni.website}</a></div>` : ''}
      </div>
      <div class="modal-footer">
        <button class="btn btn-primary" onclick="addToVolunteerDirectly(${uni.id}); this.closest('.modal-overlay').remove()">加入志愿表</button>
        <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">关闭</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

// ====== 志愿填报页面 ======
function renderApplyPage() {
  renderVolunteerTable();
  renderRecommendations();
}

function getBatchLabel(batch) {
  switch (batch) {
    case '本科一批': return '🎯 本科一批';
    case '本科二批': return '🎯 本科二批';
    case '专科批': return '🎯 专科批';
    default: return batch;
  }
}

function renderVolunteerTable() {
  const container = document.getElementById('volunteer-container');
  if (!container) return;

  const batches = ['本科一批', '本科二批', '专科批'];
  let html = '';

  batches.forEach(batch => {
    const volunteers = AppState.volunteers[batch] || [];
    const controlLine = PROVINCE_CONTROL_LINES[AppState.student.subject]?.[AppState.student.year]?.batch1 || 0;
    const isActive = AppState.currentBatch === batch;

    html += `
      <div class="batch-section ${isActive ? 'active' : ''}">
        <div class="batch-header" onclick="AppState.currentBatch='${batch}'; renderVolunteerTable();">
          <span class="batch-title">${getBatchLabel(batch)}</span>
          <span class="batch-count">${volunteers.length}/9 个志愿</span>
          <span class="batch-toggle">${isActive ? '▼' : '▶'}</span>
        </div>
        ${isActive ? `
        <div class="batch-body">
          ${controlLine > 0 ? `<div class="batch-control-line">${getSubjectLabel(AppState.student.subject)}省控线：${controlLine}分</div>` : ''}
          ${volunteers.length === 0 ? '<div class="empty-volunteers">📋 暂无志愿，请从下方院校列表添加</div>' : ''}
          <div class="volunteer-list">
            ${volunteers.map((vol, index) => renderVolunteerItem(vol, index, batch)).join('')}
          </div>
          ${volunteers.length > 0 ? `
            <div class="volunteer-actions">
              <button class="btn btn-sm" onclick="clearBatch('${batch}')" ${volunteers.length === 0 ? 'disabled' : ''}>清空本批次</button>
              <a href="#browse" class="btn btn-sm btn-primary" onclick="navigateTo('browse')">继续添加</a>
            </div>
          ` : ''}
        </div>
        ` : ''}
      </div>
    `;
  });

  // 批次切换按钮
  html += `
    <div class="batch-tabs">
      ${batches.map(b => `
        <button class="btn btn-sm ${AppState.currentBatch === b ? 'btn-primary' : 'btn-secondary'}"
                onclick="AppState.currentBatch='${b}'; renderVolunteerTable();">
          ${b}
        </button>
      `).join('')}
    </div>
  `;

  container.innerHTML = html;
}

function renderVolunteerItem(vol, index, batch) {
  const uni = getUniversityById(vol.universityId);
  if (!uni) return '';

  const key = AppState.student.subject;
  const h = uni.historyScore;
  const avgScore = h && h[key] ? h[key].avg : null;
  const diff = avgScore ? AppState.student.totalScore - avgScore : null;

  let level = '';
  let levelClass = '';
  if (diff !== null) {
    if (diff >= 15) { level = '保底'; levelClass = 'safety'; }
    else if (diff >= -5) { level = '稳妥'; levelClass = 'stable'; }
    else { level = '冲刺'; levelClass = 'rush'; }
  }

  return `
    <div class="volunteer-item ${levelClass}">
      <div class="volunteer-rank">${index + 1}</div>
      <div class="volunteer-info">
        <div class="volunteer-uni-name">${uni.name}</div>
        <div class="volunteer-meta">
          <span>${uni.location}</span>
          <span>${uni.type}</span>
          ${avgScore ? `<span>往年平均 ${avgScore}分</span>` : ''}
          ${diff !== null ? `<span class="diff-badge ${diff >= 0 ? 'positive' : 'negative'}">${diff >= 0 ? '+' : ''}${diff.toFixed(0)}分</span>` : ''}
          ${level ? `<span class="level-badge ${levelClass}">${level}</span>` : ''}
        </div>
        <div class="volunteer-majors">
          ${vol.majorNames.map(m => `<span class="major-tag">${m}</span>`).join('')}
          <span class="adjust-tag ${vol.adjust ? 'yes' : 'no'}">${vol.adjust ? '服从调剂' : '不服从调剂'}</span>
        </div>
      </div>
      <div class="volunteer-actions-item">
        <button class="btn-icon" onclick="moveVolunteer('${batch}', ${index}, -1)" ${index === 0 ? 'disabled' : ''} title="上移">↑</button>
        <button class="btn-icon" onclick="moveVolunteer('${batch}', ${index}, 1)" ${index >= (AppState.volunteers[batch]?.length || 0) - 1 ? 'disabled' : ''} title="下移">↓</button>
        <button class="btn-icon danger" onclick="removeVolunteer('${batch}', ${index})" title="删除">✕</button>
      </div>
    </div>
  `;
}

// 添加志愿（通过专业单击）
function addToVolunteer(universityId, majorName) {
  const batch = AppState.currentBatch;
  const volunteers = AppState.volunteers[batch];

  let existing = volunteers.find(v => v.universityId === universityId);
  if (existing) {
    if (!existing.majorNames.includes(majorName)) {
      if (existing.majorNames.length >= 6) {
        showToast('每个院校最多填报6个专业', 'warning');
        return;
      }
      existing.majorNames.push(majorName);
      showToast(`已在「${getUniversityById(universityId)?.name}」中添加专业：${majorName}`, 'success');
    } else {
      showToast('该专业已在志愿表中', 'info');
    }
  } else {
    if (volunteers.length >= 9) {
      showToast('每个批次最多填报9个院校志愿', 'warning');
      return;
    }
    volunteers.push({
      universityId,
      majorNames: [majorName],
      adjust: true
    });
    showToast(`已添加「${getUniversityById(universityId)?.name}」- ${majorName}`, 'success');
  }

  renderVolunteerTable();
}

// 直接添加院校（全部专业留空，后续选择）
function addToVolunteerDirectly(universityId) {
  const batch = AppState.currentBatch;
  const volunteers = AppState.volunteers[batch];
  const uni = getUniversityById(universityId);

  if (volunteers.find(v => v.universityId === universityId)) {
    showToast('该院校已在志愿表中', 'info');
    return;
  }

  if (volunteers.length >= 9) {
    showToast('每个批次最多填报9个院校志愿', 'warning');
    return;
  }

  // 自动填入分数最高的前3个专业
  const key = getScoreKey(AppState.student.subject);
  const topMajors = uni.majors
    .filter(m => m[key] !== null && m[key] !== undefined && !m.artOnly)
    .sort((a, b) => (b[key] || 0) - (a[key] || 0))
    .slice(0, 3)
    .map(m => m.name);

  volunteers.push({
    universityId,
    majorNames: topMajors,
    adjust: true
  });

  showToast(`已添加「${uni.name}」到${batch}`, 'success');
  renderVolunteerTable();
}

// 删除志愿
function removeVolunteer(batch, index) {
  if (!confirm('确认删除该志愿？')) return;
  AppState.volunteers[batch].splice(index, 1);
  renderVolunteerTable();
}

// 移动志愿
function moveVolunteer(batch, index, direction) {
  const volunteers = AppState.volunteers[batch];
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= volunteers.length) return;

  [volunteers[index], volunteers[targetIndex]] = [volunteers[targetIndex], volunteers[index]];
  renderVolunteerTable();
}

// 清空批次
function clearBatch(batch) {
  if (!confirm(`确认清空${batch}所有志愿？`)) return;
  AppState.volunteers[batch] = [];
  renderVolunteerTable();
}

// 编辑志愿弹窗
function editVolunteer(batch, index) {
  const vol = AppState.volunteers[batch][index];
  if (!vol) return;
  const uni = getUniversityById(vol.universityId);
  if (!uni) return;

  const key = getScoreKey(AppState.student.subject);
  const availableMajors = uni.majors.filter(m =>
    m[key] !== null && m[key] !== undefined && !m.artOnly
  );

  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content edit-modal">
      <div class="modal-header">
        <h2>编辑志愿 - ${uni.name}</h2>
        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">✕</button>
      </div>
      <div class="modal-body">
        <div class="edit-majors-section">
          <h4>选择专业（最多6个）</h4>
          <div class="major-checkboxes">
            ${availableMajors.map(m => `
              <label class="major-checkbox ${vol.majorNames.includes(m.name) ? 'checked' : ''}">
                <input type="checkbox"
                       ${vol.majorNames.includes(m.name) ? 'checked' : ''}
                       onchange="toggleMajor('${batch}', ${index}, '${m.name.replace(/'/g, "\\'")}', this.checked)">
                <span class="checkbox-label">${m.name}</span>
                <span class="checkbox-score">${m[key]}分</span>
              </label>
            `).join('')}
          </div>
        </div>
        <div class="edit-adjust-section">
          <label class="toggle-label">
            <input type="checkbox" ${vol.adjust ? 'checked' : ''}
                   onchange="toggleAdjust('${batch}', ${index}, this.checked)">
            <span class="toggle-text">服从专业调剂</span>
          </label>
          <p class="toggle-hint">服从调剂可大幅提高录取概率，但可能被调剂到未填报的专业</p>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove(); renderVolunteerTable();">完成</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

// 切换专业选择
function toggleMajor(batch, index, majorName, checked) {
  const vol = AppState.volunteers[batch][index];
  if (!vol) return;

  if (checked) {
    if (vol.majorNames.length >= 6) {
      showToast('最多选择6个专业', 'warning');
      // Uncheck the checkbox
      return;
    }
    vol.majorNames.push(majorName);
  } else {
    vol.majorNames = vol.majorNames.filter(m => m !== majorName);
  }
}

// 切换调剂选项
function toggleAdjust(batch, index, checked) {
  const vol = AppState.volunteers[batch][index];
  if (vol) vol.adjust = checked;
}

// ====== 冲稳保分析（独立页面） ======

// 全局缓存
let _recommendationCache = null;
let _currentRecTab = 'all';

/**
 * 按照冲-稳-保三级对所有院校进行分类推荐
 */
function computeRecommendationAnalysis() {
  if (!AppState.student.totalScore) return null;

  const key = AppState.student.subject;
  const score = AppState.student.totalScore;
  const batchFilter = document.getElementById('rec-filter-batch')?.value || '全部';
  const typeFilter = document.getElementById('rec-filter-type')?.value || '全部';
  const locationFilter = document.getElementById('rec-filter-location')?.value || '全部';

  const result = { rush: [], stable: [], safety: [], outOfRange: [] };
  const subjectLabel = getSubjectLabel(key);

  // 省控线
  const controlLines = PROVINCE_CONTROL_LINES[key]?.[AppState.student.year];
  const batch1Line = controlLines?.batch1 || 0;
  const batch2Line = controlLines?.batch2 || 0;

  UNIVERSITIES.forEach(uni => {
    const h = uni.historyScore;
    if (!h || !h[key]) return;

    // 筛选条件
    if (batchFilter !== '全部' && uni.batch !== batchFilter) return;
    if (typeFilter !== '全部' && uni.type !== typeFilter) return;
    if (locationFilter !== '全部' && uni.location !== locationFilter) return;

    const min = h[key].min;
    const avg = h[key].avg;
    const max = h[key].max;
    const rank = h[key].rank;
    const diff = score - avg;
    const diffMin = score - min;

    // 判断批次适配 — 根据分数和批次线推荐合适的批次
    let suggestedBatch = uni.batch;
    if (uni.batch === '本科一批' && score < batch1Line - 10) {
      suggestedBatch = '本科一批（需冲刺）';
    } else if (uni.batch === '本科二批' && score > batch1Line + 30) {
      // 分数远超一本线，也可以考虑这个二本院校作为保底
    }

    // 智能推荐匹配度评分 (0-100)
    let matchScore = 0;
    let level = '';
    let probability = '';
    let probabilityValue = 0;

    if (diff >= 20) {
      // 分数远高于平均分 → 保底
      level = '保底';
      probability = '非常高 (≥90%)';
      probabilityValue = Math.min(98, 90 + Math.floor(diff - 20));
      matchScore = 90 + Math.min(8, Math.floor(diff / 3));
    } else if (diff >= 10) {
      level = '保底';
      probability = '很高 (80%-90%)';
      probabilityValue = 80 + Math.floor((diff - 10) * 1.5);
      matchScore = 80 + Math.floor((diff - 10) * 0.5);
    } else if (diff >= 0) {
      // 分数接近或略高于平均分 → 稳妥
      level = '稳妥';
      probability = '较高 (60%-80%)';
      probabilityValue = 65 + Math.floor(diff * 1.5);
      matchScore = 65 + Math.floor(diff * 1.2);
    } else if (diff >= -8) {
      // 分数略低于平均分 → 偏稳妥的冲刺
      level = '稳妥';
      probability = '中等 (50%-65%)';
      probabilityValue = 50 + Math.floor((diff + 8) * 2);
      matchScore = 50 + Math.floor((diff + 8) * 1.5);
    } else if (diff >= -20) {
      // 分数低于平均分8-20分 → 冲刺
      level = '冲刺';
      probability = '中等偏低 (30%-50%)';
      probabilityValue = 30 + Math.floor((diff + 20) * 1.5);
      matchScore = 25 + Math.floor((diff + 20) * 1.2);
    } else if (diff >= -35) {
      level = '冲刺';
      probability = '偏低 (15%-30%)';
      probabilityValue = Math.max(15, 30 + Math.floor(diff * 0.8));
      matchScore = Math.max(10, 25 + Math.floor(diff * 0.5));
    } else {
      level = '冲刺';
      probability = '很低 (<15%)';
      probabilityValue = Math.max(3, 15 + Math.floor(diff * 0.3));
      matchScore = Math.max(1, 10 + Math.floor(diff * 0.2));
    }

    const item = {
      ...uni,
      matchLevel: level,
      matchScore,
      probability,
      probabilityValue,
      diffScore: diff,
      diffMinScore: diffMin,
      avgScore: avg,
      minScore: min,
      maxScore: max,
      rank,
      suggestedBatch,
      subjectLabel
    };

    if (level === '冲刺') result.rush.push(item);
    else if (level === '稳妥') result.stable.push(item);
    else result.safety.push(item);
  });

  // 各分类内按匹配度降序排列
  result.rush.sort((a, b) => b.matchScore - a.matchScore);
  result.stable.sort((a, b) => b.matchScore - a.matchScore);
  result.safety.sort((a, b) => b.matchScore - a.matchScore);

  return result;
}

/**
 * 渲染冲稳保分析页面
 */
function renderRecommendationAnalysis() {
  const container = document.getElementById('recommendation-analysis-list');
  if (!container) return;

  // 更新分数概览
  updateRecScoreOverview();

  if (!AppState.student.totalScore) {
    container.innerHTML = '<div class="empty-state">📝 请先在"信息录入"页面填写高考成绩</div>';
    document.getElementById('rec-strategy-tip').innerHTML =
      '<span class="strategy-icon">💡</span><span class="strategy-text">请先填写高考成绩信息</span>';
    return;
  }

  const analysis = computeRecommendationAnalysis();
  if (!analysis) {
    container.innerHTML = '<div class="empty-state">暂无推荐数据</div>';
    return;
  }

  _recommendationCache = analysis;

  // 更新统计
  document.getElementById('rec-rush-count').textContent = analysis.rush.length;
  document.getElementById('rec-stable-count').textContent = analysis.stable.length;
  document.getElementById('rec-safety-count').textContent = analysis.safety.length;

  // 更新策略建议
  updateRecStrategyTip(analysis);

  // 筛选当前显示的级别
  let items = [];
  if (_currentRecTab === 'all') {
    items = [...analysis.safety, ...analysis.stable, ...analysis.rush];
  } else if (_currentRecTab === 'rush') {
    items = analysis.rush;
  } else if (_currentRecTab === 'stable') {
    items = analysis.stable;
  } else if (_currentRecTab === 'safety') {
    items = analysis.safety;
  }

  if (items.length === 0) {
    container.innerHTML = `<div class="empty-state">
      ${_currentRecTab === 'all' ? '暂无符合条件的院校推荐' :
        _currentRecTab === 'rush' ? '🚀 没有找到冲刺院校，你的分数可以稳妥填报大多数院校' :
        _currentRecTab === 'stable' ? '✅ 没有找到稳妥院校，建议增加冲刺或保底院校' :
        '🛡️ 没有找到保底院校，建议适当降低预期'}
    </div>`;
    return;
  }

  // 渲染推荐卡片
  container.innerHTML = items.map((uni, idx) => {
    const inVolunteer = Object.values(AppState.volunteers).flat().some(v => v.universityId === uni.id);
    const batchForAdd = uni.batch;
    // 评分条宽度
    const barWidth = Math.max(3, uni.probabilityValue);
    // 与批次线对比
    const controlLines = PROVINCE_CONTROL_LINES[AppState.student.subject]?.[AppState.student.year];

    return `
      <div class="rec-card ${uni.matchLevel} ${inVolunteer ? 'added' : ''}">
        <div class="rec-card-left">
          <div class="rec-card-index">${idx + 1}</div>
        </div>
        <div class="rec-card-body">
          <div class="rec-card-top">
            <div class="rec-card-name-row">
              <span class="rec-card-name">${uni.name}</span>
              <span class="rec-card-tier tier-${uni.tier}">${uni.tier}</span>
              <span class="rec-card-badge ${uni.matchLevel}">${uni.matchLevel}</span>
            </div>
            <div class="rec-card-meta">
              <span>📍 ${uni.location}</span>
              <span>🏫 ${uni.type}</span>
              <span>📋 ${uni.batch}</span>
              <span>📊 平均 ${uni.avgScore}分</span>
              <span class="rec-rank">🏅 排~${uni.rank}名</span>
            </div>
          </div>

          <!-- 分数对比可视化 -->
          <div class="score-visual">
            <div class="score-visual-label">
              <span>你的分数 <strong>${AppState.student.totalScore}分</strong></span>
              <span class="diff-mark ${uni.diffScore >= 0 ? 'positive' : 'negative'}">
                ${uni.diffScore >= 0 ? '+' : ''}${uni.diffScore.toFixed(0)}分 vs 平均线
              </span>
            </div>
            <div class="score-visual-bar">
              <div class="sv-track">
                <div class="sv-fill" style="width: ${Math.min(100, Math.max(5, ((AppState.student.totalScore - (uni.minScore - 40)) / ((uni.maxScore + 20) - (uni.minScore - 40)) * 100)))}%">
                  <span class="sv-label-your">你的${AppState.student.totalScore}分</span>
                </div>
              </div>
              <div class="sv-markers">
                <span class="sv-marker" style="left: ${Math.max(0, Math.min(100, ((uni.minScore - (uni.minScore - 40)) / ((uni.maxScore + 20) - (uni.minScore - 40)) * 100)))}%">
                  <span class="marker-dot min"></span>
                  <span class="marker-text">最低${uni.minScore}</span>
                </span>
                <span class="sv-marker" style="left: ${Math.max(0, Math.min(100, ((uni.avgScore - (uni.minScore - 40)) / ((uni.maxScore + 20) - (uni.minScore - 40)) * 100)))}%">
                  <span class="marker-dot avg"></span>
                  <span class="marker-text">平均${uni.avgScore}</span>
                </span>
                <span class="sv-marker" style="left: ${Math.max(0, Math.min(100, ((uni.maxScore - (uni.minScore - 40)) / ((uni.maxScore + 20) - (uni.minScore - 40)) * 100)))}%">
                  <span class="marker-dot max"></span>
                  <span class="marker-text">最高${uni.maxScore}</span>
                </span>
              </div>
            </div>
          </div>

          <!-- 录取概率 -->
          <div class="prob-section">
            <div class="prob-row">
              <span class="prob-label">预估录取概率</span>
              <span class="prob-value ${uni.matchLevel}">${uni.probability}</span>
            </div>
            <div class="prob-bar">
              <div class="prob-fill ${uni.matchLevel}" style="width: ${barWidth}%"></div>
            </div>
          </div>

          <!-- 热门专业 -->
          <div class="rec-major-preview">
            <span class="major-preview-label">热门专业：</span>
            ${uni.majors.slice(0, 4).filter(m => {
              const sk = getScoreValue(m, AppState.student.subject);
              return sk !== null && sk !== undefined && !m.artOnly;
            }).map(m => {
              const sk = getScoreValue(m, AppState.student.subject);
              return `<span class="major-preview-tag">${m.name} ${sk}分</span>`;
            }).join('')}
            ${uni.majors.length > 4 ? `<span class="major-preview-more">+${uni.majors.length - 4}个</span>` : ''}
          </div>
        </div>

        <div class="rec-card-actions">
          ${inVolunteer
            ? `<button class="btn btn-sm btn-success" disabled>✓ 已添加</button>`
            : `<button class="btn btn-sm btn-primary" onclick="quickAddRecommend('${uni.id}')">+ 加入志愿</button>`
          }
          <button class="btn btn-sm" onclick="showUniversityDetail(${uni.id})">详情</button>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * 快速从推荐页添加志愿
 */
function quickAddRecommend(universityIdStr) {
  const uniId = parseInt(universityIdStr);
  const uni = getUniversityById(uniId);
  if (!uni) return;

  // 自动选择该考生适合的批次
  const batch = uni.batch;
  const volunteers = AppState.volunteers[batch];
  if (!volunteers) {
    showToast(`暂不支持${batch}批次`, 'warning');
    return;
  }

  if (volunteers.find(v => v.universityId === uniId)) {
    showToast('该院校已在志愿表中', 'info');
    return;
  }

  if (volunteers.length >= 9) {
    showToast(`${batch}最多填报9个院校志愿`, 'warning');
    return;
  }

  // 自动推荐3个最可能录取的专业
  const key = getScoreKey(AppState.student.subject);
  const topMajors = uni.majors
    .filter(m => m[key] !== null && m[key] !== undefined && !m.artOnly)
    .sort((a, b) => Math.abs((b[key] || 999) - AppState.student.totalScore) - Math.abs((a[key] || 999) - AppState.student.totalScore))
    .reverse()
    .slice(0, 3)
    .map(m => m.name);

  volunteers.push({
    universityId: uniId,
    majorNames: topMajors.length > 0 ? topMajors : ['待选专业'],
    adjust: true
  });

  showToast(`✅ 已添加「${uni.name}」到${batch}`, 'success');
  renderRecommendationAnalysis(); // 刷新当前页
  renderVolunteerTable(); // 同步刷新志愿表
}

/**
 * 更新分数概览区
 */
function updateRecScoreOverview() {
  const total = AppState.student.totalScore;
  document.getElementById('rec-total-score').textContent = total || '--';
  document.getElementById('rec-subject').textContent = total
    ? `${getSubjectLabel(AppState.student.subject)}`
    : '--';

  const key = AppState.student.subject;
  const controlLines = PROVINCE_CONTROL_LINES[key]?.[AppState.student.year];
  if (controlLines && total) {
    const lines = [];
    if (controlLines.batch1) lines.push(`一本线 ${controlLines.batch1}分`);
    if (controlLines.batch2) lines.push(`二本线 ${controlLines.batch2}分`);
    if (controlLines.specialist) lines.push(`专科线 ${controlLines.specialist}分`);
    document.getElementById('rec-control-line').textContent = lines.join(' | ');
  } else {
    document.getElementById('rec-control-line').textContent = '--';
  }
}

/**
 * 更新策略建议
 */
function updateRecStrategyTip(analysis) {
  const tipEl = document.getElementById('rec-strategy-tip');
  const total = analysis.rush.length + analysis.stable.length + analysis.safety.length;

  if (total === 0) {
    tipEl.innerHTML = '<span class="strategy-icon">⚠️</span><span class="strategy-text">没有找到匹配的院校，请调整筛选条件或检查分数</span>';
    return;
  }

  const rushRatio = (analysis.rush.length / total * 100).toFixed(0);
  const stableRatio = (analysis.stable.length / total * 100).toFixed(0);
  const safetyRatio = (analysis.safety.length / total * 100).toFixed(0);

  let suggestion = '';
  const totalScore = AppState.student.totalScore;
  const key = AppState.student.subject;
  const controlLines = PROVINCE_CONTROL_LINES[key]?.[AppState.student.year];

  if (analysis.rush.length === 0) {
    suggestion = '你的分数在各院校中都具有较强竞争力，可以适当增加冲刺顶级院校！';
  } else if (analysis.safety.length === 0) {
    suggestion = '⚠️ 保底院校不足，建议适当降低预期增加保底选择，确保有学可上。';
  } else if (analysis.stable.length < 3) {
    suggestion = '💡 稳妥院校偏少，建议增加与分数匹配的稳妥院校作为主力志愿。';
  } else if (rushRatio > 60) {
    suggestion = `⚠️ 冲刺院校占比${rushRatio}%偏高，建议控制冲刺比例在30-40%以内，增加稳妥和保底院校。`;
  } else if (safetyRatio > 50) {
    suggestion = `💡 保底院校占比${safetyRatio}%偏高，可以适当增加冲刺和稳妥院校。`;
  } else if (analysis.rush.length >= 2 && analysis.stable.length >= 3 && analysis.safety.length >= 2) {
    suggestion = '✅ 冲稳保分布合理，建议冲刺2-3所、稳妥3-4所、保底2-3所。';
  } else {
    suggestion = '💡 建议按照"冲刺:稳妥:保底 = 3:4:2"的比例调整志愿分布。';
  }

  // 补充批次线建议
  if (controlLines && totalScore) {
    if (totalScore >= controlLines.batch1) {
      const above = totalScore - controlLines.batch1;
      if (above <= 5) suggestion += ` 压线一本(${above}分)，建议重点填报一批次的同时用二批次中好院校保底。`;
      else if (above >= 60) suggestion += ` 高出一本线${above}分，选择空间很大！`;
    } else if (controlLines.batch2 && totalScore >= controlLines.batch2) {
      suggestion += ` 分数在一本线下，重点考虑二批次优质院校。`;
    }
  }

  tipEl.innerHTML = `
    <div class="strategy-tip-content">
      <div class="strategy-tip-header">
        <span class="strategy-icon">💡</span>
        <span class="strategy-text">${suggestion}</span>
      </div>
      <div class="strategy-distribution">
        <div class="dist-bar">
          <div class="dist-segment rush" style="width: ${rushRatio}%">🚀 ${rushRatio}%</div>
          <div class="dist-segment stable" style="width: ${stableRatio}%">✅ ${stableRatio}%</div>
          <div class="dist-segment safety" style="width: ${safetyRatio}%">🛡️ ${safetyRatio}%</div>
        </div>
        <div class="dist-labels">
          <span>冲刺 ${analysis.rush.length}所</span>
          <span>稳妥 ${analysis.stable.length}所</span>
          <span>保底 ${analysis.safety.length}所</span>
        </div>
      </div>
    </div>
  `;
}

/**
 * 切换推荐tab
 */
function switchRecTab(level, btn) {
  _currentRecTab = level;
  document.querySelectorAll('.rec-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderRecommendationAnalysis();
}

/**
 * 初始化冲稳保页面的筛选器
 */
function initRecFilters() {
  const typeSelect = document.getElementById('rec-filter-type');
  const locationSelect = document.getElementById('rec-filter-location');
  if (!typeSelect || !locationSelect) return;

  const types = [...new Set(UNIVERSITIES.map(u => u.type))];
  typeSelect.innerHTML = '<option value="全部">全部类型</option>' +
    types.map(t => `<option value="${t}">${t}</option>`).join('');

  const locations = [...new Set(UNIVERSITIES.map(u => u.location))];
  locationSelect.innerHTML = '<option value="全部">全部地区</option>' +
    locations.map(l => `<option value="${l}">${l}</option>`).join('');
}

// ====== 推荐院校（志愿填报页面右侧） ======
function renderRecommendations() {
  const container = document.getElementById('recommendation-list');
  if (!container) return;

  if (!AppState.student.totalScore) {
    container.innerHTML = '<div class="empty-state">请先填写高考成绩信息</div>';
    return;
  }

  const sim = new AdmissionSimulation({
    score: AppState.student.totalScore,
    subject: AppState.student.subject,
    name: AppState.student.name || '考生',
    volunteers: []
  });

  const recommended = sim.getRecommendedUniversities(15);

  if (recommended.length === 0) {
    container.innerHTML = '<div class="empty-state">暂无推荐院校</div>';
    return;
  }

  container.innerHTML = recommended.map(uni => {
    const inVolunteer = AppState.volunteers[AppState.currentBatch]?.some(v => v.universityId === uni.id);
    return `
      <div class="recommend-card ${inVolunteer ? 'added' : ''}">
        <div class="rec-header">
          <span class="rec-name">${uni.name}</span>
          <span class="rec-badge ${uni.matchLevel === '冲刺' ? 'rush' : uni.matchLevel === '稳妥' ? 'stable' : 'safety'}">${uni.matchLevel}</span>
        </div>
        <div class="rec-info">
          <span>📍 ${uni.location}</span>
          <span>📊 平均 ${uni.avgScore}分</span>
          <span>🎯 ${AppState.student.totalScore - uni.avgScore > 0 ? '+' : ''}${(AppState.student.totalScore - uni.avgScore).toFixed(0)}分</span>
          <span>📈 概率 ${uni.probability}</span>
        </div>
        <div class="rec-action">
          <button class="btn btn-sm ${inVolunteer ? 'btn-secondary' : 'btn-primary'}"
                  onclick="${inVolunteer ? `removeVolunteer('${AppState.currentBatch}', ${AppState.volunteers[AppState.currentBatch]?.findIndex(v => v.universityId === uni.id)})` : `addToVolunteerDirectly(${uni.id})`}">
            ${inVolunteer ? '✓ 已添加' : '加入志愿表'}
          </button>
          <button class="btn btn-sm" onclick="showUniversityDetail(${uni.id})">查看详情</button>
        </div>
      </div>
    `;
  }).join('');
}

// ====== 运行模拟 ======
function runAdmissionSimulation() {
  // 检查是否已填写信息
  if (!AppState.student.name) {
    showToast('请先填写考生信息', 'warning');
    navigateTo('input');
    return;
  }
  if (!AppState.student.totalScore) {
    showToast('请填写高考总分', 'warning');
    navigateTo('input');
    return;
  }

  // 检查是否有志愿
  const allVolunteers = Object.values(AppState.volunteers).flat();
  if (allVolunteers.length === 0) {
    showToast('请至少填报一个志愿', 'warning');
    navigateTo('apply');
    return;
  }

  // 显示模拟进度
  showToast('⏳ 正在模拟录取，请稍候...', 'info');
  const progressBar = document.getElementById('simulation-progress');
  const progressContainer = document.getElementById('simulation-progress-container');
  if (progressContainer) progressContainer.style.display = 'block';

  // 使用setTimeout来让UI更新
  setTimeout(() => {
    if (progressBar) progressBar.style.width = '30%';

    setTimeout(() => {
      if (progressBar) progressBar.style.width = '60%';

      // 运行所有批次的模拟
      const allResults = {};
      let isAdmittedSomewhere = false;
      let admissionResult = null;

      const batches = ['本科一批', '本科二批', '专科批'];

      for (const batch of batches) {
        const volunteers = AppState.volunteers[batch] || [];
        if (volunteers.length === 0) continue;

        const controlLines = PROVINCE_CONTROL_LINES[AppState.student.subject]?.[AppState.student.year];
        const controlLine = controlLines ? controlLines.batch1 : 0;

        const sim = new AdmissionSimulation({
          score: AppState.student.totalScore,
          subject: AppState.student.subject,
          name: AppState.student.name,
          controlLine,
          volunteers
        });

        const result = sim.run({ competitorCount: 3000 });
        allResults[batch] = result;

        if (result.myResult && result.myResult.admitted && !isAdmittedSomewhere) {
          admissionResult = result;
          isAdmittedSomewhere = true;
        }
      }

      if (progressBar) progressBar.style.width = '100%';

      setTimeout(() => {
        AppState.simulationResult = {
          allResults,
          admissionResult,
          isAdmitted: isAdmittedSomewhere,
          student: { ...AppState.student }
        };

        if (progressContainer) progressContainer.style.display = 'none';

        navigateTo('result', AppState.simulationResult);
      }, 300);
    }, 300);
  }, 200);
}

// ====== 结果页面 ======
function renderResultPage(data) {
  const result = data || AppState.simulationResult;
  if (!result) {
    document.getElementById('result-content').innerHTML = '<div class="empty-state">暂无模拟结果，请先运行模拟</div>';
    return;
  }

  const { allResults, isAdmitted, student } = result;
  const content = document.getElementById('result-content');

  // 汇总信息
  const totalVolunteers = Object.values(AppState.volunteers).flat().length;

  let html = `
    <div class="result-summary">
      <div class="result-header ${isAdmitted ? 'admitted' : 'not-admitted'}">
        <div class="result-icon">${isAdmitted ? '🎉' : '😢'}</div>
        <h2>${isAdmitted ? '恭喜被录取！' : '模拟投档未成功'}</h2>
        <p>${student.name} | ${getSubjectLabel(student.subject)} | ${student.totalScore}分</p>
      </div>

      <div class="result-stats">
        <div class="stat-card">
          <div class="stat-value">${student.totalScore}</div>
          <div class="stat-label">高考总分</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${totalVolunteers}</div>
          <div class="stat-label">填报志愿数</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${Object.keys(allResults).length}</div>
          <div class="stat-label">参与批次</div>
        </div>
      </div>
    </div>
  `;

  // 录取详情
  if (isAdmitted && result.admissionResult) {
    const myResult = result.admissionResult.myResult;
    const uni = getUniversityById(myResult.universityId);

    html += `
      <div class="admission-detail">
        <h3>📋 录取详情</h3>
        <div class="admission-card">
          <div class="admission-row">
            <span class="label">录取院校</span>
            <span class="value highlight">${myResult.universityName}</span>
          </div>
          <div class="admission-row">
            <span class="label">录取专业</span>
            <span class="value">${myResult.major} ${myResult.isAdjusted ? '（调剂录取）' : ''}</span>
          </div>
          <div class="admission-row">
            <span class="label">志愿顺序</span>
            <span class="value">第${myResult.volunteerOrder}志愿</span>
          </div>
          <div class="admission-row">
            <span class="label">考生排名</span>
            <span class="value">第${myResult.rank}名（共${result.admissionResult.totalStudents}名考生）</span>
          </div>
          ${uni ? `<div class="admission-row"><span class="label">院校官网</span><span class="value"><a href="${uni.website}" target="_blank">${uni.website}</a></span></div>` : ''}
        </div>
      </div>
    `;
  } else {
    html += `
      <div class="admission-detail">
        <h3>📋 投档结果</h3>
        <div class="fail-card">
          <p>您的所有志愿均未能成功投档，可能原因：</p>
          <ul>
            <li>分数未达到所填院校的最低录取线</li>
            <li>所填专业录取分数过高且未服从调剂</li>
            <li>模拟竞争激烈，招生计划名额已满</li>
          </ul>
          <p class="fail-suggestion">建议调整志愿策略，增加保底院校或选择服从调剂</p>
        </div>
      </div>
    `;
  }

  // 各批次详细模拟结果
  html += `<div class="batch-results"><h3>📊 各批次模拟详情</h3>`;
  const batchLabels = {
    '本科一批': '🎯 本科一批 (平行志愿)',
    '本科二批': '🎯 本科二批 (平行志愿)',
    '专科批': '🎯 专科批 (平行志愿)'
  };

  for (const [batch, resultData] of Object.entries(allResults)) {
    const strategy = resultData.strategy;
    html += `
      <div class="batch-result-card">
        <h4>${batchLabels[batch] || batch}</h4>
        <div class="batch-result-stats">
          <span>考生排名：${resultData.rank} / ${resultData.totalStudents}</span>
        </div>
    `;

    // 冲稳保分析
    if (strategy) {
      html += `<div class="strategy-analysis"><h5>冲-稳-保 分析</h5><div class="strategy-grid">`;
      const allItems = [...strategy.rush, ...strategy.stable, ...strategy.safety];
      allItems.forEach(item => {
        html += `
          <div class="strategy-item ${item.levelClass}">
            <div class="strategy-index">#${item.index}</div>
            <div class="strategy-name">${item.name}</div>
            <div class="strategy-level">${item.level}</div>
            <div class="strategy-prob">${item.probability}</div>
            <div class="strategy-diff ${item.diff >= 0 ? 'positive' : 'negative'}">${item.diff >= 0 ? '+' : ''}${item.diff.toFixed(0)}分</div>
          </div>
        `;
      });
      html += `</div></div>`;
    }

    // 该批次的录取详情
    if (resultData.details) {
      const myDetail = resultData.details.find(d => d.name === student.name);
      if (myDetail) {
        html += `
          <div class="batch-detail-result">
            <span class="badge-success">✅ 本批次已投档</span>
            → ${myDetail.universityName} - ${myDetail.major}
            ${myDetail.isAdjusted ? '（调剂）' : ''}
          </div>
        `;
      }
    }

    // 建议
    if (resultData.suggestions && resultData.suggestions.length > 0) {
      html += `<div class="suggestions"><h5>💡 填报建议</h5><ul>`;
      resultData.suggestions.forEach(s => {
        html += `<li>${s}</li>`;
      });
      html += `</ul></div>`;
    }

    html += `</div>`;
  }
  html += `</div>`;

  // 导出和操作按钮
  html += `
    <div class="result-actions">
      <button class="btn btn-primary" onclick="exportReport()">📄 导出报告</button>
      <button class="btn btn-secondary" onclick="navigateTo('apply')">🔄 修改志愿</button>
      <button class="btn" onclick="navigateTo('home')">🏠 返回首页</button>
    </div>
  `;

  content.innerHTML = html;
}

// 导出报告
function exportReport() {
  const result = AppState.simulationResult;
  if (!result) {
    showToast('请先运行模拟', 'warning');
    return;
  }

  const student = result.student;
  const lines = [];
  lines.push('═══════════════════════════════════════');
  lines.push('    四川高考志愿填报模拟报告');
  lines.push('═══════════════════════════════════════');
  lines.push('');
  lines.push(`考生姓名：${student.name}`);
  lines.push(`科类：${getSubjectLabel(student.subject)}`);
  lines.push(`高考总分：${student.totalScore}分`);
  lines.push('');
  lines.push('── 志愿表 ──');
  lines.push('');

  for (const [batch, volunteers] of Object.entries(AppState.volunteers)) {
    if (volunteers.length === 0) continue;
    lines.push(`【${batch}】`);
    volunteers.forEach((v, i) => {
      const uni = getUniversityById(v.universityId);
      if (uni) {
        lines.push(`  ${i + 1}. ${uni.name} - ${v.majorNames.join('、')} ${v.adjust ? '[服从调剂]' : '[不服从调剂]'}`);
      }
    });
    lines.push('');
  }

  lines.push('── 模拟结果 ──');
  lines.push('');
  if (result.isAdmitted && result.admissionResult) {
    const mr = result.admissionResult.myResult;
    lines.push(`✅ 录取院校：${mr.universityName}`);
    lines.push(`✅ 录取专业：${mr.major}${mr.isAdjusted ? '（调剂）' : ''}`);
    lines.push(`✅ 录取志愿顺序：第${mr.volunteerOrder}志愿`);
    lines.push(`✅ 考生排名：第${mr.rank}名`);
  } else {
    lines.push('❌ 未成功投档');
  }

  lines.push('');
  lines.push('── 冲稳保分析 ──');
  for (const [batch, data] of Object.entries(result.allResults)) {
    if (data.strategy) {
      lines.push(`【${batch}】`);
      const allItems = [...data.strategy.rush, ...data.strategy.stable, ...data.strategy.safety];
      allItems.forEach(item => {
        lines.push(`  #${item.index} ${item.name}: ${item.level} (${item.probability}, 差值${item.diff >= 0 ? '+' : ''}${item.diff.toFixed(0)}分)`);
      });
    }
  }

  lines.push('');
  lines.push('── 建议 ──');
  for (const data of Object.values(result.allResults)) {
    if (data.suggestions) {
      data.suggestions.forEach(s => lines.push(`  ${s}`));
    }
  }

  lines.push('');
  lines.push('（本报告由四川高考志愿填报模拟系统生成，仅供参考）');
  lines.push('═══════════════════════════════════════');

  const text = lines.join('\n');

  // 创建下载
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `高考志愿模拟报告_${student.name}_${student.totalScore}分.txt`;
  a.click();
  URL.revokeObjectURL(url);

  showToast('报告已导出 📄', 'success');
}

// ====== Toast 通知 ======
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ====== 筛选条件初始化 ======
function initFilters() {
  // 批次筛选
  const batchSelect = document.getElementById('filter-batch');
  if (batchSelect) {
    const batches = getAllBatches();
    batchSelect.innerHTML = '<option value="全部">全部批次</option>' +
      batches.map(b => `<option value="${b}">${b}</option>`).join('');
  }

  // 类型筛选
  const typeSelect = document.getElementById('filter-type');
  if (typeSelect) {
    const types = [...new Set(UNIVERSITIES.map(u => u.type))];
    typeSelect.innerHTML = '<option value="全部">全部类型</option>' +
      types.map(t => `<option value="${t}">${t}</option>`).join('');
  }

  // 地区筛选
  const locationSelect = document.getElementById('filter-location');
  if (locationSelect) {
    const locations = [...new Set(UNIVERSITIES.map(u => u.location))];
    locationSelect.innerHTML = '<option value="全部">全部地区</option>' +
      locations.map(l => `<option value="${l}">${l}</option>`).join('');
  }

  // 层次筛选
  const tierSelect = document.getElementById('filter-tier');
  if (tierSelect) {
    const tiers = [...new Set(UNIVERSITIES.map(u => u.tier))];
    tierSelect.innerHTML = '<option value="全部">全部层次</option>' +
      tiers.map(t => `<option value="${t}">${t}</option>`).join('');
  }
}

// ====== 页面切换时更新批次 ======
function updateBatchForApply() {
  // 当进入志愿填报页面时，确保显示当前批次
  renderVolunteerTable();
}

// ====== 初始化 ======
document.addEventListener('DOMContentLoaded', function() {
  // 初始化筛选器
  initFilters();
  initRecFilters();

  // 初始化导航
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const page = this.dataset.page;
      if (page) navigateTo(page);
    });
  });

  // 首页 - 开始模拟
  const startBtn = document.querySelector('.start-btn');
  if (startBtn) {
    startBtn.addEventListener('click', () => navigateTo('input'));
  }

  // 首页 - 开始填报
  const fillBtn = document.querySelector('.fill-btn');
  if (fillBtn) {
    fillBtn.addEventListener('click', () => {
      if (!AppState.student.name) {
        showToast('请先填写考生信息', 'warning');
        navigateTo('input');
      } else {
        navigateTo('apply');
      }
    });
  }

  // 门户页面链接
  const links = {
    'link-input': 'input',
    'link-browse': 'browse',
    'link-apply': 'apply',
    'link-start-simulation': 'input'
  };
  Object.entries(links).forEach(([id, page]) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(page);
      });
    }
  });

  // 页面路由
  document.querySelectorAll('[data-route]').forEach(el => {
    el.addEventListener('click', function(e) {
      e.preventDefault();
      navigateTo(this.dataset.route);
    });
  });

  // 显示首页
  navigateTo('home');
});

// ====== 暴露全局函数 ======
window.navigateTo = navigateTo;
window.saveStudentInfo = saveStudentInfo;
window.applyFilters = applyFilters;
window.showUniversityDetail = showUniversityDetail;
window.addToVolunteer = addToVolunteer;
window.addToVolunteerDirectly = addToVolunteerDirectly;
window.removeVolunteer = removeVolunteer;
window.moveVolunteer = moveVolunteer;
window.clearBatch = clearBatch;
window.editVolunteer = editVolunteer;
window.toggleMajor = toggleMajor;
window.toggleAdjust = toggleAdjust;
window.runAdmissionSimulation = runAdmissionSimulation;
window.exportReport = exportReport;
window.showToast = showToast;
window.renderVolunteerTable = renderVolunteerTable;
window.renderRecommendations = renderRecommendations;
window.renderRecommendationAnalysis = renderRecommendationAnalysis;
window.switchRecTab = switchRecTab;
window.quickAddRecommend = quickAddRecommend;
