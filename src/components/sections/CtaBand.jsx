import { asset } from '../../utils/asset';
import { Link } from 'react-router-dom';
import Btn from '../ui/Btn';
import Reveal from '../ui/Reveal';
import { useT } from '../../i18n';

/** Closing call to action over a full-screen real photo. */
export default function CtaBand() {
  const t = useT();
  return (
    <section id="start" className="w w-cta">
      <img src={asset('/images/team-meeting.jpg')} alt={t.photos.meeting} loading="lazy" />
      <Reveal className="w-wrap">
        <h2>{t.cta.title}</h2>
        <p>{t.cta.text}</p>
        <div className="w-hero__cta">
          <Btn as={Link} to="/login">{t.cta.btn1}</Btn>
          <Btn as={Link} to="/contact" variant="glass">{t.cta.btn2}</Btn>
        </div>
      </Reveal>
    </section>
  );
}
