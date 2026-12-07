/**
 * Portfolio JavaScript: BUDITHI SYAMPADMA SASHANK
 * Clean, lightweight, modular ES6 script for rich user interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. DOM Element Cache
  // -------------------------------------------------------------------------
  const header = document.getElementById('header');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Modals
  const slmsModal = document.getElementById('slmsModal');
  const openSlmsModalBtn = document.getElementById('openSlmsModalBtn');
  const closeSlmsModal = document.getElementById('closeSlmsModal');
  const closeSlmsModalBtn = document.getElementById('closeSlmsModalBtn');

  const resumeModal = document.getElementById('resumeModal');
  const resumeButtons = document.querySelectorAll('.resume-btn');
  const closeResumeModal = document.getElementById('closeResumeModal');
  const closeResumeModalBtn = document.getElementById('closeResumeModalBtn');

  const certModal = document.getElementById('certModal');
  const certOpenButtons = document.querySelectorAll('.cert-open-btn');
  const closeCertModal = document.getElementById('closeCertModal');
  const closeCertModalBtn = document.getElementById('closeCertModalBtn');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalIssuer = document.getElementById('certModalIssuer');
  const certModalDateBadge = document.getElementById('certModalDateBadge');
  const certModalImg = document.getElementById('certModalImg');
  const certModalVerifyBtn = document.getElementById('certModalVerifyBtn');

  // Toast
  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');

  // Skills Filtering
  const filterTabs = document.querySelectorAll('.filter-tab');
  const skillCards = document.querySelectorAll('.skill-category-card');

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  const formStatusAlert = document.getElementById('formStatusAlert');
  const copyButtons = document.querySelectorAll('.copy-btn');

  // Dynamic Year
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // -------------------------------------------------------------------------
  // 2. Sticky Header & Active Nav on Scroll
  // -------------------------------------------------------------------------
  const handleScroll = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    // Sticky header shadow
    if (scrollY > 20) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }

    // ScrollSpy active link highlighting
    let currentSectionId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
      drawerLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // -------------------------------------------------------------------------
  // 3. Mobile Navigation Drawer Handling
  // -------------------------------------------------------------------------
  const openDrawer = () => {
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    drawerBackdrop.classList.add('active');
    mobileToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.classList.remove('active');
    mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // -------------------------------------------------------------------------
  // 4. Skills Category Filtering
  // -------------------------------------------------------------------------
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selectedFilter = tab.getAttribute('data-filter');

      // Update active tab UI
      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Toggle single-column centered layout when filtered
      const skillsGrid = document.getElementById('skillsGrid');
      if (skillsGrid) {
        skillsGrid.classList.toggle('is-filtered', selectedFilter !== 'all');
      }

      // Filter cards
      skillCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        if (selectedFilter === 'all' || cardCategory === selectedFilter) {
          card.style.display = 'inline-block';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.25s ease';
            card.style.opacity = '1';
          }, 20);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // -------------------------------------------------------------------------
  // 5. Toast Notification System
  // -------------------------------------------------------------------------
  let toastTimeout = null;
  const showToast = (message, isError = false) => {
    if (!toastNotification || !toastMessage) return;

    if (toastTimeout) clearTimeout(toastTimeout);

    toastMessage.textContent = message;
    const icon = toastNotification.querySelector('.toast-icon');
    if (icon) {
      if (isError) {
        icon.className = 'fa-solid fa-circle-exclamation toast-icon';
        icon.style.color = 'var(--danger)';
      } else {
        icon.className = 'fa-solid fa-check-circle toast-icon';
        icon.style.color = 'var(--success)';
      }
    }

    toastNotification.classList.add('show');
    toastTimeout = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 3200);
  };

  // -------------------------------------------------------------------------
  // 6. Copy-to-Clipboard Functionality
  // -------------------------------------------------------------------------
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const copyVal = btn.getAttribute('data-copy-val');
      if (!copyVal) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copyVal)
          .then(() => {
            showToast(`Copied "${copyVal}" to clipboard!`);
          })
          .catch(() => {
            fallbackCopy(copyVal);
          });
      } else {
        fallbackCopy(copyVal);
      }
    });
  });

  const fallbackCopy = (text) => {
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.style.position = 'fixed';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      showToast(`Copied "${text}" to clipboard!`);
    } catch (err) {
      showToast(`Could not copy automatically. Value: ${text}`, true);
    }
    document.body.removeChild(tempInput);
  };

  // -------------------------------------------------------------------------
  // 6b. Click-and-Hold Eye Icon to Reveal Contact Details
  // -------------------------------------------------------------------------
  const revealHoldButtons = document.querySelectorAll('.reveal-hold-btn');
  revealHoldButtons.forEach((btn) => {
    const targetId = btn.getAttribute('data-target');
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (!targetEl) return;

    const icon = btn.querySelector('i');

    const showContact = (e) => {
      if (e.type === 'touchstart') e.preventDefault();
      targetEl.textContent = targetEl.getAttribute('data-real') || '';
      targetEl.classList.add('is-revealed');
      btn.classList.add('revealing');
      if (icon) icon.className = 'fa-regular fa-eye-slash';
    };

    const hideContact = () => {
      targetEl.textContent = targetEl.getAttribute('data-masked') || '';
      targetEl.classList.remove('is-revealed');
      btn.classList.remove('revealing');
      if (icon) icon.className = 'fa-regular fa-eye';
    };

    btn.addEventListener('mousedown', showContact);
    btn.addEventListener('touchstart', showContact, { passive: false });
    btn.addEventListener('mouseup', hideContact);
    btn.addEventListener('mouseleave', hideContact);
    btn.addEventListener('touchend', hideContact);
    btn.addEventListener('touchcancel', hideContact);
    btn.addEventListener('blur', hideContact);

    btn.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        showContact(e);
      }
    });
    btn.addEventListener('keyup', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        hideContact();
      }
    });
  });

  // -------------------------------------------------------------------------
  // 7. Modals: SLMS Deep Dive & Resume Placeholder
  // -------------------------------------------------------------------------
  const openModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // SLMS Modal triggers
  if (openSlmsModalBtn) {
    openSlmsModalBtn.addEventListener('click', () => openModal(slmsModal));
  }
  if (closeSlmsModal) {
    closeSlmsModal.addEventListener('click', () => closeModal(slmsModal));
  }
  if (closeSlmsModalBtn) {
    closeSlmsModalBtn.addEventListener('click', () => closeModal(slmsModal));
  }

  // Resume Modal triggers
  resumeButtons.forEach((btn) => {
    btn.addEventListener('click', () => openModal(resumeModal));
  });
  if (closeResumeModal) {
    closeResumeModal.addEventListener('click', () => closeModal(resumeModal));
  }
  if (closeResumeModalBtn) {
    closeResumeModalBtn.addEventListener('click', () => closeModal(resumeModal));
  }

  // Certificate Lightbox Modal triggers (Open in same window)
  certOpenButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!certModal) return;
      const imgSrc = btn.getAttribute('data-cert-img') || '';
      const title = btn.getAttribute('data-cert-title') || 'Certificate';
      const issuer = btn.getAttribute('data-cert-issuer') || '';
      const date = btn.getAttribute('data-cert-date') || '';
      const verifyUrl = btn.getAttribute('data-cert-verify') || '';

      if (certModalTitle) certModalTitle.textContent = title;
      if (certModalIssuer) certModalIssuer.textContent = issuer;
      if (certModalDateBadge) {
        certModalDateBadge.innerHTML = `<i class="fa-solid fa-certificate"></i> ${date || 'Verified Certificate'}`;
      }
      if (certModalImg) {
        certModalImg.src = imgSrc;
        certModalImg.alt = `${title} Preview`;
      }
      if (certModalVerifyBtn) {
        if (verifyUrl) {
          certModalVerifyBtn.href = verifyUrl;
          certModalVerifyBtn.classList.remove('hidden');
        } else {
          certModalVerifyBtn.classList.add('hidden');
        }
      }
      openModal(certModal);
    });
  });

  if (closeCertModal) closeCertModal.addEventListener('click', () => closeModal(certModal));
  if (closeCertModalBtn) closeCertModalBtn.addEventListener('click', () => closeModal(certModal));

  // Full-Screen Image Lightbox (2nd click on minimized modal image)
  const fullscreenOverlay = document.getElementById('fullscreenOverlay');
  const fullscreenImg = document.getElementById('fullscreenImg');
  const fullscreenCaption = document.getElementById('fullscreenCaption');
  const closeFullscreenBtn = document.getElementById('closeFullscreenBtn');

  const openFullscreen = () => {
    if (!fullscreenOverlay || !certModalImg || !certModalImg.src) return;
    if (fullscreenImg) {
      fullscreenImg.src = certModalImg.src;
      fullscreenImg.alt = certModalImg.alt || 'Full Screen Preview';
    }
    if (fullscreenCaption && certModalTitle) {
      fullscreenCaption.textContent = certModalTitle.textContent;
    }
    fullscreenOverlay.classList.add('open');
    fullscreenOverlay.setAttribute('aria-hidden', 'false');
  };

  const closeFullscreen = () => {
    if (!fullscreenOverlay) return;
    fullscreenOverlay.classList.remove('open');
    fullscreenOverlay.setAttribute('aria-hidden', 'true');
  };

  if (certModalImg) {
    certModalImg.addEventListener('click', openFullscreen);
  }
  if (closeFullscreenBtn) {
    closeFullscreenBtn.addEventListener('click', closeFullscreen);
  }
  if (fullscreenOverlay) {
    fullscreenOverlay.addEventListener('click', (e) => {
      if (e.target === fullscreenOverlay || e.target === fullscreenImg) {
        closeFullscreen();
      }
    });
  }

  // Close modals on backdrop click
  [slmsModal, resumeModal, certModal].forEach((modal) => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeModal(modal);
        }
      });
    }
  });

  // Global Escape key handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (fullscreenOverlay && fullscreenOverlay.classList.contains('open')) {
        closeFullscreen();
        return;
      }
      if (slmsModal && slmsModal.classList.contains('open')) closeModal(slmsModal);
      if (resumeModal && resumeModal.classList.contains('open')) closeModal(resumeModal);
      if (certModal && certModal.classList.contains('open')) closeModal(certModal);
      if (mobileDrawer && mobileDrawer.classList.contains('open')) closeDrawer();
    }
  });

  // -------------------------------------------------------------------------
  // 8. Contact Form Validation & Real Feedback
  // -------------------------------------------------------------------------
  if (contactForm) {
    const senderName = document.getElementById('senderName');
    const senderEmail = document.getElementById('senderEmail');
    const contactSubject = document.getElementById('contactSubject');
    const contactMessage = document.getElementById('contactMessage');
    const submitBtn = document.getElementById('formSubmitBtn');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validateField = (inputEl, condition) => {
      const group = inputEl.closest('.form-group');
      if (!condition) {
        group.classList.add('has-error');
        return false;
      } else {
        group.classList.remove('has-error');
        return true;
      }
    };

    // Live blur / input events to clear errors
    [senderName, contactSubject].forEach((input) => {
      input.addEventListener('input', () => {
        if (input.value.trim().length > 0) {
          input.closest('.form-group').classList.remove('has-error');
        }
      });
    });

    senderEmail.addEventListener('input', () => {
      if (emailRegex.test(senderEmail.value.trim())) {
        senderEmail.closest('.form-group').classList.remove('has-error');
      }
    });

    contactMessage.addEventListener('input', () => {
      if (contactMessage.value.trim().length >= 10) {
        contactMessage.closest('.form-group').classList.remove('has-error');
      }
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const isNameValid = validateField(senderName, senderName.value.trim().length > 1);
      const isEmailValid = validateField(senderEmail, emailRegex.test(senderEmail.value.trim()));
      const isSubjectValid = validateField(contactSubject, contactSubject.value.trim().length > 1);
      const isMessageValid = validateField(contactMessage, contactMessage.value.trim().length >= 10);

      if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
        formStatusAlert.className = 'form-status-alert alert-error';
        formStatusAlert.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Please fill in all required fields properly before submitting.';
        formStatusAlert.classList.remove('hidden');
        return;
      }

      const nameVal = senderName.value.trim();
      const emailVal = senderEmail.value.trim();
      const subjectVal = contactSubject.value.trim();
      const messageVal = contactMessage.value.trim();

      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending message...';

      try {
        const response = await fetch('https://formsubmit.co/ajax/syam.lucky547@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: nameVal,
            email: emailVal,
            _subject: `Portfolio Inquiry: ${subjectVal}`,
            message: messageVal,
            _template: 'table'
          })
        });

        const result = await response.json();

        if (!response.ok || (result.success !== 'true' && result.success !== true)) {
          throw new Error(result.message || 'Unable to send message right now.');
        }

        formStatusAlert.className = 'form-status-alert alert-success';
        formStatusAlert.innerHTML = `
          <strong><i class="fa-solid fa-circle-check"></i> Thank you, ${escapeHtml(nameVal)}!</strong><br>
          Your message regarding <em>"${escapeHtml(subjectVal)}"</em> has been sent to Budithi Syampadma Sashank.
        `;
        formStatusAlert.classList.remove('hidden');

        contactForm.reset();
        showToast('Message sent successfully!');
      } catch (err) {
        formStatusAlert.className = 'form-status-alert alert-error';
        formStatusAlert.innerHTML = `
          <i class="fa-solid fa-triangle-exclamation"></i> Could not send message right now (${escapeHtml(err.message)}). Please try again or email directly.
        `;
        formStatusAlert.classList.remove('hidden');
        showToast('Failed to send message.', true);
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    });
  }

  // Utility to prevent XSS in simulated message confirmation
  function escapeHtml(string) {
    const div = document.createElement('div');
    div.innerText = string;
    return div.innerHTML;
  }

  // -------------------------------------------------------------------------
  // 9. Scroll Reveal Animations (IntersectionObserver)
  // -------------------------------------------------------------------------
  const revealTargets = document.querySelectorAll(
    '.section-header, .about-story, .info-card, .skill-category-card, .featured-project-card, .more-info-card, .timeline-card, .workshop-card, .cert-compact-card, .contact-card, .form-card, .thanks-frame'
  );

  if ('IntersectionObserver' in window && revealTargets.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealTargets.forEach((el, index) => {
      el.classList.add('reveal-on-scroll');
      el.style.transitionDelay = `${(index % 4) * 60}ms`;
      revealObserver.observe(el);
    });
  }

  // -------------------------------------------------------------------------
  // 10. Custom Desktop Cursor Animation
  // -------------------------------------------------------------------------
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (cursorDot && cursorRing && isFinePointer && !prefersReducedMotion) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      rafId = requestAnimationFrame(animateRing);
    };

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      cursorDot.classList.add('active');
      cursorRing.classList.add('active');
      if (!rafId) animateRing();
    });

    document.addEventListener('mouseleave', () => {
      cursorDot.classList.remove('active');
      cursorRing.classList.remove('active');
    });

    document.addEventListener('mousedown', () => cursorRing.classList.add('is-pressed'));
    document.addEventListener('mouseup', () => cursorRing.classList.remove('is-pressed'));

    const interactiveSelector = 'a, button, input, textarea, .filter-tab, .square-social-btn';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursorDot.classList.add('is-hovering');
        cursorRing.classList.add('is-hovering');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursorDot.classList.remove('is-hovering');
        cursorRing.classList.remove('is-hovering');
      }
    });
  }

  // -------------------------------------------------------------------------
  // 11. Mouse-Tracking Blue Backlight on Portfolio Components
  // -------------------------------------------------------------------------
  const glowComponents = document.querySelectorAll(
    '.about-story, .info-card, .skill-category-card, .featured-project-card, .more-info-card, .timeline-card, .workshop-card, .cert-compact-card, .contact-card, .form-card, .thanks-frame, .feat-box, .skill-badge-item, .contact-item'
  );

  glowComponents.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // -------------------------------------------------------------------------
  // 12. Professional Scroll Depth (Desktop, Reduced-Motion Aware)
  // -------------------------------------------------------------------------
  const depthIntro = document.querySelector('.split-hero-left');
  const depthPortrait = document.querySelector('.hero-portrait-img');
  const depthProjectMedia = document.querySelector('.project-media');
  const depthDesktopQuery = window.matchMedia('(min-width: 961px)');
  const depthMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const depthElements = [depthIntro, depthPortrait, depthProjectMedia].filter(Boolean);
  const depthContexts = [...new Set(
    depthElements.map((el) => el.parentElement).filter(Boolean)
  )];

  let depthEnabled = false;
  let depthFrame = null;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const resetScrollDepth = () => {
    depthElements.forEach((el) => {
      el.style.transform = '';
      el.classList.remove('scroll-3d');
    });
    depthContexts.forEach((el) => el.classList.remove('scroll-perspective'));
  };

  const updateScrollDepth = () => {
    depthFrame = null;
    if (!depthEnabled) return;

    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const viewportCenter = viewportHeight / 2;

    // Hero layers separate gently as the opening section leaves the viewport.
    if (depthIntro && depthPortrait) {
      const hero = depthIntro.closest('.split-hero');
      const heroRect = hero.getBoundingClientRect();

      if (heroRect.bottom > 0 && heroRect.top < viewportHeight) {
        const progress = clamp(-heroRect.top / Math.max(heroRect.height, 1), 0, 1);
        const introOffset = progress * 16;
        const portraitOffset = progress * 34;
        const portraitRotation = progress * -2.5;
        const portraitScale = 1 - progress * 0.025;

        depthIntro.style.transform = `translate3d(0, ${introOffset.toFixed(2)}px, 0)`;
        depthPortrait.style.transform = `translate3d(0, ${portraitOffset.toFixed(2)}px, 0) rotateY(${portraitRotation.toFixed(2)}deg) scale(${portraitScale.toFixed(4)})`;
      }
    }

    // The project preview settles into a neutral position at viewport center.
    if (depthProjectMedia) {
      const mediaRect = depthProjectMedia.getBoundingClientRect();

      if (mediaRect.bottom > 0 && mediaRect.top < viewportHeight) {
        const mediaCenter = mediaRect.top + mediaRect.height / 2;
        const scrollRange = viewportHeight / 2 + mediaRect.height / 2;
        const position = clamp((viewportCenter - mediaCenter) / scrollRange, -1, 1);
        const mediaOffset = position * 10;
        const rotateX = position * 2.5;
        const rotateY = position * -1.2;

        depthProjectMedia.style.transform = `translate3d(0, ${mediaOffset.toFixed(2)}px, 0) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      }
    }
  };

  const requestScrollDepthUpdate = () => {
    if (!depthEnabled || depthFrame !== null) return;
    depthFrame = window.requestAnimationFrame(updateScrollDepth);
  };

  const syncScrollDepth = () => {
    const shouldEnable = depthDesktopQuery.matches && !depthMotionQuery.matches;

    if (shouldEnable === depthEnabled) {
      requestScrollDepthUpdate();
      return;
    }

    depthEnabled = shouldEnable;

    if (depthFrame !== null) {
      window.cancelAnimationFrame(depthFrame);
      depthFrame = null;
    }

    if (depthEnabled) {
      depthElements.forEach((el) => el.classList.add('scroll-3d'));
      depthContexts.forEach((el) => el.classList.add('scroll-perspective'));
      requestScrollDepthUpdate();
    } else {
      resetScrollDepth();
    }
  };

  window.addEventListener('scroll', requestScrollDepthUpdate, { passive: true });
  window.addEventListener('resize', requestScrollDepthUpdate, { passive: true });

  [depthDesktopQuery, depthMotionQuery].forEach((query) => {
    if (typeof query.addEventListener === 'function') {
      query.addEventListener('change', syncScrollDepth);
    } else if (typeof query.addListener === 'function') {
      query.addListener(syncScrollDepth);
    }
  });

  syncScrollDepth();
});
