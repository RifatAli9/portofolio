// Interactive logic for Rifat Ali Nurjaman's Reference-Matched Portfolio
// All factual data comes strictly from PORTFOLIO_DATA in js/data.js

(function () {
  let currentLang = localStorage.getItem("portfolio_lang") || "id";
  let currentPortfolioTab = "projects";
  let currentCertFilter = "all";

  const PROJECT_MEDIA = {
    maba: {
      cover: "assets/maba/dashboard.jpg",
      gallery: [
        { src: "assets/maba/dashboard.jpg", labelId: "Dashboard & Saldo", labelEn: "Dashboard & Balance", pos: "center top" },
        { src: "assets/maba/login.jpg", labelId: "Antarmuka Login", labelEn: "Login Interface", pos: "center top" },
        { src: "assets/maba/figma.jpg", labelId: "Alur UI/UX Figma", labelEn: "Figma UI/UX Flow", pos: "center top" },
        { src: "assets/maba/team.jpg", labelId: "Tim Proyek MABA", labelEn: "MABA Project Team", pos: "center 78%" },
      ],
    },
    "chatbot-bk": {
      cover: "assets/chatbot/landing.jpg",
      gallery: [
        { src: "assets/chatbot/landing.jpg", labelId: "Landing Page & Portal BK Digital", labelEn: "BK Digital Landing & Portal", pos: "center" },
        { src: "assets/chatbot/chat.jpg", labelId: "Antarmuka Chatbot Konselor AI", labelEn: "AI Counselor Chat Interface", pos: "center" },
      ],
    },
    strova: {
      cover: "assets/strova/prototype.jpg",
      gallery: [
        { src: "assets/strova/prototype.jpg", labelId: "Prototipe Hardware", labelEn: "Hardware Prototype", pos: "center" },
        { src: "assets/strova/booth.jpg", labelId: "Pameran TECHNITY", labelEn: "TECHNITY Booth", pos: "center 25%" },
        { src: "assets/strova/team.jpg", labelId: "Tim & Juara 1", labelEn: "Team & 1st Place", pos: "center 25%" },
        { src: "assets/strova/poster.jpg", labelId: "Poster Ilmiah", labelEn: "Project Poster", pos: "center top" },
      ],
    },
    "ecosystem-bond": {
      cover: "assets/ecosystem/menu.jpg",
      gallery: [
        { src: "assets/ecosystem/menu.jpg", labelId: "Menu Utama Game", labelEn: "Main Menu Screen", pos: "center" },
        { src: "assets/ecosystem/chapters.jpg", labelId: "Pilih Chapter Misi", labelEn: "Mission Chapters", pos: "center" },
      ],
    },
  };

  const AWARD_IMAGES = [
    "assets/strova/team.jpg",
    "assets/sertifikat/Sertifikat_Duta_Hukum_Ham_Jawa_Barat.png",
  ];

  const EXTRA_I18N = {
    id: {
      aboutHeading: "Tentang Saya",
      experienceHeading: "Pengalaman",
      hiLabel: "Halo, Saya",
      lensHint: "Hover foto ✦",
      collageHint: "Gulir untuk menjelajah",
      findMe: {
        title: "Temukan Saya",
        linkedinTitle: "Mari Terhubung",
        linkedinSub: "di LinkedIn",
      },
      contactBox: {
        title: "Hubungi",
        subtitle: "Ada yang mau didiskusikan? Langsung kirim pesan aja ya!",
        namePh: "Nama Anda",
        subjectPh: "Perihal / Email Anda",
        msgPh: "Pesan Anda",
        sendBtn: "Kirim Pesan",
      },
      commentBox: {
        title: "Tulis Komentar",
        nameLabel: "Nama",
        namePh: "Masukkan nama kamu",
        commentLabel: "Komentar",
        commentPh: "Tulis komentar kamu di sini...",
        photoLabel: "Foto Profil",
        choosePhoto: "Pilih Foto Profil",
        submitBtn: "Kirim Komentar",
        listTitle: "Komentar",
        empty: "Belum ada komentar. Jadilah yang pertama menulis komentar!",
        posted: "Komentar berhasil dikirim!",
      },
      viewCert: "Lihat Sertifikat",
    },
    en: {
      aboutHeading: "About Me",
      experienceHeading: "Experience",
      hiLabel: "Hi, I'm",
      lensHint: "Hover photo ✦",
      collageHint: "Scroll to explore",
      findMe: {
        title: "Find Me",
        linkedinTitle: "Let's Connect",
        linkedinSub: "on LinkedIn",
      },
      contactBox: {
        title: "Contact",
        subtitle: "Have something to discuss? Send a message directly!",
        namePh: "Your Name",
        subjectPh: "Subject / Your Email",
        msgPh: "Your Message",
        sendBtn: "Send Message",
      },
      commentBox: {
        title: "Write a Comment",
        nameLabel: "Name",
        namePh: "Enter your name",
        commentLabel: "Comment",
        commentPh: "Write your comment here...",
        photoLabel: "Profile Photo",
        choosePhoto: "Choose Profile Photo",
        submitBtn: "Post Comment",
        listTitle: "Comments",
        empty: "No comments yet. Be the first to leave a message!",
        posted: "Comment posted!",
      },
      viewCert: "View Certificate",
    },
  };

  function getNested(obj, path) {
    return path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function renderI18n() {
    const dict = PORTFOLIO_DATA.i18n[currentLang];
    const extra = EXTRA_I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.getElementById("langCode").textContent = currentLang.toUpperCase();

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getNested(dict, key) ?? getNested(extra, key);
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = getNested(dict, key) ?? getNested(extra, key);
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });

    // Focus tags
    const focusEl = document.getElementById("focusTags");
    focusEl.innerHTML = dict.about.focusTags.map((t) => `<span>${t}</span>`).join("");

    // Navbar, 3D Folders, and Portfolio Tabs i18n
    const navMap = currentLang === "id"
      ? { home: "Beranda", about: "Tentang", portfolio: "Portofolio", contact: "Kontak" }
      : { home: "Home", about: "About", portfolio: "Portfolio", contact: "Contact" };
    document.querySelectorAll("[data-i18n-nav]").forEach((el) => {
      const k = el.getAttribute("data-i18n-nav");
      if (navMap[k]) el.textContent = navMap[k];
    });

    const tabMap = currentLang === "id"
      ? { projects: "Proyek", certificates: "Sertifikat", awards: "Penghargaan" }
      : { projects: "Projects", certificates: "Certificates", awards: "Awards" };
    document.querySelectorAll("[data-i18n-folder], [data-i18n-tab]").forEach((el) => {
      const k = el.getAttribute("data-i18n-folder") || el.getAttribute("data-i18n-tab");
      if (tabMap[k]) el.textContent = tabMap[k];
    });

    // Re-align active nav pill & mascot after label width changes
    const activeLink = document.querySelector(".fnav-link.active");
    if (activeLink) requestAnimationFrame(() => positionNavMascot(activeLink));
  }

  function renderSkills() {
    const el = document.getElementById("skillsGrid");
    el.innerHTML = PORTFOLIO_DATA.skills
      .map(
        (s, idx) => `
        <div class="skill-mini-card ${idx === 0 ? "active-item" : ""}">
          <span class="num-circle skill-num">${idx + 1}</span>
          <div class="skill-mini-body">
            <h4>${s.title[currentLang]}</h4>
            <div class="skill-mini-pills">
              ${s.items.map((item) => `<span>${item}</span>`).join("")}
            </div>
          </div>
        </div>
      `
      )
      .join("");

    const cards = el.querySelectorAll(".skill-mini-card");
    cards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        cards.forEach((c) => c.classList.remove("active-item"));
        card.classList.add("active-item");
      });
    });
  }

  function renderExperience() {
    const el = document.getElementById("experienceTimeline");
    el.innerHTML = PORTFOLIO_DATA.experiences
      .map(
        (exp, idx) => `
        <article class="numbered-item ${idx === 0 ? "active-item" : ""}">
          ${
            idx < 3
              ? `<span class="num-circle logo-circle"><img src="assets/logo-dpm.jpg" alt="Logo DPM REMA UPI" /></span>`
              : `<span class="num-circle logo-circle"><img src="assets/logo-psti.jpg" alt="Logo HIMA PSTI UPI" /></span>`
          }
          <div class="num-body">
            <div class="num-top">
              <h4>${exp.role[currentLang]}</h4>
              <span class="date-pill">${exp.period[currentLang]}</span>
            </div>
            <p class="num-sub">${exp.org}</p>
            <ul class="num-points">
              ${exp.points[currentLang].map((pt) => `<li>${pt}</li>`).join("")}
            </ul>
          </div>
        </article>
      `
      )
      .join("");

    // Shift active spotlight smoothly as user hovers each experience item
    const items = el.querySelectorAll(".numbered-item");
    items.forEach((item) => {
      item.addEventListener("mouseenter", () => {
        items.forEach((it) => it.classList.remove("active-item"));
        item.classList.add("active-item");
      });
    });
  }

  function renderCertSubfilters() {
    const wrap = document.getElementById("certFiltersWrap");
    const bar = document.getElementById("certFilters");
    const dict = PORTFOLIO_DATA.i18n[currentLang];

    if (currentPortfolioTab !== "certificates") {
      wrap.style.display = "none";
      return;
    }

    wrap.style.display = "flex";
    bar.innerHTML = Object.entries(dict.certSection.filters)
      .map(
        ([key, label]) => `
        <button type="button" class="filter-btn ${currentCertFilter === key ? "active" : ""}" data-filter="${key}">
          ${label}
        </button>
      `
      )
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCertFilter = btn.getAttribute("data-filter");
        renderPortfolioCarousel();
      });
    });
  }

  function renderPortfolioCarousel() {
    const track = document.getElementById("portfolioCarousel");
    const dict = PORTFOLIO_DATA.i18n[currentLang];
    const extra = EXTRA_I18N[currentLang];
    renderCertSubfilters();

    if (currentPortfolioTab === "projects") {
      track.innerHTML = PORTFOLIO_DATA.projects
        .map((p) => {
          const media = PROJECT_MEDIA[p.id];
          return `
            <article class="pcard-light" data-project-id="${p.id}" tabindex="0" role="button">
              <div class="pcard-thumb">
                <img src="${media.cover}" alt="${p.fullName}" loading="lazy" />
                <span class="pcard-badge">${p.badge ? p.badge[currentLang] : "PROYEK " + p.number}</span>
              </div>
              <div class="pcard-body">
                <h3>${p.title}</h3>
                <p class="pcard-meta">${p.role[currentLang]} · ${p.period[currentLang]}</p>
                <p class="pcard-desc">${p.summary[currentLang]}</p>
                <span class="btn-blue pcard-detail-btn">${dict.projectsSection.viewDetail} →</span>
              </div>
            </article>
          `;
        })
        .join("");

      track.querySelectorAll(".pcard-light").forEach((card) => {
        const open = () => openProjectModal(card.getAttribute("data-project-id"));
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      });
    } else if (currentPortfolioTab === "certificates") {
      const filtered =
        currentCertFilter === "all"
          ? PORTFOLIO_DATA.certifications
          : PORTFOLIO_DATA.certifications.filter((c) => c.category === currentCertFilter);

      track.innerHTML = filtered
        .map(
          (c, idx) => `
          <article class="cert-slide-card" data-cert-idx="${idx}" tabindex="0" role="button">
            <div class="cert-slide-img-wrap">
              <img src="${c.image}" alt="${c.title}" loading="lazy" />
              <div class="cert-hover-overlay">
                <span class="btn-blue">${extra.viewCert}</span>
              </div>
            </div>
            <div class="cert-slide-info">
              <div class="cert-slide-top">
                <span class="cert-slide-date">${c.date}</span>
                ${c.featured ? `<span class="cert-slide-star">${currentLang === "id" ? "Unggulan" : "Featured"}</span>` : ""}
              </div>
              <h4>${c.title}</h4>
              <p>${c.issuer}</p>
            </div>
          </article>
        `
        )
        .join("");

      track.querySelectorAll(".cert-slide-card").forEach((card) => {
        const cert = filtered[Number(card.getAttribute("data-cert-idx"))];
        const open = () => openImageModal(cert.title, cert.issuer, cert.date, cert.image);
        card.addEventListener("click", open);
      });
    } else {
      track.innerHTML = PORTFOLIO_DATA.awards
        .map(
          (a, idx) => `
          <article class="cert-slide-card" data-award-idx="${idx}" tabindex="0" role="button">
            <div class="cert-slide-img-wrap">
              <img src="${AWARD_IMAGES[idx]}" alt="${a.title[currentLang]}" loading="lazy" />
              <div class="cert-hover-overlay">
                <span class="btn-blue">${extra.viewCert}</span>
              </div>
            </div>
            <div class="cert-slide-info">
              <div class="cert-slide-top">
                <span class="cert-slide-date">${a.date}</span>
                <span class="cert-slide-star">🏆 Award</span>
              </div>
              <h4>${a.title[currentLang]}</h4>
              <p>${a.issuer} — ${a.detail[currentLang]}</p>
            </div>
          </article>
        `
        )
        .join("");

      track.querySelectorAll(".cert-slide-card").forEach((card) => {
        const idx = Number(card.getAttribute("data-award-idx"));
        const a = PORTFOLIO_DATA.awards[idx];
        card.addEventListener("click", () =>
          openImageModal(a.title[currentLang], a.issuer, a.date, AWARD_IMAGES[idx])
        );
      });
    }

    track.scrollTo({ left: 0, behavior: "smooth" });
  }

  function openProjectModal(projectId) {
    const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
    if (!project) return;
    const dict = PORTFOLIO_DATA.i18n[currentLang];
    const media = PROJECT_MEDIA[project.id];

    const modalBody = document.getElementById("modalBody");
    modalBody.innerHTML = `
      <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--blue);font-weight:700;">PROYEK ${project.number}</span>
      <h2 id="modalTitle" style="font-family:var(--font-display);font-size:1.55rem;margin:4px 0;">${project.fullName}</h2>
      <p style="color:#475569;font-size:0.92rem;">${project.tagline[currentLang]}</p>

      <div class="modal-gallery-grid">
        ${media.gallery
          .map(
            (g) => `
          <figure class="modal-gallery-item">
            <img src="${g.src}" alt="${currentLang === "id" ? g.labelId : g.labelEn}" style="object-position:${g.pos};" />
            <figcaption>${currentLang === "id" ? g.labelId : g.labelEn}</figcaption>
          </figure>
        `
          )
          .join("")}
      </div>

      <div class="modal-meta-grid">
        <div>
          <small>${dict.modal.role}</small>
          <strong>${project.role[currentLang]}</strong>
        </div>
        <div>
          <small>${dict.modal.period}</small>
          <strong>${project.period[currentLang]}</strong>
        </div>
        <div>
          <small>${dict.modal.institution}</small>
          <strong>${project.institution}</strong>
        </div>
      </div>

      <h3 style="font-family:var(--font-display);font-size:1.05rem;">${dict.modal.highlights}</h3>
      <ul class="modal-list">
        ${project.highlights[currentLang].map((h) => `<li>${h}</li>`).join("")}
      </ul>

      <h3 style="font-family:var(--font-display);font-size:1.05rem;margin-bottom:10px;">${dict.modal.stack}</h3>
      <div class="modal-tags">
        ${project.tags.map((t) => `<span>${t}</span>`).join("")}
      </div>
    `;

    modalBody.querySelectorAll(".modal-gallery-item img").forEach((img) => {
      img.addEventListener("click", () => window.open(img.src, "_blank", "noopener,noreferrer"));
    });

    showModal();
  }

  function openImageModal(title, issuer, date, imgSrc) {
    const openLabel = currentLang === "id" ? "Buka Ukuran Penuh ↗" : "Open Full Size ↗";
    const modalBody = document.getElementById("modalBody");
    modalBody.innerHTML = `
      <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--blue);font-weight:700;">${date}</span>
      <h2 id="modalTitle" style="font-family:var(--font-display);font-size:1.45rem;margin:4px 0;">${title}</h2>
      <p style="color:#475569;margin-bottom:16px;font-size:0.9rem;">${issuer}</p>
      <div class="cert-modal-frame">
        <img src="${imgSrc}" alt="${title}" />
      </div>
      <div style="margin-top:16px;display:flex;justify-content:flex-end;">
        <a href="${imgSrc}" target="_blank" rel="noopener noreferrer" class="btn-blue">${openLabel}</a>
      </div>
    `;
    showModal();
  }

  function showModal() {
    const modal = document.getElementById("projectModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = document.getElementById("projectModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ========================================================================
     FLOATING PILL NAV + GLIDING MASCOT
     ======================================================================== */
  function positionNavMascot(activeLink) {
    const pill = document.getElementById("navActivePill");
    const mascot = document.getElementById("navMascot");
    if (!activeLink || !pill || !mascot) return;
    pill.style.left = `${activeLink.offsetLeft}px`;
    pill.style.width = `${activeLink.offsetWidth}px`;
    mascot.style.left = `${activeLink.offsetLeft + activeLink.offsetWidth / 2 - 14}px`;
  }

  function setActiveNavSection(sectionId) {
    const links = document.querySelectorAll(".fnav-link");
    let targetLink = null;
    links.forEach((a) => {
      const match = a.getAttribute("data-section") === sectionId;
      a.classList.toggle("active", match);
      if (match) targetLink = a;
    });
    if (targetLink) positionNavMascot(targetLink);
  }

  /* ========================================================================
     INTERACTIVE DUAL-LAYER CURSOR LENS ON PORTRAIT (Reference 00:05-00:12)
     ======================================================================== */
  function setupPortraitLens() {
    const stage = document.getElementById("portraitLensStage");
    const revealImg = document.getElementById("portraitReveal");
    const ring = document.getElementById("portraitLensRing");
    if (!stage || !revealImg || !ring) return;

    const updateLens = (clientX, clientY) => {
      const rect = stage.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      stage.classList.add("lens-active");
      revealImg.style.clipPath = `circle(82px at ${x}px ${y}px)`;
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
    };

    const resetLens = () => {
      stage.classList.remove("lens-active");
      revealImg.style.clipPath = `circle(0px at 50% 50%)`;
    };

    stage.addEventListener("mousemove", (e) => updateLens(e.clientX, e.clientY));
    stage.addEventListener("mouseleave", resetLens);
    stage.addEventListener("touchmove", (e) => {
      if (e.touches[0]) updateLens(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    stage.addEventListener("touchend", resetLens);
  }

  /* ========================================================================
     COMMENTS GUESTBOOK (localStorage, Reference 00:37-00:41)
     ======================================================================== */
  function loadComments() {
    try {
      return JSON.parse(localStorage.getItem("rifat_portfolio_comments") || "[]");
    } catch {
      return [];
    }
  }

  function saveComments(list) {
    try {
      localStorage.setItem("rifat_portfolio_comments", JSON.stringify(list));
    } catch {
      // Ignore storage quota issues
    }
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderComments() {
    const list = loadComments();
    const container = document.getElementById("commentsList");
    const countEl = document.getElementById("commentCount");
    countEl.textContent = String(list.length);

    if (!list.length) {
      container.innerHTML = `<p class="comments-empty">${EXTRA_I18N[currentLang].commentBox.empty}</p>`;
      return;
    }

    container.innerHTML = list
      .map((c) => {
        const initials = c.name
          .split(" ")
          .map((w) => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();
        const avatarHtml = c.photo
          ? `<img src="${c.photo}" alt="${escapeHtml(c.name)}" />`
          : initials || "?";

        return `
          <div class="comment-item">
            <div class="comment-avatar">${avatarHtml}</div>
            <div class="comment-content">
              <div class="comment-meta">
                <strong>${escapeHtml(c.name)}</strong>
                <small>${escapeHtml(c.date)}</small>
              </div>
              <p>${escapeHtml(c.text)}</p>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function setupComments() {
    const form = document.getElementById("commentForm");
    const photoInput = document.getElementById("commentPhoto");
    const photoLabel = document.getElementById("commentPhotoLabel");
    let pendingPhotoDataUrl = "";

    photoInput.addEventListener("change", () => {
      const file = photoInput.files && photoInput.files[0];
      if (!file) {
        pendingPhotoDataUrl = "";
        photoLabel.textContent = EXTRA_I18N[currentLang].commentBox.choosePhoto;
        return;
      }
      photoLabel.textContent = file.name;
      const reader = new FileReader();
      reader.onload = () => {
        pendingPhotoDataUrl = typeof reader.result === "string" ? reader.result : "";
      };
      reader.readAsDataURL(file);
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("commentName").value.trim();
      const text = document.getElementById("commentText").value.trim();
      if (!name || !text) return;

      const now = new Date();
      const dateStr = now.toLocaleDateString(currentLang === "id" ? "id-ID" : "en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      const list = loadComments();
      list.unshift({ name, text, photo: pendingPhotoDataUrl, date: dateStr });
      saveComments(list);
      renderComments();
      form.reset();
      pendingPhotoDataUrl = "";
      photoLabel.textContent = EXTRA_I18N[currentLang].commentBox.choosePhoto;
      showToast(EXTRA_I18N[currentLang].commentBox.posted);
    });
  }

  /* ========================================================================
     SCROLL EFFECTS, CAROUSEL, FOLDERS, TABS & CONTACT
     ======================================================================== */
  function activatePortfolioTab(tabName, shouldScroll) {
    currentPortfolioTab = tabName;
    document.querySelectorAll(".ptab").forEach((btn) => {
      const isMatch = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    renderPortfolioCarousel();
    if (shouldScroll) {
      document.getElementById("portfolio").scrollIntoView({ behavior: "smooth" });
    }
  }

  function setupInteractions() {
    // Language toggle
    document.getElementById("langToggle").addEventListener("click", () => {
      currentLang = currentLang === "id" ? "en" : "id";
      localStorage.setItem("portfolio_lang", currentLang);
      renderAll();
    });

    // Floating nav clicks
    document.querySelectorAll(".fnav-link").forEach((link) => {
      link.addEventListener("click", () => {
        setActiveNavSection(link.getAttribute("data-section"));
      });
    });

    // 3D Interactive Folders click -> jump to corresponding Portfolio tab
    document.querySelectorAll(".glass-folder").forEach((folder) => {
      folder.addEventListener("click", () => {
        const tab = folder.getAttribute("data-open-tab");
        activatePortfolioTab(tab, true);
      });
    });

    // Portfolio Tabs click
    document.querySelectorAll(".ptab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activatePortfolioTab(btn.getAttribute("data-tab"), false);
      });
    });

    // Carousel Prev / Next Arrows
    const carousel = document.getElementById("portfolioCarousel");
    document.getElementById("carouselPrev").addEventListener("click", () => {
      carousel.scrollBy({ left: -385, behavior: "smooth" });
    });
    document.getElementById("carouselNext").addEventListener("click", () => {
      carousel.scrollBy({ left: 385, behavior: "smooth" });
    });

    // Collage & Find Me photos click-to-preview
    document.querySelectorAll(".collage-card img, .find-me-photo-box img").forEach((img) => {
      img.addEventListener("click", () => {
        openImageModal(img.alt, "Rifat Ali Nurjaman", "Dokumentasi", img.src);
      });
    });

    // Copy email
    document.getElementById("copyEmailContact").addEventListener("click", () => {
      const email = PORTFOLIO_DATA.profile.email;
      const msg = PORTFOLIO_DATA.i18n[currentLang].hero.copied;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => showToast(`${msg} (${email})`));
      } else {
        showToast(email);
      }
    });

    // Contact form (Email + WhatsApp)
    const contactForm = document.getElementById("contactForm");
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const subject = document.getElementById("senderSubject").value.trim();
      const message = document.getElementById("senderMessage").value.trim();
      const body = `Halo Rifat,\n\nSaya ${name}.\n\n${message}\n\nSalam hangat,\n${name}`;
      window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    document.getElementById("sendWaBtn").addEventListener("click", () => {
      const name = document.getElementById("senderName").value.trim();
      const subject = document.getElementById("senderSubject").value.trim();
      const message = document.getElementById("senderMessage").value.trim();
      if (!name || !message) {
        contactForm.reportValidity();
        return;
      }
      const text = `Halo Rifat Ali Nurjaman,\n\nPerkenalkan saya ${name}.\nPerihal: ${subject || "Diskusi & Perkenalan"}\n\n${message}`;
      window.open(`https://wa.me/${PORTFOLIO_DATA.profile.phoneRaw}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    });

    // Modal close
    document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
    document.getElementById("projectModal").addEventListener("click", (e) => {
      if (e.target.id === "projectModal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    // Scroll Reveal (re-animates About Me split columns cleanly when scrolled into view)
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const isAboutSplit =
            entry.target.classList.contains("about-left") ||
            entry.target.classList.contains("about-center") ||
            entry.target.classList.contains("about-right");

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            if (!isAboutSplit) revealObs.unobserve(entry.target);
          } else if (isAboutSplit) {
            entry.target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

    // Scroll Spy + 3-Layer Cinematic Scroll Hero + Dark-to-Light Navbar Switch
    const progressEl = document.getElementById("scrollProgress");
    const heroSection = document.getElementById("home");
    const heroBg = document.getElementById("heroLayerBg");
    const heroPerson = document.getElementById("heroLayerPerson");
    const heroTextBehind = document.getElementById("heroTextBehind");
    const heroFadeCurtain = document.getElementById("heroFadeCurtain");
    const heroScrollCue = document.getElementById("heroScrollCue");
    const portfolioPortal = document.getElementById("portfolioPortal");
    const portalWord = document.getElementById("portalWord");
    const portalWhiteFlash = document.getElementById("portalWhiteFlash");
    const collageSection = document.getElementById("collageSection");
    const collageCards = document.querySelectorAll("#collage3dStage .collage-card");
    const collageHint = document.getElementById("collageScrollHint");
    const navWrap = document.getElementById("floatingNavWrap");
    const lightZone = document.getElementById("lightZone");
    const sectionIds = ["home", "about", "portfolio", "contact"];

    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressEl.style.width = `${Math.min(100, (y / maxScroll) * 100)}%`;

      // 3-Layer Cinematic Scroll Animation (Reference 00:00 - 00:03)
      if (heroSection && heroBg && heroPerson && heroTextBehind) {
        const heroRange = Math.max(1, heroSection.offsetHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, y / heroRange));

        // 1. Background zooms gently
        const bgScale = 1 + p * 0.12;
        heroBg.style.transform = `scale(${bgScale.toFixed(4)})`;

        // 2. Foreground person cutout stays centered & zooms subtly faster for 3D depth
        const personScale = 1 + p * 0.16;
        heroPerson.style.transform = `translateX(-50%) scale(${personScale.toFixed(4)})`;

        // 3. Giant "WELCOME TO MY PORTFOLIO" rises BEHIND Rifat from p=0.04 to p=0.54
        const textPhase = Math.min(1, Math.max(0, (p - 0.04) / 0.50));
        const textY = 90 - textPhase * 150;
        const textScale = 0.90 + textPhase * 0.14;
        heroTextBehind.style.opacity = String(textPhase.toFixed(3));
        heroTextBehind.style.transform = `translateY(${textY.toFixed(1)}px) scale(${textScale.toFixed(4)})`;

        // 4. Smooth dark curtain fade into About Me from p=0.68 to p=1.0
        if (heroFadeCurtain) {
          const fadePhase = Math.min(1, Math.max(0, (p - 0.68) / 0.32));
          heroFadeCurtain.style.opacity = String(fadePhase.toFixed(3));
        }

        // 5. Hide scroll cue once user starts scrolling
        if (heroScrollCue) {
          heroScrollCue.style.opacity = String(Math.max(0, 1 - p * 6).toFixed(3));
        }
      }

      // Giant Zoom-Through "PORTFOLIO" Portal Transition (Reference 00:25 - 00:28)
      let portalInLight = false;
      if (portfolioPortal && portalWord && portalWhiteFlash) {
        const rect = portfolioPortal.getBoundingClientRect();
        const portalRange = Math.max(1, portfolioPortal.offsetHeight - window.innerHeight);
        const pp = Math.min(1, Math.max(0, -rect.top / portalRange));

        if (pp <= 0.18) {
          const intro = pp / 0.18;
          const introScale = 0.94 + intro * 0.06;
          portalWord.style.transform = `scale(${introScale.toFixed(4)}) rotate(0deg)`;
          portalWord.style.opacity = "1";
          portalWhiteFlash.style.opacity = "0";
        } else {
          const zoomNorm = Math.min(1, (pp - 0.18) / 0.70);
          const zoomScale = 1 + Math.pow(zoomNorm, 2.45) * 44;
          const tiltDeg = -5.5 * Math.min(1, zoomNorm * 1.6);
          portalWord.style.transform = `scale(${zoomScale.toFixed(3)}) rotate(${tiltDeg.toFixed(2)}deg)`;
          portalWord.style.opacity = "1";

          const flashNorm = Math.min(1, Math.max(0, (pp - 0.72) / 0.22));
          portalWhiteFlash.style.opacity = String(flashNorm.toFixed(3));
          if (pp >= 0.74) portalInLight = true;
        }
      }

      // 3D Fly-Through Collage Animation (Reference 00:34 - 00:36)
      if (collageSection && collageCards.length) {
        const cRect = collageSection.getBoundingClientRect();
        const cRange = Math.max(1, collageSection.offsetHeight - window.innerHeight);
        const cp = Math.min(1, Math.max(0, -cRect.top / cRange));

        collageCards.forEach((card) => {
          const baseX = parseFloat(card.getAttribute("data-x")) || 0;
          const baseY = parseFloat(card.getAttribute("data-y")) || 0;
          const baseRot = parseFloat(card.getAttribute("data-rot")) || 0;
          const start = parseFloat(card.getAttribute("data-start")) || 0;
          const span = 0.44;
          const t = (cp - start) / span;

          if (t <= 0 || t >= 1) {
            card.style.opacity = "0";
            card.style.pointerEvents = "none";
            return;
          }

          const scale = 0.30 + Math.pow(t, 1.45) * 1.95;
          const spread = 0.42 + t * 1.65;
          const dx = baseX * spread;
          const dy = baseY * spread;
          const rot = baseRot * (1 - t * 0.35);

          let opacity = 1;
          if (t < 0.22) opacity = t / 0.22;
          else if (t > 0.78) opacity = (1 - t) / 0.22;

          card.style.opacity = String(Math.max(0, Math.min(1, opacity)).toFixed(3));
          card.style.zIndex = String(Math.round(t * 100));
          card.style.pointerEvents = opacity > 0.35 ? "auto" : "none";
          card.style.transform = `translate3d(calc(-50% + ${dx.toFixed(2)}vw), calc(-50% + ${dy.toFixed(2)}vh), 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
        });

        if (collageHint) {
          collageHint.style.opacity = cp > 0.85 ? "0" : String(Math.max(0, 1 - cp * 1.4).toFixed(2));
        }
      }

      // Switch floating navbar glass tone when entering Light Topographic Zone or portal white-out
      if (lightZone && navWrap) {
        const lightTop = lightZone.getBoundingClientRect().top;
        navWrap.classList.toggle("on-light", portalInLight || lightTop <= 70);
      }

      // Update active nav tab + gliding mascot (switch to Portfolio during portal zoom!)
      let current = "home";
      if (portfolioPortal && portfolioPortal.getBoundingClientRect().top <= window.innerHeight * 0.35) {
        current = "portfolio";
      }
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          current = id;
        }
      }
      setActiveNavSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      const active = document.querySelector(".fnav-link.active");
      if (active) positionNavMascot(active);
    });

    setupPortraitLens();
    setupComments();
    requestAnimationFrame(() => {
      onScroll();
      const active = document.querySelector(".fnav-link.active");
      if (active) positionNavMascot(active);
    });
  }

  function renderAll() {
    renderI18n();
    renderSkills();
    renderExperience();
    renderPortfolioCarousel();
    renderComments();
  }

  renderAll();
  setupInteractions();
})();
