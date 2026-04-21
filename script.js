/* ══════════════════════════════════════════
   Happy Birthday My Love 💕 — script.js
   ══════════════════════════════════════════ */

// ═══════════════════════════════
//  NAVIGATION — single source of truth
// ═══════════════════════════════
var currentScreen = 'otp-screen';

function nav(targetId) {
  if (targetId === currentScreen) return;
  var cur = document.getElementById(currentScreen);
  var nxt = document.getElementById(targetId);
  if (!nxt) return;
  cur.classList.remove('active');
  nxt.classList.add('active');
  currentScreen = targetId;
  onEnter(targetId);
}

function onEnter(id) {
  if (id === 'stars-screen')  buildStars();
  if (id === 'hbd-screen')    startHBD();
  if (id === 'cake-screen')   resetCandles();
  if (id === 'video-screen')  startVideo();
  if (id === 'camera-screen') { var v = document.getElementById('surprise-video'); if (v) { v.pause(); } }
}

// ═══════════════════════════════
//  PARTICLES
// ═══════════════════════════════
var canvas = document.getElementById('particles');
var ctx = canvas.getContext('2d');
var pts = [];

function resizeCv() { canvas.width = innerWidth; canvas.height = innerHeight; }
resizeCv();
addEventListener('resize', resizeCv);

var COLS = ['#ff6b9d', '#c39bd3', '#ffd700', '#ff8fb1', '#9b59b6', '#ff4081'];

function mkPt() {
  return {
    x: Math.random() * canvas.width,
    y: canvas.height + 10,
    sz: Math.random() * 4 + 2,
    color: COLS[Math.floor(Math.random() * COLS.length)],
    sp: Math.random() * 1.2 + 0.4,
    dr: Math.random() * 1.6 - 0.8,
    heart: Math.random() > 0.5
  };
}

for (var i = 0; i < 30; i++) pts.push(mkPt());

function drawHeart(x, y, s, c) {
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x, y - s / 2, x - s, y - s / 2, x - s, y);
  ctx.bezierCurveTo(x - s, y + s / 2, x, y + s, x, y + s * 1.2);
  ctx.bezierCurveTo(x, y + s, x + s, y + s / 2, x + s, y);
  ctx.bezierCurveTo(x + s, y - s / 2, x, y - s / 2, x, y);
  ctx.fill();
}

function animPts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pts.forEach(function(p, i) {
    p.y -= p.sp;
    p.x += p.dr * 0.2;
    ctx.globalAlpha = 0.55;
    if (p.heart) {
      drawHeart(p.x, p.y, p.sz, p.color);
    } else {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.sz, 0, Math.PI * 2);
      ctx.fill();
    }
    if (p.y < -20) pts[i] = mkPt();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animPts);
}
animPts();

// ═══════════════════════════════
//  OTP
// ═══════════════════════════════
var otpVal = '';
var OTP = '2204'; // ← change to her birthday DDMM

function kp(k) {
  if (otpVal.length >= 4) return;
  otpVal += k;
  renderOTP();
  if (otpVal.length === 4) setTimeout(checkOTP, 350);
}

function kdel() {
  otpVal = otpVal.slice(0, -1);
  renderOTP();
  document.getElementById('otp-hint').textContent = '';
}

function renderOTP() {
  for (var i = 0; i < 4; i++) {
    var b = document.getElementById('b' + i);
    if (i < otpVal.length) { b.textContent = '●'; b.classList.add('filled'); }
    else { b.textContent = ''; b.classList.remove('filled'); }
  }
}

function checkOTP() {
  if (otpVal === OTP) {
    document.querySelectorAll('.otp-box').forEach(function(b) {
      b.style.borderColor = '#1abc9c';
      b.style.background = 'rgba(26,188,156,0.2)';
      b.style.boxShadow = '0 0 14px rgba(26,188,156,0.4)';
    });
    setTimeout(function() { nav('video-screen'); }, 700);
  } else {
    document.querySelectorAll('.otp-box').forEach(function(b) { b.classList.add('shake'); });
    document.getElementById('otp-hint').textContent = 'Try again! 💕';
    setTimeout(function() {
      document.querySelectorAll('.otp-box').forEach(function(b) {
        b.classList.remove('shake');
        b.textContent = '';
        b.classList.remove('filled');
      });
      otpVal = '';
    }, 500);
  }
}

// ═══════════════════════════════
//  VIDEO
// ═══════════════════════════════
function startVideo() {
  var vid = document.getElementById('surprise-video');
  var bar = document.getElementById('video-progress-bar');
  if (!vid) return;
  vid.currentTime = 0;
  vid.play().catch(function() {
    // Autoplay blocked — show tap-to-play
    document.getElementById('video-skip-btn').textContent = '▶ Tap to Play';
    document.getElementById('video-skip-btn').onclick = function() {
      vid.play();
      document.getElementById('video-skip-btn').textContent = 'Skip ➜';
      document.getElementById('video-skip-btn').onclick = goToCamera;
    };
  });
  vid.ontimeupdate = function() {
    if (vid.duration) {
      bar.style.width = (vid.currentTime / vid.duration * 100) + '%';
    }
  };
  vid.onended = function() {
    goToCamera();
  };
}

function goToCamera() {
  var vid = document.getElementById('surprise-video');
  if (vid) { vid.pause(); }
  nav('camera-screen');
}

