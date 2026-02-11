/* ============================================================
   Marem Studio — Script
   Intro animation, header, mobile nav, hero slideshow,
   scroll animations
   ============================================================ */

(function () {
  'use strict';

  /* --- DOM References --- */
  var introOverlay = document.getElementById('introOverlay');
  var siteHeader = document.getElementById('siteHeader');
  var menuToggle = document.getElementById('menuToggle');
  var mobileNavOverlay = document.getElementById('mobileNavOverlay');
  var hero = document.getElementById('hero');
  var scrollIndicator = document.getElementById('scrollIndicator');
  var animateElements = document.querySelectorAll('[data-animate]');

  /* --- State --- */
  var headerScrolled = false;
  var lastScrollY = 0;

  /* --- Intro Animation --- */
  function initIntro() {
    document.body.classList.add('intro-active');

    setTimeout(function () {
      if (introOverlay) {
        introOverlay.classList.add('hidden');
      }
      document.body.classList.remove('intro-active');
      document.body.classList.remove('no-scroll');

      // Show header after intro
      setTimeout(function () {
        if (siteHeader) {
          siteHeader.classList.add('visible');
        }
        if (scrollIndicator) {
          scrollIndicator.classList.add('visible');
        }
      }, 200);
    }, 2800);
  }

  /* --- Header Scroll Behavior --- */
  function handleScroll() {
    var scrollY = window.scrollY || window.pageYOffset;

    // Scrolled state for background
    if (scrollY > 100) {
      if (!headerScrolled) {
        siteHeader.classList.add('scrolled');
        headerScrolled = true;
      }
    } else {
      if (headerScrolled) {
        siteHeader.classList.remove('scrolled');
        headerScrolled = false;
      }
    }

    // Hide scroll indicator on scroll
    if (scrollY > 50 && scrollIndicator) {
      scrollIndicator.classList.remove('visible');
    } else if (scrollY <= 50 && scrollIndicator && siteHeader.classList.contains('visible')) {
      scrollIndicator.classList.add('visible');
    }

    lastScrollY = scrollY;
  }

  /* --- Mobile Navigation --- */
  function toggleMobileNav() {
    var isActive = menuToggle.classList.contains('active');

    if (isActive) {
      menuToggle.classList.remove('active');
      mobileNavOverlay.classList.remove('active');
      document.body.classList.remove('no-scroll');
      menuToggle.setAttribute('aria-expanded', 'false');
    } else {
      menuToggle.classList.add('active');
      mobileNavOverlay.classList.add('active');
      document.body.classList.add('no-scroll');
      menuToggle.setAttribute('aria-expanded', 'true');
    }
  }

  /* --- Scroll Animations (Intersection Observer) --- */
  function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: show all elements
      animateElements.forEach(function (el) {
        el.classList.add('in-view');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
      }
    );

    animateElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --- Event Listeners --- */
  function bindEvents() {
    // Scroll
    var scrollThrottled = false;
    window.addEventListener('scroll', function () {
      if (!scrollThrottled) {
        scrollThrottled = true;
        requestAnimationFrame(function () {
          handleScroll();
          scrollThrottled = false;
        });
      }
    }, { passive: true });

    // Mobile nav toggle
    if (menuToggle) {
      menuToggle.addEventListener('click', toggleMobileNav);
    }

    // Close mobile nav on link click
    var mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (mobileNavOverlay.classList.contains('active')) {
          toggleMobileNav();
        }
      });
    });

    // Close mobile nav on escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNavOverlay.classList.contains('active')) {
        toggleMobileNav();
      }
    });

    // Handle resize — close mobile nav if viewport grows
    var resizeThrottled = false;
    window.addEventListener('resize', function () {
      if (!resizeThrottled) {
        resizeThrottled = true;
        requestAnimationFrame(function () {
          if (window.innerWidth > 1024 && mobileNavOverlay.classList.contains('active')) {
            toggleMobileNav();
          }
          resizeThrottled = false;
        });
      }
    }, { passive: true });
  }

  /* --- Initialize --- */
  function init() {
    document.body.classList.add('no-scroll');
    bindEvents();
    initIntro();

    // Init scroll animations
    initScrollAnimations();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
