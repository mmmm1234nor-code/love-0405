/* افکت‌های سایت: عکس بزرگ با ضربدر، ابر، قلب سفید، استیچ‌های شناور و قلبِ لمسی. اینجا دست نزن. */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const small = window.innerWidth < 720;

  initLightbox();
  if (!reduce) effects();

  /* ===== با زدن روی عکس، بزرگ میشه. ضربدر گوشه‌ی بالا می‌بندتش ===== */
  function initLightbox() {
    const css = document.createElement("style");
    css.textContent = `
      .frame img, .photo img { cursor: zoom-in; }
      .frame.missing img, .photo.missing img { cursor: default; }
      .lb { position: fixed; inset: 0; z-index: 100; display: none; flex-direction: column;
            align-items: center; justify-content: center; gap: 12px; padding: 16px;
            background: rgba(15, 35, 75, .9); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
      .lb.open { display: flex; animation: lbIn .25s ease; }
      @keyframes lbIn { from { opacity: 0; } to { opacity: 1; } }
      .lb img { max-width: 94vw; max-height: 80vh; object-fit: contain; border-radius: 14px;
                border: 4px solid #fff; box-shadow: 0 20px 60px rgba(0, 0, 0, .45); }
      .lb p { color: #fff; font-family: "Aref Ruqaa", "Vazirmatn", serif; font-weight: 700;
              font-size: 1.4rem; line-height: 1.7; text-align: center; max-width: 90vw; }
      .lb button { position: absolute; top: max(14px, env(safe-area-inset-top)); right: 14px;
                   width: 46px; height: 46px; border-radius: 50%; border: 0; background: #fff;
                   color: #1d3a6b; font-size: 30px; line-height: 1; cursor: pointer;
                   box-shadow: 0 6px 18px rgba(0, 0, 0, .35); }
    `;
    document.head.appendChild(css);

    const box = document.createElement("div");
    box.className = "lb";
    box.innerHTML = '<button type="button" aria-label="بستن">×</button><img alt=""><p></p>';
    document.body.appendChild(box);
    const big = box.querySelector("img");
    const text = box.querySelector("p");
    let isOpen = false;

    function open(src, caption) {
      big.src = src;
      text.textContent = caption || "";
      text.style.display = caption ? "" : "none";
      box.classList.add("open");
      document.body.style.overflow = "hidden";
      isOpen = true;
    }
    function close() {
      box.classList.remove("open");
      document.body.style.overflow = "";
      isOpen = false;
    }

    document.addEventListener("click", (e) => {
      const img = e.target.closest(".frame img, .photo img");
      if (!img || img.closest(".missing")) return;
      open(img.currentSrc || img.src, img.alt);
    });
    box.addEventListener("click", close);

    /* وقتی عکس بازه، فلش‌ها و کشیدن انگشت صفحه‌ی پشتش رو عوض نکنن */
    document.addEventListener("keydown", (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") close();
      if (e.key.startsWith("Arrow")) e.stopImmediatePropagation();
    });
    ["touchstart", "touchend"].forEach((t) =>
      document.addEventListener(t, (e) => { if (isOpen) e.stopImmediatePropagation(); }, { passive: true })
    );
  }

  /* ===== افکت‌های پس‌زمینه ===== */
  function effects() {
    /* ابرهای نرم */
    for (let i = 0; i < 4; i++) {
      const c = document.createElement("div");
      c.className = "cloud";
      const w = rnd(180, 360);
      c.style.width = w + "px";
      c.style.height = w * 0.28 + "px";
      c.style.top = rnd(4, 78) + "vh";
      c.style.animationDuration = rnd(90, 160) + "s";
      c.style.animationDelay = -rnd(0, 120) + "s";
      document.body.prepend(c);
    }

    /* قلب‌های سفید */
    const hearts = document.createElement("div");
    hearts.className = "hearts";
    hearts.setAttribute("aria-hidden", "true");
    const HEARTS = small ? 14 : 22; // تعداد قلب‌ها
    for (let i = 0; i < HEARTS; i++) {
      const h = document.createElement("span");
      h.textContent = "♥";
      h.style.left = rnd(0, 100) + "%";
      h.style.fontSize = rnd(12, 32) + "px";
      h.style.animationDuration = rnd(12, 26) + "s";
      h.style.animationDelay = -rnd(0, 20) + "s";
      h.style.setProperty("--o", rnd(0.55, 0.95).toFixed(2));
      hearts.appendChild(h);
    }
    document.body.prepend(hearts);

    /* استیچ‌های شناور توی آسمون */
    const list = (window.CONFIG && CONFIG.stickers) || [];
    if (list.length) {
      const drifters = document.createElement("div");
      drifters.className = "drifters";
      drifters.setAttribute("aria-hidden", "true");
      const pool = list.slice().sort(() => Math.random() - 0.5);
      const N = Math.min(pool.length, small ? 5 : 8); // تعداد استیچ‌های شناور
      for (let i = 0; i < N; i++) {
        const d = document.createElement("div");
        d.className = "drift";
        const size = rnd(small ? 56 : 70, small ? 90 : 120);
        d.style.width = size + "px";
        d.style.top = rnd(4, 82) + "vh";
        d.style.animationDuration = rnd(55, 100) + "s";
        d.style.animationDelay = -rnd(0, 90) + "s";
        if (Math.random() < 0.5) d.style.animationDirection = "reverse";
        const img = document.createElement("img");
        img.src = pool[i];
        img.alt = "";
        img.style.animationDuration = rnd(3.5, 6) + "s";
        img.style.animationDelay = -rnd(0, 5) + "s";
        d.appendChild(img);
        drifters.appendChild(d);
      }
      document.body.prepend(drifters);
    }

    /* با لمس صفحه چند تا قلب می‌پره */
    const colors = ["#ff6aa9", "#2f7de1", "#ffffff", "#7cc2ff"];
    document.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a, video, .lb")) return;
      for (let i = 0; i < 7; i++) {
        const s = document.createElement("span");
        s.className = "burst";
        s.textContent = "♥";
        s.style.left = e.clientX + "px";
        s.style.top = e.clientY + "px";
        s.style.color = colors[i % colors.length];
        s.style.setProperty("--dx", rnd(-70, 70) + "px");
        s.style.setProperty("--dy", rnd(-110, -30) + "px");
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 900);
      }
    });
  }
})();
