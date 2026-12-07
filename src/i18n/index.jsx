import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import ar from './ar';
import en from './en';
import fr from './fr';
import useLocalStorage from '../hooks/useLocalStorage';

/** Deep merge: objects merge key by key, arrays/strings from `over` replace `base`. */
const merge = (base, over) => {
  const out = { ...base };
  Object.keys(over).forEach((k) => {
    const v = over[k];
    out[k] = v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object' ? merge(base[k], v) : v;
  });
  return out;
};

/** French covers the whole public site; app screens that are not translated yet fall back to English. */
const dictionaries = { ar, en, fr: merge(en, fr) };
export const LANGUAGES = [
  { code: 'ar', label: 'العربية', short: 'AR' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'fr', label: 'Français', short: 'FR' },
];
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [stored, setLang] = useLocalStorage('frai.lang', 'ar');
  const lang = dictionaries[stored] ? stored : 'ar';
  const dict = dictionaries[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = dict.meta.lang;
    root.dir = dict.meta.dir;
  }, [dict]);

  const toggle = useCallback(() => setLang((l) => (l === 'ar' ? 'en' : 'ar')), [setLang]);
  const value = useMemo(() => ({ lang, dict, dir: dict.meta.dir, isRtl: dict.meta.dir === 'rtl', setLang, toggle }), [lang, dict, setLang, toggle]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);
/** Returns the active dictionary: const t = useT(); t.hero.title1 */
export const useT = () => useContext(LanguageContext).dict;
