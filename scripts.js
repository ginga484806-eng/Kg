// Simple site JS: adds mobile toggle, highlights active nav link and smooth scroll to demo anchor.
document.addEventListener('DOMContentLoaded', function() {
  // Mobile nav toggle (simple)
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.main-nav');
  if(toggle){
    toggle.addEventListener('click', () => {
      if(!nav) return;
      nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.background = '#fff';
      nav.style.position = 'absolute';
      nav.style.top = '64px';
      nav.style.right = '18px';
      nav.style.padding = '12px';
      nav.style.borderRadius = '8px';
      nav.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)';
    });
  }

  // Smooth scroll to #demo if link clicked or page loaded with hash
  if(location.hash === '#demo'){
    const target = document.querySelector('#demo');
    if(target) target.scrollIntoView({behavior:'smooth'});
  }

  // add smooth scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        const el = document.querySelector(href);
        if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); }
      }
    });
  });

  // Mark active nav link based on pathname
  const links = document.querySelectorAll('.main-nav a');
  links.forEach(a=>{
    const href = a.getAttribute('href');
    if(href && (location.pathname.endsWith(href) || location.pathname === '/' && href.includes('index'))){
      a.classList.add('active');
    }
  });
});