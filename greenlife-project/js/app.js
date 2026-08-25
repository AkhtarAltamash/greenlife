// Single Continuous Page Router & Interaction Engine for GreenLife
document.addEventListener("DOMContentLoaded", async () => {
  await DataManager.loadAllData();
  App.init();
});

const App = {
  init() {
    this.setupNavigation();
    this.setupMobileMenu();
    this.setupGlobalEvents();
    this.renderAllSections();
    this.setupScrollObserver();
    this.loadUserData();
    this.initAOS();
  },

  initAOS() {
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 800,
        easing: "ease-in-out",
        once: true,
        offset: 80
      });
    }
  },

  refreshAOS() {
    if (typeof AOS !== "undefined") {
      setTimeout(() => {
        AOS.refresh();
      }, 100);
    }
  },

  setupNavigation() {
    // Handle anchor links smooth scrolling
    document.querySelectorAll('a[href^="#section-"], .scroll-btn').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('data-target') || anchor.getAttribute('href')?.replace('#', '');
        if (targetId) {
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: 'smooth' });
            history.pushState(null, null, `#${targetId}`);
            this.setActiveNavLink(targetId);

            // Close mobile menu if open
            const mainNav = document.getElementById("main-nav");
            if (mainNav) mainNav.classList.remove("open");
          }
        }
      });
    });
  },

  setupMobileMenu() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mainNav = document.getElementById("main-nav");

    if (menuBtn && mainNav) {
      menuBtn.addEventListener("click", () => {
        mainNav.classList.toggle("open");
      });
    }
  },

  setActiveNavLink(targetId) {
    document.querySelectorAll('.navLink, .aiLink, .userBadge').forEach(link => {
      const linkTarget = link.getAttribute('data-target');
      if (linkTarget === targetId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  },

  setupScrollObserver() {
    const sections = document.querySelectorAll('.page-section');
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          this.setActiveNavLink(id);
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
  },

  setupGlobalEvents() {
    // Search inputs
    document.getElementById("tips-search")?.addEventListener("input", (e) => this.renderTips(e.target.value));
    document.getElementById("recycling-search")?.addEventListener("input", (e) => this.renderRecycling(e.target.value));
    document.getElementById("products-search")?.addEventListener("input", (e) => this.renderProducts(e.target.value));

    // Category chips filters
    this.setupFilterChips("tips-category-filter", (cat) => this.renderTips("", cat));
    this.setupFilterChips("recycling-category-filter", (cat) => this.renderRecycling("", cat));
    this.setupFilterChips("products-category-filter", (cat) => this.renderProducts("", cat));
    this.setupFilterChips("gallery-category-filter", (cat) => this.renderGallery(cat));

    // AI Assistant Preset Chips
    document.querySelectorAll(".preset-chip").forEach(chip => {
      chip.addEventListener("click", (e) => {
        const query = e.target.dataset.query;
        const input = document.getElementById("chat-input");
        if (input) {
          input.value = query;
          this.handleAiChat();
        }
      });
    });

    // AI Assistant Chat Send
    document.getElementById("chat-send-btn")?.addEventListener("click", () => this.handleAiChat());
    document.getElementById("chat-input")?.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.handleAiChat();
    });

    // AI Assistant Sidebar Form
    document.getElementById("ai-save-pref-btn")?.addEventListener("click", () => {
      const name = document.getElementById("ai-user-name").value;
      const focus = document.getElementById("ai-user-focus").value;
      this.saveUserData(name, focus);
      this.showToast("AI Assistant preferences updated!");
    });

    // Contact Form Submission
    document.getElementById("contact-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      this.showToast("Thank you for your feedback! We will get back to you soon.");
      e.target.reset();
    });

    // User Profile Form Submission
    document.getElementById("profile-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("profile-first-name").value;
      const interest = document.getElementById("profile-interest").value;
      this.saveUserData(name, interest);
      this.showToast(`Welcome, ${name}! Your preferences have been saved.`);
    });

    // Modals Close Events
    document.getElementById("detail-modal-close-btn")?.addEventListener("click", () => {
      const modal = document.getElementById("detail-modal");
      if (modal) modal.style.display = "none";
    });

    document.getElementById("video-modal-close-btn")?.addEventListener("click", () => {
      const modal = document.getElementById("video-modal");
      const iframe = document.getElementById("modal-iframe");
      if (modal) modal.style.display = "none";
      if (iframe) iframe.src = "";
    });
  },

  setupFilterChips(containerId, callback) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.querySelectorAll(".chip").forEach(chip => {
      chip.addEventListener("click", (e) => {
        container.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
        e.target.classList.add("active");
        callback(e.target.dataset.cat);
      });
    });
  },

  loadUserData() {
    const user = JSON.parse(localStorage.getItem("greenlife_user") || "{}");
    if (user.name) {
      const navUsername = document.getElementById("nav-username");
      if (navUsername) navUsername.textContent = user.name;

      const profileName = document.getElementById("profile-first-name");
      if (profileName) profileName.value = user.name;

      const aiName = document.getElementById("ai-user-name");
      if (aiName) aiName.value = user.name;
    }
    if (user.interest) {
      const profileInterest = document.getElementById("profile-interest");
      if (profileInterest) profileInterest.value = user.interest;

      const aiFocus = document.getElementById("ai-user-focus");
      if (aiFocus) aiFocus.value = user.interest;
    }
  },

  saveUserData(name, interest) {
    localStorage.setItem("greenlife_user", JSON.stringify({ name, interest }));
    this.loadUserData();
  },

  showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.innerHTML = `<i class="fa-solid fa-circle-info"></i> ${msg}`;
    toast.style.display = "flex";
    setTimeout(() => { toast.style.display = "none"; }, 3500);
  },

  renderAllSections() {
    this.renderTips();
    this.renderRecycling();
    this.renderProducts();
    this.renderChallenges();
    this.renderEcoScoreDashboard();
    this.renderGallery();
  },

  renderTips(query = "", category = "all") {
    let items = DataManager.tips;
    if (category !== "all") items = items.filter(t => t.category === category);
    if (query) items = items.filter(t => t.title.toLowerCase().includes(query.toLowerCase()));

    const container = document.getElementById("tips-grid");
    if (container) {
      container.innerHTML = items.map((t, idx) => `
        <div class="figma-card-tip" data-aos="fade-up" data-aos-delay="${(idx % 4) * 100}">
          <div class="figma-card-icon-wrapper">
            <i class="fa-solid ${t.category === 'Energy' ? 'fa-lightbulb' : t.category === 'Water' ? 'fa-droplet' : t.category === 'Recycling' ? 'fa-recycle' : 'fa-leaf'}"></i>
          </div>
          <span class="figma-card-tag">${t.category}</span>
          <h3 class="figma-card-title">${t.title}</h3>
          <p class="figma-card-desc">${t.shortDescription}</p>
          <button class="btn-figma-secondary" onclick="App.openTipDetailModal('${t.id}')" style="margin-top:auto; font-size:13px; padding:8px 16px;">
            Read Guide <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      `).join("");
      this.refreshAOS();
    }
  },

  openTipDetailModal(id) {
    const tip = DataManager.getTipById(id);
    const modal = document.getElementById("detail-modal");
    const body = document.getElementById("detail-modal-body");
    if (!tip || !modal || !body) return;

    body.innerHTML = `
      <div style="padding:10px;">
        <span class="figma-card-tag">${tip.category} • ${tip.impact}</span>
        <h1 style="font-size:1.75rem; font-weight:800; color:var(--primary-green); margin:12px 0;">${tip.title}</h1>
        <p style="font-size:1rem; color:var(--text-muted); line-height:1.6; margin-bottom:20px;">${tip.fullDescription}</p>
        
        <div class="pro-tip-box">
          <h4 style="font-size:0.9375rem; font-weight:700; color:var(--primary-green); margin-bottom:6px;">
            <i class="fa-solid fa-lightbulb"></i> Pro Tip
          </h4>
          <p style="color:var(--text-dark); font-size:0.875rem;">Consistently practice these steps to increase your overall Eco Score points!</p>
        </div>

        <h3 style="color:var(--primary-green); margin-bottom:10px;">Step-by-Step Guide:</h3>
        <ul style="margin:0 0 20px 20px; color:var(--text-muted);">
          ${tip.steps.map(s => `<li style="margin-bottom:6px;">${s}</li>`).join("")}
        </ul>

        <h3 style="color:var(--primary-green); margin-bottom:10px;">Key Takeaways:</h3>
        <ul style="margin:0 0 20px 20px; color:var(--text-muted);">
          ${tip.keyTakeaways.map(k => `<li style="margin-bottom:6px;">${k}</li>`).join("")}
        </ul>
      </div>
    `;
    modal.style.display = "flex";
  },

  renderRecycling(query = "", category = "all") {
    let items = DataManager.recycling;
    if (category !== "all") items = items.filter(r => r.category.toLowerCase() === category.toLowerCase() || r.binType.toLowerCase() === category.toLowerCase());
    if (query) items = items.filter(r => r.itemName.toLowerCase().includes(query.toLowerCase()));

    const container = document.getElementById("recycling-grid");
    if (container) {
      container.innerHTML = items.map((r, idx) => `
        <div class="recycling-item-card" data-aos="fade-up" data-aos-delay="${(idx % 4) * 100}">
          <div class="recycling-item-info">
            <div class="figma-card-icon-wrapper">
              <i class="fa-solid fa-recycle"></i>
            </div>
            <div>
              <h3 style="font-size:1.125rem; font-weight:700; color:var(--primary-green);">${r.itemName}</h3>
              <p style="font-size:0.875rem; color:var(--text-muted); margin-top:4px;">${r.description}</p>
              <div style="margin-top:8px; font-size:0.8125rem; color:var(--primary-green);">
                <strong>Prep:</strong> ${r.preparation}
              </div>
            </div>
          </div>
          <span class="category-pill ${r.binType.toLowerCase()}">${r.binType}</span>
        </div>
      `).join("");
      this.refreshAOS();
    }
  },

  renderProducts(query = "", category = "all") {
    let items = DataManager.products;
    if (category !== "all") items = items.filter(p => p.category === category);
    if (query) items = items.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));

    const container = document.getElementById("products-grid");
    if (container) {
      container.innerHTML = items.map((p, idx) => `
        <div class="figma-card-product" data-aos="zoom-in" data-aos-delay="${(idx % 3) * 100}">
          <img src="${p.image}" alt="${p.name}" class="figma-card-product-img">
          <div class="figma-card-product-content">
            <span class="figma-card-tag">${p.category}</span>
            <h3 class="figma-card-title">${p.name}</h3>
            <p class="figma-card-desc">${p.shortDescription}</p>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px;">
              <span style="font-weight:700; font-size:1.125rem; color:var(--primary-green);">$${p.price.toFixed(2)}</span>
              <button class="btn-figma-primary" onclick="App.openProductDetailModal('${p.id}')" style="padding: 8px 16px; font-size: 13px;">Buy Now</button>
            </div>
          </div>
        </div>
      `).join("");
      this.refreshAOS();
    }
  },

  openProductDetailModal(id) {
    const prod = DataManager.getProductById(id);
    const modal = document.getElementById("detail-modal");
    const body = document.getElementById("detail-modal-body");
    if (!prod || !modal || !body) return;

    body.innerHTML = `
      <div style="padding:10px;">
        <span class="figma-card-tag">${prod.category}</span>
        <h1 style="font-size:1.75rem; font-weight:800; color:var(--primary-green); margin-top:6px;">${prod.name}</h1>
        <div style="display:flex; align-items:center; gap:6px; margin:6px 0; color:var(--gold-accent);">
          <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
          <span style="color:var(--text-muted); font-size:0.8125rem;">(4.9 rating)</span>
        </div>
        <p style="font-size:1.5rem; font-weight:800; color:var(--secondary-green); margin:8px 0;">$${prod.price.toFixed(2)}</p>
        <p style="color:var(--text-muted); font-size:0.875rem; line-height:1.5; margin-bottom:16px;">${prod.fullDescription}</p>
        
        <h4 style="color:var(--primary-green); margin-bottom:8px;">Specifications:</h4>
        <div class="specs-list">
          ${prod.features.map(f => `<div class="specs-item"><i class="fa-solid fa-circle-check"></i> <span>${f}</span></div>`).join("")}
        </div>

        <div style="display:flex; gap:12px; margin-top:24px;">
          <button class="btn-figma-primary" style="flex:1;" onclick="App.showToast('Buy Now is non-functional in demo mode.')">
            <i class="fa-solid fa-bag-shopping"></i> Buy Now
          </button>
          <button class="btn-figma-secondary" style="flex:1;" onclick="App.showToast('Item added to your cart!')">
            <i class="fa-solid fa-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>
    `;
    modal.style.display = "flex";
  },

  renderChallenges() {
    const items = DataManager.challenges;
    const container = document.getElementById("challenges-grid");
    if (container) {
      container.innerHTML = items.map((c, idx) => {
        const completed = EcoScoreEngine.isCompleted(c.id);
        return `
          <div class="figma-card-tip" data-aos="fade-up" data-aos-delay="${(idx % 2) * 100}" style="padding:28px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="figma-card-tag">${c.frequency} • ${c.points} Pts</span>
              <button class="${completed ? 'btn-figma-primary' : 'btn-figma-secondary'}" style="padding:6px 14px; font-size:13px;" onclick="App.toggleChallengeStatus('${c.id}')">
                <i class="fa-solid ${completed ? 'fa-check' : 'fa-play'}"></i> ${completed ? 'Completed' : 'Join Challenge'}
              </button>
            </div>
            <h3 class="figma-card-title" style="margin-top:12px;">${c.title}</h3>
            <p class="figma-card-desc">${c.description}</p>
            <button class="btn-figma-secondary" onclick="App.openChallengeDetailModal('${c.id}')" style="font-size:13px; padding:6px 12px; margin-top:auto;">
              Action Steps <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        `;
      }).join("");
      this.refreshAOS();
    }
  },

  toggleChallengeStatus(id) {
    const newScore = EcoScoreEngine.toggleChallenge(id);
    this.renderChallenges();
    this.renderEcoScoreDashboard();
    this.showToast(`Challenge updated! Total Eco Score: ${newScore} points.`);
  },

  openChallengeDetailModal(id) {
    const chal = DataManager.getChallengeById(id);
    const modal = document.getElementById("detail-modal");
    const body = document.getElementById("detail-modal-body");
    if (!chal || !modal || !body) return;

    const completed = EcoScoreEngine.isCompleted(chal.id);

    body.innerHTML = `
      <div style="padding:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="figma-card-tag">${chal.category} • ${chal.points} Points</span>
          <button class="${completed ? 'btn-figma-primary' : 'btn-figma-secondary'}" onclick="App.toggleChallengeStatus('${chal.id}'); App.openChallengeDetailModal('${chal.id}');">
            <i class="fa-solid ${completed ? 'fa-check' : 'fa-play'}"></i> ${completed ? 'Completed' : 'Mark Complete'}
          </button>
        </div>
        <h1 style="font-size:1.75rem; font-weight:800; color:var(--primary-green); margin:12px 0;">${chal.title}</h1>
        <p style="font-size:0.9375rem; color:var(--text-muted); margin-bottom:20px;">${chal.description}</p>

        <h4 style="color:var(--primary-green); margin-bottom:12px;">Action Checklist:</h4>
        <div class="checklist-container">
          ${chal.actionSteps.map((step, idx) => `
            <div class="checklist-item ${completed ? 'completed' : ''}" onclick="App.toggleChallengeStatus('${chal.id}'); App.openChallengeDetailModal('${chal.id}');">
              <span style="font-weight:500; font-size:0.875rem;">${idx + 1}. ${step}</span>
              <div class="checkbox-icon"><i class="fa-solid fa-check"></i></div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
    modal.style.display = "flex";
  },

  renderEcoScoreDashboard() {
    const score = EcoScoreEngine.calculateTotalScore();
    const levelInfo = EcoScoreEngine.getLevel(score);

    const scoreNum = document.getElementById("eco-score-number");
    const badgeRank = document.getElementById("eco-score-badge-rank");
    const ringBar = document.getElementById("score-ring-bar");

    if (scoreNum) scoreNum.textContent = score;
    if (badgeRank) badgeRank.innerHTML = `<i class="fa-solid fa-trophy"></i> ${levelInfo.name}`;

    if (ringBar) {
      const offset = 565 - (565 * (Math.min(100, score) / 100));
      ringBar.style.strokeDashoffset = Math.max(0, offset);
    }
  },

  renderGallery(category = "all") {
    let items = DataManager.gallery;
    if (category !== "all") items = items.filter(g => g.category.toLowerCase() === category.toLowerCase());

    const container = document.getElementById("gallery-grid");
    if (container) {
      container.innerHTML = items.map((g, idx) => `
        <div class="gallery-card" data-aos="zoom-in" data-aos-delay="${(idx % 3) * 100}" onclick="App.openVideoModal('${g.title}', '${g.mediaUrl}')">
          <img src="${g.mediaUrl}" alt="${g.title}">
          <div class="gallery-play-overlay">
            <i class="fa-solid fa-circle-play"></i>
          </div>
        </div>
      `).join("");
      this.refreshAOS();
    }
  },

  openVideoModal(title, url) {
    const modal = document.getElementById("video-modal");
    const modalTitle = document.getElementById("modal-title");
    const iframe = document.getElementById("modal-iframe");
    if (modal && modalTitle && iframe) {
      modalTitle.textContent = title;
      iframe.src = url.includes('youtube') ? url : 'https://www.youtube.com/embed/dQw4w9WgXcQ';
      modal.style.display = "flex";
    }
  },

  handleAiChat() {
    const input = document.getElementById("chat-input");
    const container = document.getElementById("chat-messages");
    if (!input || !input.value.trim() || !container) return;

    const query = input.value.trim();
    input.value = "";

    const userBubble = document.createElement("div");
    userBubble.className = "chat-bubble user";
    userBubble.textContent = query;
    container.appendChild(userBubble);

    setTimeout(() => {
      const user = JSON.parse(localStorage.getItem("greenlife_user") || "{}");
      const response = AIAssistant.generateResponse(query, user.interest);
      const aiBubble = document.createElement("div");
      aiBubble.className = "chat-bubble bot";
      aiBubble.textContent = response;
      container.appendChild(aiBubble);
      container.scrollTop = container.scrollHeight;
    }, 400);
  }
};
