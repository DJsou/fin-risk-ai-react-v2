import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useT } from '../i18n';

export default function NotFound() {
  const t = useT().notFound;
  return (
    <section className="grid min-h-screen place-items-center bg-gradient-to-b from-brand-800 to-ink-950 px-5 text-center">
      <div><b className="text-[8rem] font-extrabold leading-none text-brand-400" dir="ltr">404</b>
        <h1 className="mt-2 text-3xl font-extrabold">{t.title}</h1><p className="mt-2 text-white/70">{t.text}</p>
        <Button as={Link} to="/" className="mt-8">{t.back}</Button></div>
    </section>
  );
}
