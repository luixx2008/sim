// Marcar estado de carga lo antes posible
(function setLoadingFlag(){
  try { document.documentElement.classList.add('loading'); } catch {}
})();

(function() {
  // Typewriter logic (existente)
  const sequences = [
    { text: "Calidad,", deleteAfter: true },
    { text: "Desarrollo..", deleteAfter: true },
    { text: "Y sobre todo,", deleteAfter: false },
    { text: "¡mucha confianza!", deleteAfter: true }
  ];
  const typingSpeed = 60;       // ms por caracter
  const deleteSpeed = 35;       // ms por caracter al borrar
  const pauseBeforeDelete = 900;// pausa antes de borrar
  const loopDelay = 1000;       // pausa al terminar última frase
  const autoLoop = true;

  const el = document.getElementById('typewriter');
  const cursor = document.getElementById('cursor');

  let seqIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let cursorVisible = true;

  if (el) {
    // Cursor parpadeante
    setInterval(() => {
      if (!cursor) return;
      cursorVisible = !cursorVisible;
      cursor.style.opacity = cursorVisible ? '1' : '0';
    }, 500);

    function typeNext() {
      const current = sequences[seqIndex];
      if (!current) return;

      if (deleting) {
        if (charIndex > 0) {
          charIndex--;
          el.textContent = current.text.slice(0, charIndex);
          setTimeout(typeNext, deleteSpeed);
        } else {
          deleting = false;
          if (seqIndex === sequences.length - 1) {
            if (autoLoop) {
              setTimeout(() => {
                seqIndex = 0;
                charIndex = 0;
                el.textContent = '';
                typeNext();
              }, loopDelay);
            }
          } else {
            setTimeout(() => {
              seqIndex++;
              typeNext();
            }, 120);
          }
        }
      } else {
        if (charIndex < current.text.length) {
          charIndex++;
          el.textContent = current.text.slice(0, charIndex);
          setTimeout(typeNext, typingSpeed);
        } else {
          const pause = pauseBeforeDelete;
          if (current.deleteAfter) {
            setTimeout(() => {
              deleting = true;
              typeNext();
            }, pause);
          } else {
            if (seqIndex === sequences.length - 1) {
              if (autoLoop) {
                setTimeout(() => {
                  seqIndex = 0;
                  charIndex = 0;
                  el.textContent = '';
                  typeNext();
                }, loopDelay);
              }
            } else {
              setTimeout(() => {
                seqIndex++;
                charIndex = 0;
                el.textContent = '';
                typeNext();
              }, pause);
            }
          }
        }
      }
    }

    // Inicia después de un pequeño delay
    setTimeout(typeNext, 200);
  }

  // Social Share logic
  const share = document.querySelector('.social-share');
  const mainBtn = share?.querySelector('.social-main-btn');
  const panel = share?.querySelector('.social-panel');
  const buttons = share ? Array.from(share.querySelectorAll('.share-btn')) : [];

  function openPanel() {
    if (!panel || !mainBtn) return;
    panel.classList.add('open');
    mainBtn.setAttribute('aria-expanded', 'true');
  }
  function closePanel() {
    if (!panel || !mainBtn) return;
    panel.classList.remove('open');
    mainBtn.setAttribute('aria-expanded', 'false');
  }

  if (share && mainBtn && panel) {
    // Hover abre/cierra
    share.addEventListener('mouseenter', openPanel);
    share.addEventListener('mouseleave', closePanel);

    // Accesible por foco
    mainBtn.addEventListener('focus', openPanel);
    buttons.forEach(btn => btn.addEventListener('focus', openPanel));
    share.addEventListener('focusout', (e) => {
      // Cierra si el foco sale del contenedor
      if (!share.contains(e.relatedTarget)) closePanel();
    });

    // Click pulse y acciones
    buttons.forEach((btn) => {
      btn.addEventListener('click', async () => {
        // animación tipo pulse
        btn.classList.add('pulse');
        setTimeout(() => btn.classList.remove('pulse'), 200);

        if (btn.classList.contains('link')) {
          try {
            await navigator.clipboard.writeText(window.location.href);
            // feedback simple
            btn.title = 'Enlace copiado';
          } catch {}
        }
        // aquí puedes implementar share nativo si se requiere
        // if (navigator.share) navigator.share({ url: location.href, text: document.title });
      });
    });
  }
// Flip-card pin/unpin behavior
  (function(){
    const cards = document.querySelectorAll('.flip-card');
    cards.forEach(card => {
      const toggle = () => { card.classList.toggle('pinned'); };
      card.addEventListener('click', (e) => { toggle(); });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
    });
  })();

  // Loader lifecycle
  (function(){
    const loader = document.getElementById('loader');
    const onDone = () => {
      document.documentElement.classList.remove('loading');
      if (!loader) return;
      // animación de caída
      loader.classList.add('drop');
      const removeAfter = () => {
        loader.remove();
        // liberar referencias (GC)
      };
      loader.addEventListener('animationend', removeAfter, { once: true });
    };

    // Espera a que se complete la carga de la página (incluye imágenes)
    if (document.readyState === 'complete') onDone();
    else window.addEventListener('load', onDone);

    // Failsafe por si load tarda muchísimo (opcional 8s)
    setTimeout(() => {
      if (document.readyState !== 'complete') onDone();
    }, 8000);
  })();

  // Servicios: generar tarjetas alternas a partir de imágenes "serv*"
  (function(){
    const container = document.querySelector('.services-stack');
    if (!container) return;

    const names = [
      'servCorteLaser.webp','servDoblez.webp','servIngenieria.webp','servInsertado.webp','servPinturaPolvo.webp',
      'servPunzonado.webp','servSoldadura.webp','servSoldaduraRobotica.webp','servTroquelado.webp'
    ];

    // Mapa de iconos SVG por palabra clave
    const icons = {
      'Corte': '<path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"/>', // Prisma/Laser
      'Doblez': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2l5 5h-5V4zM6 20V4h5v7h7v9H6z"/>', // Hoja doblada
      'Ingenieria': '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-2h2zm0-4h-2V7h2z" /><circle cx="12" cy="12" r="3"/>', // Engranaje abstracto
      'Insertado': '<path d="M12 2L2 22h20L12 2zm0 3.5L18.5 19H5.5L12 5.5z"/>', // Punta/Inserto
      'Pintura': '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>', // Gota
      'Punzonado': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/>', // Agujero
      'Soldadura': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.9 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>', // Antorcha
      'Troquelado': '<path d="M3 3h18v18H3zM12 8v8m-4-4h8"/>', // Prensa/Molde
      'default': '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>' // Cubo
    };

    // Descripciones personalizadas
    const descriptions = {
      'Corte': 'Corte láser de alta precisión para acero, aluminio y acero inoxidable, garantizando bordes limpios y tolerancias exactas.',
      'Doblez': 'Servicio de doblado CNC con capacidad para múltiples calibres, asegurando ángulos precisos y repetibilidad en cada pieza.',
      'Ingenieria': 'Departamento de ingeniería dedicado al diseño, desarrollo de prototipos y optimización de manufactura para tus proyectos.',
      'Insertado': 'Instalación de pernos, tuercas y separadores con maquinaria especializada para una fijación robusta y duradera.',
      'Pintura': 'Recubrimiento de pintura en polvo electrostática que ofrece excelente acabado, durabilidad y resistencia a la corrosión.',
      'Punzonado': 'Punzonado CNC de alta velocidad para perforaciones complejas y conformados en lámina metálica.',
      'Soldadura': 'Procesos de soldadura MIG y TIG realizados por personal calificado, cumpliendo con estándares de resistencia estructural.',
      'Robotica': 'Celdas de soldadura robótica para producción en serie, ofreciendo consistencia inigualable y tiempos de ciclo reducidos.',
      'Troquelado': 'Estampado y troquelado de metal para producción de alto volumen con eficiencia y bajo costo unitario.',
      'default': 'Soluciones integrales de fabricación metálica adaptadas a las necesidades específicas de tu industria.'
    };

    function getIcon(title) {
      const key = Object.keys(icons).find(k => title.includes(k)) || 'default';
      return `<svg viewBox="0 0 24 24" fill="currentColor">${icons[key]}</svg>`;
    }

    function checkExists(url){
      return new Promise(resolve => { const img=new Image(); img.onload=()=>resolve(url); img.onerror=()=>resolve(null); img.src=url; });
    }

    function getDescription(title) {
      const key = Object.keys(descriptions).find(k => title.includes(k)) || 'default';
      return descriptions[key];
    }

    // Solo en docs/
    const base = 'docs/';
    Promise.all(names.map(n => checkExists(base + n))).then(list => {
      const images = list.filter(Boolean);
      if (!images.length) return;
      images.forEach((src, idx) => {
        const card = document.createElement('section');
        card.className = 'service-card ' + (idx % 2 === 0 ? 'left' : 'right');

        const media = document.createElement('div');
        media.className = 'media';
        const img = document.createElement('img');
        img.src = src;
        img.alt = inferTitle(src);
        img.decoding = 'async';
        img.loading = idx>1 ? 'lazy' : 'eager';
        media.appendChild(img);

        const desc = document.createElement('div');
        desc.className = 'desc';
        
        const iconDiv = document.createElement('div');
        iconDiv.className = 'service-icon';
        iconDiv.innerHTML = getIcon(inferTitle(src));
        
        const title = document.createElement('h3');
        title.textContent = inferTitle(src);
        const p = document.createElement('p');
        p.textContent = getDescription(inferTitle(src));
        desc.appendChild(iconDiv);
        desc.appendChild(title);
        desc.appendChild(p);

        if (idx % 2 === 0) {
          card.appendChild(media);
          card.appendChild(desc);
        } else {
          card.appendChild(desc);
          card.appendChild(media);
        }

        container.appendChild(card);
      });
    });

    function inferTitle(url){
      const name = url.split('/').pop().replace(/^serv/i,'').replace(/\.[^.]+$/,'');
      // Divide en palabras por mayúsculas
      const words = name.replace(/([A-Z])/g,' $1').trim();
      return words;
    }
  })();

  // Noticias: carrusel que carga imágenes desde docs/news
  (function(){
    const track = document.querySelector('.news-track');
    const viewport = document.querySelector('.news-viewport');
    const prevBtn = document.querySelector('.news-nav.prev');
    const nextBtn = document.querySelector('.news-nav.next');
    const lightbox = document.getElementById('news-lightbox');
    const lightboxImg = lightbox?.querySelector('.lightbox-image');
    const lightboxClose = lightbox?.querySelector('.lightbox-close');

    if (!track || !viewport) return;

    // Lista de archivos soportados. No podemos leer el FS desde el navegador,
    // así que usamos un manifiesto implícito: intentamos cargar por fetch un índice opcional
    // y si falla, hacemos un HEAD a nombres comunes. Mejor: generamos el listado a partir del
    // contenido del directorio si el servidor expone index, pero como static, definimos patrón.

    const imageExtensions = ['.png','.jpg','.jpeg','.webp','.gif','.avif'];

    // Descubrir imágenes por nombres conocidos en docs/news listados en el proyecto
    const seeds = [
      '1.jpeg','2.jpeg','3.jpeg','4.jpeg','5.jpeg',
      '6.jpeg','7.jpeg','8.jpeg','9.jpeg','10.jpeg',
      '11.jpeg','12.jpeg','13.jpeg','14.jpeg','15.jpeg',
      '16.jpeg','17.jpeg','18.jpeg','19.jpeg','20.jpeg'
    ];

    // Construir rutas y filtrar por existencia usando Image() onload/onerror
    const base = 'docs/news/';
    const candidates = seeds.map(n => base + n);

    function checkExists(url){
      return new Promise(resolve => {
        const img = new Image();
        img.onload = () => resolve(url);
        img.onerror = () => resolve(null);
        img.src = url;
      });
    }

    Promise.all(candidates.map(checkExists)).then(list => {
      const images = list.filter(Boolean);
      build(images);
    });

    function build(images){
      track.innerHTML = '';
      if (!images.length) {
        const li = document.createElement('li');
        li.className = 'news-empty';
        li.textContent = 'No hay noticias disponibles.';
        track.appendChild(li);
        prevBtn?.setAttribute('disabled','true');
        nextBtn?.setAttribute('disabled','true');
        return;
      }

      images.forEach((src, idx) => {
        const li = document.createElement('li');
        li.className = 'news-card';
        li.setAttribute('role','group');
        li.setAttribute('aria-label', `Noticia ${idx+1} de ${images.length}`);

        const wrap = document.createElement('div');
        wrap.className = 'img-wrap';
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'Imagen de noticia';
        img.decoding = 'async';
        img.loading = idx>2 ? 'lazy' : 'eager';

        wrap.appendChild(img);
        li.appendChild(wrap);
        track.appendChild(li);

        // Abrir lightbox al hacer click
        li.addEventListener('click', () => {
          if (!lightbox || !lightboxImg) return;
          lightboxImg.src = src;
          lightbox.removeAttribute('hidden');
          document.body.style.overflow = 'hidden';
        });
      });

      // estado de carrusel
      let index = 0;

      function update(){
        const cards = Array.from(track.children);
        const colWidth = viewport.clientWidth * 0.8 + 20; // 80% + gap aprox
        track.style.transform = `translateX(${-index * colWidth}px)`;
        cards.forEach((c,i)=> c.classList.toggle('is-center', i===index));
        prevBtn?.toggleAttribute('disabled', index===0);
        nextBtn?.toggleAttribute('disabled', index===cards.length-1);
      }

      function next(){ if (index < track.children.length - 1) { index++; update(); } }
      function prev(){ if (index > 0) { index--; update(); } }

      nextBtn?.addEventListener('click', next);
      prevBtn?.addEventListener('click', prev);

      // swipe/touch
      let startX = 0; let delta = 0; let dragging = false;
      viewport.addEventListener('pointerdown', (e)=>{ dragging=true; startX=e.clientX; viewport.setPointerCapture(e.pointerId); });
      viewport.addEventListener('pointermove', (e)=>{ if (!dragging) return; delta = e.clientX - startX; track.style.transform = `translateX(calc(${-index*100}% + ${delta}px))`; });
      viewport.addEventListener('pointerup', ()=>{ if (!dragging) return; dragging=false; if (Math.abs(delta) > 60) { delta<0?next():prev(); } else { update(); } delta=0; });
      window.addEventListener('resize', update);

      update();
    }

    // Cerrar lightbox
    lightboxClose?.addEventListener('click', ()=>{ if (!lightbox) return; lightbox.setAttribute('hidden',''); document.body.style.overflow=''; });
    lightbox?.addEventListener('click', (e)=>{ if (e.target === lightbox) { lightbox.setAttribute('hidden',''); document.body.style.overflow=''; } });
    document.addEventListener('keydown', (e)=>{ if (e.key === 'Escape' && lightbox && !lightbox.hasAttribute('hidden')) { lightbox.setAttribute('hidden',''); document.body.style.overflow=''; } });
  })();

  // Back to Top Button Logic
  (function(){
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) btn.removeAttribute('hidden');
      else btn.setAttribute('hidden', '');
    });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  })();

  // Mobile Menu Logic
  (function(){
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    if(!toggle || !nav) return;
    
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('active'); toggle.setAttribute('aria-expanded', 'false'); }));
  })();
})();
