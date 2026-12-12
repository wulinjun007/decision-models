// Smooth scroll and subtle interactions
document.addEventListener('DOMContentLoaded', () => {
  // Add active state to nav on scroll (simple version)
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (scrollY >= sectionTop - 100) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.style.opacity = '0.8';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.opacity = '1';
        link.style.fontWeight = '500';
      } else {
        link.style.fontWeight = '400';
      }
    });
  });
});