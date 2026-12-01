/**
 * REPRODUCTOR SPOTIFY CON ARCHIVOS DE AUDIO REALES (.MP3)
 */

// Lista de reproducción con tus canciones
const playlist = [
  {
    title: "Marry Me",
    artist: "Bruno Mars",
    src: "Audio/marry.mp3"
    
  },
  {
    title: "La Magia de Conectar",
    artist: "Eden Muñoz",
    src: "audio/coincidir.mp3"
  },
  {
    title: "Hecha Pa' Mí",
    artist: "Grupo Frontera",
    src: "audio/hechapami.mp3"
  },
  {
    title: "Risk It All For You",
    artist: "Bruno Mars",
    src: "audio/riesgo.mp3"
  },
  {
    title: "Por Primera Vez",
    artist: "Camilo",
    src: "audio/por.mp3"
  },
  {
    title: "Se Me Sale",
    artist: "Grupo Frontera",
    src: "audio/sale.mp3"
  },
  {
    title: "25 Horas",
    artist: "Proyecto Uno",
    src:"audio/horas.mp3"
  },

    
  

];

let currentTrack = 0;
let isPlaying = false;
let audio = new Audio();

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('toggle-play');
  const prevBtn = document.getElementById('prev-track');
  const nextBtn = document.getElementById('next-track');

  // Cargar primera canción
  loadTrack(currentTrack);

  toggleBtn.addEventListener('click', () => {
    if (!isPlaying) {
      playAudio();
    } else {
      pauseAudio();
    }
  });

  prevBtn.addEventListener('click', () => changeTrack(-1));
  nextBtn.addEventListener('click', () => changeTrack(1));

  // Pasar a la siguiente canción automáticamente al terminar
  audio.addEventListener('ended', () => changeTrack(1));

  initVisualizer();
});

function loadTrack(index) {
  audio.src = playlist[index].src;
  document.getElementById('track-title').textContent = playlist[index].title;
  document.getElementById('track-artist').textContent = playlist[index].artist;
}

function playAudio() {
  audio.play().then(() => {
    isPlaying = true;
    document.querySelector('.spotify-player').classList.add('playing');
    document.getElementById('play-icon').setAttribute('data-lucide', 'pause');
    lucide.createIcons();
  }).catch(err => {
    console.error("Error al reproducir el archivo de audio:", err);
  });
}

function pauseAudio() {
  audio.pause();
  isPlaying = false;
  document.querySelector('.spotify-player').classList.remove('playing');
  document.getElementById('play-icon').setAttribute('data-lucide', 'play');
  lucide.createIcons();
}

function changeTrack(direction) {
  currentTrack = (currentTrack + direction + playlist.length) % playlist.length;
  loadTrack(currentTrack);

  if (isPlaying) {
    playAudio();
  }
}

// Ecualizador visual animado
function initVisualizer() {
  const canvas = document.getElementById('visualizer-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const bars = 4;
    const barWidth = 8;
    const gap = 5;

    for (let i = 0; i < bars; i++) {
      const height = isPlaying ? Math.random() * (canvas.height - 5) + 4 : 4;
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(i * (barWidth + gap), canvas.height - height, barWidth, height);
    }
    requestAnimationFrame(draw);
  }
  draw();
}