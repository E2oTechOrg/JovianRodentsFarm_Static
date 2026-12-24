const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('header nav').classList.toggle('open'));

const slides = $$('.slide');
if (slides.length) {
  let cur = 0, timer;
  slides.forEach(() => $('.dots').append(document.createElement('button')));
  const dots = $$('.dots button');
  const go = n => {
    cur = n % slides.length;
    slides.forEach((s, i) => s.classList.toggle('on', i === cur));
    dots.forEach((d, i) => d.classList.toggle('on', i === cur));
    clearInterval(timer);
    if (!still) timer = setInterval(() => go(cur + 1), 5500);
  };
  dots.forEach((d, i) => { d.ariaLabel = 'Slide ' + (i + 1); d.onclick = () => go(i); });
  go(0);
}

$$('.pick').forEach(b => b.onclick = () => {
  $$('.pick').forEach(x => x.classList.toggle('on', x === b));
  $$('.detail').forEach((d, i) => d.classList.toggle('on', i === +b.dataset.k));
  $('.detail.on').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});

if (!still && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('hide'); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  $$('.rv').forEach(el => { el.classList.add('hide'); io.observe(el); });
}

$$('.gal img').forEach(img => img.onclick = () => { $('dialog img').src = img.src; $('dialog').showModal(); });

if ($('#enquiry')) $('#enquiry').onsubmit = e => {
  e.preventDefault();
  const text = [...new FormData(e.target)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  if (e.submitter?.value === 'mail') location.href = 'mailto:jovianrodentsfarm@gmail.com?subject=Farm%20enquiry&body=' + encodeURIComponent(text);
  else window.open('https://wa.me/917305553729?text=' + encodeURIComponent(text), '_blank');
};

// Scroll progress bar
const bar = document.body.appendChild(document.createElement('i'));
bar.className = 'progress';
addEventListener('scroll', () => bar.style.width = scrollY / (document.body.scrollHeight - innerHeight) * 100 + '%', { passive: true });

// 3D tilt for mouse users
if (!still && matchMedia('(hover: hover)').matches) $$('.tilt').forEach(c => {
  c.onmousemove = e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
  };
  c.onmouseleave = () => c.style.transform = '';
});

// Reject fields that contain only spaces
$$('#enquiry input, #enquiry textarea').forEach(el => el.addEventListener('input', () =>
  el.setCustomValidity(el.value && !el.value.trim() ? 'Please fill in this field' : '')));

// Scroll animations for every page
if (!still && 'IntersectionObserver' in window && Element.prototype.animate) {
  const up = 'translateY(50px)', left = 'translateX(-70px)', right = 'translateX(70px)',
    zoom = 'scale(.8)', flip = 'perspective(800px) rotateX(35deg) translateY(50px)', tilt = 'rotate(-6deg) scale(.85)';
  const rules = [
    ['.two > :first-child', left], ['.two > :last-child', right],
    ['.sh > *, .tabs > *', up], ['.strip > a', flip], ['.animals .card, .grid > .card', flip],
    ['.chips > a', zoom], ['.gal img', tilt], ['.legal .art', zoom], ['.legal h3', left], ['.legal p', up],
    ['.cols > div', up], ['.copy span', up], ['.banner > *', zoom]
  ];
  const style = document.head.appendChild(document.createElement('style'));
  style.textContent = '.card{transition:border-color .3s,box-shadow .3s,transform .3s}';

  const moves = new Map();
  const watcher = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, { from, delay } = moves.get(el);
    el.style.opacity = '';
    el.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }],
      { duration: 800, delay, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    watcher.unobserve(el);
  }), { threshold: 0.1 });

  rules.forEach(([selector, from]) => $$(selector).forEach(el => {
    if (moves.has(el) || [...moves.keys()].some(p => p.contains(el))) return;
    el.classList.remove('rv', 'hide');
    const delay = ([...el.parentElement.children].indexOf(el) % 5) * 110;
    moves.set(el, { from, delay });
    el.style.opacity = 0;
    watcher.observe(el);
  }));
}