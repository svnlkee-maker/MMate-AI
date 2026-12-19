import {
  ExportDestId,
  ExportProductId,
  Invoice,
  Lang,
  LawTopicItem,
  LegalDocItem,
  LocationId,
  PartnerInfo,
  SectorId,
  TrilingualText,
  UserState,
  ZoneId,
} from '../types';

export const DEFAULT_USER: UserState = {
  name: 'ສົມຊາຍ ແກ້ວມະນີ',
  email: 'somchai@mekongventures.la',
  phone: '+856 20 5589 4412',
  role: 'foreign',
  comp: 'Mekong Ventures Co., Ltd.',
  prov: 'vte',
  unlocked: false,
  signedIn: false,
};

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'INV-2026-014',
    item: {
      lo: 'ຄ່າທຳນຽມກວດສອບເອກະສານ',
      en: 'Legal Checklist Pack',
      zh: '法律文件清单包',
    },
    method: 'BCEL One QR',
    amt: '$15.00',
  },
  {
    id: 'INV-2026-009',
    item: {
      lo: 'ລາຍງານຄວາມສ່ຽງເບື້ອງຕົ້ນ',
      en: 'Initial Risk Brief',
      zh: '初步风险简报',
    },
    method: 'Visa •••• 4821',
    amt: '$0.00',
  },
];

export const PARTNERS: PartnerInfo[] = [
  { n: 'Mekong Legal Partners', k: { lo: 'ບໍລິສັດກົດໝາຍ', en: 'Law firm', zh: '律师事务所' }, st: 4.8, c: 126 },
  { n: 'Lan Xang Accounting', k: { lo: 'ບໍລິສັດບັນຊີ', en: 'Accounting firm', zh: '会计事务所' }, st: 4.5, c: 84 },
  { n: 'Indochina Export Marketing', k: { lo: 'ບໍລິສັດການຕະຫຼາດ/ສົ່ງອອກ', en: 'Export marketing agency', zh: '出口营销公司' }, st: 4.6, c: 67 },
  { n: 'Savan SEZ Agents', k: { lo: 'ຕົວແທນເຂດເສດຖະກິດພິເສດ', en: 'SEZ agent', zh: '经济特区代理' }, st: 4.2, c: 41 },
];

export const SHARED_I18N: Record<
  Lang,
  {
    nav1: string;
    nav2: string;
    nav3: string;
    nav4: string;
    nav5: string;
    chatB: string;
    chatN: string;
    ph: string;
    send: string;
    disc: string;
    reply: string[];
  }
> = {
  lo: {
    nav1: 'ວິເຄາະການລົງທຶນ',
    nav2: 'ສົ່ງອອກສິນຄ້າ',
    nav3: 'ວິເຄາະເຊີງລຶກ',
    nav4: 'ກົດໝາຍ ແລະ ພາສີ',
    nav5: 'ບັນຊີ & ຊຳລະເງິນ',
    chatB: 'ແຊັດ',
    chatN: 'Demo: ຄຳຕອບເປັນແບບອັດຕະໂນມັດ ເພື່ອສະແດງຮູບແບບ',
    ph: 'ພິມຂໍ້ຄວາມ...',
    send: 'ສົ່ງ',
    disc: 'ຂໍ້ມູນໃນ Demo ນີ້ເປັນຂໍ້ມູນຈຳລອງ ບໍ່ແມ່ນຄຳປຶກສາທາງກົດໝາຍ. ກະລຸນາກວດສອບກັບໜ່ວຍງານທາງການ.',
    reply: [
      'ສະບາຍດີ, ຂອບໃຈທີ່ຕິດຕໍ່. ກະລຸນາບອກປະເພດທຸລະກິດ ແລະ ງົບປະມານຂອງທ່ານ.',
      'ຮັບຊາບ. ພວກເຮົາຈະສົ່ງລາຍການເອກະສານ ແລະ ຄ່າບໍລິການໃຫ້ພາຍໃນມື້ນີ້.',
      'ສະດວກນັດໂທ 15 ນາທີ ມື້ອື່ນບໍ?',
    ],
  },
  en: {
    nav1: 'Risk & Law',
    nav2: 'Export Guide',
    nav3: 'Deep Analysis',
    nav4: 'Laws & Tax',
    nav5: 'Account & Billing',
    chatB: 'Chat',
    chatN: 'Demo: replies are automatic to show the flow',
    ph: 'Type a message...',
    send: 'Send',
    disc: 'Data in this demo is simulated and is not legal advice. Verify with official agencies.',
    reply: [
      'Hello, thanks for reaching out. Which business sector and timeline are you planning?',
      'Noted. We will send the document list and our fees today.',
      'Can we book a 15-minute call tomorrow?',
    ],
  },
  zh: {
    nav1: '风险与法律',
    nav2: '出口指南',
    nav3: '深度分析',
    nav4: '法律与税务',
    nav5: '账户与支付',
    chatB: '聊天',
    chatN: '演示：回复为自动生成，仅展示流程',
    ph: '输入消息...',
    send: '发送',
    disc: '本演示数据均为模拟，不构成法律意见。请向官方机构核实。',
    reply: [
      '您好，感谢联系。请告知您的行业与投资预算。',
      '收到。我们今天会发送文件清单和费用。',
      '明天方便约 15 分钟通话吗？',
    ],
  },
};

export const ANALYZER_I18N: Record<
  Lang,
  {
    h1: string;
    sub: string;
    formT: string;
    projL: string;
    projPh: string;
    biz: string;
    loc: string;
    bud: string;
    ownL: string;
    go: string;
    loading: string;
    scoreL: string;
    reg: string;
    tax: string;
    chk: string;
    laws: string;
    lawsS: string;
    deepBadge: string;
    repT: string;
    dl: string;
    ptT: string;
    ptS: string;
    contact: string;
    rate: string;
    rev: string;
    ver: string;
    yrs: (n: number) => string;
    days: (a: number, b: number) => string;
    low: string;
    mid: string;
    hi: string;
    src: string;
    aiPrefix: string;
    aiNote: (p: string, s: string, l: string, c: number, o: string, ex: boolean) => string;
    sec: Record<SectorId, string>;
    owns: Record<'fdi' | 'jv' | 'local', string>;
    lc: Record<LocationId, string>;
  }
> = {
  lo: {
    h1: 'ວິເຄາະຄວາມສ່ຽງ ແລະ ກົດໝາຍກ່ອນລົງທຶນໃນລາວ',
    sub: 'AI ຊ່ວຍປະເມີນຄວາມໜ້າລົງທຶນ, ສະຫຼຸບກົດໝາຍທີ່ກ່ຽວຂ້ອງ ແລະ ຈັບຄູ່ທ່ານກັບທີ່ປຶກສາທ້ອງຖິ່ນ.',
    formT: 'ຂໍ້ມູນການລົງທຶນ',
    projL: 'ຊື່ໂຄງການ / ລາຍລະອຽດທຸລະກິດ',
    projPh: 'ເຊັ່ນ: ໂຮງງານອົບກາເຟສົ່ງອອກ ຫຼື ໂຮງແຮມບູຕິກ...',
    biz: 'ປະເພດທຸລະກິດ',
    loc: 'ສະຖານທີ່',
    bud: 'ທຶນລົງທຶນ (USD)',
    ownL: 'ໂຄງສ້າງຜູ້ຖືຮຸ້ນ',
    go: 'ວິເຄາະຄວາມສ່ຽງ & ກົດໝາຍດ້ວຍ AI',
    loading: 'AI ກຳລັງວິເຄາະກົດໝາຍ ແລະ ຄວາມສ່ຽງ...',
    scoreL: 'ຄະແນນຄວາມໜ້າລົງທຶນ',
    reg: 'ໄລຍະເວລາຈົດທະບຽນ',
    tax: 'ສິດທິຍົກເວັ້ນອາກອນກຳໄລ',
    chk: 'Checklist ເອກະສານ',
    laws: 'ກົດໝາຍທີ່ກ່ຽວຂ້ອງ',
    lawsS: 'ຄັດເລືອກຈາກປະເພດທຸລະກິດ ແລະ ສະຖານທີ່ຂອງທ່ານ',
    deepBadge: 'ການວິເຄາະເຊີງລຶກ',
    repT: 'ບົດລາຍງານເຊີງລຶກ: ຄາດຄະເນການເງິນ 5 ປີ, ຄູ່ແຂ່ງ, ຄ່າໃຊ້ຈ່າຍແຝງ ແລະ ແຜນຫຼຸດຄວາມສ່ຽງ.',
    dl: 'ເບິ່ງບົດວິເຄາະເຊີງລຶກ ($50)',
    ptT: 'ພາດເນີທ້ອງຖິ່ນ',
    ptS: 'ໃຫ້ດາວຈາກນັກລົງທຶນທີ່ໃຊ້ບໍລິການຈິງ (ຂໍ້ມູນຈຳລອງ)',
    contact: 'ຕິດຕໍ່ປຶກສາ',
    rate: 'ກົດດາວເພື່ອໃຫ້ຄະແນນ',
    rev: 'ຄຳຕິຊົມ',
    ver: 'ຢືນຢັນແລ້ວ',
    yrs: (n) => `${n} ປີ`,
    days: (a, b) => `${a}–${b} ວັນທຳການ`,
    low: 'ຄວາມສ່ຽງຕ່ຳ-ປານກາງ',
    mid: 'ຄວາມສ່ຽງປານກາງ',
    hi: 'ຄວາມສ່ຽງປານກາງ-ສູງ',
    src: 'ແຫຼ່ງ',
    aiPrefix: 'ຜົນວິເຄາະ AI ສຳລັບ:',
    aiNote: (p, s, l, c, o, ex) =>
      `ໂຄງການ "${p}" (${s}, ${l}) ດ້ວຍທຶນ $${c.toLocaleString()} (${o}) ${
        ex
          ? 'ມີສ່ວນກ່ຽວຂ້ອງກັບການສົ່ງອອກ/ນຳເຂົ້າ ຈຶ່ງເພີ່ມກົດໝາຍພາສີ ແລະ ໃບຢັ້ງຢືນຖິ່ນກຳເນີດ.'
          : 'ເໝາະສົມກັບການຂໍສິດທິຍົກເວັ້ນອາກອນຕາມກົດໝາຍສົ່ງເສີມການລົງທຶນ.'
      }`,
    sec: { agri: 'ໂຮງງານແປຮູບກະສິກຳ', energy: 'ພະລັງງານສະອາດ', logi: 'ໂລຈິສະຕິກ', hotel: 'ໂຮງແຮມ-ທ່ອງທ່ຽວ' },
    owns: { fdi: 'ຕ່າງປະເທດ 100%', jv: 'ຮ່ວມທຶນ (JV)', local: 'ຄົນລາວ 100%' },
    lc: { vte: 'ນະຄອນຫຼວງວຽງຈັນ', sez: 'ເຂດເສດຖະກິດພິເສດ ສະຫວັນ-ເຊໂນ', lpb: 'ຫຼວງພະບາງ' },
  },
  en: {
    h1: 'Check risk and law before you invest in Laos',
    sub: 'AI scores your investment, summarizes the laws that apply, and matches you with local advisors.',
    formT: 'Investment details',
    projL: 'Project name / Business idea',
    projPh: 'e.g., Coffee roasting export plant or boutique hotel...',
    biz: 'Business type',
    loc: 'Location',
    bud: 'Capital (USD)',
    ownL: 'Ownership structure',
    go: 'Analyze risk & law with AI',
    loading: 'AI is analyzing laws and risk...',
    scoreL: 'Investment attractiveness',
    reg: 'Registration time',
    tax: 'Profit tax exemption',
    chk: 'Document checklist',
    laws: 'Relevant laws',
    lawsS: 'Selected from your business type and location',
    deepBadge: 'PRO INTELLIGENCE',
    repT: 'In-depth business analysis: 5-year financial projection, competitors, hidden fees, and risk mitigation.',
    dl: 'View In-Depth Analysis ($50)',
    ptT: 'Local partners',
    ptS: 'Rated by investors who used the service (sample data)',
    contact: 'Request advice',
    rate: 'Tap a star to rate',
    rev: 'reviews',
    ver: 'Verified',
    yrs: (n) => `${n} years`,
    days: (a, b) => `${a}–${b} working days`,
    low: 'Low–medium risk',
    mid: 'Medium risk',
    hi: 'Medium–high risk',
    src: 'Source',
    aiPrefix: 'AI Assessment for:',
    aiNote: (p, s, l, c, o, ex) =>
      `"${p}" (${s} in ${l}) with $${c.toLocaleString()} capital (${o}) ${
        ex
          ? 'triggers cross-border Customs Law & Certificate of Origin requirements.'
          : 'qualifies for standard Investment Promotion tax holiday screening.'
      }`,
    sec: { agri: 'Agro-processing plant', energy: 'Clean energy', logi: 'Logistics', hotel: 'Hotel & tourism' },
    owns: { fdi: '100% Foreign-owned', jv: 'Joint Venture (JV)', local: '100% Lao-owned' },
    lc: { vte: 'Vientiane Capital', sez: 'Savan-Seno SEZ', lpb: 'Luang Prabang' },
  },
  zh: {
    h1: '投资老挝前，先看风险与法律',
    sub: 'AI 评估投资吸引力，梳理适用法律，并匹配本地顾问。',
    formT: '投资信息',
    projL: '项目名称 / 商业计划描述',
    projPh: '例如：咖啡烘焙出口工厂或精品酒店...',
    biz: '业务类型',
    loc: '地点',
    bud: '投资金额 (USD)',
    ownL: '股权结构',
    go: '用 AI 分析风险与法律',
    loading: 'AI 正在分析法律与风险...',
    scoreL: '投资吸引力评分',
    reg: '注册周期',
    tax: '利润税减免',
    chk: '文件清单',
    laws: '相关法律',
    lawsS: '根据您的业务类型和地点筛选',
    deepBadge: '深度商业情报',
    repT: '深度商业分析：5年财务预测、竞争对手、隐藏费用及风险缓解方案。',
    dl: '查看深度分析 ($50)',
    ptT: '本地合作伙伴',
    ptS: '由真实使用者评分（示例数据）',
    contact: '咨询',
    rate: '点击星星评分',
    rev: '条评价',
    ver: '已认证',
    yrs: (n) => `${n} 年`,
    days: (a, b) => `${a}–${b} 个工作日`,
    low: '低至中等风险',
    mid: '中等风险',
    hi: '中至高风险',
    src: '来源',
    aiPrefix: 'AI 评估摘要：',
    aiNote: (p, s, l, c, o, ex) =>
      `项目“${p}”（${s}，${l}），投资额 $${c.toLocaleString()}（${o}）${
        ex
          ? '涉及跨境进出口，已自动纳入海关法与原产地证合规项。'
          : '可按《投资促进法》评估相应的利润税减免优惠。'
      }`,
    sec: { agri: '农产品加工厂', energy: '清洁能源', logi: '物流', hotel: '酒店旅游' },
    owns: { fdi: '100% 外商独资', jv: '合资企业 (JV)', local: '100% 老挝本地企业' },
    lc: { vte: '万象市', sez: '沙湾-色诺经济特区', lpb: '琅勃拉邦' },
  },
};

