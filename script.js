const jumpBtn = document.getElementById('jumpBtn');
const partButtons = document.querySelectorAll('.part-btn');
const partTitle = document.getElementById('partTitle');
const partText = document.getElementById('partText');
const factBtn = document.getElementById('factBtn');
const factText = document.getElementById('factText');
const parallaxLayers = document.querySelectorAll('.parallax-layer');
const themeToggle = document.getElementById('themeToggle');
const starsContainers = document.querySelectorAll('.stars');

const parts = {
  1: {
    title: 'Toy Story (1995)',
    text: 'Woody and Buzz begin as rivals and become true friends while finding their way back to Andy.'
  },
  2: {
    title: 'Toy Story 2 (1999)',
    text: 'Woody is stolen by a collector, and the gang launches a rescue through the city.'
  },
  3: {
    title: 'Toy Story 3 (2010)',
    text: 'As Andy heads to college, the toys face change, danger, and a moving goodbye.'
  },
  4: {
    title: 'Toy Story 4 (2019)',
    text: 'A road trip reunites old friends and helps Woody discover a new purpose.'
  }
};

const facts = [
  'The voice cast includes Tom Hanks as Woody and Tim Allen as Buzz Lightyear.',
  'Toy Story 3 won the Academy Award for Best Animated Feature.',
  'The Pizza Planet truck appears in many Pixar movies.',
  'Each film explores friendship, belonging, and growing up.'
];

let factIndex = 0;

jumpBtn.addEventListener('click', () => {
  document.getElementById('parts').scrollIntoView({ behavior: 'smooth' });
});

partButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.part;
    partButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    partTitle.textContent = parts[selected].title;
    partText.textContent = parts[selected].text;
  });
});

factBtn.addEventListener('click', () => {
  factIndex = (factIndex + 1) % facts.length;
  factText.textContent = facts[factIndex];
});

window.addEventListener('scroll', () => {
  const offset = window.scrollY;
  parallaxLayers.forEach((layer) => {
    const speed = Number(layer.dataset.speed || 0.2);
    layer.style.transform = `translateY(${offset * speed}px)`;
  });
});

function applyTheme(theme) {
  if (theme === 'light') {
    document.body.classList.add('light');
    themeToggle.textContent = 'Dark Mode';
  } else {
    document.body.classList.remove('light');
    themeToggle.textContent = 'Light Mode';
  }
}

const savedTheme = localStorage.getItem('toy-theme') || 'dark';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('light') ? 'dark' : 'light';
  applyTheme(nextTheme);
  localStorage.setItem('toy-theme', nextTheme);
});

function renderStars(container, rating) {
  container.innerHTML = '';
  for (let i = 1; i <= 5; i += 1) {
    const star = document.createElement('span');
    star.className = `star ${i <= rating ? 'filled' : ''}`;
    star.textContent = '★';
    star.dataset.value = String(i);
    container.appendChild(star);
  }
}

starsContainers.forEach((container) => {
  const key = container.dataset.key;
  const savedRating = Number(localStorage.getItem(`rating-${key}`) || 0);
  renderStars(container, savedRating);

  container.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const value = Number(target.dataset.value || 0);
    if (!value) {
      return;
    }

    localStorage.setItem(`rating-${key}`, String(value));
    renderStars(container, value);
  });
});
