import { useEffect, useRef, useState } from 'react';
import { Robot, RobotFace } from '../art/AssistantRobot';
import { useT } from '../../i18n';
import { cn } from '../../utils/cn';

const Icon = ({ d, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

/**
 * Floating AI assistant. Closed: the robot waves on its glowing platform with an "Ask the AI assistant" bubble.
 * Open: it points at the chat card beside it. Replies are canned (simulated) with a short typing delay.
 */
export default function AssistantFab() {
  const t = useT().assistant;
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState('');
  const end = useRef(null);
  const input = useRef(null);
  const timer = useRef(0);

  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [msgs, typing, open]);
  useEffect(() => () => clearTimeout(timer.current), []);
  // the invitation bubble appears only on the very first visit (remembered in this browser), then never again
  useEffect(() => {
    let seen = false;
    try { seen = localStorage.getItem('frai.assistant.hint') === '1'; } catch { /* storage blocked: show it, it just won't be remembered */ }
    if (seen) return undefined;
    const show = setTimeout(() => { setHint(true); try { localStorage.setItem('frai.assistant.hint', '1'); } catch { /* ignore */ } }, 1400);
    const hide = setTimeout(() => setHint(false), 9000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);
  useEffect(() => {
    if (!open) return undefined;
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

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
    timer.current = setTimeout(() => { setMsgs((m) => [...m, { me: false, text: pick(q) }]); setTyping(false); }, 900);
  };
  const toggle = () => { setOpen((o) => !o); setHint(false); };

  return (
    <div className={cn('w ai', open && 'is-open', typing && 'is-talking')}>
      <section className="ai-chat" hidden={!open} role="dialog" aria-label={t.title}>
        <header className="ai-chat__head">
          <span className="ai-chat__avatar"><RobotFace /></span>
          <div className="ai-chat__who"><b>{t.title}</b><small><i className="ai-dot" aria-hidden="true" />{t.online} · {t.sub}</small></div>
          <button type="button" className="ai-chat__x" onClick={() => setOpen(false)} aria-label={t.close}><Icon d="M18 6 6 18M6 6l12 12" size={18} /></button>
        </header>
        <div className="ai-chat__log" aria-live="polite">
          <div className="ai-msg">{t.hello}</div>
          {msgs.map((m, i) => <div key={i} className={cn('ai-msg', m.me && 'ai-msg--me')}>{m.text}</div>)}
          {typing && <div className="ai-msg ai-typing" aria-label="…"><i /><i /><i /></div>}
          <div ref={end} />
        </div>
        <div className="ai-chat__sug">
          {t.suggestions.map((s, i) => <button type="button" key={s} style={{ '--i': i }} onClick={() => ask(s)}>{s}</button>)}
        </div>
        <form className="ai-chat__form" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
          <input ref={input} value={text} onChange={(e) => setText(e.target.value)} placeholder={t.ph} aria-label={t.ph} />
          <button type="submit" aria-label={t.send}><Icon d="M22 2 11 13M22 2l-7 20-4-9-9-4z" size={18} /></button>
        </form>
      </section>

      {hint && !open && <span className="ai-hint" role="status"><span aria-hidden="true">👋</span> {t.ask}</span>}
      <button type="button" className="ai-bot" onClick={toggle} aria-label={open ? t.close : t.open} aria-expanded={open}>
        <Robot />
      </button>
    </div>
  );
}
