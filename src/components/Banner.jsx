import { useEffect, useRef, useState } from "react";
import { PauseFill, PlayFill } from "react-bootstrap-icons";
import services from "../data/services-banner.json";
import featuredVideo from "../assets/videos/featured-services.mp4";
import featuredPoster from "../assets/videos/featured-services-poster.jpg";
import "../css/Banner.css";

export const Banner = () => {
  const videoRef = useRef(null);
  const pausedByUser = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [transcriptOpen, setTranscriptOpen] = useState(() =>
    window.matchMedia("(max-width: 767px)").matches
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) videoRef.current?.pause();
    };
    preference.addEventListener("change", handleChange);
    return () => preference.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    if (reducedMotion) video.pause();

    if (!("IntersectionObserver" in window)) {
      if (!reducedMotion && !pausedByUser.current) video.play().catch(() => {});
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reducedMotion && !pausedByUser.current) {
        video.play().catch(() => {});
      } else if (!entry.isIntersecting) {
        video.pause();
      }
    }, { threshold: 0.35 });

    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      pausedByUser.current = false;
      video.play().catch(() => {});
    } else {
      pausedByUser.current = true;
      video.pause();
    }
  };

  return (
    <section className="featured-services" aria-labelledby="featured-services-title" data-reveal>
      <h2 id="featured-services-title" className="visually-hidden">Servicios destacados</h2>
      <button
        type="button"
        className="featured-services__player"
        onClick={togglePlayback}
        onContextMenu={(event) => event.preventDefault()}
        aria-label={isPlaying ? "Pausar video de servicios" : "Reproducir video de servicios"}
      >
        <video
          ref={videoRef}
          className="featured-services__video"
          src={featuredVideo}
          poster={featuredPoster}
          muted
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          draggable={false}
          preload="metadata"
          aria-hidden="true"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
        <span className={`featured-services__playback${isPlaying ? "" : " is-paused"}`} aria-hidden="true">
          {isPlaying ? <PauseFill size={20} /> : <PlayFill size={20} />}
          {isPlaying ? "Pausar" : "Reproducir"}
        </span>
      </button>
      <details
        className="featured-services__transcript"
        open={transcriptOpen}
        onToggle={(event) => setTranscriptOpen(event.currentTarget.open)}
      >
        <summary>Ver el contenido del video</summary>
        <div className="featured-services__transcript-grid">
          {services.map((service) => (
            <article key={service.id}>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
              <a href="#contacto">{service.btn}</a>
            </article>
          ))}
        </div>
        <p className="featured-services__closing-text">Hablemos de tu negocio. Diseñemos una solución digital para lo que necesitás.</p>
      </details>
    </section>
  );
};

export default Banner;
