/**
 * MÓDULO DE COMENTARIOS CON PERSISTENCIA EN LOCALSTORAGE
 */

function initCommentsModule(sectionKey) {
  const submitBtn = document.getElementById('btn-add-comment');
  const textarea = document.getElementById('comment-text');
  const commentsContainer = document.getElementById('comments-list');

  if (!submitBtn || !textarea || !commentsContainer) return;

  const storageKey = `comments_${sectionKey}`;

  // Cargar comentarios existentes
  const loadComments = () => {
    const comments = JSON.parse(localStorage.getItem(storageKey) || '[]');
    commentsContainer.innerHTML = comments.map(c => `
      <div class="comment-item">
        <div class="comment-header">
          <strong>${c.author}</strong>
          <span>${c.date}</span>
        </div>
        <p class="story-text" style="font-size: 0.95rem; margin:0;">${c.text}</p>
      </div>
    `).join('');
  };

  loadComments();

  submitBtn.addEventListener('click', () => {
    const text = textarea.value.trim();
    if (!text) return;

    const newComment = {
      author: 'Daniel / Gaby',
      text: text,
      date: new Date().toLocaleDateString('es-GT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    };

    const comments = JSON.parse(localStorage.getItem(storageKey) || '[]');
    comments.unshift(newComment);
    localStorage.setItem(storageKey, JSON.stringify(comments));

    textarea.value = '';
    loadComments();
  });
}

// Vinculación del Lightbox para imágenes de la Galería
function bindGalleryLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.lightbox-close');

  document.querySelectorAll('.photo-card img').forEach(img => {
    img.addEventListener('click', () => {
      lightbox.classList.add('active');
      lightboxImg.src = img.src;
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });
  }
}