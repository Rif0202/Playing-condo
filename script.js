// Loading animation
const loader = document.getElementById('loader');
const bar = document.getElementById('progressBar');
const label = document.getElementById('progressText');
let progress = 0;
const timer = setInterval(() => {
  progress = Math.min(100, progress + Math.floor(Math.random() * 8) + 3);
  bar.style.width = progress + '%';
  label.textContent = progress + '%';
  if (progress >= 100) {
    clearInterval(timer);
    setTimeout(() => loader.classList.add('done'), 450);
  }
}, 110);
