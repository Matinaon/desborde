// --- 1. Temporizador de Inicio (Sincronización de Iluminación, Desbloqueo y Aleatoriedad) ---
window.addEventListener('DOMContentLoaded', () => {
  
  // Lógica para posicionar aleatoriamente los objetos con clase 'random-pos'
  const randomObjects = document.querySelectorAll('.draggable.random-pos');

  randomObjects.forEach(obj => {
      // Genera un porcentaje al azar entre -15% y 85% para obligar a los objetos a colonizar las esquinas
      const randomTop = Math.floor(Math.random() * 100) - 15;
      const randomLeft = Math.floor(Math.random() * 100) - 15;
      
      // Aplicamos los valores aleatorios pisando el estilo del HTML
      obj.style.top = `${randomTop}%`;
      obj.style.left = `${randomLeft}%`;
  });

  const intro = document.getElementById('intro-overlay');
  const objects = document.querySelectorAll('.draggable');
  const darkness = document.getElementById('darkness-overlay');
  
  // === AGREGADO: Obtenemos la referencia al fondo interactivo ===
  const fondoInteractivo = document.getElementById('fondo-interactivo');

  // A los 3 segundos, iniciamos la transición
  setTimeout(() => {
      if (intro) intro.classList.add('fade-out');
      if (darkness) darkness.classList.add('fade-out');

      // === AGREGADO: Desbloqueamos el botón de fondo gris/rosa para que sea clickeable ===
      if (fondoInteractivo) {
          fondoInteractivo.classList.remove('locked');
          fondoInteractivo.classList.add('unlocked');
      }

      objects.forEach(obj => {
          obj.classList.remove('locked');
          obj.classList.add('unlocked');
      });
  }, 3000); // 3 segundos exactos
});

// --- 2. Sistema de Arrastre Libre (Drag & Drop) ---
const draggables = document.querySelectorAll('.draggable');
let activeElement = null;
let startX = 0, startY = 0;
let initialX = 0, initialY = 0;
let highestZ = 50; // Control de capas para traer al frente

draggables.forEach(el => {
  el.addEventListener('mousedown', dragStart);
  el.addEventListener('touchstart', dragStart, { passive: false });
});

function dragStart(e) {
  if (!e.currentTarget.classList.contains('unlocked')) return;

  activeElement = e.currentTarget;
  
  highestZ++;
  activeElement.style.zIndex = highestZ;

  const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
  const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;

  startX = clientX;
  startY = clientY;

  // Convertimos correctamente el porcentaje dinámico a píxeles exactos al hacer click/touch
  if (activeElement.style.left.includes('%')) {
      initialX = activeElement.offsetLeft;
      initialY = activeElement.offsetTop;
  } else {
      initialX = parseFloat(activeElement.style.left) || activeElement.offsetLeft;
      initialY = parseFloat(activeElement.style.top) || activeElement.offsetTop;
  }

  document.addEventListener('mousemove', dragMove);
  document.addEventListener('mouseup', dragEnd);
  document.addEventListener('touchmove', dragMove, { passive: false });
  document.addEventListener('touchend', dragEnd);
}

function dragMove(e) {
  if (!activeElement) return;
  e.preventDefault(); // Evita que la pantalla se mueva en celulares

  const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
  const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;

  const deltaX = clientX - startX;
  const deltaY = clientY - startY;

  activeElement.style.left = `${initialX + deltaX}px`;
  activeElement.style.top = `${initialY + deltaY}px`;
}

function dragEnd() {
  if (!activeElement) return;

  activeElement = null;
  // Limpiar por completo los oyentes globales para que el objeto se suelte en el acto
  document.removeEventListener('mousemove', dragMove);
  document.removeEventListener('mouseup', dragEnd);
  document.removeEventListener('touchmove', dragMove);
  document.removeEventListener('touchend', dragEnd);
}