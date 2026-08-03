document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Navigation Scroll Effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 2. Intersection Observer for Scroll Animations
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve after animating in
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('section').forEach(section => {
    if(!section.classList.contains('hero')) {
      section.classList.add('fade-in-up');
      observer.observe(section);
    }
  });

  // 3. Ambient Music Toggle
  const musicToggle = document.getElementById('music-toggle');
  const bgm = document.getElementById('bgm');
  const musicIcon = musicToggle.querySelector('.material-icons-outlined');
  
  let isPlaying = false;

  // Set real audio src (soft ambient piano from royalty free source)
  bgm.src = "https://cdn.pixabay.com/audio/2022/05/16/audio_40db04b86b.mp3"; 
  bgm.volume = 0.15; // Keeping it very subtle

  musicToggle.addEventListener('click', () => {
    if (isPlaying) {
      bgm.pause();
      musicIcon.textContent = 'volume_off';
      musicIcon.style.color = 'var(--text-primary)';
      musicToggle.style.boxShadow = 'none';
      musicToggle.style.borderColor = 'var(--glass-border)';
    } else {
      bgm.play().catch(e => {
        console.log('Audio play failed, auto-play policy might block it until stronger user interaction', e);
      });
      musicIcon.textContent = 'volume_up';
      musicIcon.style.color = 'var(--accent-color)';
      musicToggle.style.boxShadow = '0 0 15px rgba(192, 38, 211, 0.4)';
      musicToggle.style.borderColor = 'var(--neon-purple)';
    }
    isPlaying = !isPlaying;
  });

  // 4. Smooth Anchor Scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if(targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if(targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // 5. Form Submission Simulation with Loading Animation
  const form = document.getElementById('inquiryForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const btn = document.getElementById('submitBtn');
      const originalHTML = btn.innerHTML;
      const originalBg = btn.style.background;
      
      // Loading State
      btn.innerHTML = `<span class="material-icons-outlined spin-icon">hourglass_empty</span> Sealing Scroll...`;
      btn.style.opacity = '0.8';
      btn.style.pointerEvents = 'none';
      
      // Simulate Network Request (1.8s)
      setTimeout(() => {
        // Success State
        btn.innerHTML = `Sent Elegantly <span class="material-icons-outlined">check_circle</span>`;
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        btn.style.opacity = '1';
        btn.style.boxShadow = '0 0 20px rgba(16, 185, 129, 0.4)';
        
        // Reset after 3.5 seconds
        setTimeout(() => {
          form.reset();
          btn.innerHTML = originalHTML;
          btn.style.background = originalBg;
          btn.style.pointerEvents = 'auto';
          btn.style.boxShadow = '';
          
          // Remove custom styles to fallback to CSS class styles
          btn.removeAttribute('style');
        }, 3500);
        
      }, 1800);
    });
  }

  // 6. Interactive Cursor Glow Effect (Optional for extra premium feel)
  // Subtle glow follows cursor but only visible on dark backgrounds
  const addCursorGlow = () => {
    const glow = document.createElement('div');
    glow.style.width = '400px';
    glow.style.height = '400px';
    glow.style.background = 'radial-gradient(circle, rgba(147, 51, 234, 0.08) 0%, transparent 70%)';
    glow.style.position = 'fixed';
    glow.style.top = '0';
    glow.style.left = '0';
    glow.style.pointerEvents = 'none';
    glow.style.zIndex = '9999';
    glow.style.transform = 'translate(-50%, -50%)';
    glow.style.transition = 'opacity 0.3s ease';
    glow.style.opacity = '0';
    
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
      if(glow.style.opacity === '0') glow.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
      glow.style.opacity = '0';
    });
  };
  
  // Only add on desktop to avoid weird mobile behaviors
  if (window.innerWidth > 768) {
    addCursorGlow();
  }
});
