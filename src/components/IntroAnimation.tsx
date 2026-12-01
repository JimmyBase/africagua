import { useCallback, useEffect, useRef, useState } from 'react';

// La animación de la gota es el GIF original convertido a vídeo:
// mismo aspecto, pero ~1 MB en lugar de 28 MB, así arranca al instante.
const VIDEO_WEBM = '/africagua-intro.webm';
const VIDEO_MP4 = '/africagua-intro.mp4';
const POSTER = '/africagua-intro-poster.jpg';

const DISSOLVE_MS = 1400; // duración del difuminado final
const EARLY_S = 1; // el difuminado empieza este tiempo antes de que acabe el vídeo (cola de agua en calma)
const STILL_MS = 1800; // si el vídeo no puede reproducirse, tiempo con la imagen fija
const MAX_WAIT_MS = 9000; // red de seguridad: la web nunca queda tapada

const styles = `
.intro-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  overflow: hidden;
  cursor: pointer;
  /* Mismos tonos que el borde superior e inferior de la animación */
  background: linear-gradient(to bottom, #a9cee0 0%, #a9cee0 50%, #486f8a 50%, #486f8a 100%);
  opacity: 1;
  filter: blur(0);
  transform: scale(1);
  transition:
    opacity ${DISSOLVE_MS}ms cubic-bezier(0.4, 0, 0.2, 1),
    filter ${DISSOLVE_MS}ms cubic-bezier(0.4, 0, 0.2, 1),
    transform ${DISSOLVE_MS}ms cubic-bezier(0.4, 0, 0.2, 1);
  will-change: opacity, filter, transform;
}
.intro-overlay.intro-dissolve {
  opacity: 0;
  filter: blur(28px);
  transform: scale(1.08);
  pointer-events: none;
}
.intro-media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: left center; /* el logo está a la izquierda: nunca se recorta */
  display: block;
}
/* Pantallas verticales o casi cuadradas: se ve la animación entera, sin recortar el logo */
@media (max-aspect-ratio: 3/2) {
  .intro-media { object-fit: contain; }
}
@media (prefers-reduced-motion: reduce) {
  .intro-overlay { transition: opacity 400ms linear; }
  .intro-overlay.intro-dissolve { filter: none; transform: none; }
}
`;

export default function IntroAnimation() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [dissolving, setDissolving] = useState(false);
  const [visible, setVisible] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const finish = useCallback(() => setDissolving(true), []);
  const earlyTimer = useRef<number>();

  // Empieza a difuminar EARLY_S antes del final; el vídeo sigue en marcha mientras se desvanece
  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video || earlyTimer.current !== undefined || !isFinite(video.duration)) return;
    const untilDissolve = video.duration - EARLY_S - video.currentTime;
    if (untilDissolve <= 0.5) {
      earlyTimer.current = window.setTimeout(finish, Math.max(0, untilDissolve * 1000));
    }
  }, [finish]);

  // Bloquea el scroll mientras dura la intro y arranca el vídeo
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const safety = window.setTimeout(finish, MAX_WAIT_MS);

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') {
        // Reproducción automática bloqueada (p. ej. modo ahorro de batería)
        attempt.catch(() => setVideoFailed(true));
      }
    }

    return () => {
      window.clearTimeout(safety);
      window.clearTimeout(earlyTimer.current);
      earlyTimer.current = undefined;
      document.body.style.overflow = previousOverflow;
    };
  }, [finish]);

  // Sin vídeo: se muestra la imagen fija un momento y se difumina igualmente
  useEffect(() => {
    if (!videoFailed) return;
    const timeout = window.setTimeout(finish, STILL_MS);
    return () => window.clearTimeout(timeout);
  }, [videoFailed, finish]);

  // Al empezar el difuminado ya se puede usar la web; al terminar se retira la capa
  useEffect(() => {
    if (!dissolving) return;
    document.body.style.overflow = '';
    const timeout = window.setTimeout(() => setVisible(false), DISSOLVE_MS + 50);
    return () => window.clearTimeout(timeout);
  }, [dissolving]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`intro-overlay${dissolving ? ' intro-dissolve' : ''}`}
      onClick={finish}
    >
      <style>{styles}</style>
      {videoFailed ? (
        <img className="intro-media" src={POSTER} alt="" draggable={false} />
      ) : (
        <video
          ref={videoRef}
          className="intro-media"
          poster={POSTER}
          autoPlay
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onTimeUpdate={handleTimeUpdate}
          onEnded={finish}
          onError={() => setVideoFailed(true)}
        >
          <source src={VIDEO_WEBM} type="video/webm" />
          {/* si ningún formato carga, el error llega en la última fuente */}
          <source src={VIDEO_MP4} type="video/mp4" onError={() => setVideoFailed(true)} />
        </video>
      )}
    </div>
  );
}
