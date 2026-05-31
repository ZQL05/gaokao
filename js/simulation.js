/**
 * 四川高考志愿填报模拟系统 - 录取模拟引擎
 *
 * 模拟四川省平行志愿投档规则
 *
 * 四川省平行志愿录取规则（简化）：
 * 1. 分数优先：按考生分数从高到低排序
 * 2. 遵循志愿：依次检索每个考生的志愿
 * 3. 一轮投档：每位考生只有一次投档机会
 * 4. 专业录取：按分数从高到低录取专业，未录取且服从调剂则调剂到未满专业
 */

class AdmissionSimulation {
  constructor(config) {
    this.score = config.score || 0;
    this.subject = config.subject || 'science'; // 'science' | 'arts'
    this.name = config.name || '考生';
    this.controlLine = config.controlLine || 0;
    this.volunteers = config.volunteers || [];  // [{ universityId, majorNames, adjust }]
  }

  /**
   * 模拟竞争对手考生（基于正态分布）
   */
  generateCompetitors(count = 5000) {
    const competitors = [];
    const mu = this.score; // 以考生分数为中心
    const sigma = 30; // 标准差

    for (let i = 0; i < count; i++) {
      // Box-Muller变换生成正态分布
      let u1 = Math.random();
      let u2 = Math.random();
      let z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      let competitorScore = Math.round(mu + z * sigma);
      competitorScore = Math.max(200, Math.min(750, competitorScore));

      // 随机生成该考生的志愿（从院校列表中随机选取）
      const uniCount = 3 + Math.floor(Math.random() * 4); // 3-6个志愿
      const competitorVol = [];
      const shuffled = [...UNIVERSITIES].sort(() => Math.random() - 0.5);

      for (let j = 0; j < Math.min(uniCount, shuffled.length); j++) {
        const uni = shuffled[j];
        const h = uni.historyScore;
        const key = this.subject;
        if (h && h[key]) {
          const majorCount = 2 + Math.floor(Math.random() * 4);
          const majors = uni.majors
            .filter(m => m[key + 'Score'] !== null && m[key + 'Score'] !== undefined)
            .slice(0, majorCount)
            .map(m => m.name);

          if (majors.length > 0) {
            competitorVol.push({
              universityId: uni.id,
              majorNames: majors,
              adjust: Math.random() > 0.3 // 70%服从调剂
            });
          }
        }
      }

      competitors.push({
        name: `考生${i + 1}`,
        score: competitorScore,
        subject: this.subject,
        volunteers: competitorVol
      });
    }

    // 加入考生本人
    competitors.push({
      name: this.name,
      score: this.score,
      subject: this.subject,
      volunteers: this.volunteers
    });

    return competitors;
  }

