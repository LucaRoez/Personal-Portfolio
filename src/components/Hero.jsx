import { useEffect, useState } from "react";
import { ArrowUpRight } from "react-bootstrap-icons";
import heroPhoto from "../assets/hero-photo.png";
import options from "../data/texto-banner.json";
import "../css/Hero.css";

export const Hero = () => {
  const [optionIndex, setOptionIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    if (options.length === 0) return undefined;

    const currentOption = options[optionIndex % options.length];
    const typingSpeed = deleting ? 40 : 80;
    const delay = !deleting && text === currentOption
      ? 2300
      : deleting && text === ""
        ? 300
        : typingSpeed;

    const timeout = setTimeout(() => {
      if (!deleting && text === currentOption) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setOptionIndex((index) => (index + 1) % options.length);
      } else {
        setText(currentOption.substring(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, deleting, optionIndex]);

  return (
    <section id="home" className="hero" aria-label="Presentación" data-reveal>
      <div className="hero__layout">
        <img className="hero__portrait" src={heroPhoto} alt="Retrato de Luca Rodríguez" />

        <div className="hero__copy">
          <h2 className="hero__headline">
            <span className="hero__lead">Hacé crecer tu negocio con</span>
            <span className="visually-hidden"> soluciones digitales</span>
            <span className="hero__typed-line" aria-hidden="true">
              <span className="hero__typed-text">{text}</span>
              <span className="hero__cursor" aria-hidden="true">_</span>
            </span>
          </h2>
          <div className="hero__actions">
            <a className="hero__cta" href="#contacto">
              <span className="hero__cta-label">Solicitar presupuesto</span>
              <ArrowUpRight className="hero__cta-icon" size={22} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