export const ANALYZER_LAWS: Record<string, [TrilingualText, TrilingualText]> = {
  inv: [
    { lo: 'ກົດໝາຍວ່າດ້ວຍການສົ່ງເສີມການລົງທຶນ', en: 'Law on Investment Promotion', zh: '投资促进法' },
    { lo: 'ກຳນົດສິດທິຍົກເວັ້ນອາກອນ ແລະ ກິດຈະການຄວບຄຸມ', en: 'Sets tax incentives and controlled sectors', zh: '规定税收优惠与受控行业' },
  ],
  ent: [
    { lo: 'ກົດໝາຍວ່າດ້ວຍວິສາຫະກິດ', en: 'Enterprise Law', zh: '企业法' },
    { lo: 'ຮູບແບບບໍລິສັດ ແລະ ການຈົດທະບຽນ', en: 'Company forms and registration', zh: '公司形式与注册' },
  ],
  tax: [
    { lo: 'ກົດໝາຍວ່າດ້ວຍອາກອນ', en: 'Tax Law', zh: '税法' },
    { lo: 'ອາກອນກຳໄລ, VAT ແລະ ການແຈ້ງອາກອນ', en: 'Profit tax, VAT and filing duties', zh: '利润税、增值税与申报' },
  ],
  lab: [
    { lo: 'ກົດໝາຍວ່າດ້ວຍແຮງງານ', en: 'Labour Law', zh: '劳动法' },
    { lo: 'ສັນຍາ, ເງິນເດືອນ ແລະ ໂຄຕາແຮງງານຕ່າງປະເທດ', en: 'Contracts, wages, foreign worker quotas', zh: '合同、工资与外籍员工配额' },
  ],
  lnd: [
    { lo: 'ກົດໝາຍທີ່ດິນ', en: 'Land Law', zh: '土地法' },
    { lo: 'ຕ່າງປະເທດເຊົ່າ/ສຳປະທານດິນ ບໍ່ແມ່ນເປັນເຈົ້າຂອງ', en: 'Foreigners lease or get concessions, not own land', zh: '外资只能租赁或特许使用土地' },
  ],
  env: [
    { lo: 'ກົດໝາຍປົກປັກຮັກສາສິ່ງແວດລ້ອມ', en: 'Environmental Protection Law', zh: '环境保护法' },
    { lo: 'ຕ້ອງມີການປະເມີນຜົນກະທົບ (ESIA)', en: 'Impact assessment (ESIA) may be required', zh: '可能需要环境影响评估' },
  ],
  sez: [
    { lo: 'ກົດໝາຍວ່າດ້ວຍເຂດເສດຖະກິດພິເສດ', en: 'Special Economic Zone Law', zh: '经济特区法' },
    { lo: 'ບໍລິການຈຸດດຽວ ແລະ ສິດທິພິເສດໃນເຂດ', en: 'One-stop service and zone incentives', zh: '一站式服务与区内优惠' },
  ],
  ele: [
    { lo: 'ກົດໝາຍວ່າດ້ວຍໄຟຟ້າ', en: 'Electricity Law', zh: '电力法' },
    { lo: 'ສັນຍາຊື້ຂາຍໄຟຟ້າ (PPA) ແລະ ໃບອະນຸຍາດ', en: 'PPA and generation licenses', zh: '购电协议与发电许可' },
  ],
  cus: [
    { lo: 'ກົດໝາຍວ່າດ້ວຍພາສີ', en: 'Customs Law', zh: '海关法' },
    { lo: 'ນຳເຂົ້າອຸປະກອນ ແລະ ສົ່ງອອກສິນຄ້າ', en: 'Equipment import and export duties', zh: '设备进口与出口税费' },
  ],
  rod: [
    { lo: 'ກົດໝາຍວ່າດ້ວຍການຂົນສົ່ງທາງບົກ', en: 'Road Transport Law', zh: '陆路运输法' },
    { lo: 'ໃບອະນຸຍາດຂົນສົ່ງ ແລະ ຍານພາຫະນະ', en: 'Transport licenses and vehicles', zh: '运输许可与车辆' },
  ],
  agr: [
    { lo: 'ກົດໝາຍວ່າດ້ວຍກະສິກຳ', en: 'Agriculture Law', zh: '农业法' },
    { lo: 'ມາດຕະຖານສິນຄ້າ ແລະ ການກວດພືດ', en: 'Product standards and plant inspection', zh: '产品标准与植物检疫' },
  ],
  tou: [
    { lo: 'ກົດໝາຍວ່າດ້ວຍການທ່ອງທ່ຽວ', en: 'Tourism Law', zh: '旅游法' },
    { lo: 'ໃບອະນຸຍາດໂຮງແຮມ ແລະ ມາດຕະຖານບໍລິການ', en: 'Hotel licensing and service standards', zh: '酒店许可与服务标准' },
  ],
  her: [
    { lo: 'ກົດໝາຍວ່າດ້ວຍມໍລະດົກ', en: 'Heritage Law', zh: '文化遗产法' },
    { lo: 'ຫຼວງພະບາງມີຂໍ້ຈຳກັດການກໍ່ສ້າງ (ມໍລະດົກໂລກ)', en: 'Luang Prabang has building limits (World Heritage)', zh: '琅勃拉邦有建筑限制（世界遗产）' },
  ],
};

export const ANALYZER_CHECKLIST: TrilingualText[] = [
  { lo: 'ໜັງສືຮັບຮອງການລົງທຶນ', en: 'Investment certificate', zh: '投资许可证' },
  { lo: 'ຈົດທະບຽນວິສາຫະກິດ', en: 'Enterprise registration', zh: '企业注册' },
  { lo: 'ເລກປະຈຳຕົວຜູ້ເສຍອາກອນ', en: 'Tax ID', zh: '税务登记号' },
  { lo: 'ສັນຍາເຊົ່າ/ສຳປະທານທີ່ດິນ', en: 'Land lease or concession', zh: '土地租赁/特许合同' },
  { lo: 'ໃບຢັ້ງຢືນຜົນກະທົບສິ່ງແວດລ້ອມ', en: 'Environmental approval', zh: '环境批准书' },
  { lo: 'ລົງທະບຽນປະກັນສັງຄົມ', en: 'Social security registration', zh: '社保登记' },
];

export const SECTOR_METRICS: Record<SectorId, { s: number; r: [number, number]; t: number; l: string[] }> = {
  agri: { s: 80, r: [15, 25], t: 4, l: ['agr', 'cus', 'env'] },
  energy: { s: 74, r: [30, 60], t: 10, l: ['ele', 'env', 'lnd'] },
  logi: { s: 78, r: [20, 35], t: 4, l: ['rod', 'cus'] },
  hotel: { s: 84, r: [20, 30], t: 3, l: ['tou', 'lnd'] },
};

export const LOCATION_MODS: Record<LocationId, { d: number; l: string[] }> = {
  vte: { d: 2, l: [] },
  sez: { d: 6, l: ['sez'] },
  lpb: { d: -2, l: ['her'] },
};

export const EXPORT_I18N: Record<
  Lang,
  {
    exT: string;
    exS: string;
    exP: string;
    exD: string;
    exGo: string;
    x1: string;
    x2: string;
    x3: string;
    duty: string;
    exAsk: string;
    footnote: string;
    xp: Record<ExportProductId, string>;
    xd: Record<ExportDestId, string>;
  }
> = {
  lo: {
    exT: 'ສົ່ງອອກສິນຄ້າຈາກລາວໄປຕ່າງປະເທດ',
    exS: 'ຂັ້ນຕອນ, ເອກະສານ ແລະ ສິ່ງທີ່ຕ້ອງເຮັດຫຼັງສິນຄ້າຜ່ານດ່ານໄປປະເທດປາຍທາງ (ຕົວຢ່າງຈຳລອງ)',
    exP: 'ສິນຄ້າ',
    exD: 'ປະເທດປາຍທາງ',
    exGo: 'ເບິ່ງຂັ້ນຕອນສົ່ງອອກ',
    x1: 'ຂັ້ນຕອນຝັ່ງລາວ',
    x2: 'ເອກະສານທີ່ຕ້ອງມີ',
    x3: 'ຫຼັງຜ່ານດ່ານປາຍທາງ',
    duty: 'ອາກອນນຳເຂົ້າ',
    exAsk: 'ຖາມທີ່ປຶກສາດ້ານການສົ່ງອອກ',
    footnote: 'ຕົວເລກຕົວຢ່າງຈຳລອງ ຕ້ອງກວດກັບພາສີ',
    xp: { cof: 'ກາເຟ', rice: 'ເຂົ້າ', wood: 'ຜະລິດຕະພັນໄມ້', craft: 'ຜ້າ/ຫັດຖະກຳ' },
    xd: { th: 'ໄທ', cn: 'ຈີນ', vn: 'ຫວຽດນາມ', eu: 'ສະຫະພາບເອີຣົບ' },
  },
  en: {
    exT: 'Export goods from Laos',
    exS: 'Steps, documents and what to do after goods cross the border (simulated example)',
    exP: 'Product',
    exD: 'Destination',
    exGo: 'Show export steps',
    x1: 'Steps in Laos',
    x2: 'Required documents',
    x3: 'After the border',
    duty: 'Import duty',
    exAsk: 'Ask an export advisor',
    footnote: 'Indicative figures; verify with customs',
    xp: { cof: 'Coffee', rice: 'Rice', wood: 'Wood products', craft: 'Textiles/handicrafts' },
    xd: { th: 'Thailand', cn: 'China', vn: 'Vietnam', eu: 'European Union' },
  },
  zh: {
    exT: '从老挝出口商品',
    exS: '出口步骤、所需文件，以及货物过境后的事项（模拟示例）',
    exP: '商品',
    exD: '目的地',
    exGo: '查看出口步骤',
    x1: '老挝境内步骤',
    x2: '所需文件',
    x3: '过境之后',
    duty: '进口关税',
    exAsk: '咨询出口顾问',
    footnote: '示例数据，请向海关核实',
    xp: { cof: '咖啡', rice: '大米', wood: '木制品', craft: '纺织/手工艺品' },
    xd: { th: '泰国', cn: '中国', vn: '越南', eu: '欧盟' },
  },
};

export const EXPORT_STEPS: TrilingualText[] = [
  { lo: 'ຈົດທະບຽນເປັນຜູ້ສົ່ງອອກ (ກະຊວງອຸດສາຫະກຳ ແລະ ການຄ້າ)', en: 'Register as an exporter (Ministry of Industry & Commerce)', zh: '注册出口商（工贸部）' },
  { lo: 'ກຳນົດລະຫັດ HS ແລະ ກວດກົດລະບຽບ/ສິນຄ້າຄວບຄຸມ', en: 'Find the HS code and check export rules or restrictions', zh: '确定 HS 编码并核查出口限制' },
  { lo: 'ຂໍໃບອະນຸຍາດສິນຄ້າ ແລະ ໃບຢັ້ງຢືນຖິ່ນກຳເນີດ', en: 'Get product permits and a certificate of origin', zh: '办理商品许可与原产地证' },
  { lo: 'ແຈ້ງພາສີ ແລະ ຈ່າຍຄ່າທຳນຽມທີ່ດ່ານ', en: 'Declare at customs and pay border fees', zh: '海关申报并缴纳费用' },
  { lo: 'ຈັດຂົນສົ່ງ, ປະກັນໄພ ແລະ ເງື່ອນໄຂຊຳລະເງິນ', en: 'Arrange transport, insurance and payment terms', zh: '安排运输、保险与付款方式' },
];

export const EXPORT_BASE_DOCS: TrilingualText[] = [
  { lo: 'ໃບແຈ້ງໜີ້ການຄ້າ (Commercial Invoice)', en: 'Commercial invoice', zh: '商业发票' },
  { lo: 'ໃບລາຍການບັນຈຸ (Packing List)', en: 'Packing list', zh: '装箱单' },
  { lo: 'ໃບແຈ້ງພາສີສົ່ງອອກ', en: 'Export customs declaration', zh: '出口报关单' },
  { lo: 'ໃບຂົນສົ່ງ (B/L ຫຼື CMR)', en: 'Bill of lading or CMR', zh: '提单或 CMR' },
];

export const EXPORT_EXTRA_DOCS: Record<ExportProductId, TrilingualText[]> = {
  cof: [{ lo: 'ໃບຢັ້ງຢືນສຸຂະອະນາໄມພືດ', en: 'Phytosanitary certificate', zh: '植物检疫证书' }],
  rice: [{ lo: 'ໃບຢັ້ງຢືນສຸຂະອະນາໄມພືດ', en: 'Phytosanitary certificate', zh: '植物检疫证书' }],
  wood: [
    { lo: 'ໃບອະນຸຍາດສົ່ງອອກໄມ້ (ກະຊວງກະສິກຳ ແລະ ປ່າໄມ້)', en: 'Timber export permit (Agriculture & Forestry)', zh: '木材出口许可（农林部）' },
    { lo: 'ຫຼັກຖານໄມ້ຖືກກົດໝາຍ', en: 'Proof of legal timber source', zh: '合法来源证明' },
  ],
  craft: [{ lo: 'ລາຍການວັດສະດຸ ແລະ ຖິ່ນກຳເນີດ', en: 'Material list and origin statement', zh: '材料清单与产地声明' }],
};

export const EXPORT_CO_FORM: Record<ExportDestId, TrilingualText> = {
  th: { lo: 'Form D (ASEAN)', en: 'Form D', zh: 'Form D' },
  vn: { lo: 'Form D (ASEAN)', en: 'Form D', zh: 'Form D' },
  cn: { lo: 'Form E (ASEAN-ຈີນ)', en: 'Form E (ASEAN-China)', zh: 'Form E（东盟-中国）' },
  eu: { lo: 'Form A / REX (EBA)', en: 'Form A / REX (EBA)', zh: 'Form A / REX（EBA）' },
};

