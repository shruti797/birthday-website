// =============== INDEX PAGE ===============
if (document.getElementById("userForm")) {
  document.getElementById("userForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("nameInput").value.trim();
    const date = document.getElementById("dateInput").value;
    if (!name || !date) return alert("Please enter both fields!");

    localStorage.setItem("userName", name);
    localStorage.setItem("userDate", date);
    window.location.href = "loading.html";
  });
}

// =============== LOADING PAGE ===============
if (document.body.classList.contains("loading-body")) {
  setTimeout(() => {
    window.location.href = "countdown.html";
  }, 2500);
}

// =============== COUNTDOWN PAGE ===============
if (document.body.classList.contains("countdown-body")) {
  const name = localStorage.getItem("userName") || "Friend";
  const date = new Date(localStorage.getItem("userDate"));
  document.getElementById("greeting").textContent = `Hey ${name}! 🎉`;

  const target = new Date(`2025-${date.getMonth() + 1}-${date.getDate()} 00:00:00`).getTime();

  const timer = setInterval(() => {
    const now = new Date().getTime();
    const diff = target - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(mins).padStart(2, "0");
    document.getElementById("seconds").textContent = String(secs).padStart(2, "0");

    if (diff <= 0) {
      clearInterval(timer);
      setTimeout(() => (window.location.href = "cake.html"), 2000);
    }
  }, 1000);
}

// =============== CAKE PAGE ===============
if (document.body.classList.contains("cake-body")) {
  const name = localStorage.getItem("userName") || "Friend";
  document.getElementById("cakeMessage").textContent = `🎉 Happy Birthday, ${name}! 🎂`;

  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confetti = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    r: Math.random() * 6 + 4,
    d: Math.random() * 50,
    color: `hsl(${Math.random() * 360}, 100%, 70%)`,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach((p) => {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.r, p.r);
    });
    update();
    requestAnimationFrame(draw);
  }

  function update() {
    confetti.forEach((p) => {
      p.y += Math.cos(p.d) + 1;
      if (p.y > canvas.height) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
    });
  }
  draw();
}
