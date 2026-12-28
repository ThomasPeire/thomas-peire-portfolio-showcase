import { useTranslate } from '@/lib/language';
import { ArrowDown, Globe2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import Portrait from './Portrait';
import SocialLinks from './SocialLinks';

const belgianTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Brussels',
  hour: '2-digit',
  minute: '2-digit',
  timeZoneName: 'short',
});

function LocalTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => setTime(belgianTime.format(new Date()));
    update();
    const timer = window.setInterval(update, 10000);
    return () => window.clearInterval(timer);
  }, []);

  if (!time) return null;
  return <><span className="slash">/</span><span>{time}</span></>;
}

const Hero = () => {
  const t = useTranslate();

  return (
    <section className="intro" aria-labelledby="intro-title">
      <div className="intro-copy">
        <div className="location mono">
          <Globe2 aria-hidden="true" size={18} />
          {t('Belgium', 'België')} <LocalTime />
        </div>
        <h1 id="intro-title">
          <span className="greeting">{t('Hey, I’m', 'Hey, ik ben')}</span>{' '}
          Thomas <span className="surname">Peire<span className="period">.</span>
            <svg aria-hidden="true" viewBox="0 0 240 23" preserveAspectRatio="none">
              <path fill="currentColor" d="M3 16C51 4 142-5 230 6q14 4 2 6C156 7 71 11 7 22Q-3 23 3 16Z" />
            </svg>
          </span>
        </h1>
        <p className="intro-text">{t(
          'I’ve been building software since 2014. As a technical lead, I work with my team on .NET apps and the infrastructure they run on.',
          'Ik bouw software sinds 2014. Nu werk ik als technical lead met mijn team aan .NET-apps en de infrastructuur erachter.',
        )}</p>
        <div className="intro-links">
          <a className="project-button" href="#projects">
            {t('View projects', 'Bekijk projecten')} <ArrowDown size={18} aria-hidden="true" />
          </a>
          <SocialLinks />
        </div>
      </div>
      <Portrait label={t('Thomas Peire, smiling', 'Een lachende Thomas Peire')} />
    </section>
  );
};

export default Hero;
