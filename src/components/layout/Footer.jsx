import { useState } from 'react';
import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import Brand from '../art/Brand';
import Btn from '../ui/Btn';
import useLocalStorage from '../../hooks/useLocalStorage';
import { useT } from '../../i18n';
import { scrollToId } from '../../utils/scroll';

const QUICK_TARGETS = ['top', 'features', 'pricing', 'faq'];
const SOCIAL = [[Linkedin, 'LinkedIn'], [Twitter, 'X'], [Youtube, 'YouTube'], [Instagram, 'Instagram']];

export default function Footer() {
  const t = useT().footer;
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [, setList] = useLocalStorage('frai.newsletter', []);

  const submit = (e) => {
    e.preventDefault();
    setList((l) => [...new Set([...l, email.trim().toLowerCase()])]);
    setEmail('');
    setDone(true);
  };
  const go = (id) => (e) => { e.preventDefault(); scrollToId(id); };
  const stop = (e) => e.preventDefault();

  return (
    <footer id="contact" className="w w-foot">
      <div className="w-wrap w-foot__grid">
        <div>
          <Brand mark="#E8C877" />
          <p className="w-foot__tag">{t.tagline}</p>
          <div className="w-foot__social">
            {SOCIAL.map(([Icon, name]) => <a key={name} href="#" onClick={stop} aria-label={name}><Icon size={18} /></a>)}
          </div>
        </div>
        <div className="w-foot__col"><h4>{t.cols.quick.t}</h4>
          {t.cols.quick.l.map((l, i) => <a key={l} href={`#${QUICK_TARGETS[i]}`} onClick={go(QUICK_TARGETS[i])}>{l}</a>)}</div>
        {['solutions', 'resources'].map((k) => (
          <div key={k} className="w-foot__col"><h4>{t.cols[k].t}</h4>
            {t.cols[k].l.map((l) => <a key={l} href="#" onClick={stop}>{l}</a>)}</div>
        ))}
        <div>
          <h4>{t.news.t}</h4>
          <p style={{ fontSize: '.92rem' }}>{t.news.d}</p>
          <form onSubmit={submit}>
            <input type="email" required value={email} onChange={(e) => { setEmail(e.target.value); setDone(false); }} placeholder={t.news.ph} aria-label={t.news.ph} />
            <Btn size="sm">{t.news.btn}</Btn>
          </form>
          <p className="w-foot__ok" role="status">{done ? t.news.ok : ''}</p>
        </div>
      </div>
      <div className="w-wrap">
        <div className="w-foot__legal">
          <span>© 2026 Fin Risk AI. {t.rights}</span>
          <div><a href="#" onClick={stop}>{t.privacy}</a><a href="#" onClick={stop}>{t.terms}</a></div>
        </div>
      </div>
    </footer>
  );
}
