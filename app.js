(() => {
  const CONFETTI_COLORS = [
    "#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c",
    "#4dabf7", "#9775fa", "#f06595", "#ff922b",
    "#20c997", "#748ffc", "#f783ac", "#63e6be",
  ];

  function rand(min, max){ return Math.random() * (max - min) + min; }

  const confettiHost = document.getElementById("confetti-host");
  const particleHost = document.getElementById("particle-host");

  function generateConfetti(count){
    return Array.from({length: count}, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      delay: Math.random() * 3,
      size: rand(6, 14),
      rotation: rand(0, 360)
    }));
  }

  const confettiPieces = generateConfetti(60);

  function renderConfetti(){
    if (!confettiHost) return;
    confettiHost.innerHTML = "";
    confettiPieces.forEach((piece, idx) => {
      const el = document.createElement("div");
      el.className = "confetti-piece" + (idx % 2 === 0 ? " alt" : "");
      el.style.left = piece.left + "%";
      el.style.top = (-10 - Math.random() * 20) + "vh";
      el.style.width = piece.size + "px";
      el.style.height = piece.size + "px";
      el.style.backgroundColor = piece.color;
      el.style.animationDelay = piece.delay + "s";
      el.style.animationDuration = (3 + Math.random() * 4) + "s";
      el.style.transform = "rotate(" + piece.rotation + "deg)";
      el.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      confettiHost.appendChild(el);
    });
  }

  const emojis = ["✨", "⭐", "💖", "🎉", "🎊", "🌟", "💕", "🦋"];

  function addParticle(x, y){
    if (!particleHost) return;
    const el = document.createElement("div");
    el.className = "floating-particle";
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = x + "px";
    el.style.top = y + "px";
    const id = Date.now() + Math.random();
    el.dataset.id = id;
    particleHost.appendChild(el);

    setTimeout(() => {
      const node = particleHost.querySelector('[data-id="' + id + '"]');
      if (node) node.remove();
    }, 2000);
  }

  const cakeWrap = document.getElementById("cake-wrap");
  const candleButton = document.getElementById("candle-button");
  let candleLit = true;

  function setCakeVisible(visible){
    if (!cakeWrap) return;
    cakeWrap.style.opacity = visible ? "1" : "0";
    cakeWrap.style.transform = visible ? "scale(1)" : "scale(.5)";
  }

  function renderCandles(){
    if (!candleButton) return;
    const flames = candleButton.querySelectorAll(".flame");
    flames.forEach((f) => {
      const inner = f.querySelector(".flame-inner");
      const smoke = f.querySelector(".smoke");
      if (!inner || !smoke) return;
      if (candleLit){
        inner.style.display = "block";
        smoke.style.display = "none";
        f.classList.add("animate-candle-flicker");
      } else {
        inner.style.display = "none";
        smoke.style.display = "block";
        f.classList.remove("animate-candle-flicker");
      }
    });

    const hint = candleButton.querySelector("#candle-hint");
    if (hint){
      hint.textContent = candleLit ? "👆 Klik lilin untuk meniupnya!" : "👆 Klik untuk nyalakan lagi!";
    }
  }

  // show cake after delay
  setCakeVisible(false);
  setTimeout(() => setCakeVisible(true), 500);

  function toggleCandle(){
    candleLit = !candleLit;
    renderCandles();
  }

  // Candle click
  if (candleButton){
    candleButton.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleCandle();
    });
  }

  // Main click: add particles
  document.addEventListener("click", (e) => {
    addParticle(e.clientX, e.clientY);
  });

  // Initial render
  renderConfetti();
  renderCandles();
})();

