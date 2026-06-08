const pageLoader = document.getElementById('pageLoader');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const backTop = document.getElementById('backTop');
const themeToggle = document.getElementById('themeToggle');
const projectCards = document.querySelectorAll('.project-card');
const filterButtons = document.querySelectorAll('.project-filter .filter-button');
const galleryButtons = document.querySelectorAll('.gallery-filter .filter-button');
const galleryItems = document.querySelectorAll('.gallery-item');
const revealElements = document.querySelectorAll('.reveal');
const blogButtons = document.querySelectorAll('.blog-tags .filter-button');
const blogSearch = document.getElementById('blogSearch');
const blogCards = document.querySelectorAll('.blog-card');
const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalLocation = document.getElementById('modalLocation');
const modalDescription = document.getElementById('modalDescription');
const modalCompletion = document.getElementById('modalCompletion');
const modalImages = document.getElementById('modalImages');
const cursor = document.getElementById('cursor');
const heroCards = document.querySelectorAll('[data-parallax]');

window.addEventListener('load', () => {
  window.setTimeout(() => {
    pageLoader.classList.add('hidden');
    setTimeout(() => pageLoader.style.display = 'none', 400);
  }, 650);
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

window.addEventListener('scroll', () => {
  const offset = window.pageYOffset;
  document.getElementById('navbar').classList.toggle('scrolled', offset > 12);
  backTop.classList.toggle('visible', offset > 500);
  handleReveal();
});

backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  themeToggle.textContent = isLight ? '🌙' : '🌓';
});

function handleReveal() {
  const triggerBottom = window.innerHeight * 0.88;
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add('visible');
    }
  });
}

projectCards.forEach(card => {
  const action = card.querySelector('.project-action');
  action.addEventListener('click', () => {
    openProjectModal(card);
  });
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    projectCards.forEach(card => {
      const matches = category === 'all' || card.dataset.category === category;
      card.style.display = matches ? 'grid' : 'none';
    });
  });
});

galleryButtons.forEach(button => {
  button.addEventListener('click', () => {
    galleryButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.gallery;
    galleryItems.forEach(item => {
      const matches = category === 'all' || item.dataset.gallery === category;
      item.style.display = matches ? 'block' : 'none';
    });
  });
});

blogButtons.forEach(button => {
  button.addEventListener('click', () => {
    blogButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.blog;
    blogSearch.value = '';
    blogCards.forEach(card => {
      const match = category === 'all' || card.dataset.blog === category;
      card.style.display = match ? 'grid' : 'none';
    });
  });
});

blogSearch.addEventListener('input', () => {
  const search = blogSearch.value.toLowerCase();
  blogCards.forEach(card => {
    const text = card.textContent.toLowerCase();
    const visible = text.includes(search);
    card.style.display = visible ? 'grid' : 'none';
  });
  blogButtons.forEach(btn => btn.classList.remove('active'));
  blogButtons[0].classList.add('active');
});

function openProjectModal(card) {
  const title = card.dataset.title;
  const location = card.dataset.location;
  const description = card.dataset.description;
  const completion = card.dataset.completion;
  const images = card.dataset.images.split(',');

  modalTitle.textContent = title;
  modalLocation.textContent = location;
  modalDescription.textContent = description;
  modalCompletion.textContent = completion;
  modalImages.innerHTML = images.map(src => `<div class="modal-image" style="background-image:url('${src.trim()}')"></div>`).join('');
  projectModal.classList.add('active');
  projectModal.setAttribute('aria-hidden', 'false');
}

modalClose.addEventListener('click', closeProjectModal);
projectModal.addEventListener('click', event => {
  if (event.target === projectModal) closeProjectModal();
});

function closeProjectModal() {
  projectModal.classList.remove('active');
  projectModal.setAttribute('aria-hidden', 'true');
}

document.addEventListener('mousemove', event => {
  const { clientX: x, clientY: y } = event;
  cursor.style.transform = `translate(${x}px, ${y}px)`;
});

document.querySelectorAll('button, a, .project-card, .filter-button, input, textarea, select').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '36px';
    cursor.style.height = '36px';
    cursor.style.background = 'rgba(106,13,173,0.48)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '20px';
    cursor.style.height = '20px';
    cursor.style.background = 'rgba(106,13,173,0.85)';
  });
});

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  heroCards.forEach(card => {
    const speed = parseFloat(card.dataset.parallax);
    card.style.transform = `translateY(${scrollY * speed}px)`;
  });
});

setInterval(() => {
  const testimonials = document.querySelectorAll('.testimonial-card');
  const active = document.querySelector('.testimonial-card.active');
  if (!active) return;
  const next = active.nextElementSibling || testimonials[0];
  active.classList.remove('active');
  next.classList.add('active');
}, 5200);

const counters = document.querySelectorAll('.stat span');
counters.forEach((count, index) => {
  const target = Number(count.textContent.replace(/|%|k/g, '').replace('k', '000')) || 0;
  if (isNaN(target)) return;
  let value = 0;
  const increment = Math.ceil(target / 120);
  const interval = setInterval(() => {
    value += increment;
    if (value >= target) {
      clearInterval(interval);
      count.textContent = count.textContent.includes('k') ? `${target / 1000}k` : `${target}%`;
    } else {
      count.textContent = count.textContent.includes('k') ? `${Math.floor(value / 1000)}k` : `${Math.min(value, target)}%`;
    }
  }, 28 + index);
});

handleReveal();
