import { asset } from '../../utils/asset';
import { useEffect, useRef, useState } from 'react';
import { Send, X } from 'lucide-react';
import { useT } from '../../i18n';
import { cn } from '../../utils/cn';

/** Floating AI assistant with the Fin Risk AI robot. Responses are canned (simulated), with a short typing delay. */
export default function AssistantFab() {
  const t = useT().assistant;
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState('');
  const end = useRef(null);
  const timer = useRef(0);

  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [msgs, typing, open]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const pick = (q) => {
    const s = q.toLowerCase();
    if (/score|درجة|تقييم|risque/.test(s)) return t.replies.score;
    if (/top|risks|أهم|مخاطر|principaux/.test(s)) return t.replies.top;
    if (/plan|mitig|خطة|تخفيف|atténuation/.test(s)) return t.replies.plan;
    return t.replies.fallback;
  };
  const ask = (q) => {
    if (!q.trim() || typing) return;
    setMsgs((m) => [...m, { me: true, text: q }]);
    setText('');
    setTyping(true);
    timer.current = setTimeout(() => { setMsgs((m) => [...m, { me: false, text: pick(q) }]); setTyping(false); }, 700);
  };

  return (
    <div className={cn('w w-assist', open && 'is-open')}>
      <div className="w-chat" hidden={!open} role="dialog" aria-label={t.title}>
        <div className="w-chat__head">
          <img src={asset('images/brand/robot-head.png')} alt="" className="w-chat__avatar" width="256" height="256" />
          <div><b>{t.title}</b><small>{t.sub}</small></div>
          <button type="button" className="w-chat__x" onClick={() => setOpen(false)} aria-label={t.close}><X size={18} /></button>
        </div>
        <div className="w-chat__log" aria-live="polite">
          <div className="w-chat__msg">{t.hello}</div>
          {msgs.map((m, i) => <div key={i} className={cn('w-chat__msg', m.me && 'w-chat__msg--me')}>{m.text}</div>)}
          {typing && <div className="w-chat__msg">…</div>}
          <div ref={end} />
        </div>
        <div className="w-chat__sug">
          {t.suggestions.map((s) => <button type="button" key={s} onClick={() => ask(s)}>{s}</button>)}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); ask(text); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t.ph} aria-label={t.ph} />
          <button aria-label={t.send}><Send size={18} className="w-flip" /></button>
        </form>
      </div>
      <button type="button" className="w-bot" onClick={() => setOpen((o) => !o)} aria-label={open ? t.close : t.open} aria-expanded={open}>
        <span className="w-bot__robot" aria-hidden="true">
          <img src={asset('images/brand/robot-body.png')} alt="" className="w-bot__body" width="492" height="623" />
          <img src={asset('images/brand/robot-arm.png')} alt="" className="w-bot__arm" width="492" height="623" />
        </span>
      </button>
      {open && <button type="button" className="w-bot__x" onClick={() => setOpen(false)} aria-label={t.close}><X size={20} /></button>}
    </div>
  );
}
