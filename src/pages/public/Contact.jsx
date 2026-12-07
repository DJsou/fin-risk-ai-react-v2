import { useState } from 'react';
import { useApp, useW } from '../../app/ctx';
import { FormDialog } from '../../components/app/Kit';
import { useLang } from '../../i18n';

export default function Contact() {
  const { toast } = useApp(); const w = useW(); const { lang } = useLang(); const [n, setN] = useState(0);
  return <div className="mx-auto max-w-xl rounded-3xl bg-white p-6 shadow-card"><p className="mb-3 text-xs text-slate-500">{lang === 'ar' ? 'نموذج تجريبي: لا يتم إرسال أي بيانات.' : 'Demo form: nothing is sent.'}</p>
    <FormDialog key={n} inline title="" onClose={() => {}} fields={[{ k: 'name', label: lang === 'ar' ? 'الاسم' : 'Name', required: true }, { k: 'email', label: w('email'), type: 'email', required: true }, { k: 'msg', label: lang === 'ar' ? 'الرسالة' : 'Message', type: 'textarea', required: true, wide: true, validate: (x) => (x.trim().length < 10 ? 'short' : '') }]} onSubmit={() => { toast(w('saved')); setN(n + 1); }} /></div>;
}
