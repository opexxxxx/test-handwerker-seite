import '../styles.css';
import '../marquee.css';

const menuButton = document.querySelector<HTMLButtonElement>('.menu-toggle');
const nav = document.querySelector<HTMLElement>('#nav');
const contactForm = document.querySelector<HTMLFormElement>('#contact-form');

if (!menuButton || !nav || !contactForm) {
  throw new Error('Erforderliche Seitenelemente wurden nicht gefunden.');
}

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll<HTMLElement>('.reveal').forEach((element) => {
  revealObserver.observe(element);
});

const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
const navLinks = [...nav.querySelectorAll<HTMLAnchorElement>('a')];

const updateActiveNavigation = (): void => {
  const currentSection = sections
    .filter((section) => section.offsetTop <= window.scrollY + 140)
    .at(-1);

  navLinks.forEach((link) => {
    link.classList.toggle(
      'active',
      Boolean(currentSection && link.hash === `#${currentSection.id}`),
    );
  });
};

window.addEventListener('scroll', updateActiveNavigation, { passive: true });
updateActiveNavigation();

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  contactForm.classList.add('submitted');

  const status = contactForm.querySelector<HTMLElement>('.form-status');
  if (status) {
    status.textContent =
      'Vielen Dank! Wir melden uns innerhalb eines Werktags bei Ihnen.';
  }
});
