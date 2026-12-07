import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useLang, useT } from '../../i18n';

/** Site pages as "AR|EN" label pairs. French reuses the English label until a translation is added. */
export const SITE_LINKS = [
  ['/platform', 'المنصة|Platform|Plateforme'], ['/solutions', 'الحلول|Solutions|Solutions'], ['/financial-risk-management', 'إدارة المخاطر المالية|Financial Risk Mgmt|Gestion du risque financier'], ['/enterprise-risk-management', 'إدارة مخاطر المؤسسة|Enterprise Risk Mgmt|Gestion du risque d\'entreprise'],
  ['/financial-analysis', 'التحليل المالي|Financial Analysis|Analyse financière'], ['/features', 'المميزات|Features|Fonctionnalités'], ['/analytics', 'التحليلات|Analytics|Analytique'], ['/ai-intelligence', 'الذكاء الاصطناعي|AI Intelligence|Intelligence artificielle'], ['/risk-monitoring', 'مراقبة المخاطر|Risk Monitoring|Suivi des risques'],
  ['/pricing', 'الأسعار|Pricing|Tarifs'], ['/about', 'من نحن|About|À propos'], ['/resources', 'الموارد|Resources|Ressources'], ['/documentation', 'الوثائق|Documentation|Documentation'], ['/guides', 'الأدلة|Guides|Guides'], ['/articles', 'المقالات|Articles|Articles'], ['/faq', 'الأسئلة الشائعة|FAQ|FAQ'], ['/contact', 'اتصل بنا|Contact|Contact'],
];
const IDX = { ar: 0, en: 1, fr: 2 };

export default function PagesMenu({ onNavigate, flat }) {
  const { lang } = useLang();
  const t = useT();
  const [o, setO] = useState(false);
  const lbl = (s) => { const p = s.split('|'); return p[IDX[lang]] ?? p[1]; };
  const links = SITE_LINKS.map(([to, l]) => <Link key={to} to={to} onClick={() => { setO(false); onNavigate?.(); }}>{lbl(l)}</Link>);
  if (flat) return <div className="w-sheet__more">{links}</div>;
  return (
    <div className="w-pages" onMouseLeave={() => setO(false)}>
      <button type="button" className="w-nav__link" onClick={() => setO(!o)} onMouseEnter={() => setO(true)} aria-expanded={o} style={{ display: 'inline-flex', alignItems: 'center', gap: '.3rem' }}>
        {t.nav.pages}<ChevronDown size={14} aria-hidden="true" />
      </button>
      {o && <div className="w-pages__panel">{links}</div>}
    </div>
  );
}
