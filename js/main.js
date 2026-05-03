/* =============================================
   32 PEARLS DENTAL CARE — SHARED SCRIPT
   Powers the mobile hamburger navigation on every page.
   I will be keeping Dr. G's javascript. I don't have to create extra lines of code for each webpage. Instead one function of javascript does the job for all webpages. 
============================================= */
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.primary-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    const isOpen = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!isOpen));
    nav.classList.toggle('nav-open');
  });
})();