export const EXPORT_DEST_INFO: Record<ExportDestId, { d: string; v: string; t: TrilingualText[] }> = {
  th: {
    d: '0%*',
    v: '7%',
    t: [
      { lo: 'ຜູ້ນຳເຂົ້າຕ້ອງມີໃບອະນຸຍາດນຳເຂົ້າສິນຄ້າກະສິກຳ/ກວດສຸຂະອະນາໄມ', en: 'Importer may need agri import permits and health inspection', zh: '进口商可能需农产品进口许可与检验检疫' },
      { lo: 'ໃຊ້ຕົວແທນເຄລຍພາສີ ແລະ ເກັບເງິນຕາມ L/C ຫຼື ໂອນເງິນ', en: 'Use a customs broker and collect payment (L/C or transfer)', zh: '使用报关代理并按信用证或转账收款' },
    ],
  },
  cn: {
    d: '0–5%*',
    v: '9–13%',
    t: [
      { lo: 'ຜູ້ຜະລິດອາຫານຕ້ອງລົງທະບຽນກັບ GACC ກ່ອນສົ່ງ', en: 'Food makers must register with GACC before shipping', zh: '食品生产企业须先在 GACC 注册' },
      { lo: 'ຕິດສະຫຼາກພາສາຈີນ ແລະ ກວດຕາມມາດຕະຖານ', en: 'Chinese labels and standards checks required', zh: '需中文标签并通过标准检验' },
    ],
  },
  vn: {
    d: '0%*',
    v: '8–10%',
    t: [
      { lo: 'ກວດກັກກັນພືດ/ສັດທີ່ດ່ານນຳເຂົ້າ', en: 'Quarantine inspection at the border', zh: '入境口岸检疫' },
      { lo: 'ໃຊ້ຜູ້ນຳເຂົ້າໃນທ້ອງຖິ່ນຈັດການພາສີ ແລະ ອາກອນ', en: 'A local importer handles customs and VAT', zh: '由当地进口商办理清关与税务' },
    ],
  },
  eu: {
    d: '0% (EBA)*',
    v: '19–25%',
    t: [
      { lo: 'ຕ້ອງລົງທະບຽນ REX ແລະ ປະຕິບັດຕາມມາດຕະຖານສຸຂະພາບ/ຕິດສະຫຼາກ', en: 'REX registration plus health and labelling rules', zh: '需 REX 注册并符合卫生与标签规定' },
      { lo: 'ເຮັດສັນຍາກັບຜູ້ນຳເຂົ້າໃນ EU ແລະ ເຄລຍພາສີ', en: 'Contract an EU importer and clear customs', zh: '与欧盟进口商签约并清关' },
    ],
  },
};

export const DEEP_I18N: Record<
  Lang,
  {
    badge: string;
    title: string;
    sub: string;
    lockedPill: string;
    unlockedPill: string;
    biz: string;
    loc: string;
    unlockBtn: string;
    freeT: string;
    freeTag: string;
    m1: string;
    m2: string;
    m3: string;
    m4: string;
    deepT: string;
    gateT: string;
    gateS: string;
    inc1: string;
    inc2: string;
    inc3: string;
    inc4: string;
    payBtn: string;
    demoBtn: string;
    d1T: string;
    thY: string;
    thR: string;
    thC: string;
    thP: string;
    d2T: string;
    feeTotalL: string;
    d3T: string;
    d4T: string;
    askPartner: string;
    pT: string;
    pD: string;
    ok: string;
    pay: string;
    cancel: string;
    projSync: string;
    scoreLbl: string;
    editAnalyzer: string;
    owns: Record<'fdi' | 'jv' | 'local', string>;
    sec: Record<SectorId, string>;
    lc: Record<LocationId, string>;
  }
> = {
  lo: {
    badge: 'ຂໍ້ມູນການວິເຄາະເຊີງລຶກ',
    title: 'ຂໍ້ມູນການວິເຄາະເຊີງລຶກຂອງທຸລະກິດ',
    sub: 'ກວດສອບຂໍ້ມູນພື້ນຖານຟຣີ ແລະ ກົດປົດລ໋ອກເພື່ອເບິ່ງຕົວເລກການເງິນ 5 ປີ, ຄູ່ແຂ່ງ ແລະ ຄ່າໃຊ້ຈ່າຍທັງໝົດ.',
    lockedPill: 'ຍັງບໍ່ທັນປົດລ໋ອກ',
    unlockedPill: 'ປົດລ໋ອກແລ້ວ',
    biz: 'ປະເພດທຸລະກິດ',
    loc: 'ສະຖານທີ່',
    unlockBtn: 'ປົດລ໋ອກຂໍ້ມູນເຕັມ ($50)',
    freeT: 'ສະຫຼຸບພາບລວມ (ເບິ່ງຟຣີ)',
    freeTag: 'ຟຣີ',
    m1: 'ຄວາມຕ້ອງການຕະຫຼາດ',
    m2: 'ທຶນເລີ່ມຕົ້ນໂດຍປະມານ',
    m3: 'ໄລຍະຄືນທຶນ (Break-even)',
    m4: 'ຜົນຕອບແທນ (IRR ຄາດຄະເນ)',
    deepT: 'ຂໍ້ມູນວິເຄາະເຊີງລຶກ (ສຳລັບນັກລົງທຶນ)',
    gateT: 'ປົດລ໋ອກບົດວິເຄາະທຸລະກິດສະບັບເຕັມ',
    gateS: 'ຈ່າຍຄັ້ງດຽວ $50 ເພື່ອເຂົ້າເຖິງຕາຕະລາງການເງິນ 5 ປີ, ລາຍຊື່ຄູ່ແຂ່ງຫຼັກ, ຄ່າທຳນຽມອອກໃບອະນຸຍາດທັງໝົດ ແລະ ແຜນຫຼຸດຄວາມສ່ຽງ.',
    inc1: 'ຄາດຄະເນລາຍຮັບ-ລາຍຈ່າຍ 5 ປີ',
    inc2: 'ວິເຄາະຄູ່ແຂ່ງ ແລະ ສ່ວນແບ່ງຕະຫຼາດ',
    inc3: 'ຄ່າໃຊ້ຈ່າຍໃບອະນຸຍາດ & ຄ່າໃຊ້ຈ່າຍແຝງ',
    inc4: 'ແຜນຫຼຸດຄວາມສ່ຽງ ແລະ ທີ່ປຶກສາ',
    payBtn: 'ຊຳລະ $50 ເພື່ອປົດລ໋ອກດຽວນີ້',
    demoBtn: 'ທົດລອງເບິ່ງຕົວຢ່າງ',
    d1T: '1. ຄາດຄະເນການເງິນ 5 ປີ (USD)',
    thY: 'ປີ',
    thR: 'ລາຍຮັບ',
    thC: 'ຕົ້ນທຶນ',
    thP: 'ກຳໄລສຸດທິ',
    d2T: '2. ລາຍລະອຽດຄ່າໃຊ້ຈ່າຍຈົດທະບຽນ ແລະ ໃບອະນຸຍາດ',
    feeTotalL: 'ລວມຄ່າໃຊ້ຈ່າຍເລີ່ມຕົ້ນໂດຍປະມານ',
    d3T: '3. ສະພາບການແຂ່ງຂັນ ແລະ ໂອກາດຕະຫຼາດ',
    d4T: '4. ແຜນຫຼຸດຄວາມສ່ຽງສຳຄັນ',
    askPartner: 'ປຶກສາທີມກົດໝາຍທ້ອງຖິ່ນ',
    pT: 'ຕົວຢ່າງການຊຳລະເງິນ',
    pD: 'ບົດວິເຄາະເຊີງລຶກສະບັບເຕັມ',
    ok: 'ນີ້ແມ່ນໜ້າຈໍຈຳລອງ ບໍ່ມີການຕັດເງິນຈິງ. ກົດຊຳລະເພື່ອປົດລ໋ອກຂໍ້ມູນທັນທີ.',
    pay: 'ຊຳລະ $50',
    cancel: 'ປິດ',
    projSync: 'ຂໍ້ມູນຈາກໜ້າວິເຄາະການລົງທຶນ',
    scoreLbl: 'ຄະແນນຄວາມໜ້າລົງທຶນ',
    editAnalyzer: 'ແກ້ໄຂຂໍ້ມູນ',
    owns: { fdi: 'ຕ່າງປະເທດ 100%', jv: 'ຮ່ວມທຶນ (JV)', local: 'ພາຍໃນ 100%' },
    sec: { agri: 'ໂຮງງານແປຮູບກະສິກຳ', energy: 'ພະລັງງານສະອາດ', logi: 'ໂລຈິສະຕິກ', hotel: 'ໂຮງແຮມ-ທ່ອງທ່ຽວ' },
    lc: { vte: 'ນະຄອນຫຼວງວຽງຈັນ', sez: 'ເຂດເສດຖະກິດພິເສດ ສະຫວັນ-ເຊໂນ', lpb: 'ຫຼວງພະບາງ' },
  },
  en: {
    badge: 'DEEP BUSINESS INTELLIGENCE',
    title: 'In-Depth Business Analysis',
    sub: 'Review the free executive summary, then unlock the 5-year financials, competitor map, and full licensing cost breakdown.',
    lockedPill: 'Locked',
    unlockedPill: 'Unlocked',
    biz: 'Business type',
    loc: 'Location',
    unlockBtn: 'Unlock Full Analysis ($50)',
    freeT: 'Executive Summary (Free Preview)',
    freeTag: 'Free',
    m1: 'Market Demand',
    m2: 'Estimated CapEx',
    m3: 'Break-even Timeline',
    m4: 'Projected IRR',
    deepT: 'In-Depth Investor Intelligence',
    gateT: 'Unlock the Full Business Analysis Report',
    gateS: 'One-time $50 payment to access 5-year financial projections, key competitors, hidden licensing fees, and risk mitigation playbooks.',
    inc1: '5-year revenue & profit projection',
    inc2: 'Competitor & market share analysis',
    inc3: 'Licensing & hidden fee breakdown',
    inc4: 'Risk mitigation & local advisor intro',
    payBtn: 'Pay $50 to Unlock Now',
    demoBtn: 'Preview Unlocked Sample',
    d1T: '1. 5-Year Financial Projection (USD)',
    thY: 'Year',
    thR: 'Revenue',
    thC: 'Costs',
    thP: 'Net Profit',
    d2T: '2. Registration & Licensing Cost Breakdown',
    feeTotalL: 'Estimated Total Setup Cost',
    d3T: '3. Competitor & Market Landscape',
    d4T: '4. Key Risk Mitigation Plan',
    askPartner: 'Consult Local Legal Team',
    pT: 'Payment preview',
    pD: 'Full In-Depth Business Analysis',
    ok: 'Mock checkout screen. No real charge. Click Pay to unlock the report immediately.',
    pay: 'Pay $50',
    cancel: 'Close',
    projSync: 'Synced from Investment Analyzer',
    scoreLbl: 'Investment Score',
    editAnalyzer: 'Edit Inputs',
    owns: { fdi: '100% Foreign', jv: 'Joint Venture', local: '100% Local' },
    sec: { agri: 'Agro-processing plant', energy: 'Clean energy', logi: 'Logistics', hotel: 'Hotel & tourism' },
    lc: { vte: 'Vientiane Capital', sez: 'Savan-Seno SEZ', lpb: 'Luang Prabang' },
  },
  zh: {
    badge: '深度商业情报',
    title: '行业深度商业分析',
    sub: '免费查看执行摘要，点击解锁即可获取 5 年财务预测、竞争格局与完整牌照费用明细。',
    lockedPill: '未解锁',
    unlockedPill: '已解锁',
    biz: '业务类型',
    loc: '地点',
    unlockBtn: '解锁完整分析 ($50)',
    freeT: '执行摘要（免费预览）',
    freeTag: '免费',
    m1: '市场需求',
    m2: '预估初始投资',
    m3: '回本周期',
    m4: '预期 IRR',
    deepT: '投资者深度情报',
    gateT: '解锁完整行业分析报告',
    gateS: '一次性支付 $50，即可查看 5 年财务预测、主要竞争对手、隐性牌照费用及风险缓解方案。',
    inc1: '5 年营收与利润预测',
    inc2: '竞争对手与市场份额分析',
    inc3: '牌照与隐性费用明细',
    inc4: '风险缓解与本地顾问对接',
    payBtn: '立即支付 $50 解锁',
    demoBtn: '预览解锁示例',
    d1T: '1. 5 年财务预测 (USD)',
    thY: '年份',
    thR: '营收',
    thC: '成本',
    thP: '净利润',
    d2T: '2. 注册与牌照费用明细',
    feeTotalL: '预估总设立成本',
    d3T: '3. 竞争格局与市场机会',
    d4T: '4. 核心风险缓解方案',
    askPartner: '咨询本地法律团队',
    pT: '支付预览',
    pD: '完整深度商业分析报告',
    ok: '模拟界面，不会真实扣款。点击支付即可立即解锁。',
    pay: '支付 $50',
    cancel: '关闭',
    projSync: '已同步投资分析输入',
    scoreLbl: '投资评分',
    editAnalyzer: '修改输入',
    owns: { fdi: '100% 外资', jv: '合资企业', local: '100% 本地' },
    sec: { agri: '农产品加工厂', energy: '清洁能源', logi: '物流', hotel: '酒店旅游' },
    lc: { vte: '万象市', sez: '沙湾-色诺经济特区', lpb: '琅勃拉邦' },
  },
};

export const BASE_CAP: Record<SectorId, number> = {
  agri: 250000,
  energy: 2500000,
  logi: 500000,
  hotel: 750000,
};

export const DEEP_DATA: Record<
  SectorId,
  {
    m: TrilingualText[];
    fin: [string, string, string, string][];
    fees: [TrilingualText, number][];
    comp: TrilingualText;
    comps: [TrilingualText, string][];
    risks: TrilingualText[];
  }
