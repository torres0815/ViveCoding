// ============================================
// ETS InfoPlus - JavaScript Principal
// ============================================

// Navegación activa
function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Tabs functionality
function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tabId = button.getAttribute('data-tab');

      // Remove active class from all buttons and contents
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));

      // Add active class to clicked button and corresponding content
      button.classList.add('active');
      const activeContent = document.getElementById(tabId);
      if (activeContent) {
        activeContent.classList.add('active');
      }
    });
  });

  // Set first tab as active by default
  if (tabButtons.length > 0) {
    tabButtons[0].classList.add('active');
    const firstTabId = tabButtons[0].getAttribute('data-tab');
    const firstContent = document.getElementById(firstTabId);
    if (firstContent) {
      firstContent.classList.add('active');
    }
  }
}

// Autoevaluación functionality
function initAutoevaluacion() {
  const checkboxes = document.querySelectorAll('.symptom-checkbox');
  const evaluateBtn = document.getElementById('evaluate-btn');
  const resetBtn = document.getElementById('reset-btn');
  const resultsSection = document.getElementById('results-section');
  const symptomsSection = document.getElementById('symptoms-section');

  if (evaluateBtn) {
    evaluateBtn.addEventListener('click', () => {
      const selectedSymptoms = Array.from(checkboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

      if (selectedSymptoms.length === 0) {
        alert('Por favor selecciona al menos un síntoma');
        return;
      }

      showResults(selectedSymptoms);
      symptomsSection.classList.add('hidden');
      resultsSection.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      checkboxes.forEach(cb => cb.checked = false);
      resultsSection.classList.add('hidden');
      symptomsSection.classList.remove('hidden');
    });
  }
}

function getRiskLevel(count) {
  if (count === 0) return 'bajo';
  if (count <= 3) return 'bajo';
  if (count <= 7) return 'moderado';
  return 'alto';
}

function showResults(symptoms) {
  const count = symptoms.length;
  const riskLevel = getRiskLevel(count);

  const riskInfo = {
    bajo: {
      title: 'Riesgo Bajo',
      icon: '✓',
      color: 'success',
      message: 'Basado en tus síntomas, el riesgo parece bajo. Sin embargo, es recomendable realizar pruebas periódicas si eres sexualmente activo.',
      actions: [
        'Mantén prácticas sexuales seguras',
        'Realiza pruebas anuales como medida preventiva',
        'Comunica con tus parejas sexuales'
      ]
    },
    moderado: {
      title: 'Riesgo Moderado',
      icon: '⚠️',
      color: 'warning',
      message: 'Algunos de tus síntomas podrían estar relacionados con ETS. Te recomendamos consultar con un profesional médico pronto.',
      actions: [
        'Agenda una cita con un médico especialista',
        'Evita relaciones sexuales hasta obtener un diagnóstico',
        'Informa a tus parejas sexuales recientes',
        'Trae una lista de tus síntomas a la cita'
      ]
    },
    alto: {
      title: 'Riesgo Alto',
      icon: '🚨',
      color: 'danger',
      message: 'Varios de tus síntomas sugieren la posible presencia de una ETS. Es importante que consultes con un profesional médico de inmediato.',
      actions: [
        'Contacta a un centro de salud o clínica especializada',
        'No esperes para obtener atención médica',
        'Informa a tus parejas sexuales sobre tus síntomas',
        'Evita relaciones sexuales hasta obtener diagnóstico',
        'Trae documentación de tus síntomas y cronología'
      ]
    }
  };

  const info = riskInfo[riskLevel];
  const resultsDiv = document.getElementById('results-section');

  let html = `
    <div class="card alert alert-${info.color}">
      <div class="alert-icon">${info.icon}</div>
      <div>
        <h2 style="margin-bottom: 0.5rem;">${info.title}</h2>
        <p style="margin-bottom: 1rem;">Basado en ${count} síntoma(s) reportado(s)</p>
        <p>${info.message}</p>
      </div>
    </div>

    <div class="card mt-3">
      <div class="card-header">
        <h3 class="card-title">Recomendaciones:</h3>
      </div>
      <div class="card-content">
        <ul style="list-style-position: inside; line-height: 1.8;">
  `;

  info.actions.forEach(action => {
    html += `<li>✓ ${action}</li>`;
  });

  html += `
        </ul>
      </div>
    </div>

    <div class="card mt-3">
      <div class="card-header">
        <h3 class="card-title">Próximos Pasos</h3>
      </div>
      <div class="card-content">
        <div style="margin-bottom: 1.5rem;">
          <strong style="color: var(--primary-color);">1. Consulta Médica</strong>
          <p>Agenda una cita con un profesional de salud para un diagnóstico adecuado.</p>
        </div>
        <div style="margin-bottom: 1.5rem;">
          <strong style="color: var(--primary-color);">2. Pruebas Diagnósticas</strong>
          <p>El médico puede recomendar pruebas específicas para confirmar o descartar ETS.</p>
        </div>
        <div style="margin-bottom: 1.5rem;">
          <strong style="color: var(--primary-color);">3. Tratamiento</strong>
          <p>Si se confirma una ETS, el médico prescribirá el tratamiento apropiado.</p>
        </div>
        <div>
          <strong style="color: var(--primary-color);">4. Seguimiento</strong>
          <p>Completa el tratamiento y realiza seguimiento con tu médico como se indique.</p>
        </div>
      </div>
    </div>

    <div class="card mt-3" style="background-color: #dbeafe; border-color: #0284c7;">
      <div class="card-header">
        <h3 class="card-title" style="color: #0c4a6e;">¿Necesitas Encontrar una Clínica?</h3>
      </div>
      <div class="card-content" style="color: #0c4a6e;">
        <p>Usa nuestro localizador de clínicas especializadas en tu área</p>
        <a href="clinicas.html" class="btn btn-primary mt-2">Encontrar Clínicas Cercanas</a>
      </div>
    </div>
  `;

  resultsDiv.innerHTML = html;
}

// Búsqueda de clínicas
function initClinicSearch() {
  const searchInput = document.getElementById('clinic-search');
  const clinicsList = document.getElementById('clinics-list');

  if (searchInput && clinicsList) {
    searchInput.addEventListener('input', (e) => {
      const searchTerm = e.target.value.toLowerCase();
      const clinicCards = clinicsList.querySelectorAll('.clinic-card');

      clinicCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });

      // Update results count
      const visibleCards = Array.from(clinicCards).filter(card => card.style.display !== 'none').length;
      const resultsCount = document.getElementById('results-count');
      if (resultsCount) {
        resultsCount.textContent = visibleCards;
      }
    });
  }
}

// Formulario de contacto
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);
      
      // Simulate form submission
      console.log('Form submitted:', data);
      
      // Show success message
      const successMsg = document.getElementById('success-message');
      if (successMsg) {
        successMsg.classList.remove('hidden');
        contactForm.classList.add('hidden');
        
        setTimeout(() => {
          contactForm.reset();
          successMsg.classList.add('hidden');
          contactForm.classList.remove('hidden');
        }, 3000);
      }
    });
  }
}

// Smooth scroll for anchor links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initTabs();
  initAutoevaluacion();
  initClinicSearch();
  initContactForm();
  initSmoothScroll();
});

// Update active nav on page change (for single-page apps)
window.addEventListener('hashchange', setActiveNav);

