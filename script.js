document.addEventListener("DOMContentLoaded", () => {
  /**
   * 1. MOBILE MENU LOGIC
   * Matches the CSS "body.show-mobile-menu" logic
   */
  const menuOpenBtn = document.querySelector("#menu-open-btn");
  const menuCloseBtn = document.querySelector("#menu-close-btn");
  const navLinks = document.querySelectorAll(".nav-link");

  // Open Menu
  if (menuOpenBtn) {
    menuOpenBtn.addEventListener("click", () => {
      document.body.classList.add("show-mobile-menu");
    });
  }

  // Close Menu
  if (menuCloseBtn) {
    menuCloseBtn.addEventListener("click", () => {
      document.body.classList.remove("show-mobile-menu");
    });
  }

  // Close menu when clicking any nav link (important for smooth scrolling)
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("show-mobile-menu");
    });
  });

  /**
   * 2. SWIPER SLIDER INITIALIZATION
   * Handles the Testimonial section
   */
  const swiper = new Swiper(".slider-wrapper", {
    loop: true,
    grabCursor: true,
    spaceBetween: 30,

    // Pagination bullets
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      dynamicBullets: true,
    },

    // Navigation arrows
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    // Responsive breakpoints
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },

    // Auto play
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
  });

  /**
   * 3. HEADER STICKY EFFECT
   * Changes header background or shadow when scrolling down
   */
  const header = document.querySelector("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    } else {
      header.style.boxShadow = "none";
    }
  });

  /**
   * 4. CONTACT FORM INTERACTION
   * Prevents page reload and shows a "Success" message
   */
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault(); // Stop page from refreshing

      const submitBtn = contactForm.querySelector(".form-btn");
      const originalText = submitBtn.innerText;

      // Visual feedback
      submitBtn.innerText = "Sending...";
      submitBtn.disabled = true;

      // Simulate an API call
      setTimeout(() => {
        alert("Message sent successfully! We will get back to you soon.");
        contactForm.reset();
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }

  /**
   * 5. SCROLL REVEAL (Optional Interactive touch)
   * Elements fade in as you scroll to them
   */
  const observerOptions = {
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Select all section titles and product items to animate
  const animateItems = document.querySelectorAll(
    ".section-title, .product-item",
  );
  animateItems.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(20px)";
    item.style.transition = "all 0.6s ease-out";
    observer.observe(item);
  });
});