> = {
  agri: {
    m: [
      { lo: 'ສູງ (+14%/ປີ)', en: 'High (+14%/yr)', zh: '高 (+14%/年)' },
      { lo: '$120K – $450K', en: '$120K – $450K', zh: '$120K – $450K' },
      { lo: '2.8 ປີ', en: '2.8 years', zh: '2.8 年' },
      { lo: '18.5%', en: '18.5%', zh: '18.5%' },
    ],
    fin: [
      ['Y1', '$180K', '$210K', '-$30K'],
      ['Y2', '$320K', '$260K', '+$60K'],
      ['Y3', '$490K', '$340K', '+$150K'],
      ['Y4', '$640K', '$410K', '+$230K'],
      ['Y5', '$780K', '$470K', '+$310K'],
    ],
    fees: [
      [{ lo: 'ໃບທະບຽນວິສາຫະກິດ & ພາສີ', en: 'Enterprise & Tax Registration', zh: '企业与税务登记' }, 650],
      [{ lo: 'ໃບອະນຸຍາດໂຮງງານແປຮູບ', en: 'Processing Plant License', zh: '加工厂许可' }, 1800],
      [{ lo: 'ການປະເມີນສິ່ງແວດລ້ອມ (IEE/ESIA)', en: 'Environmental Assessment (IEE)', zh: '环境影响评估' }, 3500],
      [{ lo: 'ໃບຢັ້ງຢືນສຸຂະອະນາໄມພືດ (Phytosanitary)', en: 'Phytosanitary & Export Setup', zh: '植物检疫与出口备案' }, 900],
    ],
    comp: {
      lo: 'ຕະຫຼາດແປຮູບກາເຟ, ມັນຕົ້ນ ແລະ ເຂົ້າ ຍັງມີຊ່ອງຫວ່າງສູງສຳລັບໂຮງງານທີ່ໄດ້ມາດຕະຖານສົ່ງອອກໄປຈີນ (GACC) ແລະ ໄທ. ຜູ້ຫຼິ້ນສ່ວນໃຫຍ່ເປັນຂະໜາດນ້ອຍ.',
      en: 'High demand for export-grade agro-processing (coffee, cassava, rice) targeting China (GACC) and Thailand. Most local competitors are small-scale.',
      zh: '面向中国（GACC）和泰国出口标准的农产品加工（咖啡、木薯、大米）需求旺盛，本地多数竞争者规模较小。',
    },
    comps: [
      [{ lo: 'ໂຮງງານແປຮູບພາກໃຕ້ (Bolaven)', en: 'Southern Agro Co-op (Bolaven)', zh: '南部农产品加工合作社' }, '28%'],
      [{ lo: 'ກຸ່ມສົ່ງອອກວຽງຈັນ', en: 'Vientiane Export Mills', zh: '万象出口加工厂' }, '19%'],
      [{ lo: 'ຜູ້ຜະລິດຂະໜາດນ້ອຍທ້ອງຖິ່ນ', en: 'Fragmented Small Processors', zh: '本地分散小型加工商' }, '53%'],
    ],
    risks: [
      { lo: 'ເຮັດສັນຍາຊື້ຂາຍລ່ວງໜ້າ (Contract Farming) ກັບກຸ່ມຊາວກະສິກອນ', en: 'Sign contract farming agreements to lock raw material supply', zh: '与农户签订订单农业合同以锁定原料供应' },
      { lo: 'ຂໍໂຄຕາແຮງງານ ແລະ ຍົກເວັ້ນພາສີນຳເຂົ້າເຄື່ອງຈັກກ່ອນສັ່ງຊື້', en: 'Secure machinery import duty exemption before ordering equipment', zh: '订购设备前先申请机械进口免税批文' },
    ],
  },
  energy: {
    m: [
      { lo: 'ສູງຫຼາຍ (+21%/ປີ)', en: 'Very High (+21%/yr)', zh: '极高 (+21%/年)' },
      { lo: '$1.2M – $5.0M', en: '$1.2M – $5.0M', zh: '$1.2M – $5.0M' },
      { lo: '4.2 ປີ', en: '4.2 years', zh: '4.2 年' },
      { lo: '16.2%', en: '16.2%', zh: '16.2%' },
    ],
    fin: [
      ['Y1', '$420K', '$680K', '-$260K'],
      ['Y2', '$890K', '$620K', '+$270K'],
      ['Y3', '$1.15M', '$640K', '+$510K'],
      ['Y4', '$1.32M', '$650K', '+$670K'],
      ['Y5', '$1.48M', '$660K', '+$820K'],
    ],
    fees: [
      [{ lo: 'ສັນຍາຊື້ຂາຍໄຟຟ້າ (PPA) & ສຳປະທານ', en: 'PPA & Concession Filing', zh: '购电协议与特许权申请' }, 12000],
      [{ lo: 'ການປະເມີນຜົນກະທົບສິ່ງແວດລ້ອມ (ESIA)', en: 'Full ESIA Study', zh: '完整环境评估 (ESIA)' }, 18500],
      [{ lo: 'ຄ່າທຳນຽມເຊື່ອມຕໍ່ຕາຂ່າຍໄຟຟ້າ (EDL)', en: 'EDL Grid Connection Fee', zh: '老挝国家电力并网费' }, 8200],
      [{ lo: 'ທະບຽນວິສາຫະກິດ ແລະ ທີ່ປຶກສາກົດໝາຍ', en: 'Entity Setup & Legal', zh: '公司设立与法律顾问' }, 4500],
    ],
    comp: {
      lo: 'ພະລັງງານແສງອາທິດ ແລະ ຊີວະມວນກຳລັງເຕີບໂຕໄວເພື່ອຕອບສະໜອງການສົ່ງອອກໄຟຟ້າໄປຫວຽດນາມ ແລະ ໄທ, ໂດຍສະເພາະໃນເຂດອຸດສາຫະກຳ.',
      en: 'Solar and biomass projects are expanding rapidly to serve industrial parks and power exports to Thailand and Vietnam.',
      zh: '光伏和生物质能项目增长迅速，主要服务工业园区及对泰国、越南的电力出口。',
    },
    comps: [
      [{ lo: 'ຜູ້ຜະລິດໄຟຟ້າເອກະຊົນ (IPP ຂະໜາດໃຫຍ່)', en: 'Regional IPP Consortiums', zh: '区域大型独立发电商' }, '44%'],
      [{ lo: 'ໂຄງການແສງອາທິດອຸດສາຫະກຳ', en: 'Industrial Solar Developers', zh: '工业光伏开发商' }, '31%'],
      [{ lo: 'ໂຄງການພະລັງງານຊີວະມວນ', en: 'Biomass & Mini-Hydro', zh: '生物质与小型水电' }, '25%'],
    ],
    risks: [
      { lo: 'ກວດສອບຄວາມສາມາດຮັບໄຟຟ້າຂອງສາຍສົ່ງ EDL ໃນພື້ນທີ່ກ່ອນເຊົ່າດິນ', en: 'Verify EDL substation capacity before signing land leases', zh: '签约租地前先核实 EDL 变电站并网容量' },
      { lo: 'ກຳນົດເງື່ອນໄຂອັດຕາແລກປ່ຽນ USD/LAK ໃນສັນຍາ PPA', en: 'Structure USD-indexed tariff terms in the PPA', zh: '在购电协议中明确美元计价或汇率保护条款' },
    ],
  },
  logi: {
    m: [
      { lo: 'ເຕີບໂຕໄວ (+18%/ປີ)', en: 'Fast Growth (+18%/yr)', zh: '快速增长 (+18%/年)' },
      { lo: '$250K – $900K', en: '$250K – $900K', zh: '$250K – $900K' },
      { lo: '2.5 ປີ', en: '2.5 years', zh: '2.5 年' },
      { lo: '21.0%', en: '21.0%', zh: '21.0%' },
    ],
    fin: [
      ['Y1', '$310K', '$290K', '+$20K'],
      ['Y2', '$580K', '$440K', '+$140K'],
      ['Y3', '$820K', '$570K', '+$250K'],
      ['Y4', '$1.05M', '$690K', '+$360K'],
      ['Y5', '$1.28M', '$810K', '+$470K'],
    ],
    fees: [
      [{ lo: 'ໃບອະນຸຍາດຂົນສົ່ງທາງບົກ', en: 'Road Transport Operator License', zh: '陆路运输经营许可' }, 2400],
      [{ lo: 'ໃບອະນຸຍາດສາງສິນຄ້າ & ຜ່ານແດນ', en: 'Warehouse & Customs Bonded Permit', zh: '仓储与保税报关许可' }, 3800],
      [{ lo: 'ຈົດທະບຽນວິສາຫະກິດ & ພາສີ', en: 'Enterprise & Tax Registration', zh: '企业与税务登记' }, 750],
      [{ lo: 'ປະກັນໄພຂົນສົ່ງຂ້າມແດນ', en: 'Cross-border Fleet Insurance', zh: '跨境车队保险' }, 4200],
    ],
    comp: {
      lo: 'ເສັ້ນທາງລົດໄຟ ລາວ-ຈີນ ແລະ ເຂດເສດຖະກິດພິເສດ ສະຫວັນ-ເຊໂນ ເພີ່ມຄວາມຕ້ອງການສາງສິນຄ້າເຢັນ (Cold Chain) ແລະ ບໍລິການເຄລຍພາສີ.',
      en: 'The Laos-China Railway and Savan-Seno SEZ drive strong demand for cold-chain warehousing and cross-border customs brokerage.',
      zh: '中老铁路与沙湾-色诺经济特区带动冷链仓储和跨境清关需求持续上升。',
    },
    comps: [
      [{ lo: 'ທ່າບົກ ແລະ ໂລຈິສະຕິກທາງລົດໄຟ', en: 'Dry Port & Rail Operators', zh: '陆港与铁路物流运营商' }, '36%'],
      [{ lo: 'ບໍລິສັດຂົນສົ່ງຂ້າມແດນ ໄທ-ລາວ', en: 'Thai-Lao Cross-border Fleets', zh: '泰老跨境运输车队' }, '41%'],
      [{ lo: 'ສາງສິນຄ້າ ແລະ ຕົວແທນພາສີທ້ອງຖິ່ນ', en: 'Local Customs & Cold Storage', zh: '本地清关与冷链仓储' }, '23%'],
    ],
    risks: [
      { lo: 'ຮ່ວມມືກັບຕົວແທນພາສີທ້ອງຖິ່ນທີ່ມີໃບອະນຸຍາດເຄລຍດ່ານໂດຍກົງ', en: 'Partner with licensed local customs brokers at key border gates', zh: '与重点口岸持牌本地报关行建立合作' },
      { lo: 'ວາງລະບົບ GPS ແລະ ປະກັນສິນຄ້າຕາມມາດຕະຖານ CMR', en: 'Implement GPS tracking and CMR cargo insurance', zh: '部署 GPS 追踪并投保 CMR 国际货运险' },
    ],
  },
  hotel: {
    m: [
      { lo: 'ຟື້ນຕົວສູງ (+16%/ປີ)', en: 'Strong Rebound (+16%/yr)', zh: '强劲复苏 (+16%/年)' },
      { lo: '$300K – $1.5M', en: '$300K – $1.5M', zh: '$300K – $1.5M' },
      { lo: '3.4 ປີ', en: '3.4 years', zh: '3.4 年' },
      { lo: '17.4%', en: '17.4%', zh: '17.4%' },
    ],
    fin: [
      ['Y1', '$240K', '$260K', '-$20K'],
      ['Y2', '$460K', '$350K', '+$110K'],
      ['Y3', '$680K', '$430K', '+$250K'],
      ['Y4', '$840K', '$490K', '+$350K'],
      ['Y5', '$960K', '$530K', '+$430K'],
    ],
    fees: [
      [{ lo: 'ໃບອະນຸຍາດດຳເນີນທຸລະກິດໂຮງແຮມ', en: 'Hotel Operating License', zh: '酒店经营许可' }, 1600],
      [{ lo: 'ໃບອະນຸຍາດກໍ່ສ້າງ / ມໍລະດົກ (ຖ້າມີ)', en: 'Construction & Heritage Approval', zh: '建筑与遗产审批' }, 2800],
      [{ lo: 'ມາດຕະຖານຄວາມປອດໄພ ແລະ ອັກຄີໄພ', en: 'Fire & Safety Certification', zh: '消防与安全认证' }, 950],
      [{ lo: 'ທະບຽນວິສາຫະກິດ ແລະ ອາກອນ', en: 'Enterprise & Tax Setup', zh: '企业与税务登记' }, 700],
    ],
    comp: {
      lo: 'ນັກທ່ອງທ່ຽວຈາກຈີນ, ໄທ ແລະ ເອີຣົບ ເພີ່ມຂຶ້ນຕໍ່ເນື່ອງໃນຫຼວງພະບາງ ແລະ ວຽງຈັນ; ໂຮງແຮມລະດັບ Boutique ມີອັດຕາການເຂົ້າພັກສູງ.',
      en: 'Rising arrivals from China, Thailand, and Europe keep occupancy high for boutique hotels in Luang Prabang and Vientiane.',
      zh: '来自中国、泰国和欧洲的游客持续增长，万象和琅勃拉邦精品酒店入住率表现突出。',
    },
    comps: [
      [{ lo: 'ໂຮງແຮມລະດັບ 4–5 ດາວ (ຕ່າງປະເທດ)', en: 'International 4–5 Star Chains', zh: '国际四五星级连锁酒店' }, '33%'],
      [{ lo: 'ບູຕິກໂຮງແຮມ (Boutique)', en: 'Heritage Boutique Hotels', zh: '遗产精品酒店' }, '29%'],
      [{ lo: 'ເຮືອນພັກ ແລະ ທີ່ພັກຂະໜາດນ້ອຍ', en: 'Guesthouses & Eco-Lodges', zh: '民宿与生态旅馆' }, '38%'],
    ],
    risks: [
      { lo: 'ກວດສອບກົດລະບຽບເຂດມໍລະດົກໂລກ UNESCO ກ່ອນອອກແບບອາຄານ', en: 'Check UNESCO heritage height and facade rules before design', zh: '建筑设计前须核查联合国教科文组织遗产区限高与风貌规定' },
      { lo: 'ໃຊ້ລະບົບຈອງອອນໄລນ໌ (OTA) ແລະ ຮັບຊຳລະເງິນຫຼາຍສະກຸນ', en: 'Integrate global OTAs and multi-currency digital payments', zh: '接入国际 OTA 平台并支持多币种收款' },
    ],
  },
};

export const LEGAL_I18N: Record<
  Lang,
  {
    badge: string;
    title: string;
    sub: string;
    entL: string;
    zoneL: string;
    secL: string;
    applyBtn: string;
    sec1T: string;
    sec1S: string;
    sec2T: string;
    sec2S: string;
    sec3T: string;
    sec3S: string;
    tx1L: string;
    tx2L: string;
    tx3L: string;
    tCol1: string;
    tCol2: string;
    tCol3: string;
    tCol4: string;
    sec4T: string;
    sec4S: string;
    ctaT: string;
    ctaS: string;
    ctaBtn: string;
    agency: string;
    ready: string;
    pending: string;
    previewBtn: string;
    sectorTag: string;
    fmBadge: string;
    fmAgL: string;
    fmTimeL: string;
    fmFieldsL: string;
    fmClose: string;
    markReady: string;
    markPending: string;
    ents: Record<'fdi' | 'jv' | 'sez', string>;
    zones: Record<ZoneId, string>;
    secs: Record<'all' | SectorId, string>;
  }