// ═══════════════════════════════
//  CAMERA
// ═══════════════════════════════
var clicked = false;

function doClick() {
  if (clicked) return;
  clicked = true;
  var btn = document.getElementById('click-btn');
  btn.disabled = true;
  btn.textContent = '📸 Clicking...';

  // White flash
  var fl = document.createElement('div');
  fl.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:#fff;z-index:999;pointer-events:none;transition:opacity 0.5s ease;';
  document.body.appendChild(fl);
  setTimeout(function() { fl.style.opacity = '0'; }, 80);
  setTimeout(function() { fl.remove(); }, 600);

  // Reveal photo after flash
  setTimeout(function() {
    var slot = document.getElementById('photo-reveal');
    slot.classList.add('show');

    // Fade out title + sub
    setTimeout(function() {
      document.getElementById('cam-title').style.opacity = '0';
      document.getElementById('cam-sub').style.opacity = '0';
    }, 700);

    // Show Continue button
    setTimeout(function() {
      btn.textContent = '✨ Beautiful!';
      document.getElementById('cam-next-btn').style.display = 'block';
    }, 1000);
  }, 500);
}

// ═══════════════════════════════
//  STARS
// ═══════════════════════════════
function buildStars() {
  var cont = document.getElementById('stars-container');
  cont.innerHTML = '';
  var icons = ['⭐', '🌟', '✨', '💫', '🌠', '⚡'];
  for (var i = 0; i < 55; i++) {
    var s = document.createElement('div');
    s.className = 'star-el';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.fontSize = (Math.random() * 22 + 10) + 'px';
    s.style.animationDuration = (Math.random() * 2 + 1) + 's';
    s.style.animationDelay = (Math.random() * 2) + 's';
    s.textContent = icons[Math.floor(Math.random() * icons.length)];
    cont.appendChild(s);
  }
}

// ═══════════════════════════════
//  CAKE / BLOW
// ═══════════════════════════════
function resetCandles() {
  document.querySelectorAll('#flames .candle-flame').forEach(function(f) {
    f.style.opacity = '1';
  });
  document.getElementById('blow-btn').style.display = 'block';
}

function doBlow() {
  var flames = document.querySelectorAll('#flames .candle-flame');
  flames.forEach(function(f, i) {
    setTimeout(function() { f.style.transition = 'opacity 0.3s'; f.style.opacity = '0'; }, i * 80);
  });
  confetti();
  document.getElementById('blow-btn').style.display = 'none';
  setTimeout(function() { nav('hbd-screen'); }, 1600);
}

function confetti() {
  var cols = ['#ff6b9d', '#ffd700', '#9b59b6', '#1abc9c', '#ff4081', '#fff'];
  for (var i = 0; i < 70; i++) {
    (function(idx) {
      setTimeout(function() {
        var c = document.createElement('div');
        c.className = 'confetti-piece';
        c.style.left = Math.random() * 100 + 'vw';
        c.style.top = '-20px';
        c.style.background = cols[Math.floor(Math.random() * cols.length)];
        c.style.width = (Math.random() * 9 + 4) + 'px';
        c.style.height = (Math.random() * 9 + 4) + 'px';
        c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        c.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
        document.body.appendChild(c);
        setTimeout(function() { c.remove(); }, 3500);
      }, idx * 28);
    })(i);
  }
}

// ═══════════════════════════════
//  HBD
// ═══════════════════════════════
function startHBD() {
  var rain = document.getElementById('hearts-rain');
  rain.innerHTML = '';
  var hArr = ['💕', '💖', '💗', '💝', '❤️', '🌹', '✨', '💫'];
  for (var i = 0; i < 22; i++) {
    var h = document.createElement('div');
    h.className = 'heart-fall';
    h.style.left = Math.random() * 100 + '%';
    h.style.fontSize = (Math.random() * 14 + 10) + 'px';
    h.style.animationDuration = (Math.random() * 4 + 3) + 's';
    h.style.animationDelay = (Math.random() * 3) + 's';
    h.textContent = hArr[Math.floor(Math.random() * hArr.length)];
    rain.appendChild(h);
  }
  // Staggered text reveal
  setTimeout(function() { document.getElementById('hbd-l1').style.opacity = '1'; }, 500);
  setTimeout(function() { document.getElementById('hbd-l2').style.opacity = '1'; }, 1200);
  setTimeout(function() { document.getElementById('hbd-l3').style.opacity = '1'; }, 1900);
  setTimeout(function() { document.getElementById('hbd-next').style.opacity = '1'; }, 2800);
}

// ═══════════════════════════════
//  MUSIC
// ═══════════════════════════════
var playing = false;

function doPlay() {
  var audio = document.getElementById('bg-audio');
  var disc = document.getElementById('cd-disc');
  var icon = document.getElementById('play-icon');
  if (!playing) {
    audio.play().catch(function() {});
    disc.style.animationPlayState = 'running';
    icon.textContent = '⏸';
    playing = true;
  } else {
    audio.pause();
    disc.style.animationPlayState = 'paused';
    icon.textContent = '▶';
    playing = false;
  }
}

// ═══════════════════════════════
//  PANDA BLINK
// ═══════════════════════════════
setInterval(function() {
  document.querySelectorAll('#otp-screen circle[r="7"]').forEach(function(e) {
    e.setAttribute('ry', '0.5');
    setTimeout(function() { e.removeAttribute('ry'); }, 130);
  });
}, 3200);
