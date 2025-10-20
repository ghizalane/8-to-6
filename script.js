function smoothScrollTo(element) {
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.pageYOffset - 80;
  window.scrollTo({ top, behavior: "smooth" });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(reveal => {
    observer.observe(reveal);
  });
}

function initParallax() {
  const mesh = document.querySelector('.mesh');
  if (!mesh) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    mesh.style.transform = `translateY(${rate}px) scale(${1 + scrolled * 0.0001})`;
  });
}

function initCardHovers() {
  const cards = document.querySelectorAll('.card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  const topCta = document.getElementById("cta-top");
  const learnCta = document.getElementById("cta-learn");
  const bottomCta = document.getElementById("cta-bottom");
  const trialSection = document.getElementById("trial");
  const benefitsSection = document.getElementById("benefits");

  if (topCta) {
    topCta.addEventListener("click", (e) => {
      e.preventDefault();
      smoothScrollTo(trialSection);
    });
  }

  if (learnCta) {
    learnCta.addEventListener("click", (e) => {
      e.preventDefault();
      smoothScrollTo(benefitsSection);
    });
  }

  if (bottomCta) {
    bottomCta.addEventListener("click", () => {
      showToast("🚀 Trial proposal sent! Let's make 8–5 happen!");
    });
  }

  // Initialize animations
  initScrollReveal();
  initParallax();
  initCardHovers();
});