> = {
  lo: {
    badge: 'LEGAL, TAX & INCENTIVES GUIDE',
    title: 'ເອກະສານທາງກົດໝາຍ, ພາສີ ແລະ ສິດທິພິເສດທຸລະກິດ',
    sub: 'ຄົ້ນຫາເອກະສານຈົດທະບຽນ, ຫົວຂໍ້ກົດໝາຍທຸລະກິດ, ອັດຕາພາສີ-ອາກອນ ແລະ ສິດທິພິເສດຕາມເຂດສົ່ງເສີມການລົງທຶນ (ຂໍ້ມູນຈຳລອງ)',
    entL: 'ຮູບແບບວິສາຫະກິດ',
    zoneL: 'ເຂດສົ່ງເສີມ & ພາສີ',
    secL: 'ຂະແໜງທຸລະກິດ',
    applyBtn: 'ອັບເດດຂໍ້ມູນກົດໝາຍ & ພາສີ',
    sec1T: '1. ເອກະສານທາງກົດໝາຍທຸລະກິດ',
    sec1S: 'ລາຍການເອກະສານຫຼັກທີ່ຕ້ອງກະກຽມ ແລະ ໜ່ວຍງານຮັບຜິດຊອບ (ກົດເພື່ອໝາຍວ່າກຽມແລ້ວ)',
    sec2T: '2. ຫົວຂໍ້ກົດໝາຍທຸລະກິດຕ່າງໆ',
    sec2S: 'ກົດໝາຍຫຼັກທີ່ຜູ້ປະກອບການ ແລະ ນັກລົງທຶນຕ້ອງຮູ້ໃນ ສປປ ລາວ',
    sec3T: '3. ພາສີ ແລະ ອາກອນທຸລະກິດ',
    sec3S: 'ອັດຕາພາສີ-ອາກອນພື້ນຖານ ອີງຕາມເຂດທີ່ຕັ້ງທີ່ທ່ານເລືອກ',
    tx1L: 'ອາກອນກຳໄລ (Profit Tax)',
    tx2L: 'ອາກອນມູນຄ່າເພີ່ມ (VAT)',
    tx3L: 'ອາກອນເງິນປັນຜົນ (Dividend)',
    tCol1: 'ປະເພດພາສີ / ອາກອນ',
    tCol2: 'ອັດຕາອ້າງອີງ',
    tCol3: 'ກຳນົດການແຈ້ງ',
    tCol4: 'ໝາຍເຫດສຳຄັນ',
    sec4T: '4. ສິດທິພິເສດໃນການເຮັດທຸລະກິດ',
    sec4S: 'ສິດທິຍົກເວັ້ນ ແລະ ການອຳນວຍຄວາມສະດວກຕາມກົດໝາຍສົ່ງເສີມການລົງທຶນ',
    ctaT: 'ຕ້ອງການກວດສອບສິດທິພິເສດສະເພາະໂຄງການ?',
    ctaS: 'ປຶກສາທີມກົດໝາຍ ແລະ ບັນຊີທ້ອງຖິ່ນເພື່ອກະກຽມເອກະສານຂໍຍົກເວັ້ນອາກອນ ແລະ ຈົດທະບຽນຢ່າງຖືກຕ້ອງ.',
    ctaBtn: 'ປຶກສາທີມກົດໝາຍ ແລະ ພາສີ',
    agency: 'ໜ່ວຍງານ:',
    ready: 'ກຽມແລ້ວ',
    pending: 'ຍັງບໍ່ທັນກຽມ',
    previewBtn: 'ເບິ່ງແບບຟອມຕົວຢ່າງ',
    sectorTag: 'ສະເພາະຂະແໜງ',
    fmBadge: 'ແບບຟອມຕົວຢ່າງ (SAMPLE FORM)',
    fmAgL: 'ໜ່ວຍງານຮັບຜິດຊອບ:',
    fmTimeL: 'ໄລຍະເວລາ & ຄ່າທຳນຽມ:',
    fmFieldsL: 'ຂໍ້ມູນຫຼັກໃນແບບຟອມ / ເອກະສານປະກອບ:',
    fmClose: 'ປິດ',
    markReady: 'ໝາຍວ່າກຽມແລ້ວ',
    markPending: 'ຍົກເລີກການໝາຍ',
    ents: { fdi: 'ບໍລິສັດຕ່າງປະເທດ 100%', jv: 'ບໍລິສັດຮ່ວມທຶນ (JV)', sez: 'ບໍລິສັດໃນເຂດ SEZ' },
    zones: { z2: 'ເຂດທົ່ວໄປ (ນະຄອນຫຼວງວຽງຈັນ)', z1: 'ເຂດສົ່ງເສີມ 1 (ເຂດຫ່າງໄກ)', sez: 'ເຂດເສດຖະກິດພິເສດ (SEZ)' },
    secs: { all: 'ທຸກຂະແໜງ (ທົ່ວໄປ)', agri: 'ກະສິກຳ ແລະ ແປຮູບ', energy: 'ພະລັງງານສະອາດ', hotel: 'ໂຮງແຮມ ແລະ ທ່ອງທ່ຽວ', logi: 'ໂລຈິສະຕິກ ແລະ ຂົນສົ່ງ' },
  },
  en: {
    badge: 'LEGAL, TAX & INCENTIVES GUIDE',
    title: 'Business Legal Documents, Taxes & Incentives',
    sub: 'Review required corporate legal documents, key Lao business law topics, tax rates, and special investment incentives by zone (simulated data).',
    entL: 'Legal entity type',
    zoneL: 'Promotion & tax zone',
    secL: 'Business sector',
    applyBtn: 'Update Legal & Tax Guide',
    sec1T: '1. Business Legal Documents',
    sec1S: 'Core legal documents and issuing agencies required for setup & compliance (click to mark ready)',
    sec2T: '2. Key Business Law Topics',
    sec2S: 'Essential Lao business statutes every investor and operator needs to navigate',
    sec3T: '3. Business Taxes & Customs Duties',
    sec3S: 'Baseline corporate tax and duty rates based on your selected zone',
    tx1L: 'Profit Tax',
    tx2L: 'Value Added Tax (VAT)',
    tx3L: 'Dividend Withholding',
    tCol1: 'Tax / Duty Type',
    tCol2: 'Reference Rate',
    tCol3: 'Filing Cycle',
    tCol4: 'Key Compliance Note',
    sec4T: '4. Special Business Incentives & Privileges',
    sec4S: 'Tax holidays, duty exemptions, and facilitation under the Investment Promotion Law',
    ctaT: 'Need project-specific incentive verification?',
    ctaS: 'Consult our local legal and accounting partners to structure your tax exemptions and filings properly.',
    ctaBtn: 'Consult Legal & Tax Team',
    agency: 'Agency:',
    ready: 'Ready',
    pending: 'Pending',
    previewBtn: 'Preview Sample Form',
    sectorTag: 'Sector-Specific',
    fmBadge: 'SAMPLE FORM PREVIEW',
    fmAgL: 'Issuing agency:',
    fmTimeL: 'Timeline & fee:',
    fmFieldsL: 'Key form fields & attachments:',
    fmClose: 'Close',
    markReady: 'Mark as Ready',
    markPending: 'Mark as Pending',
    ents: { fdi: '100% Foreign-Owned Co. Ltd.', jv: 'Joint Venture (JV)', sez: 'SEZ Registered Enterprise' },
    zones: { z2: 'General Zone (Vientiane)', z1: 'Zone 1 (Remote / Promoted)', sez: 'Special Economic Zone (SEZ)' },
    secs: { all: 'All Sectors (General)', agri: 'Agro-Processing', energy: 'Clean Energy', hotel: 'Hotel & Tourism', logi: 'Logistics & Transport' },
  },
  zh: {
    badge: '法律、税务与优惠指南',
    title: '商业法律文件、税务与优惠政策',
    sub: '查看老挝企业设立所需法律文件、核心商业法律专题、税率与各促进区优惠政策（模拟数据）。',
    entL: '企业类型',
    zoneL: '投资促进与税务区',
    secL: '业务行业',
    applyBtn: '更新法律与税务指南',
    sec1T: '1. 商业法律文件清单',
    sec1S: '企业设立与合规所需核心法律文件及主管机构（点击可标记为已准备）',
    sec2T: '2. 核心商业法律专题',
    sec2S: '投资者与企业在老挝运营必须了解的主要法律框架',
    sec3T: '3. 商业税费与关税',
    sec3S: '根据您所选区域显示的基准企业税率',
    tx1L: '利润税 (Profit Tax)',
    tx2L: '增值税 (VAT)',
    tx3L: '股息预提税',
    tCol1: '税种 / 关税',
    tCol2: '参考税率',
    tCol3: '申报周期',
    tCol4: '合规要点',
    sec4T: '4. 商业特殊优惠与特权',
    sec4S: '《投资促进法》下的免税期、关税减免与一站式便利',
    ctaT: '需要核实具体项目的优惠资格？',
    ctaS: '咨询本地法律与会计团队，妥善规划免税申请与企业合规。',
    ctaBtn: '咨询法律与税务团队',
    agency: '主管机构：',
    ready: '已准备',
    pending: '待准备',
    previewBtn: '查看表格模板',
    sectorTag: '行业专属',
    fmBadge: '表格模板预览 (SAMPLE FORM)',
    fmAgL: '主管机构：',
    fmTimeL: '办理周期与费用：',
    fmFieldsL: '表格核心栏目与附件要求：',
    fmClose: '关闭',
    markReady: '标记为已准备',
    markPending: '取消已准备标记',
    ents: { fdi: '100% 外商独资有限公司', jv: '合资企业 (JV)', sez: '经济特区注册企业' },
    zones: { z2: '一般区域（万象）', z1: '一类促进区（偏远地区）', sez: '经济特区 (SEZ)' },
    secs: { all: '全部行业（通用）', agri: '农产品加工', energy: '清洁能源', hotel: '酒店与旅游', logi: '物流与运输' },
  },
};

