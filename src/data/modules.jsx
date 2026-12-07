import { Activity, BarChart3, Bell, Bot, FileText, Gauge, LayoutDashboard, LineChart, ListChecks, Settings, ShieldAlert, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import * as V1 from '../pages/organization/views1';
import * as V2 from '../pages/organization/views2';
import * as V3 from '../pages/organization/views3';

const s = (str) => { const [ar, en] = str.split('|'); return { ar, en }; };
const m = (path, label, C, p) => ({ path, label: s(label), C, p });
/** Organization app registry: group -> subpages. Each entry maps to a page-specific view + parameter. */
export const ORG_MODULES = [
  { key: 'financial', icon: BarChart3, label: s('التحليل المالي|Financial Analysis'), pages: [
    m('overview', 'نظرة عامة|Overview', V1.FinRatios, 'all'), m('income', 'قائمة الدخل|Income Statement', V1.FinStatement, 'income'), m('balance', 'الميزانية العمومية|Balance Sheet', V1.FinStatement, 'balance'), m('cashflow', 'التدفقات النقدية|Cash Flow', V1.FinStatement, 'cash'),
    m('ratios', 'النسب المالية|Financial Ratios', V1.FinRatios, 'all'), m('liquidity', 'السيولة|Liquidity', V1.FinRatios, 'liquidity'), m('profitability', 'الربحية|Profitability', V1.FinRatios, 'profitability'), m('solvency', 'الملاءة|Solvency', V1.FinRatios, 'solvency'),
    m('efficiency', 'الكفاءة|Efficiency', V1.FinRatios, 'efficiency'), m('trends', 'الاتجاهات المالية|Financial Trends', V1.FinTrends), m('import', 'استيراد البيانات|Data Import', V1.DataImport)] },
  { key: 'risk', icon: ShieldAlert, label: s('تحليل المخاطر|Risk Analysis'), pages: [
    m('overview', 'نظرة عامة|Overview', V1.RiskOverview), m('identification', 'التحديد|Identification', V1.RiskList, 'identified'), m('assessment', 'التقييم|Assessment', V1.RiskScores, 'assess'), m('prob-impact', 'الاحتمالية والأثر|Probability & Impact', V1.ProbImpact),
    m('inherent', 'المخاطر الكامنة|Inherent Risk', V1.RiskScores, 'inherent'), m('residual', 'المخاطر المتبقية|Residual Risk', V1.RiskScores, 'residual'), m('matrix', 'مصفوفة المخاطر|Risk Matrix', V1.RiskMatrix)] },
  { key: 'register', icon: ListChecks, label: s('سجل المخاطر|Risk Register'), pages: [
    m('list', 'القائمة|List', V1.RiskList), m('create', 'إنشاء|Create', V1.RiskCreate), m('edit', 'تعديل|Edit', V1.RiskEdit), m('details', 'التفاصيل|Details', V1.RiskDetails), m('history', 'السجل التاريخي|History', V1.RiskHistory),
    m('categories', 'الفئات|Categories', V1.ByCategory), m('owners', 'المسؤولون|Owners', V1.Owners), m('review', 'المراجعة|Review', V1.Review)] },
  { key: 'appetite', icon: Gauge, label: s('شهية المخاطر|Risk Appetite'), pages: [
    m('overview', 'نظرة عامة|Overview', V2.AppetiteView, 'overview'), m('statements', 'البيانات|Statements', V2.AppetiteView, 'statements'), m('capacity', 'القدرة|Capacity', V2.AppetiteView, 'capacity'), m('tolerance', 'التحمل|Tolerance', V2.AppetiteView, 'tolerance'),
    m('limits', 'الحدود|Limits', V2.AppetiteView, 'limits'), m('utilization', 'الاستخدام|Utilization', V2.AppetiteView, 'overview'), m('breaches', 'التجاوزات|Breaches', V2.AppetiteView, 'breaches')] },
  { key: 'mitigation', icon: ShieldCheck, label: s('المعالجة|Mitigation'), pages: [
    m('overview', 'نظرة عامة|Overview', V2.MitigationView, 'overview'), m('strategies', 'الاستراتيجيات|Strategies', V2.MitigationView, 'strategies'), m('plans', 'خطط العمل|Action Plans', V2.MitigationView, 'plans'), m('tasks', 'المهام|Tasks', V2.MitigationView, 'tasks'),
    m('owners', 'المسؤولون|Owners', V2.MitigationView, 'owners'), m('progress', 'التقدم|Progress', V2.MitigationView, 'progress'), m('deadlines', 'المواعيد النهائية|Deadlines', V2.MitigationView, 'deadlines')] },
  { key: 'monitoring', icon: Bell, label: s('مراقبة المخاطر|Risk Monitoring'), pages: [
    m('overview', 'نظرة عامة|Overview', V2.MonitoringView, 'overview'), m('kris', 'مؤشرات KRI|KRIs', V2.MonitoringView, 'kris'), m('thresholds', 'العتبات|Thresholds', V2.MonitoringView, 'thresholds'), m('alerts', 'التنبيهات|Alerts', V2.MonitoringView, 'alerts'),
    m('trends', 'الاتجاهات|Trends', V2.MonitoringView, 'trends'), m('history', 'السجل|History', V2.MonitoringView, 'history')] },
  { key: 'forecasting', icon: TrendingUp, label: s('التنبؤ|Forecasting'), pages: [
    m('overview', 'نظرة عامة|Overview', V2.ForecastView, 'overview'), m('financial', 'التنبؤات المالية|Financial Forecasts', V2.ForecastView, 'financial'), m('risk', 'تنبؤات المخاطر|Risk Forecasts', V2.ForecastView, 'risk'),
    m('exposure', 'تنبؤات التعرض|Exposure Forecasts', V2.ForecastView, 'exposure'), m('history', 'مقارنات تاريخية|Historical Comparisons', V2.ForecastView, 'history')] },
  { key: 'scenarios', icon: Activity, label: s('السيناريوهات والاختبارات|Scenarios & Stress'), pages: [
    m('overview', 'نظرة عامة|Overview', V2.ScenarioView, 'overview'), m('library', 'مكتبة السيناريوهات|Scenario Library', V2.ScenarioView, 'library'), m('create', 'إنشاء سيناريو|Create Scenario', V2.ScenarioView, 'create'), m('config', 'الإعداد|Configuration', V2.ScenarioView, 'config'),
    m('stress', 'اختبارات الضغط|Stress Tests', V2.ScenarioView, 'stress'), m('comparison', 'المقارنة|Comparison', V2.ScenarioView, 'comparison'), m('results', 'النتائج|Results', V2.ScenarioView, 'results')] },
  { key: 'assistant', icon: Bot, label: s('المساعد الذكي|AI Assistant'), pages: [
    m('chat', 'المحادثة|Chat', V3.AssistantView, 'chat'), m('history', 'سجل المحادثات|Conversation History', V3.AssistantView, 'history'), m('suggested', 'أسئلة مقترحة|Suggested Questions', V3.AssistantView, 'suggested'),
    m('risks', 'شرح المخاطر|Risk Explanations', V3.AssistantView, 'risks'), m('insights', 'رؤى مالية|Financial Insights', V3.AssistantView, 'insights')] },
  { key: 'reports', icon: FileText, label: s('التقارير|Reports'), pages: [
    m('overview', 'نظرة عامة|Overview', V3.ReportView, 'overview'), m('executive', 'تنفيذي|Executive', V3.ReportView, 'executive'), m('financial', 'مالي|Financial', V3.ReportView, 'financial'), m('risk', 'مخاطر|Risk', V3.ReportView, 'risk'),
    m('monitoring', 'مراقبة|Monitoring', V3.ReportView, 'monitoring'), m('mitigation', 'معالجة|Mitigation', V3.ReportView, 'mitigation'), m('forecast', 'تنبؤ|Forecast', V3.ReportView, 'forecast'), m('scenario', 'سيناريوهات|Scenario Reports', V3.ReportView, 'scenario'), m('exports', 'سجل التصدير|Export History', V3.ReportView, 'exports')] },
  { key: 'settings', icon: Settings, label: s('إعدادات المؤسسة|Organization Settings'), pages: [
    m('profile', 'الملف|Profile', V3.SettingsView, 'profile'), m('general', 'عامة|General', V3.SettingsView, 'general'), m('users', 'المستخدمون|Users', V3.SettingsView, 'users'), m('invite', 'دعوة مستخدم|Invite User', V3.SettingsView, 'invite'),
    m('roles', 'الأدوار|Roles', V3.SettingsView, 'roles'), m('permissions', 'الصلاحيات|Permissions', V3.SettingsView, 'permissions'), m('notifications', 'الإشعارات|Notifications', V3.SettingsView, 'notifications'), m('language', 'اللغة|Language', V3.SettingsView, 'language'), m('subscription', 'الاشتراك|Subscription', V3.SettingsView, 'subscription')] },
];
export const ADMIN_PAGES = [
  m('', 'لوحة الإدارة|Admin Dashboard', V3.AdminView, 'dash'), m('orgs', 'المؤسسات|Organizations', V3.AdminView, 'orgs'), m('org-details', 'تفاصيل المؤسسة|Organization Details', V3.AdminView, 'org-details'), m('users', 'المستخدمون|Users', V3.AdminView, 'users'),
  m('user-details', 'تفاصيل المستخدم|User Details', V3.AdminView, 'user-details'), m('subscriptions', 'الاشتراكات|Subscriptions', V3.AdminView, 'subscriptions'), m('plans', 'الخطط|Plans', V3.AdminView, 'plans'), m('logs', 'سجل النشاط|Activity Logs', V3.AdminView, 'logs'),
  m('analytics', 'التحليلات|Analytics', V3.AdminView, 'analytics'), m('settings', 'إعدادات المنصة|Platform Settings', V3.AdminView, 'settings'),
];
export const DASH = { path: '', label: s('لوحة القيادة التنفيذية|Executive Dashboard'), C: V1.Dashboard, icon: LayoutDashboard };
export { LineChart, Sparkles };
