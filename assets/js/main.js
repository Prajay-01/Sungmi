/**
 * SUNGMI INDIA PVT. LTD. — CORPORATE & INTERACTIVE JAVASCRIPT
 * Vanilla JS for Navigation, Header, Smooth Scroll, Product Category Pills, and Form Handling
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- 1. Sticky Header Scroll Effect ---
  const siteHeader = document.querySelector('.site-header');
  const scrollThreshold = 25;

  const handleHeaderScroll = () => {
    if (!siteHeader) return;
    if (window.scrollY > scrollThreshold) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // Check initial scroll state

  // --- 2. Active Navigation Link Detection ---
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (!linkHref) return;
    
    // Normalize target file comparison
    const targetFile = linkHref.split('#')[0].split('?')[0].split('/').pop() || 'index.html';
    
    if (targetFile === currentPath || (currentPath === '' && targetFile === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // --- 3. Mobile Navigation Handling (Auto-close on click) ---
  const navbarCollapse = document.querySelector('.navbar-collapse');

  if (navbarCollapse && typeof bootstrap !== 'undefined') {
    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false });
    
    const navItems = navbarCollapse.querySelectorAll('.nav-link, .btn');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
          bsCollapse.hide();
        }
      });
    });
  }

  // --- 4. Smooth Scrolling for Internal Hash Links with Offset ---
  document.querySelectorAll('a[href*="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;

      const urlParts = href.split('#');
      const targetPath = urlParts[0].split('/').pop();
      const targetHash = urlParts[1];

      if (targetHash && (targetPath === '' || targetPath === currentPath || (currentPath === '' && targetPath === 'index.html'))) {
        const targetElement = document.getElementById(targetHash);
        if (targetElement) {
          e.preventDefault();
          const stickyOffset = document.querySelector('.product-category-nav-sticky') ? 140 : 90;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - stickyOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // --- 5. Product Page Sticky Navigation Active State Spy ---
  const productPills = document.querySelectorAll('.product-nav-pills a');
  const productBlocks = document.querySelectorAll('.product-catalog-section, .product-detail-block');

  if (productPills.length > 0 && productBlocks.length > 0) {
    const updateActiveProductPill = () => {
      let currentBlockId = '';
      const scrollY = window.pageYOffset;

      productBlocks.forEach(block => {
        const blockTop = block.offsetTop - 160;
        const blockHeight = block.offsetHeight;
        if (scrollY >= blockTop && scrollY < blockTop + blockHeight) {
          currentBlockId = block.getAttribute('id');
        }
      });

      productPills.forEach(pill => {
        const pillHref = pill.getAttribute('href').replace('#', '');
        if (pillHref === currentBlockId) {
          pill.classList.add('active');
        } else {
          pill.classList.remove('active');
        }
      });
    };

    window.addEventListener('scroll', updateActiveProductPill, { passive: true });
    updateActiveProductPill();
  }

  // --- 6. Contact / Enquiry Form Interactive Handling ---
  const contactForm = document.getElementById('sungmiEnquiryForm');
  const formSuccessAlert = document.getElementById('formSuccessAlert');
  const formErrorAlert = document.getElementById('formErrorAlert');

  // Pre-select Product in Enquiry Form if URL has ?product= parameter
  const urlParams = new URLSearchParams(window.location.search);
  const preselectedProduct = urlParams.get('product');
  const productSelect = document.getElementById('enquiryProduct');

  if (productSelect && preselectedProduct) {
    const paramClean = preselectedProduct.toLowerCase().replace(/\+/g, ' ');
    for (let i = 0; i < productSelect.options.length; i++) {
      const optVal = productSelect.options[i].value.toLowerCase();
      if (optVal.includes(paramClean) || paramClean.includes(optVal)) {
        productSelect.selectedIndex = i;
        break;
      }
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Simple client-side validation
      const name = document.getElementById('enquiryName');
      const email = document.getElementById('enquiryEmail');
      const message = document.getElementById('enquiryMessage');
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      let isValid = true;

      // Reset previous error classes
      [name, email, message].forEach(field => {
        if (field) field.classList.remove('is-invalid');
      });

      if (name && !name.value.trim()) {
        name.classList.add('is-invalid');
        isValid = false;
      }

      if (email && (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()))) {
        email.classList.add('is-invalid');
        isValid = false;
      }

      if (message && !message.value.trim()) {
        message.classList.add('is-invalid');
        isValid = false;
      }

      if (!isValid) {
        if (formErrorAlert) {
          formErrorAlert.textContent = 'Please fill in all required fields with valid information.';
          formErrorAlert.style.display = 'block';
        }
        if (formSuccessAlert) formSuccessAlert.style.display = 'none';
        return;
      }

      // Show processing state on button
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending Message...';
      }

      // Client feedback notification
      setTimeout(() => {
        if (formErrorAlert) formErrorAlert.style.display = 'none';
        if (formSuccessAlert) {
          formSuccessAlert.innerHTML = `
            <strong>Thank you, ${name.value.trim()}!</strong><br>
            Your enquiry has been prepared. Our team in Goa will review your requirements and respond to <strong>${email.value.trim()}</strong>.
          `;
          formSuccessAlert.style.display = 'block';
        }

        contactForm.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Send Enquiry <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
        }

        // Scroll gracefully to the alert
        if (formSuccessAlert) {
          formSuccessAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 500);
    });
  }
});