export const LEGAL_DOCS: LegalDocItem[] = [
  {
    id: 'erc',
    for: ['fdi', 'jv', 'sez'],
    sec: 'all',
    ag: { lo: 'ກະຊວງອຸດສາຫະກຳ ແລະ ການຄ້າ', en: 'Ministry of Industry & Commerce', zh: '工贸部' },
    t: { lo: 'ໃບທະບຽນວິສາຫະກິດ (ERC)', en: 'Enterprise Registration Certificate (ERC)', zh: '企业注册证书 (ERC)' },
    d: { lo: 'ເອກະສານຢັ້ງຢືນສະຖານະນິຕິບຸກຄົນຂອງບໍລິສັດ', en: 'Establishes the legal corporate entity in Laos', zh: '确立公司在老挝的合法法人地位' },
    meta: { lo: '10–15 ວັນ · ~$150', en: '10–15 days · ~$150', zh: '10–15 天 · ~$150' },
    fields: {
      lo: ['ຊື່ບໍລິສັດ (ພາສາລາວ ແລະ ອັງກິດ)', 'ທຶນຈົດທະບຽນ ແລະ ອັດຕາສ່ວນຮຸ້ນ', 'ລາຍຊື່ຜູ້ອຳນວຍການ ແລະ ສຳເນົາໜັງສືຜ່ານແດນ', 'ສັນຍາເຊົ່າສະຖານທີ່ຕັ້ງສຳນັກງານ'],
      en: ['Company name reservation (Lao & English)', 'Registered capital & shareholding split', 'Director list & passport copies', 'Office lease agreement & map'],
      zh: ['公司名称核准（老挝语与英文）', '注册资本与股权比例', '董事名单与护照复印件', '办公地址租赁合同与位置图'],
    },
  },
  {
    id: 'il',
    for: ['fdi', 'jv', 'sez'],
    sec: 'all',
    ag: { lo: 'ກະຊວງແຜນການ ແລະ ການລົງທຶນ / SEZ', en: 'MPI / SEZ One-Stop Office', zh: '计划投资部 / 特区一站式' },
    t: { lo: 'ໜັງສືຮັບຮອງການລົງທຶນ (Investment License)', en: 'Investment License (Concession / Promoted)', zh: '投资许可证 (特许 / 鼓励类)' },
    d: { lo: 'ຈຳເປັນສຳລັບກິດຈະການສົ່ງເສີມ, ສຳປະທານ ແລະ ເຂດ SEZ', en: 'Required for promoted sectors, concessions & SEZ', zh: '特许经营、受控或特区投资项目必备' },
    meta: { lo: '15–30 ວັນ · ~$300–$800', en: '15–30 days · ~$300–$800', zh: '15–30 天 · ~$300–$800' },
    fields: {
      lo: ['ບົດວິພາກເສດຖະກິດ-ເຕັກນິກ (Feasibility Study)', 'ແຜນການນຳເຂົ້າທຶນ ແລະ ແຮງງານ 5 ປີ', 'ປະຫວັດຜົນງານ ແລະ ຖານະການເງິນຜູ້ລົງທຶນ'],
      en: ['Economic-technical feasibility study', '5-year capital & workforce deployment plan', 'Investor corporate profile & bank reference'],
      zh: ['经济技术可行性研究报告', '5 年资本金与用工计划', '投资方公司简介与银行资信证明'],
    },
  },
  {
    id: 'aoa',
    for: ['fdi', 'jv', 'sez'],
    sec: 'all',
    ag: { lo: 'ຫ້ອງການທະບຽນວິສາຫະກິດ / ໂນຕາຣີ', en: 'Enterprise Registry / Notary', zh: '企业注册局 / 公证处' },
    t: { lo: 'ກົດລະບຽບບໍລິສັດ (Articles of Association)', en: 'Articles of Association & Shareholder Agreement', zh: '公司章程与股东协议' },
    d: { lo: 'ກຳນົດໂຄງສ້າງຮຸ້ນ, ອຳນາດການບໍລິຫານ ແລະ ການແບ່ງປັນຜົນກຳໄລ', en: 'Defines share structure, governance, and profit sharing', zh: '明确股权结构、治理架构与利润分配（合资需明确股比）' },
    meta: { lo: '3–5 ວັນ · ~$120', en: '3–5 days · ~$120', zh: '3–5 天 · ~$120' },
    fields: {
      lo: ['ຈຸດປະສົງ ແລະ ຂອບເຂດກິດຈະການ', 'ກຳນົດສິດອຳນາດຂອງຜູ້ຈັດການທົ່ວໄປ', 'ກົນໄກການລົງມະຕິ ແລະ ແບ່ງປັນຜົນກຳໄລ'],
      en: ['Business objectives & scope', 'Managing director signing authority', 'Board voting thresholds & dividend rules'],
      zh: ['经营范围与宗旨', '总经理签字权限', '董事会表决机制与分红规则'],
    },
  },
  {
    id: 'tin',
    for: ['fdi', 'jv', 'sez'],
    sec: 'all',
    ag: { lo: 'ກົມສ່ວຍສາອາກອນ (ກະຊວງການເງິນ)', en: 'Tax Department (MoF)', zh: '财政部税务司' },
    t: { lo: 'ເລກປະຈຳຕົວຜູ້ເສຍອາກອນ (TIN)', en: 'Tax Identification Number (TIN) & TaxRIS', zh: '税务登记号 (TIN) 与电子报税' },
    d: { lo: 'ລົງທະບຽນລະບົບແຈ້ງອາກອນເອເລັກໂຕຣນິກ TaxRIS', en: 'Tax Identification Number & TaxRIS e-filing setup', zh: '用于月度及年度 TaxRIS 电子税务申报开通' },
    meta: { lo: '3–7 ວັນ · ~$50', en: '3–7 days · ~$50', zh: '3–7 天 · ~$50' },
    fields: {
      lo: ['ສຳເນົາໃບທະບຽນວິສາຫະກິດ (ERC)', 'ຂໍ້ມູນຜູ້ຮັບຜິດຊອບບັນຊີ ແລະ ອີເມວ TaxRIS', 'ລາຍຊື່ບັນຊີທະນາຄານຂອງບໍລິສັດ'],
      en: ['Copy of Enterprise Registration (ERC)', 'Accountant contact & TaxRIS login email', 'Corporate bank account details'],
      zh: ['企业注册证书 (ERC) 复印件', '财务负责人信息与 TaxRIS 邮箱', '公司对公银行账户信息'],
    },
  },
  {
    id: 'seal',
    for: ['fdi', 'jv', 'sez'],
    sec: 'all',
    ag: { lo: 'ກະຊວງປ້ອງກັນຄວາມສະຫງົບ', en: 'Ministry of Public Security', zh: '公安部' },
    t: { lo: 'ໃບອະນຸຍາດແກະສະຫຼັກກາຈ້ຳບໍລິສັດ', en: 'Company Seal Registration & Stamp', zh: '公司公章刻制许可与备案' },
    d: { lo: 'ກາຈ້ຳທາງການສຳລັບລົງນາມສັນຍາ ແລະ ເອກະສານລັດ', en: 'Official company seal required for contracts and filings', zh: '用于签署商业合同及政府申报的官方印章' },
    meta: { lo: '3–5 ວັນ · ~$80', en: '3–5 days · ~$80', zh: '3–5 天 · ~$80' },
    fields: {
      lo: ['ໃບຄຳຮ້ອງຂໍແກະສະຫຼັກກາຈ້ຳ', 'ຕົວຢ່າງລາຍເຊັນຜູ້ອຳນວຍການ', 'ສຳເນົາໃບທະບຽນວິສາຫະກິດ'],
      en: ['Seal carving application form', 'Specimen signature of director', 'Certified copy of ERC'],
      zh: ['刻章申请表', '法定代表人签字样本', '企业注册证书副本'],
    },
  },
  {
    id: 'bank',
    for: ['fdi', 'jv', 'sez'],
    sec: 'all',
    ag: { lo: 'ທະນາຄານແຫ່ງ ສປປ ລາວ / ທະນາຄານທຸລະກິດ', en: 'Bank of the Lao PDR / Commercial Bank', zh: '老挝央行 / 商业银行' },
    t: { lo: 'ບັນຊີທຶນຈົດທະບຽນ ແລະ ໃບຢັ້ງຢືນນຳເຂົ້າທຶນ', en: 'Capital Import Account & Inflow Certificate', zh: '资本金账户与外资汇入证明' },
    d: { lo: 'ຢັ້ງຢືນການໂອນທຶນຈາກຕ່າງປະເທດເຂົ້າລາວຢ່າງຖືກຕ້ອງ', en: 'Verifies lawful foreign capital inflow into Laos', zh: '证明境外投资资金合法汇入老挝境内' },
    meta: { lo: '5–10 ວັນ · ຕາມທະນາຄານ', en: '5–10 days · Bank fees', zh: '5–10 天 · 按银行标准' },
    fields: {
      lo: ['ໃບທະບຽນວິສາຫະກິດ ແລະ ກາຈ້ຳ', 'ມະຕິຕົກລົງເປີດບັນຊີທະນາຄານ', 'ຫຼັກຖານ SWIFT ການໂອນທຶນເຂົ້າປະເທດ'],
      en: ['ERC & official company seal', 'Board resolution to open account', 'SWIFT wire proof for capital import'],
      zh: ['企业注册证书与公章', '董事会开户决议', '境外资本金汇入 SWIFT 水单'],
    },
  },
  {
    id: 'esia',
    for: ['fdi', 'jv', 'sez'],
    sec: 'energy',
    ag: { lo: 'ກະຊວງຊັບພະຍາກອນທຳມະຊາດ ແລະ ສິ່ງແວດລ້ອມ', en: 'MONRE (Environment)', zh: '自然资源与环境部' },
    t: { lo: 'ໃບຢັ້ງຢືນຜົນກະທົບສິ່ງແວດລ້ອມ (ESIA)', en: 'Environmental & Social Impact (ESIA)', zh: '环境与社会影响评估 (ESIA)' },
    d: { lo: 'ບັງຄັບສຳລັບໂຄງການພະລັງງານ, ເຂື່ອນ, ແສງຕາເວັນ ແລະ ໂຮງງານ', en: 'Mandatory for power generation, solar & large plants', zh: '电力、光伏及大型工业项目前置审批' },
    meta: { lo: '30–60 ວັນ · ຕາມຂະໜາດ', en: '30–60 days · Project-based', zh: '30–60 天 · 按项目规模' },
    fields: {
      lo: ['ບົດລາຍງານ IEE ຫຼື ESIA ສະບັບສົມບູນ', 'ແຜນຄຸ້ມຄອງສິ່ງແວດລ້ອມ (EMP)', 'ບົດບັນທຶກການປຶກສາຫາລືຊຸມຊົນ'],
      en: ['IEE or full ESIA assessment report', 'Environmental Management Plan (EMP)', 'Local community consultation minutes'],
      zh: ['IEE 或完整 ESIA 评估报告', '环境管理计划 (EMP)', '当地社区公众咨询纪要'],
    },
  },
  {
    id: 'phyto',
    for: ['fdi', 'jv', 'sez'],
    sec: 'agri',
    ag: { lo: 'ກະຊວງກະສິກຳ ແລະ ປ່າໄມ້', en: 'Ministry of Agriculture & Forestry', zh: '农林部' },
    t: { lo: 'ໃບອະນຸຍາດໂຮງງານແປຮູບ & ສຸຂະອະນາໄມພືດ', en: 'Agro-Plant & Phytosanitary Permit', zh: '农产品加工与植物检疫许可' },
    d: { lo: 'ກວດກາຄຸນນະພາບສິນຄ້າກະສິກຳກ່ອນຈຳໜ່າຍ ແລະ ສົ່ງອອກ', en: 'Certifies processing standards & export plant health', zh: '核准加工厂卫生标准及出口植物检疫资格' },
    meta: { lo: '10–20 ວັນ · ~$200', en: '10–20 days · ~$200', zh: '10–20 天 · ~$200' },
    fields: {
      lo: ['ແຜນຜັງໂຮງງານ ແລະ ມາດຕະຖານ GMP', 'ລາຍການວັດຖຸດິບ ແລະ ແຫຼ່ງປູກ', 'ຕົວຢ່າງຜະລິດຕະພັນເພື່ອກວດວິໄຈ'],
      en: ['Factory layout & GMP hygiene plan', 'Raw material & farm sourcing list', 'Product samples for lab inspection'],
      zh: ['工厂平面图与 GMP 卫生方案', '原料与种植基地清单', '送检产品样品'],
    },
  },
  {
    id: 'hotlic',
    for: ['fdi', 'jv', 'sez'],
    sec: 'hotel',
    ag: { lo: 'ກະຊວງຖະແຫຼງຂ່າວ, ວັດທະນະທຳ ແລະ ທ່ອງທ່ຽວ', en: 'Ministry of Information, Culture & Tourism', zh: '新闻文化旅游部' },
    t: { lo: 'ໃບອະນຸຍາດດຳເນີນທຸລະກິດໂຮງແຮມ-ທ່ອງທ່ຽວ', en: 'Hotel & Tourism Operating License', zh: '酒店与旅游运营许可证' },
    d: { lo: 'ຈັດລະດັບດາວໂຮງແຮມ, ມາດຕະຖານຄວາມປອດໄພ ແລະ ການບໍລິການ', en: 'Covers hotel star rating, fire safety & service standards', zh: '涵盖酒店星级评定、消防安全与服务标准' },
    meta: { lo: '15–25 ວັນ · ~$250', en: '15–25 days · ~$250', zh: '15–25 天 · ~$250' },
    fields: {
      lo: ['ໃບຢັ້ງຢືນຄວາມປອດໄພອັກຄີໄພ', 'ຈຳນວນຫ້ອງພັກ ແລະ ແຜນການບໍລິການ', 'ໃບອະນຸຍາດກໍ່ສ້າງ/ມໍລະດົກ (ຖ້າຢູ່ຫຼວງພະບາງ)'],
      en: ['Fire safety & building inspection', 'Room count & hospitality service plan', 'Heritage approval (if in Luang Prabang)'],
      zh: ['消防与建筑安全验收证明', '客房数量与服务方案', '遗产区审批（若位于琅勃拉邦）'],
    },
  },
  {
    id: 'translic',
    for: ['fdi', 'jv', 'sez'],
    sec: 'logi',
    ag: { lo: 'ກະຊວງໂຍທາທິການ ແລະ ຂົນສົ່ງ', en: 'Ministry of Public Works & Transport', zh: '公共工程与运输部' },
    t: { lo: 'ໃບອະນຸຍາດຂົນສົ່ງສິນຄ້າຂ້າມແດນ', en: 'Cross-Border Road Transport Permit', zh: '跨境公路运输许可证' },
    d: { lo: 'ສຳລັບລົດບັນທຸກສິນຄ້າຜ່ານດ່ານລາວ-ໄທ-ຈີນ-ຫວຽດນາມ', en: 'Required for commercial freight across Lao border checkpoints', zh: '用于老泰、老中、老越口岸商业货运车辆通行' },
    meta: { lo: '10–15 ວັນ · ~$180', en: '10–15 days · ~$180', zh: '10–15 天 · ~$180' },
    fields: {
      lo: ['ທະບຽນລົດບັນທຸກ ແລະ ປະກັນໄພ', 'ລາຍຊື່ຄົນຂັບ ແລະ ໃບຂັບຂີ່ສາກົນ', 'ເສັ້ນທາງຂົນສົ່ງ ແລະ ດ່ານທີ່ນຳໃຊ້'],
      en: ['Fleet registration & commercial insurance', 'Driver roster & cross-border licenses', 'Approved freight routes & border posts'],
      zh: ['车队登记证与商业保险', '驾驶员名单与跨境驾驶证', '核准货运路线与口岸'],
    },
  },
];

export const GENERAL_LAWS: LawTopicItem[] = [
  {
    ic: 'trending_up',
    t: { lo: 'ກົດໝາຍວ່າດ້ວຍການສົ່ງເສີມການລົງທຶນ', en: 'Investment Promotion Law', zh: '投资促进法' },
    s: { lo: 'ກຳນົດຂະແໜງສົ່ງເສີມ, ການຍົກເວັ້ນອາກອນ ແລະ ກິດຈະການສຳປະທານ.', en: 'Defines promoted sectors, tax holidays, and concession rules.', zh: '规定鼓励行业、免税期与特许经营规则。' },
    tag: { lo: 'ຍົກເວັ້ນອາກອນ 4–10+ ປີ', en: '4–10+ yr tax holiday', zh: '4–10+ 年免税期' },
  },
  {
    ic: 'corporate_fare',
    t: { lo: 'ກົດໝາຍວ່າດ້ວຍວິສາຫະກິດ', en: 'Enterprise Law', zh: '企业法' },
    s: { lo: 'ຮູບແບບບໍລິສັດຈຳກັດ, ທຶນຈົດທະບຽນ, ຄວາມຮັບຜິດຊອບຜູ້ຖືຮຸ້ນ.', en: 'Governs Co. Ltd. structures, governance, and shareholder liability.', zh: '规范有限责任公司结构、治理与股东责任。' },
    tag: { lo: 'ທຶນຈົດທະບຽນຕາມຂະແໜງ', en: 'Sector-based capital', zh: '按行业设定注册资本' },
  },
  {
    ic: 'account_balance',
    t: { lo: 'ກົດໝາຍວ່າດ້ວຍສ່ວຍສາອາກອນ', en: 'Tax Law', zh: '税法' },
    s: { lo: 'ອັດຕາອາກອນກຳໄລ 20%, VAT 10%, ການແຈ້ງອາກອນປະຈຳເດືອນ/ປີ.', en: 'Sets 20% profit tax, 10% VAT, and monthly/annual TaxRIS filings.', zh: '规定 20% 利润税、10% 增值税及月度/年度申报。' },
    tag: { lo: 'ແຈ້ງຜ່ານ TaxRIS', en: 'TaxRIS e-filing', zh: 'TaxRIS 电子申报' },
  },
  {
    ic: 'groups',
    t: { lo: 'ກົດໝາຍວ່າດ້ວຍແຮງງານ', en: 'Labour Law', zh: '劳动法' },
    s: { lo: 'ສັນຍາແຮງງານ, ຊົ່ວໂມງເຮັດວຽກ, ປະກັນສັງຄົມ ແລະ ໂຄຕາຊ່ຽວຊານຕ່າງປະເທດ.', en: 'Covers employment contracts, NSSF social security, and foreign quotas.', zh: '涵盖劳动合同、社保及外籍员工配额。' },
    tag: { lo: 'ໂຄຕາຕ່າງປະເທດ 10–15%', en: '10–15% foreign quota', zh: '外籍配额 10–15%' },
  },
  {
    ic: 'landscape',
    t: { lo: 'ກົດໝາຍວ່າດ້ວຍທີ່ດິນ', en: 'Land Law', zh: '土地法' },
    s: { lo: 'ນັກລົງທຶນຕ່າງປະເທດບໍ່ສາມາດເປັນເຈົ້າຂອງທີ່ດິນ ແຕ່ເຊົ່າ/ສຳປະທານໄດ້.', en: 'Foreigners cannot own land; long-term lease or concession up to 50 yrs.', zh: '外资不可拥有土地所有权，可长期租赁或特许使用。' },
    tag: { lo: 'ເຊົ່າ/ສຳປະທານສູງສຸດ 50 ປີ', en: 'Up to 50-yr lease', zh: '最长 50 年租赁' },
  },
  {
    ic: 'local_shipping',
    t: { lo: 'ກົດໝາຍວ່າດ້ວຍພາສີ', en: 'Customs Law', zh: '海关法' },
    s: { lo: 'ລະບຽບການນຳເຂົ້າເຄື່ອງຈັກ, ວັດຖຸດິບ ແລະ ການສົ່ງອອກຜ່ານດ່ານ.', en: 'Regulates machinery import exemptions, HS codes, and border clearance.', zh: '规范机器设备免税进口、HS 编码与口岸清关。' },
    tag: { lo: 'ASYCUDA ແຈ້ງພາສີ', en: 'ASYCUDA clearance', zh: 'ASYCUDA 通关' },
  },
];

