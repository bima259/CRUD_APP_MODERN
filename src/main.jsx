import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";  // penting!

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Particle Background SAO
const canvas = document.getElementById("particle-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;

if (!canvas || !ctx) {
  console.warn("Particle canvas (#particle-canvas) not found; skipping background animation.");
} else {
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  let particles = [];

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1;
      this.speed = Math.random() * 0.7 + 0.3;
    }

    update() {
      this.y -= this.speed;
      if (this.y < 0) this.y = canvas.height;
    }

    draw() {
      ctx.fillStyle = "rgba(0,255,255,0.9)";
      ctx.shadowBlur = 15;
      ctx.shadowColor = "#00eaff";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  for (let i = 0; i < 150; i++) particles.push(new Particle());
  animate();
}
