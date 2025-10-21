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

function createFirework(x, y) {
  const firework = document.createElement('div');
  firework.className = 'firework';
  firework.style.left = x + 'px';
  firework.style.top = y + 'px';
  document.body.appendChild(firework);

  // Create more particles for bigger effect
  const particleCount = 20 + Math.random() * 10; // 20-30 particles per firework
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const angle = (i / particleCount) * Math.PI * 2;
    const velocity = 80 + Math.random() * 120; // Much bigger explosion radius
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;
    
    particle.style.setProperty('--vx', vx + 'px');
    particle.style.setProperty('--vy', vy + 'px');
    particle.style.backgroundColor = `hsl(${Math.random() * 360}, 80%, 65%)`;
    
    firework.appendChild(particle);
  }

  // Remove firework after animation
  setTimeout(() => {
    if (firework.parentNode) {
      firework.parentNode.removeChild(firework);
    }
  }, 2000); // Even longer duration for extended celebration
}

function showFireworks() {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  
  // Initial burst - 20 fireworks
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const x = Math.random() * viewportWidth;
      const y = Math.random() * viewportHeight;
      createFirework(x, y);
    }, i * 100);
  }
  
  // Continuous fireworks for 1 minute (60 seconds)
  const fireworkInterval = setInterval(() => {
    // Create 2-4 fireworks every 800ms
    const count = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const x = Math.random() * viewportWidth;
        const y = Math.random() * viewportHeight;
        createFirework(x, y);
      }, i * 200);
    }
  }, 800);
  
  // Stop after 60 seconds
  setTimeout(() => {
    clearInterval(fireworkInterval);
    console.log('🎆 Fireworks celebration complete!');
  }, 60000);
  
  // Special finale burst at 55 seconds
  setTimeout(() => {
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        const x = Math.random() * viewportWidth;
        const y = Math.random() * viewportHeight;
        createFirework(x, y);
      }, i * 50);
    }
  }, 55000);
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

function trackBossClick() {
  // Method 1: Console logging (for development/testing)
  console.log('🎉 BOSS CLICKED! 8-5 trial approved!');
  console.log('Timestamp:', new Date().toLocaleString());
  
  // Method 2: Local storage (persists across sessions)
  const clickData = {
    timestamp: new Date().toISOString(),
    message: 'Boss approved 8-5 trial!',
    userAgent: navigator.userAgent,
    screenSize: `${window.innerWidth}x${window.innerHeight}`
  };
  
  localStorage.setItem('bossApproval', JSON.stringify(clickData));
  
  // Method 3: Visual confirmation on page
  showTrackingConfirmation();
  
  // Method 4: Send to external service for real-time notifications
  sendToExternalService(clickData);
}

function showTrackingConfirmation() {
  // Create a subtle tracking indicator
  const tracker = document.createElement('div');
  tracker.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #83e2d2, #b8a7ff);
    color: #0b1220;
    padding: 12px 20px;
    border-radius: 25px;
    font-weight: 700;
    font-size: 14px;
    z-index: 2000;
    box-shadow: 0 8px 25px rgba(0,0,0,0.3);
    animation: slideInRight 0.5s ease-out;
  `;
  tracker.textContent = '✅ Click tracked!';
  document.body.appendChild(tracker);
  
  // Remove after 3 seconds
  setTimeout(() => {
    tracker.style.animation = 'slideOutRight 0.5s ease-in forwards';
    setTimeout(() => tracker.remove(), 500);
  }, 3000);
}

// Send to external service for real-time notifications
function sendToExternalService(data) {
  // Method 1: Webhook.site (FREE - easiest option)
  const webhookUrl = 'https://webhook.site/40c935a8-56d9-458e-90e7-aa468b3aebe2';
  
  const payload = {
    event: 'Boss Approved 8-5 Trial!',
    timestamp: data.timestamp,
    message: data.message,
    screenSize: data.screenSize,
    userAgent: data.userAgent,
    celebration: '🎉 Fireworks activated!',
    url: window.location.href,
    clickTime: new Date().toLocaleString()
  };
  
  console.log('Sending to webhook:', payload);
  
  fetch(webhookUrl, {
    method: 'POST',
    mode: 'no-cors', // This bypasses CORS issues
    headers: { 
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  }).then(() => {
    console.log('✅ Webhook sent successfully!');
  }).catch(error => {
    console.log('❌ Webhook failed:', error);
    // Fallback: try with GET request
    const params = new URLSearchParams(payload);
    fetch(`${webhookUrl}?${params}`, { method: 'GET' })
      .then(() => console.log('✅ Fallback GET request sent'))
      .catch(e => console.log('❌ Fallback also failed:', e));
  });
  
  // Method 2: Also try a simple GET request as backup
  setTimeout(() => {
    const simpleUrl = `${webhookUrl}?boss_clicked=true&time=${Date.now()}`;
    fetch(simpleUrl, { method: 'GET' })
      .then(() => console.log('✅ Backup notification sent'))
      .catch(e => console.log('❌ Backup failed:', e));
  }, 1000);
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
      showFireworks();
      showToast("🎉 The team is happy to hear it! 8–5 trial approved!");
      
      // Track the click
      trackBossClick();
    });
  }

  // Initialize animations
  initScrollReveal();
  initParallax();
  initCardHovers();
});