export const SECTOR_LAWS: Record<SectorId, LawTopicItem[]> = {
  agri: [
    {
      ic: 'eco',
      t: { lo: 'ກົດໝາຍວ່າດ້ວຍກະສິກຳ ແລະ ການປົກປ້ອງພືດ', en: 'Agriculture & Plant Protection Law', zh: '农业与植物保护法' },
      s: { lo: 'ກຳນົດມາດຕະຖານສຸຂະອະນາໄມພືດ (SPS), ການກັກກັນພືດ ແລະ ໂຄຕາການສົ່ງອອກຜົນຜະລິດ.', en: 'Governs SPS phytosanitary standards, quarantine rules, and export crop certification.', zh: '规范植物检疫 (SPS) 标准、隔离检疫及农产品出口认证。' },
      tag: { lo: 'ໃບຢັ້ງຢືນ SPS / GAP', en: 'SPS & GAP Standards', zh: 'SPS 与 GAP 认证' },
      isSec: true,
    },
    {
      ic: 'forest',
      t: { lo: 'ຂໍ້ກຳນົດການສຳປະທານທີ່ດິນກະສິກຳ', en: 'Agro-Concession & Contract Farming Rules', zh: '农业特许用地与订单农业规定' },
      s: { lo: 'ລະບຽບການເຊົ່າທີ່ດິນລັດເພື່ອປູກຝັງ-ລ້ຽງສັດ ແລະ ຮູບແບບສັນຍາ 2+3 ກັບຊາວກະສິກອນ.', en: 'Covers state land lease caps for plantations and 2+3 contract farming models.', zh: '规范种植与养殖国有土地租赁上限及“2+3”订单农业合作模式。' },
      tag: { lo: 'ສັນຍາ 2+3 / ເຊົ່າທີ່ດິນ', en: '2+3 Contract Farming', zh: '2+3 订单农业模式' },
      isSec: true,
    },
  ],
  energy: [
    {
      ic: 'bolt',
      t: { lo: 'ກົດໝາຍວ່າດ້ວຍໄຟຟ້າ (Electricity Law)', en: 'Electricity Law & PPA Framework', zh: '电力法与购电协议框架' },
      s: { lo: 'ຄຸ້ມຄອງການຜະລິດ, ການສົ່ງຕໍ່, ສັນຍາຊື້ຂາຍໄຟຟ້າ (PPA) ກັບ EDL ແລະ ການສົ່ງອອກໄຟຟ້າ.', en: 'Regulates power generation, grid connection, EDL Power Purchase Agreements (PPA), and cross-border export.', zh: '规范发电、并网、与老挝电力公司 (EDL) 签署购电协议 (PPA) 及跨境电力出口。' },
      tag: { lo: 'ສັນຍາ CA & PPA', en: 'CA & PPA Required', zh: '需签署 CA 与 PPA' },
      isSec: true,
    },
    {
      ic: 'water_drop',
      t: { lo: 'ກົດໝາຍວ່າດ້ວຍຊັບພະຍາກອນນ້ຳ & ສິ່ງແວດລ້ອມ', en: 'Water Resources & ESIA Compliance', zh: '水资源法与环评合规' },
      s: { lo: 'ບັງຄັບໃຫ້ເຮັດບົດວິພາກຜົນກະທົບສິ່ງແວດລ້ອມ-ສັງຄົມ (ESIA) ແລະ ແຜນຟື້ນຟູຊຸມຊົນ.', en: 'Mandates full ESIA approval, watershed protection, and community resettlement plans.', zh: '强制要求完成环境与社会影响评估 (ESIA)、流域保护及社区安置方案。' },
      tag: { lo: 'ESIA ກ່ອນກໍ່ສ້າງ', en: 'Pre-construction ESIA', zh: '开工前须获 ESIA' },
      isSec: true,
    },
  ],
  hotel: [
    {
      ic: 'hotel',
      t: { lo: 'ກົດໝາຍວ່າດ້ວຍການທ່ອງທ່ຽວ', en: 'Tourism & Hospitality Law', zh: '旅游与酒店管理法' },
      s: { lo: 'ກຳນົດການຈັດລະດັບດາວໂຮງແຮມ, ໃບອະນຸຍາດນຳທ່ຽວ ແລະ ຄຸນນະພາບການບໍລິການ.', en: 'Sets hotel star-rating criteria, tour operator licensing, and hospitality safety rules.', zh: '规定酒店星级评定标准、旅行社牌照及旅游服务安全规范。' },
      tag: { lo: 'ຈັດລະດັບດາວ MICT', en: 'MICT Star Rating', zh: 'MICT 星级评定' },
      isSec: true,
    },
    {
      ic: 'temple_buddhist',
      t: { lo: 'ລະບຽບເຂດມໍລະດົກໂລກ & ອະນຸລັກ', en: 'Heritage Zone & Building Code', zh: '世界遗产区与建筑规范' },
      s: { lo: 'ຂໍ້ຈຳກັດຄວາມສູງອາຄານ, ຮູບແບບສະຖາປັດຕະຍະກຳໃນຫຼວງພະບາງ ແລະ ພາສີທ່ອງທ່ຽວ.', en: 'Strict height and architectural rules in Luang Prabang UNESCO zones plus tourism levies.', zh: '琅勃拉邦世界遗产区实行严格建筑限高与风貌审批及旅游税规定。' },
      tag: { lo: 'ອະນຸລັກມໍລະດົກ', en: 'Heritage Compliance', zh: '遗产区风貌合规' },
      isSec: true,
    },
  ],
  logi: [
    {
      ic: 'local_shipping',
      t: { lo: 'ກົດໝາຍວ່າດ້ວຍການຂົນສົ່ງທາງບົກ', en: 'Road Transport & Cross-Border Law', zh: '公路运输与跨境物流法' },
      s: { lo: 'ອະນຸຍາດການແລ່ນລົດຂົນສົ່ງຂ້າມແດນພາຍໃຕ້ຂອບ GMS CBTA ແລະ ຂໍ້ຕົກລົງສອງຝ່າຍ.', en: 'Governs cross-border trucking permits under GMS CBTA and bilateral transit pacts.', zh: '规范大湄公河次区域 (GMS CBTA) 及双边协议下的跨境货运通行许可。' },
      tag: { lo: 'ໃບອະນຸຍາດ CBTA', en: 'GMS CBTA Permit', zh: 'GMS CBTA 通行证' },
      isSec: true,
    },
    {
      ic: 'warehouse',
      t: { lo: 'ລະບຽບສາງພັກສິນຄ້າ & ທ່າບົກ (Dry Port)', en: 'Bonded Warehouse & Dry Port Rules', zh: '保税仓与陆港监管规定' },
      s: { lo: 'ມາດຕະຖານສາງສິນຄ້າຜ່ານແດນ, ລະບົບຄ້ຳປະກັນພາສີ ແລະ ການເຊື່ອມຕໍ່ທາງລົດໄຟລາວ-ຈີນ.', en: 'Covers bonded storage, customs transit guarantees, and Laos-China Railway freight hubs.', zh: '涵盖保税仓储、海关过境担保及中老铁路货运枢纽对接规范。' },
      tag: { lo: 'ສາງພັກສິນຄ້າຜ່ານແດນ', en: 'Bonded Transit', zh: '保税过境仓储' },
      isSec: true,
    },
  ],
};

export const TAX_DATA: Record<
  ZoneId,
  { pt: string; ptN: TrilingualText; vat: string; vatN: TrilingualText; div: string; divN: TrilingualText }
> = {
  z2: {
    pt: '20%',
    ptN: { lo: 'ອັດຕາມາດຕະຖານ (13% ສຳລັບຕະຫຼາດຫຼັກຊັບ)', en: 'Standard rate (13% if listed on LSX)', zh: '标准税率（老挝证交所上市 13%）' },
    vat: '10%',
    vatN: { lo: '0% ສຳລັບການສົ່ງອອກສິນຄ້າ', en: '0% for exported goods', zh: '出口商品适用 0%' },
    div: '10%',
    divN: { lo: 'ຫັກ ນະ ທີ່ຈ່າຍເມື່ອໂອນກຳໄລ', en: 'Withheld on profit distribution', zh: '利润分配时预提' },
  },
  z1: {
    pt: '10–20%',
    ptN: { lo: 'ຍົກເວັ້ນ 4–10 ປີ ສຳລັບຂະແໜງສົ່ງເສີມ', en: '4–10 yr holiday for promoted sectors', zh: '鼓励行业享 4–10 年免税期' },
    vat: '10%',
    vatN: { lo: '0% ສຳລັບສົ່ງອອກ & ຂະແໜງຍົກເວັ້ນ', en: '0% on exports & exempt inputs', zh: '出口与免税投入品适用 0%' },
    div: '10%',
    divN: { lo: 'ສາມາດໂອນທຶນ ແລະ ກຳໄລກັບໄດ້', en: 'Free repatriation after tax', zh: '完税后可自由汇出利润' },
  },
  sez: {
    pt: '8–10%',
    ptN: { lo: 'ຫຼັງໝົດໄລຍະຍົກເວັ້ນ 4–10+ ປີ', en: 'After 4–10+ yr full tax holiday', zh: '4–10+ 年全额免税期之后' },
    vat: '0–10%',
    vatN: { lo: '0% ພາຍໃນເຂດ SEZ ສຳລັບການຜະລິດ', en: '0% inside SEZ for export manufacturing', zh: '特区内出口制造享 0%' },
    div: '5%',
    divN: { lo: 'ອັດຕາພິເສດພາຍໃນເຂດ SEZ', en: 'Preferential SEZ withholding rate', zh: '经济特区优惠预提税率' },
  },
};

export const TAX_ROWS: { n: TrilingualText; r: Record<ZoneId, string>; f: TrilingualText; m: TrilingualText }[] = [
  {
    n: { lo: 'ອາກອນກຳໄລ (Profit Tax)', en: 'Corporate Profit Tax', zh: '企业利润税' },
    r: { z2: '20%', z1: '20% (ຍົກເວັ້ນ 4-10 ປີ)', sez: '8–10% (ຍົກເວັ້ນ 4-10+ ປີ)' },
    f: { lo: 'ປະຈຳໄຕມາດ / ປີ', en: 'Quarterly / Annual', zh: '季度 / 年度' },
    m: { lo: 'ຄິດໄລ່ຈາກກຳໄລສຸດທິທາງບັນຊີ', en: 'Calculated on net taxable profit', zh: '按应纳税所得额计算' },
  },
  {
    n: { lo: 'ອາກອນມູນຄ່າເພີ່ມ (VAT)', en: 'Value Added Tax (VAT)', zh: '增值税 (VAT)' },
    r: { z2: '10%', z1: '10%', sez: '0% – 10%' },
    f: { lo: 'ປະຈຳເດືອນ (ກ່ອນວັນທີ 20)', en: 'Monthly (by 20th)', zh: '每月（20日前）' },
    m: { lo: 'ການສົ່ງອອກໄດ້ຮັບອັດຕາ 0%', en: 'Exports qualify for 0% VAT', zh: '出口适用 0% 税率' },
  },
  {
    n: { lo: 'ອາກອນລາຍໄດ້ບຸກຄົນ (PIT)', en: 'Personal Income Tax (PIT)', zh: '个人所得税' },
    r: { z2: '0% – 25%', z1: '0% – 25%', sez: '5% ຄົງທີ່ (ບາງ SEZ)' },
    f: { lo: 'ປະຈຳເດືອນ', en: 'Monthly withholding', zh: '每月代扣代缴' },
    m: { lo: 'ຄິດໄລ່ແບບຂັ້ນໄດຕາມຖານເງິນເດືອນ', en: 'Progressive brackets by salary', zh: '按薪资阶梯税率计算' },
  },
  {
    n: { lo: 'ພາສີນຳເຂົ້າເຄື່ອງຈັກ/ອຸປະກອນ', en: 'Import Duty on Equipment', zh: '设备进口关税' },
    r: { z2: '5% – 10%', z1: '0% (ໂຄງການສົ່ງເສີມ)', sez: '0%' },
    f: { lo: 'ຕາມການນຳເຂົ້າ', en: 'Per import shipment', zh: '按批次清关' },
    m: { lo: 'ຍົກເວັ້ນສຳລັບເຄື່ອງຈັກຜະລິດໂດຍກົງ', en: 'Exempt for direct production machinery', zh: '直接生产用机械设备可免税' },
  },
  {
    n: { lo: 'ປະກັນສັງຄົມ (NSSF)', en: 'Social Security (NSSF)', zh: '社会保险 (NSSF)' },
    r: { z2: '6% ນາຍຈ້າງ + 5.5% ລູກຈ້າງ', z1: '6% ນາຍຈ້າງ + 5.5% ລູກຈ້າງ', sez: '6% ນາຍຈ້າງ + 5.5% ລູກຈ້າງ' },
    f: { lo: 'ປະຈຳເດືອນ', en: 'Monthly', zh: '每月' },
    m: { lo: 'ບັງຄັບສຳລັບພະນັກງານທຸກຄົນ', en: 'Mandatory for registered staff', zh: '所有在册员工强制缴纳' },
  },
];

