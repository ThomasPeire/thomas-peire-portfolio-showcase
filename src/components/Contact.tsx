import { ArrowUp, ArrowUpRight } from 'lucide-react';
import SocialLinks from './SocialLinks';

const Contact = () => (
  <footer id="contact">
    <div className="contact-content">
      <h2>Let’s talk<span className="period">.</span></h2>
      <div className="contact-links">
        <a href="mailto:thomas.peire@outlook.com">
          thomas.peire@outlook.com <ArrowUpRight aria-hidden="true" />
        </a>
        <SocialLinks />
      </div>
    </div>
    <div className="colophon">
      <span>© {new Date().getFullYear()} Thomas Peire</span>
      <nav aria-label="Privacy policies">
        <a href="/privacy/">Website privacy</a>
        <a href="/paws-and-pines/privacy/">Paws &amp; Pines privacy</a>
        <a href="/notebook-runner/privacy/">Notebook Runner privacy</a>
      </nav>
      <a href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
    </div>
  </footer>
);

export default Contact;
