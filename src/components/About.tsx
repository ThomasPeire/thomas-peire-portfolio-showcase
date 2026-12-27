import { useTranslate } from '@/lib/language';

const About = () => {
  const t = useTranslate();

  return (
    <section id="about" className="portfolio-section about" aria-labelledby="about-title">
      <h2 id="about-title">{t('About me', 'Over mij')}</h2>
      <div>
        <p>{t(
          'I’ve spent over a decade building software. Most days, that means C# and .NET on the backend, Angular and TypeScript in the browser, and Kubernetes underneath it all.',
          'Ik bouw al meer dan tien jaar software. Meestal werk ik met C# en .NET op de server, Angular en TypeScript in de browser en Kubernetes om alles te laten draaien.',
        )}</p>
        <p>{t(
          'I like following a feature all the way into production. How do we deploy it? How will we know if it breaks? As a team lead, I work through those questions with other developers in design discussions and code reviews.',
          'Ik volg een nieuwe functie graag van het eerste ontwerp tot in productie. Hoe rollen we ze uit? Hoe merken we dat er iets misloopt? Als teamlead bespreek ik dat met de andere ontwikkelaars tijdens het ontwerp en de codereviews.',
        )}</p>
        <p>{t(
          'My family still measures my technical ability by whether I can get the printer working. Results vary.',
          'Thuis hangt mijn reputatie als IT’er nog altijd af van de vraag of ik de printer aan de praat krijg. Met wisselend succes.',
        )}</p>
      </div>
    </section>
  );
};

export default About;
