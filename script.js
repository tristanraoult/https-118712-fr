document.addEventListener('DOMContentLoaded', () => {
  // --- 1. CUSTOM CURSOR ---
  const cursor = document.createElement('div');
  cursor.classList.add('custom-cursor');
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });

  const hoverables = document.querySelectorAll('a, button, input, select, textarea, .hoverable, .slot-label');
  hoverables.forEach(item => {
    item.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
    item.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
  });

  // --- 2. MOBILE MENU ---
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileOverlay = document.getElementById('mobile-overlay');

  if (hamburgerBtn && mobileOverlay) {
    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('active');
      mobileOverlay.classList.toggle('active');
      document.body.classList.toggle('overflow-hidden');
    });

    // Close menu when a link is clicked
    const mobileLinks = mobileOverlay.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
      });
    });
  }

  // --- 3. SCROLL REVEAL (Intersection Observer) ---
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once visible, we can stop observing it
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => revealObserver.observe(el));
  }

  // --- 4. TYPEWRITER EFFECT ---
  const typewriterElement = document.getElementById('typewriter-word');
  if (typewriterElement) {
    const words = ["boulangeries", "fleuristes", "coiffeurs", "restaurants", "garages", "médecins"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentWord = words[wordIndex];
      if (isDeleting) {
        typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 150;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        // Pause at the end of the word
        typingSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 500;
      }

      setTimeout(type, typingSpeed);
    }

    // Start typing effect
    setTimeout(type, 1000);
  }

  // --- 5. MAGNETIC BUTTONS ---
  const magneticElements = document.querySelectorAll('.magnetic');
  magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Move element slightly towards the mouse
      el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0px, 0px)';
    });
  });

  // --- 6. STATS COUNT-UP ANIMATION ---
  const stats = document.querySelectorAll('.stat-num-count');
  if (stats.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const targetVal = parseInt(target.getAttribute('data-target'), 10);
          let currentVal = 0;
          const duration = 2000; // 2 seconds duration
          const increment = targetVal / (duration / 16); // ~60fps
          
          const counter = setInterval(() => {
            currentVal += increment;
            if (currentVal >= targetVal) {
              target.textContent = targetVal;
              clearInterval(counter);
            } else {
              target.textContent = Math.floor(currentVal);
            }
          }, 16);
          
          statsObserver.unobserve(target);
        }
      });
    }, { threshold: 0.5 });

    stats.forEach(stat => statsObserver.observe(stat));
  }

  // --- 7. APPOINTMENT FORM SUBMISSION ---
  const rdvForm = document.getElementById('rdv-form');
  const toast = document.getElementById('toast-msg');

  if (rdvForm && toast) {
    rdvForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple animation check for submission button
      const submitBtn = rdvForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Envoi en cours...';

      // Simulate API call
      setTimeout(() => {
        // Show Success Toast
        toast.classList.add('show');
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Reset form
        rdvForm.reset();

        // Hide Toast after 4 seconds
        setTimeout(() => {
          toast.classList.remove('show');
        }, 4000);
      }, 1500);
    });
  }

  // --- 8. PROJECT FILTERS (projects.html) ---
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterTabs.length > 0 && projectCards.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Remove active class from all tabs
        filterTabs.forEach(t => t.classList.remove('active'));
        // Add active class to clicked tab
        tab.classList.add('active');

        const filterValue = tab.getAttribute('data-filter');

        projectCards.forEach(card => {
          const categories = card.getAttribute('data-category').split(' ');
          if (filterValue === 'all' || categories.includes(filterValue)) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // --- 9. SIMULATED SEARCH ON HOMEPAGE ---
  const heroSearch = document.getElementById('hero-search-form');
  if (heroSearch) {
    heroSearch.addEventListener('submit', (e) => {
      e.preventDefault();
      const what = document.getElementById('hero-what').value.trim();
      const where = document.getElementById('hero-where').value.trim();

      if (what || where) {
        // Redirect to projects page with parameters or simulate loading
        const searchBtn = heroSearch.querySelector('button');
        searchBtn.disabled = true;
        searchBtn.innerHTML = 'Recherche...';
        
        setTimeout(() => {
          searchBtn.disabled = false;
          searchBtn.innerHTML = 'Rechercher';
          // Navigate to projects page showing results
          window.location.href = `projets.html?search=${encodeURIComponent(what)}&loc=${encodeURIComponent(where)}`;
        }, 800);
      }
    });
  }

  // Handle incoming search parameters on projects.html
  if (window.location.pathname.includes('projets.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const searchVal = urlParams.get('search');
    const locVal = urlParams.get('loc');

    if (searchVal || locVal) {
      // Simulate filtering or searching on projects page
      const pageHeader = document.querySelector('.section-title');
      if (pageHeader) {
        let searchText = 'Résultats pour ';
        if (searchVal) searchText += `"${searchVal}"`;
        if (locVal) searchText += ` à ${locVal}`;
        pageHeader.innerHTML = searchText;
      }
      
      // Filter list based on term matching
      if (searchVal) {
        const query = searchVal.toLowerCase();
        projectCards.forEach(card => {
          const name = card.querySelector('.project-name').textContent.toLowerCase();
          const category = card.querySelector('.project-category').textContent.toLowerCase();
          if (name.includes(query) || category.includes(query)) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      }
    }
  }
});
