const sections = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {

  sections.forEach(sec => {

    const position = sec.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {

      sec.classList.add('visible');

    }

  });

});