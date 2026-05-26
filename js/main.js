(function () {

  // ---- procedural star field ----
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const container = document.getElementById('stars');
  container.appendChild(canvas);

  let W, H, stars = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildStars();
    drawStars();
  }

  function buildStars() {
    stars = [];
    const count = Math.floor((W * H) / 4200);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.5 + 0.3,
        twinkle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.018 + 0.006,
        hue: ['#ffffff','#aaddff','#ffddaa','#ffaacc'][Math.floor(Math.random()*4)]
      });
    }
  }

  function drawStars() {
    ctx.clearRect(0, 0, W, H);
    const now = performance.now() / 1000;
    stars.forEach(s => {
      const alpha = s.a * (0.6 + 0.4 * Math.sin(now * s.speed * 60 + s.twinkle));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.hue;
      ctx.globalAlpha = alpha;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function tick() {
    drawStars();
    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  resize();
  tick();


  // ---- HUD O2 counter drift ----
  const o2El = document.getElementById('o2');
  let o2Base = 98.0;

  setInterval(() => {
    const drift = (Math.random() - 0.5) * 0.3;
    o2Base = Math.min(99.9, Math.max(96.5, o2Base + drift));
    o2El.textContent = o2Base.toFixed(1) + '%';
  }, 2200);


  // ---- mouse parallax on octocat ----
  const wrap = document.getElementById('octowrap');
  const img  = document.getElementById('octocat-img');
  let lerpX = 0, lerpY = 0, rawX = 0, rawY = 0;
  let dragging = false, dragOx = 0, dragOy = 0, posX = 0, posY = 0;

  document.addEventListener('mousemove', e => {
    if (dragging) return;
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    rawX = (e.clientX - cx) / cx * 9;
    rawY = (e.clientY - cy) / cy * 6;
  });

  // drag to toss
  img.addEventListener('mousedown', e => {
    dragging = true;
    dragOx = e.clientX - posX;
    dragOy = e.clientY - posY;
    img.style.cursor = 'grabbing';
  });

  document.addEventListener('mousemove', e => {
    if (!dragging) return;
    posX = e.clientX - dragOx;
    posY = e.clientY - dragOy;
  });

  document.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    img.style.cursor = 'grab';
    // spring back
    const snap = () => {
      posX *= 0.82;
      posY *= 0.82;
      if (Math.abs(posX) > 0.5 || Math.abs(posY) > 0.5) requestAnimationFrame(snap);
      else { posX = 0; posY = 0; }
    };
    snap();
  });

  // lerp loop
  (function loop() {
    if (!dragging) {
      lerpX += (rawX - lerpX) * 0.05;
      lerpY += (rawY - lerpY) * 0.05;
      img.style.transform = `translate(${lerpX + posX}px, ${lerpY + posY}px)`;
    } else {
      img.style.transform = `translate(${posX}px, ${posY}px)`;
    }
    requestAnimationFrame(loop);
  })();


  // ---- section fade-in on scroll ----
  const sections = document.querySelectorAll('section, .site-header');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(28px)';
    s.style.transition = 'opacity .6s ease, transform .6s ease';
    io.observe(s);
  });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.visible').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  });

  // manual trigger for already-visible items
  setTimeout(() => {
    sections.forEach(s => {
      const rect = s.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        s.style.opacity = '1';
        s.style.transform = 'none';
      }
    });
  }, 60);

})();
