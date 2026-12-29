// ==========================================
// Project Data
// ==========================================
var P = [
  [
    "Arogya Narayan",
    "Hospital Management System",
    "Client",
    "Secure admin dashboards for patient records with validation, error handling and async REST APIs (filtering, pagination). Reusable React components and role-based access.",
    ["React", "Role-based access", "REST API"],
    ""
  ],
  [
    "SAMS",
    "School Management System",
    "Client",
    "Responsive school website simplifying admissions, with modules for details, sports, activities and testimonials.",
    ["HTML", "CSS", "Bootstrap", "React.js"],
    ""
  ],
  [
    "SecurXperts Website",
    "Company website",
    "Company",
    "Official company website for SecurXperts Technologies built with React, featuring responsive pages and reusable UI components.",
    ["React.js", "HTML", "CSS", "JS"],
    "https://securxperts.com/"
  ],
  [
    "Lens & Lights Media",
    "Advertisement landing page",
    "Web",
    "Responsive advertisement landing page with a modern design.",
    ["HTML", "CSS", "JS"],
    ""
  ],
  [
    "SecurXperts Ads",
    "Company landing page",
    "Web",
    "Responsive company advertisement landing page for SecurXperts Technologies.",
    ["HTML", "CSS", "JS"],
    ""
  ]
];

var Q = [
  [
    "DHRUVANTHEERA",
    "Constructions website",
    "Personal",
    "Premium construction website with a cinematic video intro, architectural portfolio, testimonials and a booking and enquiry system.",
    ["HTML5", "CSS3", "JavaScript"],
    "https://dhruvantheeraconstructions.vercel.app/"
  ],
  [
    "Trinetra",
    "Shopping website",
    "Next.js",
    "Modern e-commerce platform with sleek UI and dynamic product displays.",
    ["Next.js"],
    "https://my-app-gilt-nu-80.vercel.app/"
  ],
  [
    "SkillSwapper",
    "Skill exchange platform",
    "Web",
    "Connects people to exchange skills. User and Admin panels are in progress with React.js.",
    ["HTML", "CSS", "JS"],
    "https://skill-swapper-seven.vercel.app/"
  ],
  [
    "Sales Register",
    "Sales tracker with charts",
    "Web",
    "Authentication, daily sales logging and bar and pie chart visualization.",
    ["JS", "Chart.js"],
    "https://grshetty.github.io/SalesRegister/"
  ],
  // [
  //   "Secured Login",
  //   "VAPT-minded login form",
  //   "UI",
  //   "Input sanitation, password visibility controls and response validation.",
  //   ["HTML", "CSS", "JS"],
  //   "https://grshetty.github.io/loginform/"
  // ],
  // [
  //   "Animated Login",
  //   "Glassmorphism login UI",
  //   "UI",
  //   "Floating labels, hover glow transitions and dynamic focus effects.",
  //   ["HTML", "CSS", "JS"],
  //   "https://grshetty.github.io/AnimatedLoginForm/"
  // ],
  // [
  //   "Archery Game",
  //   "Browser sports game",
  //   "Game",
  //   "Particle collisions and haptic feedback on bullseyes, with 20 starting arrows.",
  //   ["HTML", "CSS", "JS"],
  //   "https://grshetty.github.io/ArcheryGame/"
  // ],
  // [
  //   "Snake Game",
  //   "Arcade classic",
  //   "Game",
  //   "Speed levels, food spawning and persistent high scores.",
  //   ["HTML", "CSS", "JS"],
  //   "https://grshetty.github.io/SnakeGame/"
  // ],
  // [
  //   "Road Crossing",
  //   "Arcade game",
  //   "Game",
  //   "Multi-lane obstacles with progressive speed scaling and high scores.",
  //   ["HTML", "CSS", "JS"],
  //   "https://grshetty.github.io/RoadCrossGame/"
  // ]
];

// ==========================================
// Render Projects & Experiments
// ==========================================
var idx = 0, D = [];

function rows(id, a) {
  var el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = a.map(function(p) {
    var i = idx++;
    D[i] = p;
    var n = ('0' + (i + 1)).slice(-2);
    return '<div class="pr rv" data-i="' + i + '">' +
      '<span class="n">' + n + '</span>' +
      '<h3 class="serif">' + p[0] + '</h3>' +
      '<span class="k">' + p[1] + '</span>' +
      '<span class="ar">→</span>' +
      '<p class="d">' + p[3] + '</p>' +
      '</div>';
  }).join('');
}

rows('pro', P);
rows('per', Q);

// ==========================================
// Project Hover Preview Card
// ==========================================
var pv = document.getElementById('pv');
var px = 0, py = 0, tx = 0, ty = 0;
var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

