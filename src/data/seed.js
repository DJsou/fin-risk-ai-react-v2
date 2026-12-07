const b = (ar, en) => ({ ar, en });
export const CATS = { credit: b('ائتمان', 'Credit'), market: b('سوق', 'Market'), liquidity: b('سيولة', 'Liquidity'), operational: b('تشغيلية', 'Operational'), compliance: b('امتثال', 'Compliance'), strategic: b('استراتيجية', 'Strategic') };
export const FIN_BASE = { revenue: 24800, cogs: 14200, opex: 5200, ebit: 5400, interest: 620, netIncome: 4060, assets: 38600, currentAssets: 16400, inventory: 3100, cash: 5200, receivables: 4800, liabilities: 21500, currentLiab: 9800, debt: 12400, equity: 17100 };
export const FIN_YEARS = [2022, 2023, 2024, 2025, 2026];
export const FIN_SERIES = { revenue: [19200, 20800, 22100, 23600, 24800], netIncome: [2900, 3150, 3500, 3800, 4060], cash: [3900, 4300, 4600, 4950, 5200], debt: [10800, 11300, 11800, 12100, 12400], exposure: [31, 34, 37, 41, 44], riskIdx: [48, 51, 55, 58, 61] };
const R = (id, ar, en, cat, owner, p, i, ctrl, status, review) => ({ id, name: b(ar, en), cat, owner, p, i, ctrl, status, review });
export const SEEDS = {
  risks: [
    R(1, 'تعثر عميل رئيسي', 'Major client default', 'credit', 'Layla H.', 4, 5, 35, 'open', '2026-12-20'),
    R(2, 'تقلب أسعار الصرف', 'FX volatility', 'market', 'Omar K.', 4, 4, 50, 'open', '2027-01-10'),
    R(3, 'نقص السيولة قصيرة الأجل', 'Short-term liquidity gap', 'liquidity', 'Sara M.', 3, 5, 55, 'mitigating', '2026-12-28'),
    R(4, 'عطل النظام الأساسي', 'Core system outage', 'operational', 'Youssef A.', 3, 4, 60, 'mitigating', '2027-02-01'),
    R(5, 'مخالفة لوائح مكافحة غسل الأموال', 'AML regulation breach', 'compliance', 'Nour B.', 2, 5, 70, 'open', '2026-12-15'),
    R(6, 'منافس جديد بسعر أقل', 'Low-price new entrant', 'strategic', 'Karim D.', 4, 3, 30, 'identified', '2027-01-25'),
    R(7, 'ارتفاع أسعار الفائدة', 'Interest rate rise', 'market', 'Omar K.', 5, 3, 40, 'open', '2027-01-05'),
    R(8, 'احتيال داخلي', 'Internal fraud', 'operational', 'Hana R.', 2, 4, 65, 'closed', '2027-03-01'),
    R(9, 'تركز الائتمان في قطاع واحد', 'Sector credit concentration', 'credit', 'Layla H.', 3, 4, 45, 'identified', '2027-01-18'),
    R(10, 'تأخر تقارير تنظيمية', 'Late regulatory filings', 'compliance', 'Nour B.', 3, 2, 75, 'open', '2026-12-30'),
  ],
  kris: [
    { id: 1, name: b('نسبة التداول', 'Current ratio'), value: 1.67, warn: 1.5, crit: 1.2, dir: 'down', unit: 'x', trend: [2.0, 1.9, 1.85, 1.8, 1.72, 1.67] },
    { id: 2, name: b('الدين/حقوق الملكية', 'Debt / Equity'), value: 0.73, warn: 0.8, crit: 1.0, dir: 'up', unit: 'x', trend: [0.6, 0.62, 0.66, 0.68, 0.7, 0.73] },
    { id: 3, name: b('أيام التحصيل DSO', 'DSO days'), value: 71, warn: 65, crit: 80, dir: 'up', unit: 'd', trend: [58, 60, 63, 66, 69, 71] },
    { id: 4, name: b('تغطية الفوائد', 'Interest coverage'), value: 8.7, warn: 5, crit: 3, dir: 'down', unit: 'x', trend: [11, 10.4, 9.9, 9.4, 9, 8.7] },
    { id: 5, name: b('القروض المتعثرة %', 'NPL ratio %'), value: 4.6, warn: 4, crit: 6, dir: 'up', unit: '%', trend: [2.9, 3.2, 3.6, 4, 4.3, 4.6] },
    { id: 6, name: b('حوادث تشغيلية', 'Operational incidents'), value: 7, warn: 8, crit: 12, dir: 'up', unit: '', trend: [3, 4, 4, 6, 6, 7] },
  ],
  mitigations: [
    { id: 1, title: b('تنويع محفظة العملاء', 'Diversify client portfolio'), riskId: 1, owner: 'Layla H.', progress: 45, due: '2027-01-15', status: 'inprogress', strategy: 'reduce', tasks: [{ t: 'Credit review', done: true }, { t: 'New segments', done: false }] },
    { id: 2, title: b('تحوط العملات', 'FX hedging program'), riskId: 2, owner: 'Omar K.', progress: 70, due: '2026-12-30', status: 'inprogress', strategy: 'transfer', tasks: [{ t: 'Select bank', done: true }, { t: 'Sign ISDA', done: true }, { t: 'Execute hedges', done: false }] },
    { id: 3, title: b('خط ائتمان طوارئ', 'Contingency credit line'), riskId: 3, owner: 'Sara M.', progress: 20, due: '2026-12-01', status: 'overdue', strategy: 'reduce', tasks: [{ t: 'Negotiate terms', done: false }] },
    { id: 4, title: b('موقع تعافٍ من الكوارث', 'Disaster recovery site'), riskId: 4, owner: 'Youssef A.', progress: 100, due: '2026-11-15', status: 'done', strategy: 'reduce', tasks: [{ t: 'Provision', done: true }, { t: 'Failover test', done: true }] },
    { id: 5, title: b('قبول مخاطر المنافسة', 'Accept competition risk'), riskId: 6, owner: 'Karim D.', progress: 10, due: '2027-02-20', status: 'planned', strategy: 'accept', tasks: [{ t: 'Board sign-off', done: false }] },
    { id: 6, title: b('إيقاف منتج عالي المخاطر', 'Exit high-risk product'), riskId: 9, owner: 'Layla H.', progress: 35, due: '2027-03-10', status: 'inprogress', strategy: 'avoid', tasks: [{ t: 'Impact study', done: true }, { t: 'Client notice', done: false }] },
  ],
  limits: [
    { id: 1, cat: 'credit', limit: 16, tolerance: 80 }, { id: 2, cat: 'market', limit: 14, tolerance: 80 }, { id: 3, cat: 'liquidity', limit: 8, tolerance: 75 },
    { id: 4, cat: 'operational', limit: 12, tolerance: 85 }, { id: 5, cat: 'compliance', limit: 6, tolerance: 70 }, { id: 6, cat: 'strategic', limit: 10, tolerance: 85 },
  ],
  scenarios: [
    { id: 1, name: b('ركود اقتصادي', 'Economic recession'), rev: -15, cost: 5, rate: 10, fx: 5 },
    { id: 2, name: b('صدمة أسعار الفائدة', 'Rate shock'), rev: -3, cost: 2, rate: 60, fx: 0 },
    { id: 3, name: b('انهيار العملة', 'Currency collapse'), rev: -8, cost: 12, rate: 15, fx: 25 },
    { id: 4, name: b('نمو قوي', 'Strong growth'), rev: 12, cost: 6, rate: -5, fx: -2 },
  ],
  history: [
    { id: 1, at: '2026-11-02', who: 'Layla H.', what: 'Risk #1 probability 3 → 4' }, { id: 2, at: '2026-11-18', who: 'Omar K.', what: 'Risk #2 control 40% → 50%' },
    { id: 3, at: '2026-12-01', who: 'Sara M.', what: 'Mitigation #3 marked overdue' },
  ],
  alertsAck: [],
  chats: [],
  exports: [{ id: 1, at: '2026-11-30', name: 'Executive report', fmt: 'PDF' }, { id: 2, at: '2026-12-02', name: 'Risk register', fmt: 'CSV' }],
  members: [
    { id: 1, name: 'Layla Hassan', email: 'layla@demo-org.test', role: 'admin', active: true }, { id: 2, name: 'Omar Khaled', email: 'omar@demo-org.test', role: 'manager', active: true },
    { id: 3, name: 'Sara Mansour', email: 'sara@demo-org.test', role: 'viewer', active: true },
  ],
  orgs: [
    { id: 1, name: 'Al-Noor Capital (DEMO)', industry: 'Banking', plan: 'enterprise', users: 42, country: 'AE', status: 'active' }, { id: 2, name: 'Atlas Insurance (DEMO)', industry: 'Insurance', plan: 'pro', users: 18, country: 'MA', status: 'active' },
    { id: 3, name: 'Delta Logistics (DEMO)', industry: 'Logistics', plan: 'pro', users: 11, country: 'EG', status: 'trial' }, { id: 4, name: 'Sahara Energy (DEMO)', industry: 'Energy', plan: 'enterprise', users: 57, country: 'DZ', status: 'active' },
    { id: 5, name: 'Nile Retail (DEMO)', industry: 'Retail', plan: 'free', users: 4, country: 'EG', status: 'suspended' },
  ],
  pusers: [
    { id: 1, name: 'Layla Hassan', email: 'layla@alnoor.test', org: 'Al-Noor Capital (DEMO)', role: 'admin', status: 'active' }, { id: 2, name: 'Omar Khaled', email: 'omar@atlas.test', org: 'Atlas Insurance (DEMO)', role: 'manager', status: 'active' },
    { id: 3, name: 'Mina Fawzi', email: 'mina@delta.test', org: 'Delta Logistics (DEMO)', role: 'viewer', status: 'invited' }, { id: 4, name: 'Rachid B.', email: 'rachid@sahara.test', org: 'Sahara Energy (DEMO)', role: 'admin', status: 'active' },
  ],
  plans: [
    { id: 1, name: 'Free', price: 0, seats: 5, risks: 25 }, { id: 2, name: 'Professional', price: 49, seats: 25, risks: 500 }, { id: 3, name: 'Enterprise', price: 99, seats: 500, risks: 5000 },
  ],
  logs: [
    { id: 1, at: '2026-12-06 09:12', who: 'platform@demo.test', what: 'Suspended Nile Retail (DEMO)' }, { id: 2, at: '2026-12-05 16:40', who: 'layla@alnoor.test', what: 'Exported risk register' },
    { id: 3, at: '2026-12-05 11:03', who: 'system', what: 'Daily KRI evaluation completed' }, { id: 4, at: '2026-12-04 08:55', who: 'omar@atlas.test', what: 'Created scenario "Rate shock"' },
  ],
};