export const INCENTIVES: { ic: 'savings' | 'precision_manufacturing' | 'public' | 'bolt'; tag: TrilingualText; t: TrilingualText; d: TrilingualText }[] = [
  {
    ic: 'savings',
    tag: { lo: 'ຍົກເວັ້ນອາກອນ', en: 'Tax Holiday', zh: '免税期' },
    t: { lo: 'ຍົກເວັ້ນອາກອນກຳໄລ 4–10+ ປີ', en: '4–10+ Year Profit Tax Holiday', zh: '4–10+ 年利润税免税期' },
    d: { lo: 'ຂຶ້ນກັບເຂດ (1 ຫຼື 2) ແລະ ຂະແໜງສົ່ງເສີມ ເຊັ່ນ: ກະສິກຳສະອາດ, ພະລັງງານ, ເຕັກໂນໂລຊີ, ທ່ອງທ່ຽວ.', en: 'Depends on Zone (1 or 2) & promoted sector: clean agri, energy, tech, eco-tourism.', zh: '视区域（一类/二类）及鼓励行业而定，涵盖生态农业、清洁能源、科技与旅游。' },
  },
  {
    ic: 'precision_manufacturing',
    tag: { lo: 'ຍົກເວັ້ນພາສີນຳເຂົ້າ', en: 'Customs Exemption', zh: '关税豁免' },
    t: { lo: 'ນຳເຂົ້າເຄື່ອງຈັກ ແລະ ວັດຖຸດິບ 0%', en: '0% Duty on Production Machinery', zh: '生产机械与原料进口 0% 关税' },
    d: { lo: 'ຍົກເວັ້ນພາສີນຳເຂົ້າ ແລະ VAT ສຳລັບເຄື່ອງຈັກທີ່ບໍ່ສາມາດຜະລິດໄດ້ພາຍໃນປະເທດ.', en: 'Exemption on import duty & VAT for machinery not produced domestically in Laos.', zh: '老挝境内无法生产的直接生产设备可免征进口关税与增值税。' },
  },
  {
    ic: 'public',
    tag: { lo: 'ສົ່ງອອກ 0%', en: '0% Export VAT', zh: '出口 0% 税率' },
    t: { lo: 'ສິດທິສົ່ງອອກ ແລະ ການໂອນເງິນຕາ', en: '0% Export VAT & Capital Repatriation', zh: '出口 0% 增值税与自由汇兑' },
    d: { lo: 'ສິນຄ້າສົ່ງອອກໄດ້ຮັບ VAT 0% ແລະ ສາມາດໂອນກຳໄລ-ເງິນທຶນກັບຕ່າງປະເທດຜ່ານທະນາຄານ.', en: 'Exported goods enjoy 0% VAT and investors can freely repatriate after-tax profits.', zh: '出口货物适用 0% 增值税，税后利润与资本可通过银行自由汇出。' },
  },
  {
    ic: 'bolt',
    tag: { lo: 'ບໍລິການຈຸດດຽວ', en: 'One-Stop Service', zh: '一站式服务' },
    t: { lo: 'ອຳນວຍຄວາມສະດວກໃນເຂດ SEZ', en: 'SEZ One-Stop Licensing & Land Lease', zh: '经济特区一站式审批与土地租赁' },
    d: { lo: 'ອອກໃບອະນຸຍາດ, ວີຊາແຮງງານ ແລະ ຈົດທະບຽນພາຍໃນຈຸດດຽວ ຫຼຸດເວລາລົງ 30–50%.', en: 'Single-window licensing, work permits & customs inside Savan-Seno and other SEZs.', zh: '在沙湾-色诺等特区内集中办理牌照、工作证与清关，缩短 30–50% 时间。' },
  },
];

export const LOGIN_I18N: Record<
  Lang,
  {
    tabIn: string;
    tabUp: string;
    nameL: string;
    namePh: string;
    emailL: string;
    pwL: string;
    forgot: string;
    rem: string;
    signBtn: string;
    regBtn: string;
    or: string;
    demoBtn: string;
    forgotMsg: string;
    authNeededMsg: string;
  }
> = {
  lo: {
    tabIn: 'ເຂົ້າສູ່ລະບົບ',
    tabUp: 'ສ້າງບັນຊີໃໝ່',
    nameL: 'ຊື່ ແລະ ນາມສະກຸນ',
    namePh: 'ສົມຊາຍ ແກ້ວມະນີ',
    emailL: 'ອີເມວ (Email)',
    pwL: 'ລະຫັດຜ່ານ (Password)',
    forgot: 'ລືມລະຫັດຜ່ານ?',
    rem: 'ຈື່ການເຂົ້າສູ່ລະບົບໄວ້ໃນອຸປະກອນນີ້',
    signBtn: 'ເຂົ້າສູ່ລະບົບດ້ວຍອີເມວ',
    regBtn: 'ສ້າງບັນຊີດ້ວຍອີເມວ',
    or: 'ຫຼື',
    demoBtn: 'ເຂົ້າເບິ່ງໂປຣຟາຍ & ຊຳລະເງິນ (ບັນຊີຕົວຢ່າງ)',
    forgotMsg: 'ສົ່ງລິ້ງຕັ້ງລະຫັດຜ່ານໃໝ່ໄປທີ່ອີເມວຂອງທ່ານແລ້ວ (Demo).',
    authNeededMsg: 'ກະລຸນາເຂົ້າສູ່ລະບົບເພື່ອເປີດແຊັດປຶກສາທີມພາດເນີທ້ອງຖິ່ນ.',
  },
  en: {
    tabIn: 'Sign In',
    tabUp: 'Create Account',
    nameL: 'Full Name',
    namePh: 'Somchai Keomany',
    emailL: 'Email Address',
    pwL: 'Password',
    forgot: 'Forgot password?',
    rem: 'Keep me signed in on this device',
    signBtn: 'Sign In with Email',
    regBtn: 'Create Account with Email',
    or: 'or',
    demoBtn: 'Open Profile & Billing (Demo Account)',
    forgotMsg: 'Password reset link sent to your email (Demo).',
    authNeededMsg: 'Please sign in to chat with local advisory partners.',
  },
  zh: {
    tabIn: '邮箱登录',
    tabUp: '注册新账户',
    nameL: '姓名',
    namePh: 'Somchai Keomany',
    emailL: '电子邮箱',
    pwL: '密码',
    forgot: '忘记密码？',
    rem: '在此设备上保持登录状态',
    signBtn: '使用邮箱登录',
    regBtn: '使用邮箱注册',
    or: '或',
    demoBtn: '进入个人资料与支付页面（演示账户）',
    forgotMsg: '密码重置链接已发送至您的邮箱（演示）。',
    authNeededMsg: '请先登录以联系本地顾问团队进行在线咨询。',
  },
};

export const PROFILE_I18N: Record<
  Lang,
  {
    verified: string;
    signOut: string;
    profT: string;
    profS: string;
    fName: string;
    fEmail: string;
    fPhone: string;
    fRole: string;
    fComp: string;
    fProv: string;
    saveBtn: string;
    savedMsg: string;
    planL: string;
    planFree: string;
    planPro: string;
    badgePending: string;
    badgeUnlocked: string;
    planSubFree: string;
    planSubPro: string;
    oneTime: string;
    payT: string;
    payS: string;
    pm1: string;
    pm2: string;
    pm3: string;
    payBtn: string;
    payBtnDone: string;
    payDoneMsg: string;
    qrHint: string;
    cardNumL: string;
    cardExpL: string;
    cardCvcL: string;
    bankNameL: string;
    bankAccL: string;
    bankRefL: string;
    histT: string;
    histSub: string;
    hCol1: string;
    hCol2: string;
    hCol3: string;
    hCol4: string;
    hCol5: string;
    paid: string;
    roles: Record<'foreign' | 'local' | 'sez', string>;
    provs: Record<'vte' | 'lpb' | 'svk' | 'cps', string>;
  }
> = {
  lo: {
    verified: 'ຢືນຢັນອີເມວແລ້ວ',
    signOut: 'ອອກຈາກລະບົບ',
    profT: 'ຂໍ້ມູນເຈົ້າຂອງບັນຊີ (Profile)',
    profS: 'ອັບເດດຂໍ້ມູນສ່ວນຕົວ ແລະ ຂໍ້ມູນນິຕິບຸກຄົນຂອງທ່ານ',
    fName: 'ຊື່ ແລະ ນາມສະກຸນ',
    fEmail: 'ອີເມວບັນຊີ',
    fPhone: 'ເບີໂທ / WhatsApp',
    fRole: 'ຖານະນັກລົງທຶນ',
    fComp: 'ຊື່ບໍລິສັດ / ອົງກອນ',
    fProv: 'ແຂວງເປົ້າໝາຍການລົງທຶນ',
    saveBtn: 'ບັນທຶກຂໍ້ມູນໂປຣຟາຍ',
    savedMsg: 'ບັນທຶກຂໍ້ມູນໂປຣຟາຍຮຽບຮ້ອຍແລ້ວ',
    planL: 'ແພັກເກດປັດຈຸບັນ',
    planFree: 'ບັນຊີພື້ນຖານ (Free Tier)',
    planPro: 'ບັນຊີ Pro (ປົດລັອກບົດວິເຄາະແລ້ວ)',
    badgePending: 'ລໍຖ້າປົດລັອກ',
    badgeUnlocked: 'ປົດລັອກແລ້ວ',
    planSubFree: 'ຊຳລະ $50 ເພື່ອປົດລັອກບົດວິເຄາະເຊີງລຶກ 5 ປີ ແລະ ຂໍ້ມູນຄ່າທຳນຽມທັງໝົດ.',
    planSubPro: 'ທ່ານສາມາດເຂົ້າເບິ່ງບົດວິເຄາະເຊີງລຶກ ແລະ ເອກະສານທັງໝົດໄດ້ບໍ່ຈຳກັດ.',
    oneTime: 'ຊຳລະຄັ້ງດຽວ / ຕະຫຼອດຊີບ',
    payT: 'ຊຳລະເງິນ (Payment)',
    payS: 'ເລືອກຊ່ອງທາງການຊຳລະເງິນທີ່ສະດວກສຳລັບທ່ານ',
    pm1: 'BCEL One QR',
    pm2: 'Visa / Mastercard',
    pm3: 'ໂອນຜ່ານທະນາຄານ',
    payBtn: 'ຢືນຢັນການຊຳລະເງິນ $50.00',
    payBtnDone: 'ຊຳລະເງິນເພີ່ມເຕີມ / ຊື້ລາຍງານໃໝ່ ($50.00)',
    payDoneMsg: 'ຊຳລະເງິນ $50.00 ສຳເລັດແລ້ວ! ບົດວິເຄາະເຊີງລຶກຖືກປົດລັອກແລ້ວ.',
    qrHint: 'ສະແກນ QR ດ້ວຍແອັບ BCEL One ຫຼື ທະນາຄານໃນລາວ (Demo)',
    cardNumL: 'ເລກບັດ (Demo)',
    cardExpL: 'ວັນໝົດອາຍຸ',
    cardCvcL: 'CVC',
    bankNameL: 'ທະນາຄານ:',
    bankAccL: 'ເລກບັນຊີ:',
    bankRefL: 'ລະຫັດອ້າງອີງ:',
    histT: 'ປະຫວັດການຊຳລະເງິນ',
    histSub: 'ໃບບິນທັງໝົດ',
    hCol1: 'ເລກທີໃບບິນ',
    hCol2: 'ລາຍການ',
    hCol3: 'ຊ່ອງທາງ',
    hCol4: 'ຈຳນວນເງິນ',
    hCol5: 'ສະຖານະ',
    paid: 'ຊຳລະແລ້ວ',
    roles: { foreign: 'ນັກລົງທຶນຕ່າງປະເທດ', local: 'ຜູ້ປະກອບການພາຍໃນ', sez: 'ຕົວແທນເຂດ SEZ' },
    provs: { vte: 'ນະຄອນຫຼວງວຽງຈັນ', lpb: 'ຫຼວງພະບາງ', svk: 'ສະຫວັນນະເຂດ', cps: 'ຈຳປາສັກ' },
  },
  en: {
    verified: 'Email Verified',
    signOut: 'Sign Out',
    profT: 'Account Owner Profile',
    profS: 'Update your personal and corporate entity details',
    fName: 'Full Name',
    fEmail: 'Account Email',
    fPhone: 'Phone / WhatsApp',
    fRole: 'Investor Role',
    fComp: 'Company / Organization',
    fProv: 'Target Investment Province',
    saveBtn: 'Save Profile',
    savedMsg: 'Profile details saved successfully',
    planL: 'Current Plan',
    planFree: 'Basic Account (Free Tier)',
    planPro: 'Pro Account (Deep Analysis Unlocked)',
    badgePending: 'Pending Unlock',
    badgeUnlocked: 'Unlocked',
    planSubFree: 'Pay $50 once to unlock 5-year financial projections and full licensing fee tables.',
    planSubPro: 'You have full access to In-Depth Business Analysis and legal checklists.',
    oneTime: 'One-time payment / Lifetime access',
    payT: 'Payment & Checkout',
    payS: 'Choose your preferred payment method below',
    pm1: 'BCEL One QR',
    pm2: 'Visa / Mastercard',
    pm3: 'Bank Transfer',
    payBtn: 'Confirm Payment $50.00',
    payBtnDone: 'Purchase Additional Report ($50.00)',
    payDoneMsg: 'Payment of $50.00 succeeded! In-Depth Business Analysis is now unlocked.',
    qrHint: 'Scan with BCEL One or any Lao QR banking app (Demo)',
    cardNumL: 'Card Number (Demo)',
    cardExpL: 'Expiry',
    cardCvcL: 'CVC',
    bankNameL: 'Bank:',
    bankAccL: 'Account No:',
    bankRefL: 'Reference:',
    histT: 'Billing & Payment History',
    histSub: 'All invoices',
    hCol1: 'Invoice ID',
    hCol2: 'Description',
    hCol3: 'Method',
    hCol4: 'Amount',
    hCol5: 'Status',
    paid: 'Paid',
    roles: { foreign: 'Foreign Investor', local: 'Local Business Owner', sez: 'SEZ Operator' },
    provs: { vte: 'Vientiane Capital', lpb: 'Luang Prabang', svk: 'Savannakhet', cps: 'Champasak' },
  },
  zh: {
    verified: '邮箱已验证',
    signOut: '退出登录',
    profT: '账户所有者资料',
    profS: '更新您的个人与企业主体信息',
    fName: '姓名',
    fEmail: '账户邮箱',
    fPhone: '电话 / WhatsApp',
    fRole: '投资者身份',
    fComp: '公司 / 机构名称',
    fProv: '目标投资省份',
    saveBtn: '保存个人资料',
    savedMsg: '个人资料已保存',
    planL: '当前套餐',
    planFree: '基础账户（免费版）',
    planPro: '专业账户（已解锁深度分析）',
    badgePending: '待解锁',
    badgeUnlocked: '已解锁',
    planSubFree: '一次性支付 $50 解锁 5 年财务预测与完整牌照费用明细。',
    planSubPro: '您已拥有深度商业分析与法律文件清单完整权限。',
    oneTime: '一次性付款 / 永久有效',
    payT: '在线支付',
    payS: '请选择方便的付款方式',
    pm1: 'BCEL One 二维码',
    pm2: 'Visa / Mastercard',
    pm3: '银行转账',
    payBtn: '确认支付 $50.00',
    payBtnDone: '购买额外行业报告 ($50.00)',
    payDoneMsg: '成功支付 $50.00！深度商业分析已解锁。',
    qrHint: '使用 BCEL One 或老挝银行 App 扫码支付（演示）',
    cardNumL: '卡号（演示）',
    cardExpL: '有效期',
    cardCvcL: '安全码',
    bankNameL: '开户行：',
    bankAccL: '账号：',
    bankRefL: '附言参考号：',
    histT: '账单与支付记录',
    histSub: '全部发票',
    hCol1: '账单编号',
    hCol2: '项目内容',
    hCol3: '支付方式',
    hCol4: '金额',
    hCol5: '状态',
    paid: '已支付',
    roles: { foreign: '外商投资者', local: '本地企业主', sez: '经济特区运营方' },
    provs: { vte: '万象市', lpb: '琅勃拉邦', svk: '沙湾拿吉', cps: '占巴塞' },
  },
};
