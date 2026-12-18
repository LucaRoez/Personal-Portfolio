import {
  ArrowUpRight,
  BriefcaseFill,
  EnvelopeAtFill,
  Github,
  HouseDoorFill,
  Whatsapp,
  WindowStack
} from "react-bootstrap-icons";
import contactData from "../data/contact-data.json";
import { getWhatsAppLink } from "../utils/whatsapp.js";
import "../css/Footer.css";

const navigationLinks = [
  { label: "Inicio", href: "#home", Icon: HouseDoorFill },
  { label: "Servicios", href: "#servicios", Icon: BriefcaseFill },
  { label: "Proyectos", href: "#productos", Icon: WindowStack },
  { label: "Contacto", href: "#contacto", Icon: EnvelopeAtFill }
];

export const Footer = () => {
  const whatsappUrl = getWhatsAppLink();

  return (
    <section id="footer" className="site-footer" aria-label="Información de contacto y navegación" data-reveal>
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <a className="site-footer__name" href="#home">Luca Rodríguez</a>
          <p className="site-footer__specialty">Desarrollo web · Software · Soluciones digitales</p>
          <p className="site-footer__summary">
            Soluciones digitales para empresas, profesionales y comercios.
          </p>
        </div>

        <nav className="site-footer__navigation" aria-label="Navegación del pie de página">
          <h2 className="site-footer__heading">Explorar</h2>
          {navigationLinks.map(({ label, href, Icon }) => (
            <a className="site-footer__link" href={href} key={label}>
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <div className="site-footer__contact">
          <h2 className="site-footer__heading">Hablemos de tu proyecto</h2>
          <a className="site-footer__link" href={`mailto:${contactData.email}`}>
            <EnvelopeAtFill aria-hidden="true" />
            <span>{contactData.email}</span>
          </a>
          <a
            className="site-footer__link"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Whatsapp aria-hidden="true" />
            <span>Escribime por WhatsApp</span>
            <ArrowUpRight className="site-footer__external-icon" aria-hidden="true" />
          </a>
          <a
            className="site-footer__link"
            href={contactData.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="site-footer__external-icon" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="site-footer__bottom">
        <small>© {new Date().getFullYear()} Luca Rodríguez · Desarrollo web y software</small>
        <a className="site-footer__back-to-top" href="#home">Volver al inicio ↑</a>
      </div>
    </section>
  );
};

export default Footer;
