document.addEventListener('DOMContentLoaded', () => {
    // Sistema de navegação
    const pages = {
      home: document.getElementById('home-page'),
      horarios: document.getElementById('horarios-page'),
      contato: document.getElementById('contato-page')
    };
  
    const buttons = {
      home: document.getElementById('btn-home'),
      horarios: document.getElementById('btn-horarios'),
      contato: document.getElementById('btn-contato')
    };
  
    function showPage(pageName) {
      Object.values(pages).forEach(page => {
        page.classList.remove('active');
      });
      if (pages[pageName]) {
        pages[pageName].classList.add('active');
      }
      window.scrollTo(0, 0);
    }
  
    buttons.home.addEventListener('click', () => showPage('home'));
    buttons.horarios.addEventListener('click', () => showPage('horarios'));
    buttons.contato.addEventListener('click', () => showPage('contato'));
  
    // Carrossel infinito
    const carouselSlide = document.getElementById('carousel-slide');
    let counter = 0;
    const totalImages = 3;
  
    function updateCarousel() {
      counter++;
      carouselSlide.style.transition = 'transform 0.8s ease-in-out';
      carouselSlide.style.transform = `translateX(${-counter * 25}%)`;
      if (counter === totalImages) {
        setTimeout(() => {
          carouselSlide.style.transition = 'none';
          counter = 0;
          carouselSlide.style.transform = 'translateX(0%)';
        }, 800);
      }
    }
    setInterval(updateCarousel, 4000);
  
    // Botão "Ganhe até 10 meses de academia"
    const btnIndique = document.getElementById('btn-indique');
    const indicatePage = document.getElementById('indicate-page');
    const closeBtn = indicatePage.querySelector('.close-btn');
  
    btnIndique.addEventListener('click', () => {
      indicatePage.style.display = 'block';
      document.body.style.overflow = 'hidden';
    });
  
    closeBtn.addEventListener('click', () => {
      indicatePage.style.display = 'none';
      document.body.style.overflow = 'auto';
    });
  
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && indicatePage.style.display === 'block') {
        indicatePage.style.display = 'none';
        document.body.style.overflow = 'auto';
      }
    });
  
    // Contador regressivo
    const countdownTimer = document.getElementById('countdown-timer');
    const campaignEndDate = new Date('2025-09-22T23:59:59');
  
    function updateCountdown() {
      const now = new Date();
      const diff = campaignEndDate - now;
      if (diff <= 0) {
        countdownTimer.textContent = 'Campanha encerrada';
        clearInterval(countdownInterval);
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      countdownTimer.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
  
    // Efeito hover nos cards
    const planCards = document.querySelectorAll('.plan-card');
    planCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.boxShadow = '0 0 25px #ff1a1a';
      });
      card.addEventListener('mouseleave', () => {
        card.style.boxShadow = '0 0 15px #ff1a1a';
      });
    });
  });