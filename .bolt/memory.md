# Project memory

## Product intent & audience

- Web con animación de intro (GIF de una gota recorriendo un trayecto) que da paso al contenido principal de la página.
- Audiencia presumiblemente relacionada con marca de agua/gota (posible temática de agua/naturaleza).

## Brand personality & voice

- Interacción cuidada y fluida: transiciones suaves, sin cortes bruscos ni pantallas en blanco.

## Visual design & UX direction

- Intro con GIF animado (gota) sobre cortina/opacidad; el contenido de la web aparece debajo mediante fundido cruzado.
- El fundido de la intro comienza 2 segundos antes del final de la animación, con duración ~2s, de modo que el contenido ya es visible cuando la gota completa su recorrido.
- Protecciones UX: bloqueo de scroll durante la intro; límite de seguridad por si el GIF tarda en cargar; si la animación dura < 2s, el fundido arranca inmediatamente para evitar transición brusca.
- GIF de reserva alojado en Firebase.

## Decisions, constraints & rationale

- Patrón de transición: fundido cruzado (crossfade) en vez de "animación completa → luego fundido", para que la entrada al contenido sea continua.
- Se mide la duración real de la animación y se restan 2s para calcular el momento de arranque del fundido.
- Stack: Vite + React, Tailwind CSS, Lucide React (según `.bolt/prompt`). No instalar paquetes adicionales salvo necesidad justificada.

## Open questions & assumptions

- Se asume que la duración de la animación del GIF puede medirse de forma fiable en runtime.
- Pendiente confirmar duración total real del GIF de la gota para validar que el margen de 2s se comporta como se espera.
- Fuente concreta del GIF principal no confirmada (¿también Firebase o local?).