// Smooth scroll for sidebar links
document.querySelectorAll('.sidebar a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    if (targetId) {
      document.querySelector(targetId).scrollIntoView({
        behavior: 'smooth',
      });
    }
  });
});

// Typing effect for the home section
const typingTextElement = document.querySelector('.typing-text');
const textsToType = [
  'A passionate Web Developer building modern, beautiful, and user-friendly websites.',
  'I build web applications with React.js.',
  'Let\'s create something awesome together!',
];
let textIndex = 0;
let charIndex = 0;

const type = () => {
  if (charIndex < textsToType[textIndex].length) {
    typingTextElement.textContent += textsToType[textIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, 50);
  } else {
    setTimeout(erase, 2000); // Wait 2s before erasing
  }
};

const erase = () => {
  if (charIndex > 0) {
    typingTextElement.textContent = textsToType[textIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, 25);
  } else {
    textIndex = (textIndex + 1) % textsToType.length;
    setTimeout(type, 500); // Wait 0.5s before typing the next string
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (typingTextElement) {
    type();
  }
});

// Section reveal on scroll using Intersection Observer API (more performant)
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Stop observing once it's visible
      }
    });
  },
  {
    threshold: 0.2, // Trigger when 20% of the section is visible
  }
);

sections.forEach(section => {
  observer.observe(section);
});