class DashboardTourCard extends HTMLElement {
  setConfig(config) {
    this.config = config;
  }

  set hass(hass) {
    if (!this.content) {
      const card = document.createElement('ha-card');
      card.innerHTML = `
        <style>
          .tour-button {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 15px 30px;
            font-size: 16px;
            font-weight: bold;
            border-radius: 25px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            margin: 10px;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
            transition: all 0.3s ease;
            width: calc(100% - 20px);
          }
          .tour-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
          }
          .tour-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 9998;
            display: none;
          }
          .tour-tooltip {
            position: fixed;
            background: white;
            border-radius: 12px;
            padding: 20px;
            max-width: 350px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            z-index: 9999;
            display: none;
          }
          .tour-tooltip h3 {
            margin: 0 0 10px 0;
            color: #333;
            font-size: 20px;
          }
          .tour-tooltip p {
            margin: 0 0 15px 0;
            color: #666;
            line-height: 1.5;
          }
          .tour-progress {
            color: #999;
            font-size: 12px;
            margin-bottom: 15px;
          }
          .tour-buttons {
            display: flex;
            gap: 10px;
            justify-content: flex-end;
          }
          .tour-btn {
            padding: 8px 16px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.2s;
          }
          .tour-btn-skip {
            background: #e0e0e0;
            color: #666;
          }
          .tour-btn-prev {
            background: #f5f5f5;
            color: #333;
          }
          .tour-btn-next {
            background: #667eea;
            color: white;
          }
          .tour-btn:hover {
            transform: scale(1.05);
          }
          .tour-highlight {
            position: fixed;
            border: 3px solid #667eea;
            border-radius: 8px;
            box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.8), 0 0 20px rgba(102, 126, 234, 0.8);
            z-index: 9997;
            pointer-events: none;
            transition: all 0.3s ease;
          }
        </style>
        <button class="tour-button">
          <span>🎬</span>
          <span>${this.config.button_text || 'Iniciar Tour Guiado'}</span>
        </button>
        <div class="tour-overlay"></div>
        <div class="tour-highlight"></div>
        <div class="tour-tooltip">
          <div class="tour-progress"></div>
          <h3 class="tour-title"></h3>
          <p class="tour-text"></p>
          <div class="tour-buttons">
            <button class="tour-btn tour-btn-skip">Pular Tour</button>
            <button class="tour-btn tour-btn-prev" style="display:none">← Anterior</button>
            <button class="tour-btn tour-btn-next">Próximo →</button>
          </div>
        </div>
      `;

      this.content = card;
      this.appendChild(card);

      const steps = this.config.steps || this.getDefaultSteps();
      let currentStep = 0;

      const button = card.querySelector('.tour-button');
      const overlay = card.querySelector('.tour-overlay');
      const tooltip = card.querySelector('.tour-tooltip');
      const highlight = card.querySelector('.tour-highlight');
      const progress = card.querySelector('.tour-progress');
      const title = card.querySelector('.tour-title');
      const text = card.querySelector('.tour-text');
      const skipBtn = card.querySelector('.tour-btn-skip');
      const prevBtn = card.querySelector('.tour-btn-prev');
      const nextBtn = card.querySelector('.tour-btn-next');

      const showStep = (index) => {
        if (index < 0 || index >= steps.length) return;
        
        currentStep = index;
        const step = steps[index];

        progress.textContent = `Passo ${index + 1} de ${steps.length}`;
        title.textContent = step.title;
        text.textContent = step.text;

        prevBtn.style.display = index > 0 ? 'block' : 'none';
        nextBtn.textContent = index === steps.length - 1 ? 'Finalizar ✓' : 'Próximo →';

        const targetElement = document.querySelector(step.element);
        if (targetElement) {
          const rect = targetElement.getBoundingClientRect();
          highlight.style.display = 'block';
          highlight.style.top = `${rect.top - 5}px`;
          highlight.style.left = `${rect.left - 5}px`;
          highlight.style.width = `${rect.width + 10}px`;
          highlight.style.height = `${rect.height + 10}px`;

          const tooltipRect = tooltip.getBoundingClientRect();
          let top = rect.bottom + 20;
          let left = rect.left;

          if (top + tooltipRect.height > window.innerHeight) {
            top = rect.top - tooltipRect.height - 20;
          }
          if (left + tooltipRect.width > window.innerWidth) {
            left = window.innerWidth - tooltipRect.width - 20;
          }

          tooltip.style.top = `${top}px`;
          tooltip.style.left = `${left}px`;
        }

        overlay.style.display = 'block';
        tooltip.style.display = 'block';
      };

      const endTour = () => {
        overlay.style.display = 'none';
        tooltip.style.display = 'none';
        highlight.style.display = 'none';
        currentStep = 0;
      };

      button.addEventListener('click', () => showStep(0));
      skipBtn.addEventListener('click', endTour);
      prevBtn.addEventListener('click', () => showStep(currentStep - 1));
      nextBtn.addEventListener('click', () => {
        if (currentStep === steps.length - 1) {
          endTour();
        } else {
          showStep(currentStep + 1);
        }
      });
      overlay.addEventListener('click', endTour);
    }
  }

  getDefaultSteps() {
    return [
      {
        element: 'hui-view',
        title: '🎬 Welcome!',
        text: 'Let\'s take a quick tour of your dashboard. Click "Next" to begin!'
      }
    ];
  }

  getCardSize() {
    return 1;
  }
}

customElements.define('dashboard-tour-card', DashboardTourCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'dashboard-tour-card',
  name: 'Dashboard Tour Card',
  description: 'Interactive dashboard tour with Intro.js style highlighting',
  preview: true
});

console.info(
  '%c DASHBOARD-TOUR-CARD %c v1.0.0 ',
  'color: white; background: #667eea; font-weight: 700;',
  'color: #667eea; background: white; font-weight: 700;'
);
