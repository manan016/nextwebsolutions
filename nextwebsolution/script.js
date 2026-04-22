
// ═══════════════════════════════════════
// CURSOR
// ═══════════════════════════════════════
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; });
(function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
})();
document.querySelectorAll('a, button, .btn, .nav-link, .filter-btn, .service-card, .portfolio-card').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.style.width = '18px'; cursor.style.height = '18px'; ring.style.width = '50px'; ring.style.height = '50px'; });
    el.addEventListener('mouseleave', () => { cursor.style.width = '10px'; cursor.style.height = '10px'; ring.style.width = '36px'; ring.style.height = '36px'; });
});

// ═══════════════════════════════════════
// ROUTER
// ═══════════════════════════════════════
function navigate(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link, .mobile-link').forEach(l => l.classList.remove('active'));
    document.getElementById('page-' + page).classList.add('active');
    document.querySelectorAll('.nav-link, .mobile-link').forEach(l => {
        if (l.getAttribute('onclick') && l.getAttribute('onclick').includes("'" + page + "'")) l.classList.add('active');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(initReveal, 100);
    // Update aria-current
    document.querySelectorAll('.nav-link').forEach(l => {
        l.removeAttribute('aria-current');
        if (l.getAttribute('onclick') && l.getAttribute('onclick').includes("'" + page + "'")) l.setAttribute('aria-current', 'page');
    });
}

// ═══════════════════════════════════════
// MOBILE MENU
// ═══════════════════════════════════════
let menuOpen = false;
function toggleMenu() {
    menuOpen = !menuOpen;
    const menu = document.getElementById('mobileMenu');
    const btn = document.querySelector('.hamburger');
    menu.classList.toggle('open', menuOpen);
    btn.setAttribute('aria-expanded', menuOpen);
    const spans = btn.querySelectorAll('span');
    if (menuOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
}

// ═══════════════════════════════════════
// PORTFOLIO FILTERS
// ═══════════════════════════════════════
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// ═══════════════════════════════════════
// SCROLL REVEAL
// ═══════════════════════════════════════
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => { if (!el.classList.contains('visible')) observer.observe(el); });
}
initReveal();

// ═══════════════════════════════════════
// FORM SUBMIT
// ═══════════════════════════════════════
function submitForm(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const firstName = document.getElementById('firstName').value;
    const service = document.getElementById('service').value;
    if (!firstName || !email || !service) {
        alert('Please fill in all required fields.');
        return;
    }
    const btn = e.target;
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
        btn.textContent = '✓ Sent!';
        btn.style.background = 'rgba(184,240,74,0.2)';
        btn.style.color = 'var(--green)';
        btn.style.border = '1.5px solid var(--green)';
        document.getElementById('successMsg').classList.add('show');
    }, 1200);
}

// ═══════════════════════════════════════
// NAVBAR SCROLL EFFECT
// ═══════════════════════════════════════
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    nav.style.background = window.scrollY > 20 ? 'rgba(5,5,5,0.97)' : 'rgba(5,5,5,0.85)';
});
