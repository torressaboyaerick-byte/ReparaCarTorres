/**
 * ReparaCarTorres - Interactive JavaScript Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initBeforeAfterSlider();
  initScrollHeader();
});

// Mobile Navigation Toggle
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = toggleBtn.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // Close menu when clicking links
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = toggleBtn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }
}

// Before & After Image Comparison Slider
function initBeforeAfterSlider() {
  const container = document.getElementById('baSlider');
  const beforeImg = document.getElementById('baBefore');
  const handle = document.getElementById('baHandle');

  if (!container || !beforeImg || !handle) return;

  let isDragging = false;

  const updatePosition = (clientX) => {
    const rect = container.getBoundingClientRect();
    let x = clientX - rect.left;
    
    // Clamp values between 0 and container width
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    const percentage = (x / rect.width) * 100;
    beforeImg.style.width = `${percentage}%`;
    handle.style.left = `${percentage}%`;
  };

  // Mouse Events
  handle.addEventListener('mousedown', (e) => {
    isDragging = true;
    e.preventDefault();
  });

  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    updatePosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  });

  // Touch Events for Mobile
  handle.addEventListener('touchstart', (e) => {
    isDragging = true;
  });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      updatePosition(e.touches[0].clientX);
    }
  });
}

// Interactive WhatsApp Quote Generator
function handleQuoteSubmit(e) {
  e.preventDefault();

  const customerName = document.getElementById('customerName').value.trim();
  const serviceType = document.getElementById('serviceType').value;
  const vehicleType = document.getElementById('vehicleType').value;
  const damageParts = document.getElementById('damageParts').value;
  const damageDetails = document.getElementById('damageDetails').value.trim();

  const phone = '51916650411';

  let message = `*SOLICITUD DE COTIZACIÓN - REPARACARTORRES*\n\n`;
  message += `👤 *Cliente:* ${customerName}\n`;
  message += `🛠️ *Servicio Requerido:* ${serviceType}\n`;
  message += `🚘 *Tipo de Vehículo:* ${vehicleType}\n`;
  message += `💥 *Nivel / Partes:* ${damageParts}\n`;

  if (damageDetails) {
    message += `📝 *Detalles Adicionales:* ${damageDetails}\n`;
  }

  message += `\n📍 _Mensaje enviado desde la web oficial de ReparaCarTorres (Jr. Miguel Grau N° 785, Bagua Grande)_`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

  // Open WhatsApp in new tab
  window.open(whatsappUrl, '_blank');
  return false;
}

// Copy Address Action
function copyAddress() {
  const addressText = "Jr. Miguel Grau N° 785, Bagua Grande - Amazonas";
  navigator.clipboard.writeText(addressText).then(() => {
    showToast("¡Dirección copiada al portapapeles!");
  }).catch(err => {
    showToast("Dirección: " + addressText);
  });
}

// Toast notification helper
function showToast(msg) {
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMsg');
  if (toast && toastMsg) {
    toastMsg.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }
}

// Sticky Navbar & Active Section Scroll
function initScrollHeader() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Navbar glass intensity on scroll
    if (window.scrollY > 50) {
      navbar.style.padding = '10px 0';
      navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
    } else {
      navbar.style.padding = '16px 0';
      navbar.style.boxShadow = 'none';
    }

    // Active Section Highlight
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}
