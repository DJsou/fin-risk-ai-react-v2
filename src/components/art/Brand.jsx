import { asset } from '../../utils/asset';
import { useT } from '../../i18n';

/**
 * Fin Risk AI lockup for the public site: the official logo mark (public/images/brand/logo-mark.png),
 * the wordmark "FinRisk AI" and the one-line description. `tone="light"` is for dark backgrounds (footer).
 */
export default function Brand({ tagline = true, tone = 'dark' }) {
  const t = useT();
  return (
    <span className={`w-brand${tone === 'light' ? ' w-brand--light' : ''}`}>
      <span className="w-brand__mark"><img src={asset('/images/brand/logo-mark.png')} alt="" width="252" height="300" /></span>
      <span className="w-brand__text">
        <b>FinRisk AI</b>
        {tagline && <small>{t.brand.tagline}</small>}
      </span>
    </span>
  );
}
