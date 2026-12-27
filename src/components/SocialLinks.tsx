import { Github, Linkedin } from 'lucide-react';

const SocialLinks = () => (
  <div className="social-links">
    <a href="https://github.com/ThomasPeire" aria-label="GitHub" data-umami-event="GitHub">
      <Github size={23} aria-hidden="true" />
    </a>
    <a href="https://www.linkedin.com/in/thomaspeire/" aria-label="LinkedIn" data-umami-event="LinkedIn">
      <Linkedin size={23} aria-hidden="true" />
    </a>
  </div>
);

export default SocialLinks;
