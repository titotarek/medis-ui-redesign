const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && siteNav) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    siteNav.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Open navigation menu" : "Close navigation menu"
    );
    siteNav.classList.toggle("is-open", !isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 768) {
        closeMenu();
      }
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

const newsSlider = document.querySelector("[data-news-slider]");
const newsPrevButton = document.querySelector("[data-news-slider-prev]");
const newsNextButton = document.querySelector("[data-news-slider-next]");

if (newsSlider && newsPrevButton && newsNextButton) {
  const baseSlides = Array.from(newsSlider.querySelectorAll(".news-slide"));
  let autoPlayTimer = null;

  if (baseSlides.length > 0 && baseSlides.length < 6) {
    while (newsSlider.querySelectorAll(".news-slide").length < 6) {
      baseSlides.forEach((slide) => {
        if (newsSlider.querySelectorAll(".news-slide").length < 6) {
          newsSlider.append(slide.cloneNode(true));
        }
      });
    }
  }

  const getSlideStep = () => {
    const firstSlide = newsSlider.querySelector(".news-slide");
    if (!firstSlide) {
      return newsSlider.clientWidth;
    }

    const sliderStyles = window.getComputedStyle(newsSlider);
    const slideGap = Number.parseFloat(sliderStyles.columnGap) || 0;
    return firstSlide.getBoundingClientRect().width + slideGap;
  };

  const updateNewsControls = () => {
    const maxScrollLeft = newsSlider.scrollWidth - newsSlider.clientWidth;
    newsPrevButton.disabled = newsSlider.scrollLeft <= 4;
    newsNextButton.disabled = newsSlider.scrollLeft >= maxScrollLeft - 4;
  };

  const moveNewsSlider = (direction, loop = false) => {
    const step = getSlideStep() * direction;
    const maxScrollLeft = newsSlider.scrollWidth - newsSlider.clientWidth;
    const nextScrollLeft = newsSlider.scrollLeft + step;

    if (loop && direction > 0 && nextScrollLeft >= maxScrollLeft - 4) {
      newsSlider.scrollTo({
        left: 0,
        behavior: "smooth"
      });
      return;
    }

    if (loop && direction < 0 && nextScrollLeft <= 4) {
      newsSlider.scrollTo({
        left: maxScrollLeft,
        behavior: "smooth"
      });
      return;
    }

    newsSlider.scrollBy({
      left: step,
      behavior: "smooth"
    });
  };

  const startAutoPlay = () => {
    window.clearInterval(autoPlayTimer);
    autoPlayTimer = window.setInterval(() => {
      moveNewsSlider(1, true);
    }, 3500);
  };

  const stopAutoPlay = () => {
    window.clearInterval(autoPlayTimer);
  };

  newsPrevButton.addEventListener("click", () => {
    moveNewsSlider(-1);
    startAutoPlay();
  });

  newsNextButton.addEventListener("click", () => {
    moveNewsSlider(1);
    startAutoPlay();
  });

  newsSlider.addEventListener("scroll", updateNewsControls, { passive: true });
  newsSlider.addEventListener("mouseenter", stopAutoPlay);
  newsSlider.addEventListener("mouseleave", startAutoPlay);
  newsSlider.addEventListener("focusin", stopAutoPlay);
  newsSlider.addEventListener("focusout", startAutoPlay);
  window.addEventListener("resize", () => {
    updateNewsControls();
    startAutoPlay();
  });
  updateNewsControls();
  startAutoPlay();
}