document.querySelectorAll('.pr').forEach(function(r) {
  var p = D[+r.dataset.i];

  r.addEventListener('mouseenter', function() {
    var h = (+r.dataset.i * 47 + 12) % 360;
    document.getElementById('pt').style.background = 'linear-gradient(135deg,hsl(' + h + ',80%,55%),hsl(' + (h + 50) + ',80%,40%))';
    document.getElementById('pt').textContent = ('0' + (+r.dataset.i + 1)).slice(-2);
    document.getElementById('pd').textContent = p[3];
    document.getElementById('pg').innerHTML = p[4].map(function(t) {
      return '<span>' + t + '</span>';
    }).join('');
    pv.classList.add('on');
  });

  r.addEventListener('mouseleave', function() {
    pv.classList.remove('on');
  });

  r.addEventListener('mousemove', function(e) {
    tx = e.clientX + 24;
    ty = e.clientY - 90;
    if (tx + 310 > innerWidth) tx = e.clientX - 314;
    if (ty < 80) ty = 80;
    if (ty + 290 > innerHeight) ty = innerHeight - 290;
  });

  if (p[5]) {
    r.addEventListener('click', function() {
      window.open(p[5], '_blank', 'noopener');
    });
  }
});

(function m() {
  px += (tx - px) * 0.15;
  py += (ty - py) * 0.15;
  if (pv) {
    pv.style.left = px + 'px';
    pv.style.top = py + 'px';
  }
  requestAnimationFrame(m);
})();

// ==========================================
// Skills Badges
// ==========================================
var sk = [
  "React.js", "Next.js", "JavaScript", "HTML5", "CSS3",
  "Tailwind CSS", "Bootstrap", "Git & GitHub", "Vercel",
  "Postman", "Figma", "REST APIs"
];
var skEl = document.getElementById('sk');
if (skEl) {
  skEl.innerHTML = sk.map(function(s) {
    return '<span>' + s + '</span>';
  }).join('');
}

// ==========================================
// Infinite Marquee
// ==========================================
var w = ["React", "Next.js", "Tailwind", "JavaScript", "Figma to code", "Responsive", "REST APIs", "Clean UI"];
var trEl = document.getElementById('tr');
if (trEl) {
  trEl.innerHTML = w.concat(w).map(function(s) {
    return '<span>' + s + '</span>';
  }).join('');
}

// ==========================================
// Live IST Clock
// ==========================================
function clk() {
  try {
    var clkEl = document.getElementById('clk');
    if (clkEl) {
      clkEl.textContent = new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Kolkata'
      }) + ' IST';
    }
  } catch (e) {}
}
clk();
setInterval(clk, 30000);

// ==========================================
// Preloader Animation
// ==========================================
setTimeout(function() {
  var ld = document.getElementById('ld');
  if (ld) ld.classList.add('go');
  document.body.classList.add('ready');
}, reduce ? 0 : 1400);

// ==========================================
// Scroll Reveal & Animated Counters
// ==========================================
var io = new IntersectionObserver(function(es) {
  es.forEach(function(e) {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
      e.target.querySelectorAll('[data-n]').forEach(cnt);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.rv').forEach(function(el) {
  io.observe(el);
});

function cnt(el) {
  var n = +el.dataset.n, t0 = null;
  function f(t) {
    if (!t0) t0 = t;
    var p = Math.min((t - t0) / 1500, 1);
    el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + (p === 1 ? '+' : '');
    if (p < 1) requestAnimationFrame(f);
  }
  if (reduce) {
    el.textContent = n + '+';
  } else {
    requestAnimationFrame(f);
  }
}

// ==========================================
// Theme Toggle (Dark / Light)
// ==========================================
var root = document.documentElement;
try {
  var s = localStorage.getItem('theme');
  if (s) root.setAttribute('data-theme', s);
} catch (e) {}

var tgBtn = document.getElementById('tg');
if (tgBtn) {
  tgBtn.onclick = function() {
    var cur = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch (e) {}
  };
}

// ==========================================
// Back to Top Button
// ==========================================
var up = document.getElementById('up');
function onScroll() {
  if (up) {
    up.classList.toggle('show', (window.pageYOffset || document.documentElement.scrollTop) > 400);
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

if (up) {
  up.onclick = function() {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };
}

// ==========================================
// Mobile Menu Toggle
// ==========================================
var mb = document.getElementById('mb');
var mm = document.getElementById('mm');

function menu(openState) {
  if (!mm || !mb) return;
  mm.classList.toggle('open', openState);
  mb.setAttribute('aria-expanded', openState);
  mb.textContent = openState ? 'Close' : 'Menu';
}

if (mb && mm) {
  mb.onclick = function() {
    menu(!mm.classList.contains('open'));
  };
  mm.addEventListener('click', function(e) {
    if (e.target.tagName === 'A') menu(false);
  });
  addEventListener('resize', function() {
    if (innerWidth > 760) menu(false);
  });
}

