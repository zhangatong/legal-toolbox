import { LegalResource } from './types';

export const INITIAL_RESOURCES: LegalResource[] = [
  // ============================================================
  // 模块一：常用法律网站
  // ============================================================
  { id: '1-1', module: 1, category: '诉讼与调解', name: '人民法院在线服务网', url: 'https://zxfw.court.gov.cn/zxfw/#/pagesGrxx/pc/login/index', description: '最高人民法院打造的集成化诉讼服务门户，支持全国法院一站式移动立案、网上交费、证据交换及庭审参加。' },
  { id: '1-2', module: 1, category: '诉讼与调解', name: '人民法院调解平台', url: 'https://tiaojie.court.gov.cn/', description: '通过在线方式汇聚调解资源，实现矛盾纠纷的“云端”化解，是律师代理调解业务的重要入口。' },
  { id: '1-3', module: 1, category: '实务与工具', name: '合同示范文本库', url: 'https://htsfwb.samr.gov.cn/', description: '国家市场监管总局发布的各类官方合同范本，涵盖买卖、租赁、借款等核心民事与商业领域。' },
  { id: '1-4', module: 1, category: '实务与工具', name: '国家法律法规数据库', url: 'https://flk.npc.gov.cn/index', description: '全国人大常委会办公厅维护的最权威法律数据库，收录现行有效的法律、行政法规、地方性法规及司法解释。' },
  { id: '1-5', module: 1, category: '行业与备案', name: '律所律师公示平台', url: 'https://credit.acla.org.cn/', description: '中华全国律师协会建立的诚信信息公示平台，可查询律师执业证号、所属律所及奖惩记录。' },
  { id: '1-6', module: 1, category: '行业与备案', name: 'ICP/域名备案管理系统', url: 'https://beian.miit.gov.cn/#/Integrated/index', description: '工信部政务服务平台，用于查询网站备案号、IP地址归属及域名合规信息，是尽职调查的必备工具。' },
  { id: '1-7', module: 1, category: '知识产权', name: '商标局商标查询系统', url: 'https://sbj.cnipa.gov.cn/sbj/sbcx/', description: '国家知识产权局商标局官方渠道，实时查询商标注册进展、公告信息及驳回风险。' },
  { id: '1-8', module: 1, category: '知识产权', name: '商标分类查询-非官方', url: 'http://www.sbfl.cn/#fl37', description: '实用的第三方辅助工具，提供便捷的《尼斯分类》类目查询，适合快速定位商品和服务类别。' },

  // ============================================================
  // 模块二：法律检索/案件公开
  // ============================================================
  { id: '2-1', module: 2, category: '法律查询', name: '最高法院司法解释查询', url: 'https://www.court.gov.cn/fabu/gengduo/16.html', description: '最高人民法院官方发布的司法解释、指导性文件及相关政策汇总。' },
  { id: '2-2', module: 2, category: '法律查询', name: '人民法院案例库', url: 'https://rmfyalk.court.gov.cn/', description: '权威指导案例及典型案例库，提供类案检索与法律适用参考。' },
  { id: '2-3', module: 2, category: '法律查询', name: '人民法院委托鉴定系统', url: 'https://dwwtjd.court.gov.cn/#/indexPage/professionalAppraisal', description: '查询具备司法鉴定资质的专业机构名单及相关鉴定类别信息。' },
  { id: '2-4', module: 2, category: '案件公开', name: '中国裁判文书网', url: 'https://wenshu.court.gov.cn/', description: '全球最大的裁判文书公开平台，支持全文检索与高级筛选。' },
  { id: '2-5', module: 2, category: '案件公开', name: '中国执行信息公开网', url: 'https://zxgk.court.gov.cn/', description: '一站式查询失信被执行人（老赖）、限制消费人员及执行案件信息。' },
  { id: '2-6', module: 2, category: '案件公开', name: '中国审判流程信息公开网', url: 'https://splcgk.court.gov.cn/gzfwww/', description: '案件当事人、代理人查询民商事、行政、刑事审判流程进展的官方通道。' },
  { id: '2-7', module: 2, category: '案件公开', name: '全国企业破产重整案件信息网', url: 'https://pccz.court.gov.cn/pcajxxw/index/xxwsy', description: '发布全国企业破产重整案件的公告、债务人信息及资产处置情况。' },

  // ============================================================
  // 模块三：规章与规范性文件
  // ============================================================
  { id: '3-1', module: 3, category: '综合规章', name: '国家规章库 (地方/部门)', url: 'https://www.gov.cn/zhengce/xxgk/gjgzk/?searchWord=', description: '国务院发布的行政法规、部门规章及地方政府规章的权威检索平台。' },
  { id: '3-2', module: 3, category: '综合规章', name: '司法部行政法规库', url: 'https://xzfg.moj.gov.cn/search2.html', description: '司法部建立的行政法规与规章数据库，支持精准检索与分类查看。' },
  { id: '3-3', module: 3, category: '政法纪检', name: '公安部规章库', url: 'https://app.mps.gov.cn/gdnps/zc/list.jsp', description: '公安部发布的关于治安管理、刑事侦查及交通管理等方面的规范性文件。' },
  { id: '3-4', module: 3, category: '政法纪检', name: '最高检法律法规库', url: 'https://www.spp.gov.cn/spp/fl/index.shtml', description: '最高人民检察院收录的检察相关法律、司法解释及规范性文件。' },
  { id: '3-5', module: 3, category: '政法纪检', name: '党纪法规库', url: 'https://www.ccdi.gov.cn/fgk/index', description: '中央纪委国家监委发布的党内法规制度及相关国家法律法规库。' },
  { id: '3-6', module: 3, category: '行业部门', name: '发改委规范性文件库', url: 'https://www.ndrc.gov.cn/xxgk/wjk/index.html?tab=gfxwj&code=&state=123', description: '国家发展改革委发布的经济政策、产业指导及项目审批相关规范性文件。' },
  { id: '3-7', module: 3, category: '行业部门', name: '工信部规章库', url: 'https://www.miit.gov.cn/search/gzk.html', description: '工业和信息化部发布的互联网、通信、中小企业发展等领域的部门规章。' },
  { id: '3-8', module: 3, category: '行业部门', name: '人社部政策文件库', url: 'https://www.mohrss.gov.cn/xxgk2020/zcwjk/', description: '人力资源社会保障部发布的劳动就业、社会保险及人才人事政策文件。' },
  { id: '3-9', module: 3, category: '行业部门', name: '教育部规范性文件库', url: 'http://www.moe.gov.cn/was5/web/search?channelid=267907', description: '教育部发布的教育改革、学校管理及教师队伍建设相关政策法规。' },
  { id: '3-10', module: 3, category: '行业部门', name: '自然资源部政策法规', url: 'https://f.mnr.gov.cn/', description: '自然资源部发布的土地管理、矿产资源及国土空间规划相关政策。' },
  { id: '3-11', module: 3, category: '行业部门', name: '交通运输部法规库', url: 'https://xxgk.mot.gov.cn/2020/jigou/', description: '交通运输部发布的公路、水路、道路运输等交通领域行业标准与规章。' },
  { id: '3-12', module: 3, category: '行业部门', name: '农业农村部法规库', url: 'https://www.moa.gov.cn/gk/zcfg/', description: '农业农村部发布的农业生产、乡村振兴及农产品质量安全相关政策。' },

  // ============================================================
  // 模块四：法律计算器
  // ============================================================
  { id: '4-1', module: 4, category: '审判实体', name: '人身损害赔偿计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=rsshpc&source=pc', description: '用于计算人身损害赔偿金。' },
  { id: '4-2', module: 4, category: '审判实体', name: '民间贷款利息计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=mjjdlx&source=pc', description: '用于计算民间借贷利息。' },
  { id: '4-3', module: 4, category: '审判实体', name: '非工伤赔偿计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=non-workinjury-comp&source=pc', description: '非因工负伤赔偿标准计算。' },
  { id: '4-4', module: 4, category: '审判实体', name: '一般工资赔偿计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=ybgzpc&source=pc', description: '劳动争议中工资赔偿计算。' },
  { id: '4-5', module: 4, category: '审判实体', name: '迟延履行利息计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=cylxlx&source=pc', description: '执行阶段迟延履行金计算。' },
  { id: '4-6', module: 4, category: '审判实体', name: '违约金计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=defaultcalculator&source=pc', description: '合同纠纷违约金计算。' },
  { id: '4-7', module: 4, category: '审判实体', name: '征地赔偿计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=zdpc&source=pc', description: '土地征收补偿费用计算。' },
  { id: '4-8', module: 4, category: '审判实体', name: '继承纠纷计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=jcjf&source=pc', description: '遗产继承份额计算。' },
  { id: '4-9', module: 4, category: '审判实体', name: '小额贷款合同纠纷', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=xejkhtjf&source=pc', description: '小额贷本息及费用计算。' },
  { id: '4-10', module: 4, category: '审判实体', name: '工伤赔偿计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=gspc&source=pc', description: '工伤保险待遇及赔偿计算。' },
  { id: '4-11', module: 4, category: '审判实体', name: '五险一金赔偿计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=wxyj&source=pc', description: '社保及公积金补缴计算。' },
  { id: '4-12', module: 4, category: '审判实体', name: '拆迁安置赔偿计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=cqazbc&source=pc', description: '房屋拆迁安置补偿计算。' },
  { id: '4-13', module: 4, category: '审判实体', name: '物业服务合同纠纷', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=wyhtjf&source=pc', description: '物业费滞纳金等计算。' },
  { id: '4-14', module: 4, category: '诉讼程序', name: '诉讼费计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=ssf&source=pc', description: '依据最新办法计算诉讼费用。' },
  { id: '4-15', module: 4, category: '诉讼程序', name: '刑期计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=prisonterm&source=pc', description: '根据羁押日期计算刑期折抵。' },
  { id: '4-16', module: 4, category: '诉讼程序', name: '立案审理期限计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=laslqx&source=pc', description: '计算各类案件的法定审限。' },
  { id: '4-17', module: 4, category: '诉讼程序', name: '公告开庭日期计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=ggktrq&source=pc', description: '计算公告送达生效日期。' },
  { id: '4-18', module: 4, category: '通用工具', name: '个人所得税计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=grsds&source=pc', description: '最新个税及汇算清缴计算。' },
  { id: '4-19', module: 4, category: '通用工具', name: '贷款计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=dkjsq&source=pc', description: '商业贷款及公积金贷款计算。' },
  { id: '4-20', module: 4, category: '通用工具', name: '邮政编码查询', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=postcode&source=pc', description: '全国各地邮政编码检索。' },
  { id: '4-21', module: 4, category: '通用工具', name: '利率转换计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=interest-rate-converter&source=pc', description: '日利率、月利率、年利率换算。' },
  { id: '4-22', module: 4, category: '通用工具', name: '存款计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=deposit&source=pc', description: '银行存款利息收益计算。' },
  { id: '4-23', module: 4, category: '通用工具', name: '房贷计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=fdjsq&source=pc', description: '房贷月供及总利息计算。' },
  { id: '4-24', module: 4, category: '通用工具', name: '单位转换计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=unit-converter&source=pc', description: '度量衡及常用单位换算。' },
  { id: '4-25', module: 4, category: '通用工具', name: '日期计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=datecalculator&source=pc', description: '计算两个日期之间的天数。' },
  { id: '4-26', module: 4, category: '通用工具', name: '电话区号查询', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=telcode&source=pc', description: '国内国际长途电话区号查询。' },
  { id: '4-27', module: 4, category: '通用工具', name: '阴阳历转换计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=yylzh&source=pc', description: '农历与公历日期互转。' },
  { id: '4-28', module: 4, category: '通用工具', name: '人民币大写金额转换', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=lower_uppercase&source=pc', description: '数字金额转中文大写（发票用）。' },
  { id: '4-29', module: 4, category: '通用工具', name: '普通计算器', url: 'https://weifayuan.court.gov.cn/gjzs2.0/pages/calculator.html?type=cal&source=pc', description: '基础数学运算工具。' },
];