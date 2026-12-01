// Interface language. The app is written in Spanish; with English selected (Ajustes → General →
// Idioma, or "automatic" on a computer that is not set to Spanish) the texts of PC Tube's own
// interface (settings panel, download queue, toasts, tooltips...) are swapped for the English ones
// below as they appear. YouTube's own page is not touched: it already comes in your language.
// The download manager window uses this same file (its page includes it).
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis;
  if (root.__pctubeI18n) return;

  // Spanish -> English. Keys are the whole text, trimmed.
  var EN = {
    // --- settings panel: sections
    'Bloqueo de anuncios': 'Ad blocking', 'SponsorBlock': 'SponsorBlock', 'DeArrow': 'DeArrow', 'Descargas': 'Downloads',
    'Opciones de descarga': 'Download options', 'Reproducción': 'Playback', 'Atajos': 'Shortcuts', 'General': 'General',
    'Varios': 'Misc', 'Apariencia': 'Appearance', 'Interfaz': 'Interface', 'Diagnóstico': 'Diagnostics', 'Acerca de': 'About',
    'PC Tube · Ajustes': 'PC Tube · Settings', 'Ajustes de PC Tube': 'PC Tube settings', 'Ajustes de PC Tube (Ctrl+,)': 'PC Tube settings (Ctrl+,)',
    'Abrir los ajustes': 'Open the settings', 'Cerrar': 'Close', 'Cancelar': 'Cancel',
    // --- ad blocking, SponsorBlock, DeArrow
    'Bloquear anuncios': 'Block ads', 'Elimina los anuncios de vídeo y los de los feeds. Afecta a los siguientes vídeos que cargues.': 'Removes video ads and the ads in feeds. Applies to the videos you load next.',
    'Evitar «¿Sigues ahí?»': 'Avoid “Are you still watching?”', 'Impide que YouTube pause la reproducción por inactividad.': 'Stops YouTube from pausing playback because of inactivity.',
    'Activar SponsorBlock': 'Turn on SponsorBlock', 'Usa los segmentos de la comunidad (sponsor.ajay.app).': 'Uses the community’s segments (sponsor.ajay.app).',
    'Avisos al saltar': 'Skip notices', 'Muestra un mensaje breve cuando se salta un segmento.': 'Shows a short message when a segment is skipped.',
    'Qué hacer con cada categoría': 'What to do with each category', 'Saltar automáticamente': 'Skip automatically', 'Mostrar botón para saltar': 'Show a skip button',
    'Solo marcar en la barra': 'Only mark on the bar', 'Mostrar botón para ir': 'Show a go-to button', 'Desactivado': 'Off',
    'Patrocinio': 'Sponsor', 'Autopromoción': 'Self-promotion', 'Recordatorio de interacción': 'Interaction reminder', 'Intro / animación inicial': 'Intro / opening animation',
    'Outro / créditos': 'Outro / credits', 'Resumen / avance': 'Recap / preview', 'Relleno / tangentes': 'Filler / tangents', 'Parte sin música': 'Non-music section', 'Momento destacado': 'Highlight',
    'Ir al momento destacado': 'Go to the highlight', 'Saltar': 'Skip',
    'Títulos de la comunidad': 'Community titles', 'Reemplaza títulos clickbait por los propuestos en DeArrow.': 'Replaces clickbait titles with the ones proposed on DeArrow.',
    'Corregir títulos en MAYÚSCULAS': 'Fix ALL-CAPS titles', 'En los vídeos sin título de la comunidad, convierte «TÍTULOS GRITADOS» a mayúscula inicial. Requiere activar los títulos de la comunidad.': 'On videos without a community title, turns “SHOUTED TITLES” into normal capitalization. Needs community titles turned on.',
    'Miniaturas de la comunidad': 'Community thumbnails', 'Reemplaza las miniaturas por un fotograma del vídeo elegido en DeArrow. Solo hay datos para una parte de los vídeos.': 'Replaces thumbnails with a frame picked on DeArrow. Only some videos have data.',
    // --- downloads section
    'Gestor de descargas': 'Download manager', 'Abrir el gestor': 'Open the manager', 'En curso': 'In progress',
    'Las descargas las hace «PC Tube Descargas», un programa aparte: sigue descargando aunque cierres PC Tube. Ahí están la cola, lo ya descargado, el límite de velocidad, el horario, la carpeta, los nombres de archivo, los subtítulos y las herramientas (yt-dlp y ffmpeg).': 'Downloads are made by “PC Tube Downloads”, a separate program: it keeps downloading even if you close PC Tube. The queue, what you already downloaded, the speed limit, the schedule, the folder, file names, subtitles and the tools (yt-dlp and ffmpeg) are there.',
    'No hay descargas en curso. Usa el botón del reproductor o Alt + D.': 'No downloads in progress. Use the player button or Alt + D.', 'Obteniendo información…': 'Getting information…',
    'Mostrar la cola de descargas': 'Show the download queue', 'Un panel plegable abajo a la derecha con lo que se está descargando y lo que espera, con pausar, reanudar y cancelar. Solo aparece mientras hay descargas.': 'A foldable panel at the bottom right with what is downloading and what is waiting, with pause, resume and cancel. It only shows while there are downloads.',
    'Botón de descarga': 'Download button', 'Añade un botón al reproductor (y el atajo Alt + D) para descargar el vídeo que estás viendo.': 'Adds a button to the player (and the Alt + D shortcut) to download the video you are watching.',
    'Elegir formato y calidad antes de descargar': 'Choose format and quality before downloading', 'Muestra un diálogo con las resoluciones y formatos reales del vídeo. Si lo desactivas, se usan directamente las opciones de abajo.': 'Shows a dialog with the video’s real resolutions and formats. If you turn it off, the options below are used directly.',
    'Valores por defecto (también se actualizan al elegir en el diálogo)': 'Defaults (also updated when you choose in the dialog)', 'Qué descargar': 'What to download', 'Vídeo': 'Video', 'Solo audio': 'Audio only',
    'Calidad máxima de vídeo': 'Maximum video quality', 'Con ffmpeg se une el mejor vídeo y audio; sin él se descarga un solo archivo de calidad media. Instálalo en el gestor de descargas (pestaña Herramientas).': 'With ffmpeg the best video and audio are merged; without it a single medium-quality file is downloaded. Install it in the download manager (Tools tab).',
    'La mejor disponible': 'Best available', 'Formato de vídeo': 'Video format', 'Requiere ffmpeg.': 'Needs ffmpeg.', 'Formato de audio': 'Audio format', 'Requiere ffmpeg (sin él se guarda M4A).': 'Needs ffmpeg (without it M4A is saved).',
    'Calidad del MP3': 'MP3 quality', 'Al guardar el archivo (requieren ffmpeg)': 'When saving the file (need ffmpeg)', 'Incluir título, canal y carátula': 'Include title, channel and cover art',
    'Escribe los datos del vídeo dentro del archivo para que los reproductores los muestren. La carátula solo en MP4, MKV, MP3 y M4A.': 'Writes the video’s data inside the file so players show it. Cover art only in MP4, MKV, MP3 and M4A.',
    'Quitar patrocinios del archivo': 'Remove sponsors from the file', 'Corta del archivo las categorías de SponsorBlock que tengas en «Saltar automáticamente» (Ajustes → SponsorBlock). La duración final será menor.': 'Cuts from the file the SponsorBlock categories you have on “Skip automatically” (Settings → SponsorBlock). The final length will be shorter.',
    'En el gestor de descargas': 'In the download manager', 'Descargas simultáneas, límite de velocidad, horario, carpeta, nombres de archivo, subtítulos y herramientas.': 'Simultaneous downloads, speed limit, schedule, folder, file names, subtitles and tools.',
    'Carpeta de descargas': 'Downloads folder', 'La que tengas elegida en el gestor (por defecto Descargas\\PC Tube)': 'The one chosen in the manager (default Downloads\\PC Tube)', 'Abrir carpeta': 'Open folder', 'Abrir el gestor de descargas': 'Open the download manager',
    // --- download dialog and toasts
    'Descargar vídeo': 'Download video', 'Resolución': 'Resolution', 'Descargar': 'Download', 'MP4 (el más compatible)': 'MP4 (most compatible)', 'MKV (cualquier códec)': 'MKV (any codec)', 'WebM (VP9 + Opus)': 'WebM (VP9 + Opus)',
    'M4A (AAC)': 'M4A (AAC)', 'FLAC (sin pérdida)': 'FLAC (lossless)', 'WAV (sin comprimir)': 'WAV (uncompressed)', '320 kbps (máxima)': '320 kbps (maximum)',
    'No se encontraron formatos de vídeo para descargar.': 'No video formats were found to download.',
    'Sin ffmpeg solo hay calidades que ya traen el audio incluido (como máximo 360p). Instálalo en el gestor de descargas (pestaña Herramientas) para ver todas las resoluciones, elegir formato y convertir a MP3.': 'Without ffmpeg only qualities that already include audio are available (360p at most). Install it in the download manager (Tools tab) to see every resolution, choose a format and convert to MP3.',
    'Sin ffmpeg el audio se guarda tal cual lo ofrece YouTube (M4A). Instala ffmpeg en el gestor de descargas (pestaña Herramientas) para MP3, Opus, FLAC o WAV.': 'Without ffmpeg the audio is saved as YouTube offers it (M4A). Install ffmpeg in the download manager (Tools tab) for MP3, Opus, FLAC or WAV.',
    'Descargar toda la lista de reproducción (cada vídeo con este formato, en una carpeta propia)': 'Download the whole playlist (each video in this format, in its own folder)', 'Preguntar siempre antes de descargar': 'Always ask before downloading',
    'Consultando los formatos disponibles…': 'Checking the available formats…', 'Añadida a la cola de descargas': 'Added to the download queue', 'Preparando descarga…': 'Preparing download…', 'Abre un vídeo para descargarlo': 'Open a video to download it',
    'Descargando vídeo': 'Downloading video', 'Descargando audio': 'Downloading audio', 'Uniendo vídeo y audio': 'Merging video and audio', 'Convirtiendo audio': 'Converting audio', 'Descarga completa': 'Download complete', 'Descarga cancelada': 'Download cancelled',
    'Descargar el vídeo (o la lista)': 'Download the video (or the list)', 'Descargar vídeo (Alt+D)': 'Download video (Alt+D)', '⬇ Descargar lista': '⬇ Download list', 'Descargar la lista de reproducción (Alt+D)': 'Download the playlist (Alt+D)',
    // --- download queue panel
    'Reanudar todo': 'Resume all', 'Pausar todo': 'Pause all', 'Pausar': 'Pause', 'Reanudar': 'Resume', 'En pausa': 'Paused', 'Quitar de la cola': 'Remove from the queue', 'Plegar': 'Fold', 'Mejor calidad': 'Best quality',
    // --- appearance
    'Modo claro u oscuro': 'Light or dark mode', 'También con el botón del sol o la luna de la barra superior. «Automático» deja el que tenga YouTube.': 'Also with the sun or moon button in the top bar. “Automatic” keeps whatever YouTube has.', 'Automático (el de YouTube)': 'Automatic (YouTube’s)', 'Oscuro': 'Dark', 'Claro': 'Light',
    'Tema (modo oscuro)': 'Theme (dark mode)', 'Tema (modo claro)': 'Theme (light mode)', 'Cambia los colores de fondo de toda la página. Cada modo, claro y oscuro, recuerda su propio tema.': 'Changes the background colors of the whole page. Each mode, light and dark, remembers its own theme.',
    'YouTube': 'YouTube', 'Negro total': 'Pure black', 'Grafito': 'Graphite', 'Medianoche': 'Midnight', 'Océano': 'Ocean', 'Bosque': 'Forest', 'Violeta': 'Violet', 'Vino': 'Wine', 'Papel': 'Paper', 'Cielo': 'Sky', 'Menta': 'Mint', 'Rosa': 'Pink', 'Lila': 'Lilac', 'Arena': 'Sand', 'Propio': 'Custom',
    'Cristal · Aurora': 'Glass · Aurora', 'Cristal · Atardecer': 'Glass · Sunset', 'Cristal · Océano': 'Glass · Ocean', 'Cristal · Neón': 'Glass · Neon', 'Cristal · Humo': 'Glass · Smoke', 'Cristal · Escarcha': 'Glass · Frost', 'Cristal · Durazno': 'Glass · Peach', 'Cristal · Menta': 'Glass · Mint', 'Cristal · Lavanda': 'Glass · Lavender', 'Cristal · Propio': 'Glass · Custom',
    'Fondo': 'Background', 'Tarjetas y menús': 'Cards and menus', 'Color 1': 'Color 1', 'Color 2': 'Color 2', 'Cristal': 'Glass', 'Desenfoque': 'Blur', 'Cuánto se difumina el fondo detrás de la barra superior, el menú lateral, los menús y los cuadros. 0 = sin desenfoque (más rápido).': 'How much the background is blurred behind the top bar, the side menu, menus and boxes. 0 = no blur (faster).',
    'Opacidad del cristal': 'Glass opacity', 'Cuánto se ve el color de los paneles. Menos = más transparente y se ve más el fondo.': 'How much of the panels’ color shows. Less = more transparent, more of the background shows.', 'Borde de luz': 'Light edge', 'Un filo fino y claro alrededor de menús, comentarios y descripción, como el canto de un cristal.': 'A thin, light edge around menus, comments and description, like the edge of a pane of glass.',
    'Imagen de fondo (opcional)': 'Background image (optional)', 'La dirección https de una imagen para usarla de fondo en lugar de los degradados del tema. Déjalo vacío para usar el del tema.': 'The https address of an image to use as the background instead of the theme’s gradients. Leave it empty to use the theme’s.', 'Debe ser una dirección que empiece por https://': 'It must be an address starting with https://',
    'Color de acento': 'Accent color', 'Barra de progreso del vídeo, enlaces y botones destacados.': 'Video progress bar, links and highlighted buttons.', 'El de YouTube': 'YouTube’s', 'Otro color': 'Another color',
    'Tamaño y forma': 'Size and shape', 'Tamaño de la página': 'Page size', 'Agranda o reduce todo, como el zoom del navegador (100 % es el normal).': 'Enlarges or shrinks everything, like browser zoom (100 % is normal).', 'Esquinas de las miniaturas': 'Thumbnail corners', 'Redondeadas (como YouTube)': 'Rounded (like YouTube)', 'Cuadradas': 'Square',
    'Miniaturas por fila en Inicio': 'Thumbnails per row on Home', 'Más por fila = miniaturas más pequeñas. «Automático» deja que YouTube decida según el ancho de la ventana.': 'More per row = smaller thumbnails. “Automatic” lets YouTube decide by window width.', 'Automático': 'Automatic',
    'Mostrar u ocultar': 'Show or hide', 'Modo concentración (Alt + F)': 'Focus mode (Alt + F)', 'Esconde de golpe lo que distrae: las recomendaciones del Inicio, los vídeos sugeridos, los comentarios, los Shorts, la barra de categorías y las tarjetas al final del vídeo. Quedan la búsqueda y el vídeo.': 'Hides distractions at once: Home recommendations, suggested videos, comments, Shorts, the category bar and end-of-video cards. Search and the video stay.',
    'Modo concentración': 'Focus mode', 'Modo concentración activado': 'Focus mode on', 'Modo concentración desactivado': 'Focus mode off', 'Modo concentración: busca lo que quieres ver': 'Focus mode: search for what you want to watch',
    'Barra de categorías': 'Category bar', 'Quita la fila de «Todos, Música, Juegos…» de arriba.': 'Removes the “All, Music, Gaming…” row at the top.', 'Vídeos sugeridos junto al vídeo': 'Suggested videos next to the video', 'Quita la columna de recomendaciones al ver un vídeo.': 'Removes the recommendations column when watching a video.',
    'Comentarios': 'Comments', 'Quita los comentarios bajo el vídeo.': 'Removes the comments under the video.', 'Chat en directo': 'Live chat', 'Quita el chat de las transmisiones en directo.': 'Removes the chat from live streams.', 'Publicidad de YouTube Premium': 'YouTube Premium promotions', 'Quita los botones y avisos para contratar Premium.': 'Removes the buttons and notices to subscribe to Premium.',
    'Restablecer apariencia': 'Reset appearance', 'Vuelve todo lo de esta sección a como lo deja YouTube.': 'Puts everything in this section back the way YouTube has it.', 'Restablecer': 'Reset', 'Avanzado': 'Advanced', 'CSS propio': 'Custom CSS',
    'Solo si sabes CSS. Se aplica al instante sobre todo lo anterior. Si algo se rompe, vacía el cuadro o pulsa «Restablecer apariencia». Ejemplo: ytd-masthead { background: #101820 !important; }': 'Only if you know CSS. It applies instantly on top of everything above. If something breaks, empty the box or press “Reset appearance”. Example: ytd-masthead { background: #101820 !important; }',
    'Editor de CSS': 'CSS editor', 'Para quien quiera escribir sus propios estilos.': 'For those who want to write their own styles.', 'Mostrar editor': 'Show editor', 'Cambiar a modo claro': 'Switch to light mode', 'Cambiar a modo oscuro': 'Switch to dark mode',
    // --- diagnostics
    'Versión': 'Version', 'Carpeta de datos': 'Data folder', 'Desde que abriste esta página': 'Since you opened this page', 'Comprobar las protecciones': 'Check the protections', 'Prueba que cada defensa está puesta. No usa la red.': 'Tests that every defense is in place. It does not use the network.', 'Probar el bloqueo': 'Test the blocker',
    'El bloqueo está activado': 'Blocking is on', 'Quita los anuncios de las respuestas (JSON.parse)': 'Removes ads from responses (JSON.parse)', 'Quita los anuncios de las listas': 'Removes ads from lists', 'Se hace pasar por las funciones nativas': 'Passes as the native functions', 'Limpia las respuestas en bruto (fetch / XHR)': 'Cleans raw responses (fetch / XHR)', 'Protege los iframes ocultos': 'Protects hidden iframes', 'Quita el aviso de YouTube si aparece': 'Removes YouTube’s notice if it shows up',
    'Correcto': 'OK', 'Falló': 'Failed', 'No está abierto': 'Not open', 'Se abre solo al descargar. Su pestaña Herramientas tiene un informe más completo (yt-dlp, ffmpeg y registro).': 'It opens by itself when you download. Its Tools tab has a fuller report (yt-dlp, ffmpeg and log).', 'Informe para pedir ayuda': 'Report to ask for help', 'Copiar informe': 'Copy report', 'Informe copiado': 'Report copied', 'No se pudo copiar': 'Could not copy', 'Reuniendo datos…': 'Gathering data…',
    // --- shortcuts
    'Pulsa la combinación…': 'Press the combination…', 'Sin asignar': 'Unassigned', 'Dentro de PC Tube': 'Inside PC Tube', 'Restablecer atajos': 'Reset shortcuts', 'Vuelve a las combinaciones originales de PC Tube.': 'Goes back to PC Tube’s original combinations.', 'Globales (desde cualquier aplicación)': 'Global (from any application)', 'Atajos globales': 'Global shortcuts',
    'Controlan la reproducción aunque PC Tube esté en la bandeja o en segundo plano. Deben llevar Ctrl, Alt o Win.': 'Control playback even if PC Tube is in the tray or in the background. They must include Ctrl, Alt or Win.', 'Reproducir / pausar': 'Play / pause', 'Siguiente': 'Next', 'Anterior': 'Previous',
    'Usa una combinación con Ctrl o Alt (o una tecla F), para no quitarle esa tecla al teclado.': 'Use a combination with Ctrl or Alt (or an F key), so a plain key is not taken from the keyboard.',
    'Descargar el vídeo': 'Download the video', 'Mini-reproductor (Alt+M)': 'Mini-player (Alt+M)', 'Mini-reproductor': 'Mini-player', 'Volver a la ventana completa (Alt+M)': 'Back to the full window (Alt+M)', 'Abre un vídeo para usar el mini-reproductor': 'Open a video to use the mini-player', 'Velocidad más rápida': 'Faster speed', 'Velocidad más lenta': 'Slower speed', 'Repetir el vídeo': 'Loop the video', 'Repetir un tramo (inicio, final, quitar)': 'Loop a section (start, end, clear)',
    'Capítulos y marcadores (panel)': 'Chapters and bookmarks (panel)', 'Capítulo siguiente': 'Next chapter', 'Capítulo anterior': 'Previous chapter', 'Añadir un marcador aquí': 'Add a bookmark here', 'Capítulos y marcadores': 'Chapters and bookmarks', 'Capítulos': 'Chapters',
    // --- playback, captions
    'Calidad de vídeo preferida': 'Preferred video quality', 'Al empezar un vídeo se pide esta resolución (o la más cercana por debajo que tenga). «Automática» deja que YouTube decida según tu conexión.': 'When a video starts this resolution is requested (or the closest one below it). “Automatic” lets YouTube decide based on your connection.', 'Automática': 'Automatic',
    'Códec de vídeo': 'Video codec', 'Afecta al consumo de CPU y a los vídeos que se cargan a partir de ahora. AV1 gasta más si tu equipo no lo acelera por hardware.': 'Affects CPU use and the videos loaded from now on. AV1 uses more if your computer does not accelerate it in hardware.', 'Cualquiera (lo que elija YouTube)': 'Any (whatever YouTube picks)', 'Evitar AV1 (recomendado)': 'Avoid AV1 (recommended)', 'Solo H.264 (máximo 1080p)': 'H.264 only (1080p at most)',
    'Recordar la velocidad': 'Remember the speed', 'Mantiene la velocidad de reproducción en los siguientes vídeos. La velocidad llega hasta ×4 y los atajos (más rápido, más lento, repetir vídeo o tramo) se ven y se cambian en la sección Atajos.': 'Keeps the playback speed on the following videos. Speed goes up to ×4 and the shortcuts (faster, slower, loop video or section) can be seen and changed in the Shortcuts section.',
    'Subtítulos': 'Subtitles', 'Subtítulos al empezar un vídeo': 'Subtitles when a video starts', 'Usa los subtítulos del propio vídeo, igual que si los eligieras en el menú del reproductor.': 'Uses the video’s own subtitles, as if you picked them from the player menu.', 'Como YouTube (sin cambios)': 'Like YouTube (no changes)', 'Activar en mi idioma': 'Turn on in my language', 'Siempre desactivados': 'Always off', 'Mi idioma de subtítulos': 'My subtitle language',
    'Aceptar subtítulos automáticos': 'Accept automatic subtitles', 'Si el vídeo no tiene subtítulos hechos por su autor en ese idioma, usa los generados automáticamente.': 'If the video has no author-made subtitles in that language, uses the automatically generated ones.', 'Traducir si no hay en mi idioma': 'Translate if there are none in my language', 'Si no hay subtítulos en tu idioma (ni automáticos), traduce los primeros disponibles con la traducción de YouTube.': 'If there are no subtitles in your language (not even automatic), translates the first available ones with YouTube’s translation.',
    'Español': 'Spanish', 'Inglés': 'English', 'Portugués': 'Portuguese', 'Francés': 'French', 'Alemán': 'German', 'Japonés': 'Japanese', 'Chino (simplificado)': 'Chinese (simplified)', 'Árabe': 'Arabic', 'Neerlandés': 'Dutch', 'Coreano': 'Korean', 'Italiano': 'Italian', 'Ruso': 'Russian', 'Turco': 'Turkish', 'Polaco': 'Polish', 'Hindi': 'Hindi',
    'Volumen máximo': 'Maximum volume', 'Por encima del 100 % amplifica el audio de vídeos con poco volumen, con un limitador para evitar distorsión. Se multiplica por el volumen de YouTube.': 'Above 100 % it amplifies the audio of quiet videos, with a limiter to avoid distortion. It is multiplied by YouTube’s volume.',
    // --- general
    'Al pulsar cerrar (✕)': 'When you press close (✕)', 'Si se oculta en la bandeja, la música sigue sonando y puedes controlarla con clic derecho en el icono junto al reloj (reproducir/pausar, siguiente y cerrar).': 'If it hides in the tray, the music keeps playing and you can control it with a right click on the icon by the clock (play/pause, next and close).', 'Ocultar en la bandeja del sistema': 'Hide in the system tray', 'Cerrar la aplicación': 'Quit the app',
    'Iniciar con Windows': 'Start with Windows', 'Abre PC Tube al iniciar sesión, directamente en la bandeja y sin ventana. Registra el .exe desde el que lo actives: actívalo con la versión que vayas a usar.': 'Opens PC Tube at sign-in, straight to the tray with no window. It registers the .exe you turn it on from: turn it on with the version you are going to use.',
    'Aviso de «ahora suena»': '“Now playing” notice', 'Una notificación de Windows con la miniatura cuando empieza un vídeo. «Solo si no estoy mirando» la muestra cuando la ventana está en la bandeja, minimizada o en segundo plano.': 'A Windows notification with the thumbnail when a video starts. “Only if I am not looking” shows it when the window is in the tray, minimized or in the background.', 'Solo si no estoy mirando la ventana': 'Only if I am not looking at the window', 'Siempre': 'Always', 'Nunca': 'Never',
    'Ahorro de memoria': 'Memory saver', 'YouTube pide mucha memoria (unos 500 MB reproduciendo). Con el ahorro, PC Tube le pide a WebView2 que libere la que no necesita: siempre que la ventana esté oculta o minimizada, y en «Automático» también de vez en cuando mientras la ves (la reproducción no se corta).': 'YouTube asks for a lot of memory (about 500 MB while playing). With the saver, PC Tube asks WebView2 to free what it does not need: whenever the window is hidden or minimized, and in “Automatic” also now and then while you watch (playback does not stop).',
    'Automático (recomendado)': 'Automatic (recommended)', 'Solo con la ventana oculta o minimizada': 'Only with the window hidden or minimized', 'Proxy': 'Proxy', 'Para conectarse a través de un proxy: http://host:puerto o socks5://host:puerto. Vacío = conexión directa (o la del sistema). Se aplica a las comprobaciones de PC Tube y, si está abierto, al gestor de descargas; la página de YouTube lo usa al reiniciar PC Tube (con usuario y contraseña solo funciona fuera de la ventana de YouTube).': 'To connect through a proxy: http://host:port or socks5://host:port. Empty = direct connection (or the system’s). It applies to PC Tube’s own checks and, if open, to the download manager; the YouTube page uses it after restarting PC Tube (with a user and password it only works outside the YouTube window).',
    'Debe empezar por http://, https://, socks4://, socks5:// o socks5h://': 'It must start with http://, https://, socks4://, socks5:// or socks5h://',
    'Idioma de la interfaz': 'Interface language', 'El idioma de los ajustes, avisos y del gestor de descargas. «Automático» usa el de Windows. Se aplica al recargar la página.': 'The language of the settings, notices and the download manager. “Automatic” uses Windows’. It applies after the page reloads.', 'Mantener siempre visible': 'Keep always visible', 'La ventana queda por encima de las demás. También con la chincheta de la barra superior.': 'The window stays above the others. Also with the pin in the top bar.', 'Siempre visible: activado (clic para desactivar)': 'Always visible: on (click to turn off)',
    'Copia de seguridad': 'Backup', 'Exportar ajustes': 'Export settings', 'Guarda tus ajustes en un archivo .json (no incluye tu sesión de YouTube).': 'Saves your settings to a .json file (it does not include your YouTube session).', 'Exportar…': 'Export…', 'Importar ajustes': 'Import settings', 'Carga un archivo exportado antes. Solo se aplican ajustes reconocidos; la página se recarga al terminar.': 'Loads a previously exported file. Only recognized settings are applied; the page reloads when finished.', 'Importar…': 'Import…',
    // --- misc
    'Botón en el reproductor y atajo Alt + M: encoge la ventana a una esquina, siempre visible, con el reproductor completo. Esc o el botón de la barra vuelven a la ventana normal.': 'A button in the player and the Alt + M shortcut: shrinks the window to a corner, always visible, with the full player. Esc or the bar button go back to the normal window.', 'Al cerrar el mini-reproductor (✕)': 'When closing the mini-player (✕)', 'Volver a la ventana completa sigue reproduciendo. Pausar detiene el vídeo y cierra la ventana según la opción de General (bandeja o salir).': 'Going back to the full window keeps playing. Pausing stops the video and closes the window according to the General option (tray or quit).', 'Volver a la ventana completa': 'Back to the full window', 'Pausar el vídeo y cerrar': 'Pause the video and close',
    'Ocultar Shorts': 'Hide Shorts', 'Quita los Shorts de feeds, búsquedas, canales y el menú lateral.': 'Removes Shorts from feeds, searches, channels and the side menu.', 'Ocultar tarjetas del final': 'Hide end cards', 'Quita las tarjetas y vídeos sugeridos que aparecen sobre el reproductor.': 'Removes the cards and suggested videos shown over the player.', 'Ocultar aviso de promoción de pago': 'Hide paid promotion notice', 'Quita el cartel «Incluye promoción de pago».': 'Removes the “Includes paid promotion” label.',
    'Ocultar vídeos ya vistos': 'Hide already watched videos', 'Oculta los vídeos que has visto más allá del umbral indicado.': 'Hides the videos you have watched beyond the given threshold.', 'Umbral de visto': 'Watched threshold', 'Se ocultan los vídeos vistos al menos este porcentaje.': 'Videos watched at least this percentage are hidden.', 'Dónde ocultarlos': 'Where to hide them', 'Inicio': 'Home', 'Suscripciones': 'Subscriptions', 'Búsqueda': 'Search', 'Relacionados': 'Related',
    'Filtros del feed': 'Feed filters', 'Ocultar canales y palabras': 'Hide channels and words', 'Esconde los vídeos de los canales o con las palabras que indiques abajo. No toca la página de un canal ni las listas de reproducción.': 'Hides videos from the channels or with the words you list below. It does not touch a channel’s page or playlists.', 'Canales a ocultar': 'Channels to hide', 'Uno por línea: el nombre tal como aparece o su @usuario. Mayúsculas y @ no importan. Las líneas que empiezan por # se ignoran.': 'One per line: the name as it appears or its @handle. Case and @ do not matter. Lines starting with # are ignored.', 'Nombre del canal': 'Channel name', 'Palabras a ocultar': 'Words to hide', 'Una por línea. Se oculta el vídeo si su título contiene la palabra o frase.': 'One per line. The video is hidden if its title contains the word or phrase.', 'Dónde filtrar': 'Where to filter',
    'PC Tube: envoltorio de YouTube para Windows con WebView2, sin Electron.': 'PC Tube: a YouTube wrapper for Windows with WebView2, without Electron.', 'Adblock, SponsorBlock y DeArrow basados en TizenTube (GPL-3.0).': 'Adblock, SponsorBlock and DeArrow based on TizenTube (GPL-3.0).', 'Todos los atajos se ven y se cambian en la sección Atajos (Ctrl + , abre este panel).': 'All shortcuts are listed and changed in the Shortcuts section (Ctrl + , opens this panel).', 'Actualizaciones': 'Updates', 'Avisar de nuevas versiones': 'Notify about new versions', 'Al abrir la app consulta la última versión publicada en GitHub (solo lee; no instala nada y no envía datos tuyos).': 'On startup it looks up the latest version published on GitHub (read only; it installs nothing and sends none of your data).',
    'Comprobando…': 'Checking…', 'Ver la versión nueva': 'See the new version', 'Actualizar ahora': 'Update now', 'Buscar ahora': 'Check now',
    // --- chapters, mini-player, playback toasts
    'Este vídeo no tiene capítulos': 'This video has no chapters', 'Es el último capítulo': 'This is the last chapter', 'Abre un vídeo para añadir un marcador': 'Open a video to add a bookmark', 'Ya hay un marcador aquí': 'There is already a bookmark here', 'Abre un vídeo para ver sus capítulos y marcadores.': 'Open a video to see its chapters and bookmarks.',
    'Este vídeo no tiene capítulos (el autor no puso marcas de tiempo en la descripción).': 'This video has no chapters (the author did not put timestamps in the description).', 'Aún no hay marcadores en este vídeo. Pulsa «Añadir» o Alt+B mientras lo ves.': 'There are no bookmarks on this video yet. Press “Add” or Alt+B while watching it.', 'Doble clic para ponerle nombre': 'Double-click to name it', 'Quitar marcador': 'Remove bookmark', 'Copiar lista': 'Copy list', 'Lista copiada': 'List copied', 'Marcador': 'Bookmark', 'Marcadores': 'Bookmarks',
    'Repetir vídeo: activado': 'Loop video: on', 'Repetir vídeo: desactivado': 'Loop video: off', 'El final debe estar al menos 1 s después del inicio': 'The end must be at least 1 s after the start', 'Repetición de tramo: desactivada': 'Section loop: off', 'Atrás (Alt+←)': 'Back (Alt+←)', 'Recargar (F5)': 'Reload (F5)',
    'Cargando YouTube…': 'Loading YouTube…', 'Maximizar': 'Maximize', 'Restaurar': 'Restore', 'Minimizar': 'Minimize', 'Original': 'Original',
    'Error': 'Error', 'Hay una versión nueva de PC Tube (': 'There is a new version of PC Tube (', '). Ajustes → Acerca de': '). Settings → About'
  };

  // Texts with numbers or names inside: [pattern, replacement (a function gets the match groups)].
  var PATTERNS = [
    [/^(\d+) en curso$/, function (m) { return m[1] + ' in progress'; }],
    [/^(\d+) en cola$/, function (m) { return m[1] + ' queued'; }],
    [/^(\d+) descargas?$/, function (m) { return m[1] + (m[1] === '1' ? ' download' : ' downloads'); }],
    [/^Descargas \((\d+)\)$/, function (m) { return 'Downloads (' + m[1] + ')'; }],
    [/^(\d+) espera?n? en la cola del gestor\.$/, function (m) { return 'No downloads running; ' + m[1] + (m[1] === '1' ? ' is' : ' are') + ' waiting in the manager’s queue.'; }],
    [/^No hay descargas en marcha; (\d+) esperan? en la cola del gestor\.$/, function (m) { return 'No downloads running; ' + m[1] + (m[1] === '1' ? ' is' : ' are') + ' waiting in the manager’s queue.'; }],
    [/^Capítulo (\d+)$/, function (m) { return 'Chapter ' + m[1]; }],
    [/^Velocidad ×([\d.,]+)$/, function (m) { return 'Speed ×' + m[1]; }],
    [/^Hay (\d+) descargas? pendientes? de la última vez \(se reanudan desde el gestor de descargas\)$/, function (m) { return m[1] + (m[1] === '1' ? ' download is' : ' downloads are') + ' pending from last time (resume from the download manager)'; }],
    [/^Se aplicaron (\d+) ajustes\. Recargando…$/, function (m) { return m[1] + ' settings applied. Reloading…'; }],
    [/^Descarga completa: (.+) \(en el gestor de descargas\)$/, function (m) { return 'Download complete: ' + m[1] + ' (in the download manager)'; }],
    [/^No se pudo descargar: (.+)$/, function (m) { return 'Could not download: ' + m[1]; }],
    [/^No se pudo abrir el gestor de descargas: (.+)$/, function (m) { return 'Could not open the download manager: ' + m[1]; }],
    [/^Descargar vídeo \(Alt\+D\) · (.+)$/, function (m) { return 'Download video (Alt+D) · ' + this.t(m[1]); }],
    [/^Gestor de descargas · (.+)$/, function (m) { return 'Download manager · ' + this.t(m[1]); }],
    [/^(\d+) en curso, (\d+) en cola$/, function (m) { return m[1] + ' in progress, ' + m[2] + ' queued'; }],
    [/^Tamaño aproximado: (.+)$/, function (m) { return 'Approximate size: ' + m[1]; }],
    [/^Marcador añadido en (.+)$/, function (m) { return 'Bookmark added at ' + m[1]; }],
    [/^SponsorBlock: saltando (.+)$/, function (m) { return 'SponsorBlock: skipping ' + this.t(m[1]); }],
    [/^Saltar (.+)$/, function (m) { return 'Skip ' + this.t(m[1]); }],
    [/^No se pudo comprobar: (.+)$/, function (m) { return 'Could not check: ' + m[1]; }],
    [/^No se pudo actualizar: (.+)$/, function (m) { return 'Could not update: ' + m[1]; }],
    [/^No se pudo exportar: (.+)$/, function (m) { return 'Could not export: ' + m[1]; }],
    [/^No se pudo importar: (.+)$/, function (m) { return 'Could not import: ' + m[1]; }],
    [/^Estás al día: versión (.+)$/, function (m) { return 'You are up to date: version ' + m[1]; }],
    [/^Hay una versión nueva: (.+)$/, function (m) { return 'There is a new version: ' + m[1]; }],
    [/^(\d+) anuncios quitados · (\d+) respuestas limpiadas · (\d+) avisos de YouTube quitados · (\d+) iframes protegidos$/, function (m) { return m[1] + ' ads removed · ' + m[2] + ' responses cleaned · ' + m[3] + ' YouTube notices removed · ' + m[4] + ' iframes protected'; }],
    [/^Versión (.+?) · yt-dlp (\S+) · ffmpeg (\S+) · (\d+) en curso, (\d+) en cola$/, function (m) { return 'Version ' + m[1] + ' · yt-dlp ' + (m[2] === 'instalado' ? 'installed' : 'not installed') + ' · ffmpeg ' + (m[3] === 'instalado' ? 'installed' : 'not installed') + ' · ' + m[4] + ' in progress, ' + m[5] + ' queued'; }],
    [/^(.+) · instalada(?: · WebView2 (.+))?$/, function (m) { return m[1] + ' · installed' + (m[2] ? ' · WebView2 ' + m[2] : ''); }],
    [/^(.+) · portátil(?: · WebView2 (.+))?$/, function (m) { return m[1] + ' · portable' + (m[2] ? ' · WebView2 ' + m[2] : ''); }],
    [/^Error: (.+)$/, function (m) { return 'Error: ' + m[1]; }],
    [/^Ajustes exportados: (.+)$/, function (m) { return 'Settings exported: ' + m[1]; }],
    [/^Ya la usa «(.+)»$/, function (m) { return 'Already used by “' + this.t(m[1]) + '”'; }],
    [/^Original: (.+)$/, function (m) { return 'Original: ' + m[1]; }],
    [/^Repitiendo (.+)$/, function (m) { return 'Looping ' + m[1]; }],
    [/^Inicio del tramo en (.+)$/, function (m) { return 'Section start at ' + m[1]; }],
    [/^＋ Añadir en (.+)$/, function (m) { return '＋ Add at ' + m[1]; }],
    [/^No se pudieron consultar los formatos: (.+)$/, function (m) { return 'Could not check the formats: ' + m[1]; }],
    [/^No se pudo leer el estado: (.+)$/, function (m) { return 'Could not read the state: ' + m[1]; }]
  ];


  // --- download manager window and messages from its engine
  Object.assign(EN, {
    'Completadas': 'Completed', 'Ajustes': 'Settings', 'Herramientas': 'Tools', 'Iniciar ahora': 'Start now', 'Quitar': 'Remove',
    'Pega aquí enlaces de YouTube: vídeos, listas de reproducción o canales (uno por línea)': 'Paste YouTube links here: videos, playlists or channels (one per line)',
    'La mejor calidad': 'Best quality', 'Todos los vídeos': 'All videos', 'Los 10 últimos': 'The latest 10', 'Los 25 últimos': 'The latest 25', 'Los 50 últimos': 'The latest 50', 'Los 100 últimos': 'The latest 100',
    'Añadir a la cola': 'Add to the queue', 'Pega al menos un enlace': 'Paste at least one link', 'Añadir enlaces': 'Add links', 'Añadir': 'Add', 'También puedes pegar un enlace con Ctrl + V': 'You can also paste a link with Ctrl + V',
    'Vídeos, listas de reproducción y canales de YouTube. Un canal baja sus vídeos; con «Los N últimos» solo los más recientes.': 'YouTube videos, playlists and channels. A channel downloads its videos; with “The latest N” only the most recent ones.',
    'Todo está en pausa. Pulsa «Reanudar todo» para continuar.': 'Everything is paused. Press “Resume all” to continue.', 'Reanudar todas': 'Resume all', 'Hay descargas que quedaron pendientes.': 'Some downloads were left pending.',
    'No hay descargas': 'No downloads', 'En PC Tube usa el botón de descarga del reproductor o Alt + D. Lo descargado aparece en «Completadas».': 'In PC Tube use the player’s download button or Alt + D. What you download shows up in “Completed”.', 'En cola': 'Queued', 'Vaciar cola': 'Clear queue',
    'el archivo ya no está': 'the file is gone', 'Eliminar archivo': 'Delete file', '¿Seguro?': 'Sure?', 'Abrir': 'Open', 'Mostrar': 'Show', 'Quitar de la lista': 'Remove from the list', 'Reintentar': 'Retry', 'Descartar': 'Dismiss', 'Todas': 'All', 'Fallidas': 'Failed', 'Abrir la carpeta': 'Open the folder', 'Vaciar la lista': 'Clear the list',
    'Aún no has descargado nada.': 'You have not downloaded anything yet.', 'No hay descargas fallidas.': 'There are no failed downloads.', 'Guardado': 'Saved', 'Título del vídeo': 'Video title', 'Canal': 'Channel', 'Mi lista': 'My list',
    'Título [id]  (predeterminado)': 'Title [id]  (default)', 'Título [id] (predeterminado)': 'Title [id] (default)', 'Canal - Título': 'Channel - Title', 'Una carpeta por canal': 'One folder per channel', 'Fecha - Título': 'Date - Title',
    'Carpeta de la lista / n.º - Título  (predeterminado)': 'List folder / no. - Title  (default)', 'Carpeta de la lista / n.º - Título (predeterminado)': 'List folder / no. - Title (default)', 'Canal / Lista / n.º - Título': 'Channel / List / no. - Title', 'Carpeta de la lista / Título (sin número)': 'List folder / Title (no number)', 'Personalizado…': 'Custom…',
    'Sin límite': 'No limit', 'Cargando…': 'Loading…', 'Velocidad': 'Speed', 'Descargas simultáneas': 'Simultaneous downloads', 'Las demás esperan en la cola. Más a la vez gastan más red y procesador (convertir con ffmpeg es lo que más pesa).': 'The rest wait in the queue. More at once use more network and CPU (converting with ffmpeg weighs the most).', '1 (una tras otra)': '1 (one after another)',
    'Límite de velocidad': 'Speed limit', 'Es el máximo en total y se reparte a partes iguales entre las descargas simultáneas (con 2 a la vez, cada una va como mucho a la mitad). Se aplica a las que empiezan a partir de ahora.': 'It is the total maximum, split equally between the simultaneous downloads (with 2 at once, each goes at half at most). It applies to those that start from now on.',
    'Horario': 'Schedule', 'Las descargas nuevas solo empiezan dentro de este horario; lo que ya está en marcha termina. «Iniciar ahora» lo salta.': 'New downloads only start within this schedule; what is already running finishes. “Start now” skips it.', 'de': 'from', 'a': 'to',
    'Archivos': 'Files', 'Cambiar…': 'Change…', 'Carpeta cambiada': 'Folder changed', 'Nombre de los archivos': 'File names', 'Campos: {title} {id} {channel} {date}. Una «/» crea carpetas.': 'Fields: {title} {id} {channel} {date}. A “/” creates folders.', 'Nombre dentro de las listas': 'Names inside playlists', 'Además: {playlist} y {index} (el número en la lista).': 'Also: {playlist} and {index} (the number in the list).',
    'Extras al descargar': 'Extras when downloading', 'Solo en vídeo. Incrustarlos y convertirlos a SRT requiere ffmpeg.': 'Video only. Embedding them and converting to SRT needs ffmpeg.', 'No descargar': 'Do not download', 'Guardar como archivo .srt': 'Save as an .srt file', 'Incrustar en el vídeo': 'Embed in the video',
    'Idiomas de los subtítulos': 'Subtitle languages', 'Códigos separados por comas: es, en, pt-BR…': 'Comma-separated codes: es, en, pt-BR…', 'Incluir los automáticos': 'Include automatic ones', 'Si no hay subtítulos hechos por personas, usar los que genera YouTube.': 'If there are no human-made subtitles, use the ones YouTube generates.', 'Guardar la miniatura': 'Save the thumbnail', 'Como imagen .jpg junto al archivo.': 'As a .jpg image next to the file.',
    'El gestor': 'The manager', 'Cerrarse al terminar': 'Close when done', 'Si la ventana está oculta y no queda nada que hacer, el gestor se cierra solo (PC Tube lo vuelve a abrir cuando lo necesite).': 'If the window is hidden and there is nothing left to do, the manager closes by itself (PC Tube opens it again when needed).',
    'Avisar al terminar': 'Notify when done', 'Una notificación de Windows cuando termina una descarga y no estás mirando el gestor. Al pulsarla se abre el archivo.': 'A Windows notification when a download finishes and you are not looking at the manager. Clicking it opens the file.',
    'Reintentar si falla': 'Retry if it fails', 'Si una descarga falla por un problema de red o de YouTube, se vuelve a intentar sola (esperando 30 s, 60 s…). No se reintenta si el vídeo es privado o no está disponible.': 'If a download fails because of a network or YouTube problem, it is tried again by itself (waiting 30 s, 60 s…). It is not retried if the video is private or unavailable.',
    'No reintentar': 'Do not retry', '1 vez': '1 time', '2 veces': '2 times', '3 veces': '3 times', '5 veces': '5 times',
    'Para descargar a través de un proxy: http://host:puerto o socks5://host:puerto. Vacío = conexión directa (o la del sistema).': 'To download through a proxy: http://host:port or socks5://host:port. Empty = direct connection (or the system’s).',
    'Mantener yt-dlp al día': 'Keep yt-dlp up to date', 'Busca una versión nueva una vez por semana (YouTube rompe las viejas a menudo).': 'Looks for a new version once a week (YouTube often breaks old ones).',
    'Idioma': 'Language', 'El idioma de esta ventana. «Automático» usa el de Windows.': 'The language of this window. “Automatic” uses Windows’.',
    'Instalado': 'Installed', 'No instalado. Se instala solo con la primera descarga, o ahora con el botón.': 'Not installed. It installs by itself with the first download, or now with the button.', 'Buscar actualización': 'Check for updates', 'Instalar': 'Install',
    'No instalado. Hace falta para la mejor calidad (unir vídeo y audio), MP3 y los extras. Descarga de ≈ 90 MB.': 'Not installed. Needed for the best quality (merging video and audio), MP3 and the extras. ≈ 90 MB download.', 'Instalar ffmpeg': 'Install ffmpeg',
    'Se descargan de sus repositorios oficiales de GitHub y se verifican con SHA-256.': 'They are downloaded from their official GitHub repositories and verified with SHA-256.',
    'Informe': 'Report', 'Versiones, carpetas, ajustes y las últimas líneas del registro. Cópialo si necesitas pedir ayuda.': 'Versions, folders, settings and the latest log lines. Copy it if you need to ask for help.', 'Generar informe': 'Generate report', 'Actualizar': 'Refresh', 'Copiar': 'Copy', 'Preparando…': 'Preparing…',
    'Iniciando descarga…': 'Starting download…', 'Instalando yt-dlp (solo la primera vez)…': 'Installing yt-dlp (first time only)…', 'Ya está en la cola': 'Already in the queue', 'No se reconoció el vídeo': 'The video was not recognized', 'Descargando yt-dlp…': 'Downloading yt-dlp…', 'Descargando ffmpeg…': 'Downloading ffmpeg…', 'Extrayendo…': 'Extracting…',
    'Actualizando yt-dlp y reintentando…': 'Updating yt-dlp and trying again…', 'Buscando actualizaciones…': 'Looking for updates…', 'Ya hay una instalación en curso': 'An installation is already in progress', 'yt-dlp instalado': 'yt-dlp installed', 'ffmpeg instalado': 'ffmpeg installed', 'yt-dlp actualizado': 'yt-dlp updated',
    'Sin ffmpeg: calidad limitada (instálalo en la pestaña Herramientas)': 'No ffmpeg: limited quality (install it in the Tools tab)', 'Quitando patrocinios': 'Removing sponsors', 'Convirtiendo vídeo': 'Converting video', 'Descargando': 'Downloading',
    'Automático (el de Windows)': 'Automatic (Windows’)', 'Formato': 'Format', 'Calidad': 'Quality', 'Copiar lista': 'Copy list'
  });
  // dynamic texts of the manager window
  PATTERNS.push(
    [/^Audio (\S+)$/, function (m) { return 'Audio ' + m[1]; }],
    [/^Lista completa · (.+)$/, function (m) { return 'Whole playlist · ' + this.t(m[1]); }],
    [/^Lista · (.+)$/, function (m) { return 'List · ' + this.t(m[1]); }],
    [/^Reintento (\d+) en (\d+) s$/, function (m) { return 'Retry ' + m[1] + ' in ' + m[2] + ' s'; }],
    [/^Esperando el horario \((.+)\)$/, function (m) { return 'Waiting for the schedule (' + m[1] + ')'; }],
    [/^Fuera del horario de descargas \((.+) a (.+)\): lo que añadas espera a que llegue la hora, o pulsa «Iniciar ahora»\.$/, function (m) { return 'Outside the download schedule (' + m[1] + ' to ' + m[2] + '): what you add waits for the time to come, or press “Start now”.'; }],
    [/^(\d+) enlaces? añadidos?(?: · no reconocidos: (.+))?$/, function (m) { return m[1] + (m[1] === '1' ? ' link added' : ' links added') + (m[2] ? ' · not recognized: ' + m[2] : ''); }],
    [/^Falló; reintento (\d+) de (\d+) en (\d+) s$/, function (m) { return 'Failed; retry ' + m[1] + ' of ' + m[2] + ' in ' + m[3] + ' s'; }],
    [/^Ejemplo: (.+)$/, function (m) { return 'Example: ' + m[1]; }],
    [/^(.+?)( · versión (.+?))?( · comprobando versión…)?( · del sistema(?: \(PATH\))?| · en la carpeta de datos)?$/, null],
    [/^Instalado( · versión .+| · comprobando versión…)?( · del sistema( \(PATH\))?| · en la carpeta de datos)?( · calidad máxima, MP3, subtítulos incrustados)?$/, function (m) {
      return 'Installed' + (m[1] ? m[1].replace(' · versión ', ' · version ').replace('comprobando versión…', 'checking version…') : '') +
        (m[2] ? m[2].replace('del sistema', 'system’s').replace('en la carpeta de datos', 'in the data folder') : '') + (m[4] ? ' · best quality, MP3, embedded subtitles' : '');
    }],
    [/^faltan (.+)$/, function (m) { return m[1] + ' left'; }],
    [/^(.+) de (.+) · faltan (.+)$/, null],
    [/^PC Tube Descargas (.+) · datos en (.+)$/, function (m) { return 'PC Tube Downloads ' + m[1] + ' · data in ' + m[2]; }]
  );
  PATTERNS = PATTERNS.filter(function (p) { return p[1]; });

  var lang = 'es';
  function detect(setting) {
    if (setting === 'es' || setting === 'en') return setting;
    var n = (typeof navigator !== 'undefined' && (navigator.language || '')) || '';
    return /^es/i.test(n) ? 'es' : 'en';
  }

  var api = {
    EN: EN,
    lang: function () { return lang; },
    setLang: function (setting) { lang = detect(setting); return lang; },
    // The English text for `s`, or `s` itself when the language is Spanish or there is no translation.
    t: function (s) {
      if (lang !== 'en' || typeof s !== 'string' || !s) return s;
      var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
      var core = m[2];
      if (!core) return s;
      if (Object.prototype.hasOwnProperty.call(EN, core)) return m[1] + EN[core] + m[3];
      for (var i = 0; i < PATTERNS.length; i++) {
        var r = PATTERNS[i][0].exec(core);
        if (r) return m[1] + PATTERNS[i][1].call(api, r) + m[3];
      }
      // "A · B · C": each part on its own (progress lines, summaries)
      if (core.indexOf(' · ') !== -1) {
        var parts = core.split(' · ');
        var out = parts.map(function (p) { return api.t(p); });
        if (out.join(' · ') !== core) return m[1] + out.join(' · ') + m[3];
      }
      return s;
    },
    // Translates the text nodes and the title / placeholder / aria-label attributes under `node`.
    translate: function (node) {
      if (lang !== 'en' || !node) return;
      var doc = node.ownerDocument || document;
      var walker = doc.createTreeWalker(node, 1 | 4);   // elements and text
      var cur = node.nodeType === 1 || node.nodeType === 11 ? node : null;
      var n = walker.currentNode;
      while (n) {
        if (n.nodeType === 3) {
          if (n.parentNode && (n.parentNode.tagName === 'STYLE' || n.parentNode.tagName === 'SCRIPT')) { n = walker.nextNode(); continue; }
          var t = api.t(n.nodeValue);
          if (t !== n.nodeValue) n.nodeValue = t;
        } else if (n.nodeType === 1 && n.tagName !== 'STYLE' && n.tagName !== 'SCRIPT') {
          ['title', 'placeholder', 'aria-label'].forEach(function (a) {
            var v = n.getAttribute && n.getAttribute(a);
            if (v) { var t2 = api.t(v); if (t2 !== v) n.setAttribute(a, t2); }
          });
        }
        n = walker.nextNode();
      }
      void cur;
    },
    // PC Tube's own elements inside YouTube's page (buttons, tooltips, bars: ids starting with
    // "pctube") are translated as they are added or retitled. YouTube's own elements are left alone.
    watchOurs: function () {
      if (lang !== 'en' || typeof MutationObserver === 'undefined') return;
      function ours(el) {
        return !!el && el.nodeType === 1 && ((el.id && el.id.indexOf('pctube') === 0) || (el.closest && !!el.closest('[id^="pctube"]')));
      }
      function start() {
        Array.prototype.forEach.call(document.querySelectorAll('[id^="pctube"]'), function (e) { api.translate(e); });
        new MutationObserver(function (list) {
          list.forEach(function (r) {
            if (r.type === 'attributes') {
              if (ours(r.target)) { var v = r.target.getAttribute(r.attributeName), t = v && api.t(v); if (t && t !== v) r.target.setAttribute(r.attributeName, t); }
            } else {
              Array.prototype.forEach.call(r.addedNodes, function (a) { if (a.nodeType === 1 && ours(a)) api.translate(a); });
            }
          });
        }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['title', 'aria-label'] });
      }
      if (document.documentElement) start();
      else document.addEventListener('DOMContentLoaded', start);
    },
    // Keeps `node` (a document, shadow root or element) translated as it changes.
    watch: function (node) {
      if (lang !== 'en' || !node || typeof MutationObserver === 'undefined') return;
      api.translate(node);
      var busy = false;
      new MutationObserver(function (list) {
        if (busy) return;
        busy = true;
        try {
          list.forEach(function (r) {
            if (r.type === 'characterData') { var t = api.t(r.target.nodeValue); if (t !== r.target.nodeValue) r.target.nodeValue = t; }
            else if (r.type === 'attributes') { var v = r.target.getAttribute(r.attributeName); var t2 = v && api.t(v); if (t2 && t2 !== v) r.target.setAttribute(r.attributeName, t2); }
            else r.addedNodes.forEach(function (a) { api.translate(a); });
          });
        } finally { busy = false; }
      }).observe(node, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'placeholder', 'aria-label'] });
    }
  };

  root.__pctubeI18n = api;
  if (root.pctube) {
    root.pctube.i18n = api;
    api.setLang(root.pctube.config && root.pctube.config.get('uiLanguage'));
    api.watchOurs();
    // The language is read when the page loads: a change takes effect after reloading it.
    root.pctube.config.onChange(function (key, value) {
      if (key === 'uiLanguage' && detect(value) !== lang) root.location.reload();
    });
  }
})();
