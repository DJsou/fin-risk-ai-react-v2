import { asset } from '../../utils/asset';
import { useT } from '../../i18n';

/** Official logo mark + wordmark for the app shell and onboarding. The mark sits on a white tile so it reads on dark green. */
export default function Logo({ className = 'h-10', showText = true, subtitle = true, subClass = 'text-white/70' }) {
  const t = useT();
  return (
    <span className="inline-flex items-center gap-3" dir="ltr">
      <span className="inline-grid place-items-center rounded-xl bg-white p-1.5">
        <img src={asset('/images/brand/logo-mark.png')} alt="" className={`${className} w-auto`} />
      </span>
      {showText && (
        <span className="leading-tight">
          <b className="block text-xl font-extrabold tracking-tight" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>FinRisk AI</b>
          {subtitle && <small className={`block text-[10px] font-semibold ${subClass}`}>{t.brand.slogan}</small>}
        </span>
      )}
    </span>
  );
}
