/**
 * APP MAIN MODULE - RENDERER, ROUTER, TIME COUNTER & LIGHTBOX
 */

document.addEventListener('DOMContentLoaded', () => {
  // Inicialización de iconos Lucide
  lucide.createIcons();

  // Contador de Amor
  initLoveCounter();

  // Animación de Partículas
  initParticleCanvas();

  // Inicializador del Lightbox Global
  initLightboxGlobal();

  // Carga Inicial del Módulo
  loadView('octubre');

  // Listeners de Navegación (Desktop + Móvil)
  document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(button => {
    button.addEventListener('click', (e) => {
      const target = button.getAttribute('data-target');

      // Actualizar estados de botones
      document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(b => b.classList.remove('active'));
      document.querySelectorAll(`[data-target="${target}"]`).forEach(b => b.classList.add('active'));

      loadView(target);
    });
  });
});

// Enrutador/Cargador dinámico de Vistas
function loadView(viewName) {
  const container = document.getElementById('dynamic-view');
  const pageTitle = document.getElementById('page-title');

  const titles = {
    octubre: '— El Comienzo',
    noviembre: 'Primer Mes — Construyendo Sueños',
    galeria: 'Galería de Recuerdos',
    proximamente: 'Próximamente Más Fechas'
  };

  pageTitle.textContent = titles[viewName] || 'Nuestra Historia';

  // Fetch del archivo HTML desde la carpeta /content
  fetch(`content/${viewName}.html`)
    .then(res => {
      if (!res.ok) throw new Error('Sección no encontrada');
      return res.text();
    })
    .then(html => {
      container.innerHTML = html;
      lucide.createIcons();

      // Re-inicializar eventos específicos de la vista cargada
      if (viewName === 'octubre' || viewName === 'noviembre') {
        if (typeof initCommentsModule === 'function') initCommentsModule(viewName);
      }
    })
    .catch(err => {
      container.innerHTML = `<div class="glass-card"><p>Error al cargar la sección.</p></div>`;
    });
}

// Contador dinámico en tiempo real desde el 6 de octubre de 2026 a las 6:08 PM (18:08:00)
function initLoveCounter() {
  const startDate = new Date('2026-10-06T18:08:00');
  const counterEl = document.getElementById('love-counter');

  function updateTimer() {
    const now = new Date();
    const diff = now - startDate;

    if (diff < 0) {
      counterEl.textContent = '¡Muy pronto!';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    counterEl.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// Sistema de Lightbox Global con Delegación de Eventos
function initLightboxGlobal() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  if (!lightbox || !lightboxImg) return;

  // Escuchar clics en cualquier imagen cargada dentro del contenedor dinámico
  document.getElementById('dynamic-view').addEventListener('click', (e) => {
    const clickedImg = e.target.closest('.photo-card img');
    if (clickedImg) {
      lightboxImg.src = clickedImg.src;
      lightbox.classList.add('active');
    }
  });

  // Cerrar al hacer clic en la X o fuera de la imagen
  lightbox.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox' || e.target.classList.contains('lightbox-close')) {
      lightbox.classList.remove('active');
    }
  });

  // Cerrar al presionar la tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightbox.classList.remove('active');
    }
  });
}

// Partículas en Canvas para el fondo estelar
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({ length: 45 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.8 + 0.5,
    alpha: Math.random(),
    speed: Math.random() * 0.2 + 0.05
  }));

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(168, 85, 247, ${p.alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#a855f7';
      ctx.fill();

      p.y -= p.speed;
      if (p.y < 0) p.y = canvas.height;
    });

    requestAnimationFrame(animate);
  }
  animate();
}