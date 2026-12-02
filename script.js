/**
 * Vera Brandt Editorial Dossier Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = `panel-${btn.dataset.tab}`;
      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  const auditCards = document.querySelectorAll('.audit-card');
  auditCards.forEach(card => {
    card.addEventListener('click', () => {
      auditCards.forEach(c => c.style.borderColor = 'rgba(255, 255, 255, 0.12)');
      card.style.borderColor = 'var(--accent-red)';
    });
  });

  const soundToggle = document.getElementById('soundToggle');
  const meterSpans = document.querySelectorAll('.audio-meter span');
  let isPlaying = true;

  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      isPlaying = !isPlaying;
      if (isPlaying) {
        meterSpans.forEach(span => span.style.animationPlayState = 'running');
        soundToggle.querySelector('.audio-title').textContent = 'ATMOSPHERE: COLD CANAL & RAIN';
      } else {
        meterSpans.forEach(span => span.style.animationPlayState = 'paused');
        soundToggle.querySelector('.audio-title').textContent = 'ATMOSPHERE: MUTED';
      }
    });
  }
});
