/* =========================================================
   IONIC PRO LP
   - ページ内リンクのスムーズスクロール
   - スクロールに合わせたフェードイン
   - ダミーリンク・ダミー購入ボタンの動作
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ページ内リンク（#top / #purchase など） ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return; // ダミーリンクは下で処理

    link.addEventListener('click', (event) => {
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      history.pushState(null, '', targetId);
    });
  });

  /* ---------- ダミーのフッターリンク：ページ先頭へ飛ばないようにする ---------- */
  document.querySelectorAll('[data-dummy-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      alert(`「${link.textContent}」ページは準備中です（制作課題用のダミーリンクです）。`);
    });
  });

  /* ---------- ダミーの購入ボタン ---------- */
  document.querySelectorAll('[data-dummy-purchase]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      alert('ご購入ページは準備中です（制作課題用のダミーボタンです）。');
    });
  });

  /* ---------- スクロールに合わせたフェードイン ---------- */
  const fadeTargets = document.querySelectorAll(
    '.section-header, .features-layout, .comparison-images, .comparison-points, ' +
    '.step-item, .color-card, .spec-table-container, .voice-card, .cta-inner, .series-card'
  );

  if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

  fadeTargets.forEach((el) => el.classList.add('js-fade'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
  );

  fadeTargets.forEach((el) => observer.observe(el));
});