  /**
   * 运行录取模拟
   * @param {Object} options
   * @param {number} options.competitorCount - 模拟竞争对手数量
   * @param {number} options.planScale - 招生计划缩放比例 (0.5-2)
   * @returns {Object} 模拟结果
   */
  run(options = {}) {
    const competitorCount = options.competitorCount || 3000;
    // const planScale = options.planScale || 1.0;

    // 生成所有考生
    let allStudents = this.generateCompetitors(competitorCount);

    // === 第一步：按分数排序 ===
    allStudents.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      // 同分按单科排序（简化）
      return Math.random() > 0.5 ? 1 : -1;
    });

    // 找到考生本人的排名
    const myIndex = allStudents.findIndex(s => s.name === this.name);
    const myRank = myIndex + 1;

    // === 第二步：构建招生计划 ===
    // 计算各院校各专业的招生计划
    const plans = {};
    const key = this.subject === 'science' ? 'scienceScore' : 'artsScore';
    const subjectLabel = this.subject === 'science' ? '理科' : '文科';

    UNIVERSITIES.forEach(uni => {
      if (!plans[uni.id]) {
        plans[uni.id] = {
          name: uni.name,
          totalPlan: 0,
          majors: {}
        };
      }
      uni.majors.forEach(major => {
        // 文科专业对理科考生不可选，反之亦然
        const scoreKey = this.subject === 'science' ? 'scienceScore' : 'artsScore';
        if (major[scoreKey] === null && major[scoreKey] === undefined) {
          if (major.artOnly) return; // 艺术类跳过
          return;
        }

        // 基础招生计划 + 随机波动
        let plan = major.plan || 30;
        // 根据学校档次调整计划
        const h = uni.historyScore;
        if (h && h[this.subject]) {
          const minScore = h[this.subject].min;
          const distance = this.score - minScore;

          // 如果考生分数低于该专业往年录取线，计划会相对减少（更难录取）
          const majorScore = major[key];
          if (majorScore && this.score < majorScore) {
            plan = Math.round(plan * 0.7);
          }
        }

        plan = Math.max(1, Math.round(plan * (0.8 + Math.random() * 0.4)));

        plans[uni.id].majors[major.name] = {
          name: major.name,
          plan: plan,
          enrolled: 0
        };
        plans[uni.id].totalPlan += plan;
      });
    });

    // === 第三步：模拟投档 ===
    const admissionResults = {
      myResult: null,
      universityStats: {},
      admitted: [],
      rank: myRank,
      totalStudents: allStudents.length,
      details: []
    };

    // 记录各院校投档情况
    UNIVERSITIES.forEach(uni => {
      const key = this.subject;
      const h = uni.historyScore;
      admissionResults.universityStats[uni.id] = {
        name: uni.name,
        minScore: h && h[key] ? h[key].min : null,
        avgScore: h && h[key] ? h[key].avg : null,
        planTotal: plans[uni.id]?.totalPlan || 0,
        enrolled: 0,
        lowestScore: 0,
        applicants: 0
      };
    });

    // 对每位考生进行投档
    for (let si = 0; si < allStudents.length; si++) {
      const student = allStudents[si];
      let admitted = false;
      let admittedUniversity = null;
      let admittedMajor = null;
      let isAdjusted = false;

      // 遍历考生志愿
      for (let vi = 0; vi < student.volunteers.length; vi++) {
        const vol = student.volunteers[vi];
        const uniPlans = plans[vol.universityId];
        if (!uniPlans) continue;

        admissionResults.universityStats[vol.universityId].applicants++;

        // 检查学校是否还有计划余额
        let uniTotalEnrolled = 0;
        Object.values(uniPlans.majors).forEach(m => uniTotalEnrolled += m.enrolled);

        if (uniTotalEnrolled < uniPlans.totalPlan) {
          // 还有空位，尝试专业录取
          let majorAdmitted = false;

          // 遍历该考生的专业志愿
          for (let mi = 0; mi < vol.majorNames.length; mi++) {
            const majorName = vol.majorNames[mi];
            const majorPlan = uniPlans.majors[majorName];
            if (!majorPlan) continue;

            if (majorPlan.enrolled < majorPlan.plan) {
              // 录取该专业
              majorPlan.enrolled++;
              majorAdmitted = true;
              admittedUniversity = vol.universityId;
              admittedMajor = majorName;
              isAdjusted = false;
              break;
            }
          }

          // 如果专业都未录取，检查是否服从调剂
          if (!majorAdmitted) {
            if (vol.adjust) {
              // 调剂到有空位的专业
              const availableMajor = Object.values(uniPlans.majors).find(m => m.enrolled < m.plan);
              if (availableMajor) {
                availableMajor.enrolled++;
                majorAdmitted = true;
                admittedUniversity = vol.universityId;
                admittedMajor = availableMajor.name;
                isAdjusted = true;
              }
            }
          }

          if (majorAdmitted) {
            admitted = true;
            // 更新学校录取最低分
            const stats = admissionResults.universityStats[vol.universityId];
            if (stats.lowestScore === 0 || student.score < stats.lowestScore) {
              stats.lowestScore = student.score;
            }
            stats.enrolled++;

            admissionResults.details.push({
              name: student.name,
              score: student.score,
              universityId: vol.universityId,
              universityName: uniPlans.name,
              major: admittedMajor,
              isAdjusted: isAdjusted,
              volunteerOrder: vi + 1,
              rank: si + 1
            });

            // 如果是考生本人
            if (student.name === this.name) {
              admissionResults.myResult = {
                admitted: true,
                universityId: admittedUniversity,
                universityName: uniPlans.name,
                major: admittedMajor,
                isAdjusted: isAdjusted,
                volunteerOrder: vi + 1,
                rank: myRank
              };
            }

            break; // 已被录取，停止检索后续志愿
          }
        }
      }

      if (!admitted && student.name === this.name) {
        admissionResults.myResult = {
          admitted: false,
          universityId: null,
          universityName: null,
          major: null,
          isAdjusted: false,
          volunteerOrder: -1,
          rank: myRank,
          reason: '所有志愿均未达录取线或名额已满'
        };
      }
    }

    // === 第四步：分析冲稳保 ===
    admissionResults.strategy = this.analyzeStrategy();

    // === 第五步：生成建议 ===
    admissionResults.suggestions = this.generateSuggestions(admissionResults);

    return admissionResults;
  }

  /**
   * 分析冲稳保策略
   */
  analyzeStrategy() {
    const key = this.subject;
    const result = {
      rush: [],    // 冲刺院校（分数接近或略低于往年录取线）
      stable: [],  // 稳妥院校（分数在往年录取范围内）
      safety: [],  // 保底院校（分数明显高于往年录取线）
    };

    this.volunteers.forEach((vol, index) => {
      const uni = getUniversityById(vol.universityId);
      if (!uni) return;

      const h = uni.historyScore;
      if (!h || !h[key]) {
        result.stable.push({
          index: index + 1,
          universityId: uni.id,
          name: uni.name,
          note: '无往年参考数据'
        });
        return;
      }

      const minScore = h[key].min;
      const avgScore = h[key].avg;
      const maxScore = h[key].max;
      const diff = this.score - avgScore;

      const item = {
        index: index + 1,
        universityId: uni.id,
        name: uni.name,
        minScore,
        avgScore,
        maxScore,
        myScore: this.score,
        diff
      };

      if (diff >= 15) {
        // 分数比平均分高15分以上 → 保底
        item.level = '保底';
        item.levelClass = 'safety';
        item.probability = '非常高';
        item.probabilityValue = 90 + Math.min(10, diff * 2);
        result.safety.push(item);
      } else if (diff >= -5) {
        // 分数接近平均分（-5到15分之间）→ 稳妥
        item.level = '稳妥';
        item.levelClass = 'stable';
        item.probability = '较高';
        item.probabilityValue = 60 + Math.min(30, (diff + 5) * 2);
        result.stable.push(item);
      } else if (diff >= -20) {
        // 分数低于平均分5-20分 → 冲刺
        item.level = '冲刺';
        item.levelClass = 'rush';
        item.probability = '中等偏低';
        item.probabilityValue = Math.max(20, 60 + diff * 2);
        result.rush.push(item);
      } else {
        // 分数远低于平均分
        item.level = '冲刺';
        item.levelClass = 'rush';
        item.probability = '较低';
        item.probabilityValue = Math.max(5, 30 + diff * 1.5);
        result.rush.push(item);
      }
    });

    return result;
  }

  /**
   * 生成建议
   */
  generateSuggestions(result) {
    const suggestions = [];
    const strategy = result.strategy;

    // 检查志愿数量
    if (this.volunteers.length === 0) {
      suggestions.push('⚠️ 请至少填报一个院校志愿');
      return suggestions;
    }

    // 冲稳保分布建议
    if (strategy.safety.length === 0) {
      suggestions.push('💡 建议增加保底院校，以提高录取概率');
    }

    if (strategy.rush.length === 0 && this.volunteers.length < 9) {
      suggestions.push('💡 可以适当增加冲刺院校，争取更好的录取机会');
    }

    if (strategy.stable.length === 0) {
      suggestions.push('💡 建议增加稳妥院校作为主力志愿');
    }

    // 设置合理比例
    const total = this.volunteers.length;
    const rushRatio = strategy.rush.length / total;
    const stableRatio = strategy.stable.length / total;
    const safetyRatio = strategy.safety.length / total;

    if (total >= 4) {
      if (rushRatio > 0.6) {
        suggestions.push('💡 冲刺院校占比过高（' + Math.round(rushRatio * 100) + '%），建议增加稳妥和保底院校');
      }
      if (safetyRatio > 0.5) {
        suggestions.push('💡 保底院校占比过高（' + Math.round(safetyRatio * 100) + '%），可以适当增加冲刺院校');
      }
      if (stableRatio < 0.2 && total >= 6) {
        suggestions.push('💡 建议适当增加稳妥院校，以提高整体录取概率');
      }
    }

    // 分数与批次线对比
    if (this.controlLine > 0) {
      const diff = this.score - this.controlLine;
      if (diff < 0) {
        suggestions.push(`⚠️ 您的分数(${this.score}分)低于${this.subject === 'science' ? '理科' : '文科'}本科一批省控线(${this.controlLine}分)，建议重点关注本科二批院校`);
      } else if (diff < 10) {
        suggestions.push(`💡 您的分数仅高出一本线${diff}分，建议稳妥为主，合理布局冲稳保`);
      } else if (diff > 80) {
        suggestions.push(`🎉 您的分数高出一本线${diff}分，选择空间较大，可以大胆冲刺理想院校`);
      }
    }

    return suggestions;
  }

  /**
   * 获取推荐院校
   */
  getRecommendedUniversities(limit = 10) {
    const key = this.subject;
    const targetUniversities = UNIVERSITIES.filter(uni => {
      const h = uni.historyScore;
      if (!h || !h[key]) return false;
      const diff = this.score - h[key].min;
      return diff >= -25 && diff <= 30; // 适合的范围
    });

    // 按录取概率排序
    targetUniversities.sort((a, b) => {
      const aDiff = this.score - (a.historyScore[key]?.avg || 0);
      const bDiff = this.score - (b.historyScore[key]?.avg || 0);

      // 冲刺的排在前面，但太远的在后面
      if (aDiff < -20 && bDiff >= -20) return 1;
      if (bDiff < -20 && aDiff >= -20) return -1;

      // 按"冲刺度"排序（从难到易）
      return aDiff - bDiff;
    });

    return targetUniversities.slice(0, limit).map(uni => {
      const h = uni.historyScore[key];
      const diff = this.score - h.avg;
      let level, probability;

      if (diff >= 15) {
        level = '保底';
        probability = '90%以上';
      } else if (diff >= -5) {
        level = '稳妥';
        probability = '60-80%';
      } else if (diff >= -20) {
        level = '冲刺';
        probability = '30-50%';
      } else {
        level = '冲刺';
        probability = '20%以下';
      }

      return {
        ...uni,
        matchLevel: level,
        probability,
        scoreDiff: diff,
        avgScore: h.avg,
        minScore: h.min
      };
    });
  }
}

// 工具：分析指定分数和志愿的录取情况
function runSimulation(score, subject, volunteers, options = {}) {
  const subjectLabel = subject === 'science' ? '理科' : '文科';
  const year = options.year || '2024';
  const controlLines = PROVINCE_CONTROL_LINES[subject]?.[year];
  const controlLine = controlLines ? controlLines.batch1 : 0;

  const sim = new AdmissionSimulation({
    score,
    subject,
    name: options.name || '考生',
    controlLine,
    volunteers
  });

  return {
    subject: subjectLabel,
    year,
    controlLine,
    result: sim.run({
      competitorCount: options.competitorCount || 3000,
      planScale: options.planScale || 1.0
    })
  };
}
