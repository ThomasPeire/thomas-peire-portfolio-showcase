import { useContext } from 'react';
import { computerHelpPath, LanguageContext, useTranslate } from '@/lib/language';

const About = () => {
  const t = useTranslate();
  const language = useContext(LanguageContext);

  return (
    <section id="about" className="portfolio-section about" aria-labelledby="about-title">
      <h2 id="about-title">{t('About me', 'Over mij')}</h2>
      <div>
        <p>{t(
          'As a full-stack developer, I use C# and .NET on the server and Angular and TypeScript in the browser. My DevOps work focuses on deploying and running those apps on Kubernetes.',
          'Als fullstackontwikkelaar werk ik met C# en .NET op de server en Angular en TypeScript in de browser. Als DevOps-engineer zorg ik dat die apps op Kubernetes draaien.',
        )}</p>
        <p>{t(
          'I like following a feature all the way into production. How do we deploy it? How will we know if it breaks? As a team lead, I work through those questions with other developers in design discussions and code reviews.',
          'Ik volg een nieuwe functie graag van het eerste ontwerp tot in productie. Hoe rollen we ze uit? Hoe merken we dat er iets misloopt? Als teamlead bespreek ik dat met de andere ontwikkelaars tijdens het ontwerp en de codereviews.',
        )}</p>
        <p>{t(
          'My family still measures my technical ability by whether I can get the printer working. Results vary.',
          'Thuis hangt mijn reputatie als IT’er nog altijd af van de vraag of ik de printer aan de praat krijg. Met wisselend succes.',
        )}</p>
        {language === 'nl' && (
          <p>
            In Kortemark en wijde omstreken help ik ook met{' '}
            <a className="text-link" href={computerHelpPath}>computers, hardware en websites</a>.
          </p>
        )}
      </div>
    </section>
  );
};

export default About;
