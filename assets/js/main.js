const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle?.addEventListener('click', () => {
  const open = navMenu?.classList.toggle('open') ?? false;
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  document.body.classList.toggle('nav-open', open);
});

navMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('nav-open');
  });
});

const portrait = document.querySelector('.portrait-image');
const portraitFrame = document.querySelector('.portrait-frame');
portrait?.addEventListener('load', () => {
  portrait.classList.add('loaded');
  portraitFrame?.classList.add('has-photo');
});
portrait?.addEventListener('error', () => {
  portrait.classList.remove('loaded');
  portraitFrame?.classList.remove('has-photo');
});
if (portrait?.complete && portrait.naturalWidth > 0) {
  portrait.classList.add('loaded');
  portraitFrame?.classList.add('has-photo');
}

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('visible'));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

(function(){const deadline=new Date("2027-07-10T00:00:00Z").getTime();function countdown(){const t=Math.max(0,deadline-Date.now()),v={"cd-days":Math.floor(t/86400000),"cd-hours":String(Math.floor(t/3600000)%24).padStart(2,"0"),"cd-mins":String(Math.floor(t/60000)%60).padStart(2,"0"),"cd-secs":String(Math.floor(t/1000)%60).padStart(2,"0")};Object.keys(v).forEach(k=>{const e=document.getElementById(k);if(e)e.textContent=v[k]})}countdown();setInterval(countdown,1000);const items=[...document.querySelectorAll(".ready-grid input")];function updateReady(){const n=items.filter(x=>x.checked).length;const c=document.getElementById("ready-count"),s=document.getElementById("ready-status"),b=document.getElementById("ready-bar");if(c)c.textContent=n+" / "+items.length+" assessed";if(s)s.textContent=n===items.length?"All workstreams assessed—validate evidence and remaining gaps.":n===0?"Start with a current-state assessment":"Continue reviewing the remaining workstreams";if(b)b.style.width=(n/items.length*100)+"%";items.forEach(x=>x.closest("label").classList.toggle("checked",x.checked))}items.forEach(x=>x.addEventListener("change",updateReady));updateReady()})();
