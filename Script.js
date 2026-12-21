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

// === AUTO AMBIL FOTO & VIDEO DARI GITHUB ===
// Kamu cukup upload file .jpg/.png/.mp4 ke repo ini, satu-satu juga boleh.
// Nama file bebas, tidak perlu diubah di kode.
// Foto pertama (urut nama) = hero/avatar/profile/loading
// Video urut nama = Server 01, 02, 03
const GITHUB_USER = "Rif0202";
const GITHUB_REPO = "Playing-condo";

async function autoLoadMedia() {
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_USER}/${GITHUB_REPO}/contents/`);
    if (!res.ok) return;
    const files = await res.json();
    const byName = (a,b)=>a.name.localeCompare(b.name, undefined, {numeric:true});
    const images = files.filter(f=>/\.(jpe?g|png|webp|gif)$/i.test(f.name)).sort(byName);
    const videos = files.filter(f=>/\.(mp4|webm|mov)$/i.test(f.name)).sort(byName);

    document.querySelectorAll('[data-auto-img]').forEach(el=>{
      const img = images[Number(el.dataset.autoImg)] || images[0];
      if (img) { el.src = img.download_url; el.style.display=''; el.style.visibility='visible'; }
    });
    document.querySelectorAll('[data-auto-video]').forEach(el=>{
      const vid = videos[Number(el.dataset.autoVideo)];
      if (vid) { el.src = vid.download_url; el.closest('video')?.load(); }
    });
    console.log('Foto terdeteksi:', images.map(f=>f.name));
    console.log('Video terdeteksi:', videos.map(f=>f.name));
  } catch(e){ console.error(e); }
}
autoLoadMedia();
