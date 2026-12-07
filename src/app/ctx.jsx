import { createContext, useCallback, useContext, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { useLang } from '../i18n';

const Ctx = createContext(null);
export const ROLES = {
  admin: { ar: 'مدير المؤسسة', en: 'Organization Admin' },
  manager: { ar: 'مدير مخاطر', en: 'Risk Manager' },
  viewer: { ar: 'مشاهد', en: 'Viewer' },
  platform: { ar: 'مدير المنصة', en: 'Platform Admin' },
};
export function AppProvider({ children }) {
  const [user, setUser] = useLocalStorage('frai.user', null);
  const [toasts, setToasts] = useState([]);
  const toast = useCallback((msg, type = 'ok') => {
    const id = Math.random();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);
  const login = (role, email, org = 'org1') => setUser({ role, email, org: role === 'platform' ? 'platform' : org, name: email.split('@')[0] });
  const logout = () => setUser(null);
  const can = (a) => user && (a === 'edit' ? ['admin', 'manager', 'platform'].includes(user.role) : a === 'admin' ? ['admin', 'platform'].includes(user.role) : true);
  return (
    <Ctx.Provider value={{ user, login, logout, toast, can }}>
      {children}
      <div className="fixed bottom-4 end-4 z-[200] flex flex-col gap-2" role="status">
        {toasts.map((x) => <div key={x.id} className={`rounded-xl px-4 py-3 text-sm font-semibold shadow-2xl ${x.type === 'err' ? 'bg-red-600 text-white' : 'bg-brand-500 text-[#03231f]'}`}>{x.msg}</div>)}
      </div>
    </Ctx.Provider>
  );
}
export const useApp = () => useContext(Ctx);
/** Localize {ar,en} objects (or pass strings through). */
export function useL() {
  const { lang } = useLang();
  return (o) => (o == null ? '' : typeof o === 'object' ? o[lang] ?? o.en : o);
}
const W = {
  add: ['إضافة', 'Add'], edit: ['تعديل', 'Edit'], del: ['حذف', 'Delete'], save: ['حفظ', 'Save'], cancel: ['إلغاء', 'Cancel'], search: ['بحث...', 'Search...'],
  csv: ['تصدير CSV', 'Export CSV'], print: ['طباعة / PDF', 'Print / PDF'], demo: ['بيانات تجريبية DEMO', 'DEMO data'], actions: ['إجراءات', 'Actions'],
  prev: ['السابق', 'Prev'], next: ['التالي', 'Next'], page: ['صفحة', 'Page'], none: ['لا توجد بيانات', 'No data'], all: ['الكل', 'All'], required: ['حقل مطلوب', 'Required field'],
  range: ['قيمة خارج النطاق', 'Value out of range'], saved: ['تم الحفظ', 'Saved'], deleted: ['تم الحذف', 'Deleted'], reset: ['إعادة ضبط البيانات', 'Reset demo data'],
  readonly: ['صلاحية المشاهدة فقط', 'View-only role'], logout: ['خروج', 'Sign out'], email: ['البريد الإلكتروني', 'Email'], password: ['كلمة المرور', 'Password'],
  invalidEmail: ['بريد غير صالح', 'Invalid email'], short: ['٨ أحرف على الأقل', 'At least 8 characters'], mismatch: ['كلمتا المرور غير متطابقتين', 'Passwords do not match'],
};
export function useW() {
  const { lang } = useLang();
  return (k) => (W[k] ? W[k][lang === 'ar' ? 0 : 1] : k);
}
