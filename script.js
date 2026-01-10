// Función para manejar el menú móvil
document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle")
  const mobileSidebar = document.getElementById("mobile-sidebar")
  const mobileSidebarClose = document.getElementById("mobile-sidebar-close")
  const overlay = document.getElementById("overlay")

  // Elementos para la búsqueda móvil
  const mobileSearchToggle = document.getElementById("mobile-search-toggle")
  const mobileSearchBar = document.getElementById("mobile-search-bar")
  const mobileSearchClose = document.getElementById("mobile-search-close")

  // Abrir menú móvil
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener("click", () => {
      mobileSidebar.classList.add("active")
      overlay.classList.add("active")
      document.body.style.overflow = "hidden"
    })
  }

  // Cerrar menú móvil
  if (mobileSidebarClose) {
    mobileSidebarClose.addEventListener("click", () => {
      mobileSidebar.classList.remove("active")
      overlay.classList.remove("active")
      document.body.style.overflow = ""
    })
  }

  // Cerrar menú al hacer clic en el overlay
  if (overlay) {
    overlay.addEventListener("click", () => {
      mobileSidebar.classList.remove("active")
      overlay.classList.remove("active")
      document.body.style.overflow = ""

      if (mobileSearchBar && mobileSearchBar.classList.contains("active")) {
        mobileSearchBar.classList.remove("active")
      }
    })
  }

  // Abrir barra de búsqueda móvil
  if (mobileSearchToggle && mobileSearchBar) {
    mobileSearchToggle.addEventListener("click", () => {
      mobileSearchBar.classList.add("active")
      overlay.classList.add("active")
    })
  }

  // Cerrar barra de búsqueda móvil
  if (mobileSearchClose && mobileSearchBar) {
    mobileSearchClose.addEventListener("click", () => {
      mobileSearchBar.classList.remove("active")
      overlay.classList.remove("active")
    })
  }

  // Animaciones simples al hacer scroll
  function checkIfInView() {
    const windowHeight = window.innerHeight
    const windowTopPosition = window.scrollY
    const windowBottomPosition = windowTopPosition + windowHeight

    const animateElements = document.querySelectorAll(".animate-element")
    animateElements.forEach((element) => {
      const elementHeight = element.offsetHeight
      const elementTopPosition = element.getBoundingClientRect().top + windowTopPosition
      const elementBottomPosition = elementTopPosition + elementHeight

      if (elementBottomPosition >= windowTopPosition && elementTopPosition <= windowBottomPosition) {
        const delay = element.getAttribute("data-delay") || 0
        setTimeout(() => {
          element.classList.add("animated")
        }, delay)
      }
    })
  }

  // Ejecutar al cargar la página y al hacer scroll
  window.addEventListener("scroll", checkIfInView)
  window.addEventListener("resize", checkIfInView)
  window.addEventListener("load", checkIfInView)

  // Iniciar la verificación después de un breve retraso
  setTimeout(checkIfInView, 100)

  // Carrusel de marcas
  function setupBrandsCarousel() {
    const carousel = document.getElementById("brands-carousel")
    const prevArrow = document.getElementById("prev-arrow")
    const nextArrow = document.getElementById("next-arrow")

    if (!carousel) return

    let currentPosition = 0
    const slideWidth = 100
    const totalSlides = carousel.querySelectorAll(".brands-slide").length
    let autoplayInterval

    function moveCarousel(direction) {
      if (direction === "next") {
        currentPosition = (currentPosition + 1) % totalSlides
      } else {
        currentPosition = (currentPosition - 1 + totalSlides) % totalSlides
      }

      carousel.style.transition = "transform 0.5s ease"
      carousel.style.transform = `translateX(-${currentPosition * slideWidth}%)`
    }

    if (prevArrow) {
      prevArrow.addEventListener("click", () => {
        clearInterval(autoplayInterval)
        moveCarousel("prev")
        startAutoplay()
      })
    }

    if (nextArrow) {
      nextArrow.addEventListener("click", () => {
        clearInterval(autoplayInterval)
        moveCarousel("next")
        startAutoplay()
      })
    }

    function startAutoplay() {
      clearInterval(autoplayInterval)
      autoplayInterval = setInterval(() => {
        moveCarousel("next")
      }, 3000)
    }

    startAutoplay()

    carousel.addEventListener("mouseenter", () => {
      clearInterval(autoplayInterval)
    })

    carousel.addEventListener("mouseleave", () => {
      startAutoplay()
    })

    let touchStartX = 0
    let touchEndX = 0

    carousel.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX
        clearInterval(autoplayInterval)
      },
      { passive: true },
    )

    carousel.addEventListener(
      "touchend",
      (e) => {
        touchEndX = e.changedTouches[0].screenX
        handleSwipe()
        startAutoplay()
      },
      { passive: true },
    )

    function handleSwipe() {
      const swipeThreshold = 50
      if (touchEndX < touchStartX - swipeThreshold) {
        moveCarousel("next")
      } else if (touchEndX > touchStartX + swipeThreshold) {
        moveCarousel("prev")
      }
    }
  }

  function initWorkshopCarousel() {
    const carousel = document.getElementById("workshop-carousel")
    if (!carousel) return

    const slides = Array.from(carousel.querySelectorAll(".workshop-slide"))
    const prevArrow = document.getElementById("workshop-prev")
    const nextArrow = document.getElementById("workshop-next")
    const dotsContainer = document.getElementById("workshop-dots")
    let currentIndex = 0
    let autoplayInterval
    let touchStartX = 0
    let touchEndX = 0

    const updateDots = () => {
      if (!dotsContainer) return
      Array.from(dotsContainer.children).forEach((dot, index) => {
        dot.classList.toggle("active", index === currentIndex)
      })
    }

    const pauseInactiveVideos = () => {
      slides.forEach((slide, index) => {
        const video = slide.querySelector("video")
        if (!video) return

        if (index === currentIndex) {
          const playPromise = video.play()
          if (playPromise && typeof playPromise.then === "function") {
            playPromise.catch(() => {
              video.controls = true
            })
          }
        } else {
          video.pause()
          video.currentTime = 0
        }
      })
    }

    const goToSlide = (index) => {
      currentIndex = (index + slides.length) % slides.length
      slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("active", slideIndex === currentIndex)
      })
      updateDots()
      pauseInactiveVideos()
    }

    const createDots = () => {
      if (!dotsContainer) return
      dotsContainer.innerHTML = ""
      slides.forEach((_, index) => {
        const dot = document.createElement("button")
        dot.className = "workshop-dot"
        dot.setAttribute("aria-label", `Ir al slide ${index + 1}`)
        dot.addEventListener("click", () => {
          goToSlide(index)
          restartAutoplay()
        })
        dotsContainer.appendChild(dot)
      })
      updateDots()
    }

    const nextSlide = () => {
      goToSlide(currentIndex + 1)
    }

    const prevSlide = () => {
      goToSlide(currentIndex - 1)
    }

    const restartAutoplay = () => {
      clearInterval(autoplayInterval)
      autoplayInterval = setInterval(() => {
        nextSlide()
      }, 6000)
    }

    if (prevArrow) {
      prevArrow.addEventListener("click", () => {
        prevSlide()
        restartAutoplay()
      })
    }

    if (nextArrow) {
      nextArrow.addEventListener("click", () => {
        nextSlide()
        restartAutoplay()
      })
    }

    carousel.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX
        clearInterval(autoplayInterval)
      },
      { passive: true },
    )

    carousel.addEventListener(
      "touchend",
      (e) => {
        touchEndX = e.changedTouches[0].screenX
        const swipeThreshold = 60
        if (touchEndX < touchStartX - swipeThreshold) {
          nextSlide()
        } else if (touchEndX > touchStartX + swipeThreshold) {
          prevSlide()
        }
        restartAutoplay()
      },
      { passive: true },
    )

    carousel.addEventListener("mouseenter", () => clearInterval(autoplayInterval))
    carousel.addEventListener("mouseleave", restartAutoplay)

    createDots()
    goToSlide(0)
    restartAutoplay()
  }

  // Efecto de hover para botones de categorías
  const categoryCards = document.querySelectorAll(".category-card")
  categoryCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      const btn = this.querySelector(".category-btn")
      if (btn) {
        btn.style.transform = "translateY(0)"
        btn.style.opacity = "1"
      }
    })

    card.addEventListener("mouseleave", function () {
      const btn = this.querySelector(".category-btn")
      if (btn) {
        btn.style.transform = "translateY(20px)"
        btn.style.opacity = "0"
      }
    })
  })

  // Inicializar el carrusel de marcas
  setupBrandsCarousel()

  // Carrusel principal del taller
  initWorkshopCarousel()

  // Funcionalidad para el blog
  initBlogFunctionality()

  // Funcionalidad para la página de ubicación
  initLocationFunctionality()

  // Inicializar animaciones para la página Acerca de Nosotros
  initAboutPageAnimations()
})

function initBlogFunctionality() {
  const readMoreButtons = document.querySelectorAll(".read-more")

  readMoreButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const blogPost = this.closest(".blog-post")
      blogPost.classList.toggle("expanded")

      if (blogPost.classList.contains("expanded")) {
        this.textContent = "Leer menos"
      } else {
        this.textContent = "Leer más"
      }
    })
  })

  const backToTopButton = document.getElementById("back-to-top")

  if (backToTopButton) {
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        backToTopButton.classList.add("visible")
      } else {
        backToTopButton.classList.remove("visible")
      }
    })

    backToTopButton.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }

  const categoryButtons = document.querySelectorAll(".blog-category")

  categoryButtons.forEach((button) => {
    button.addEventListener("click", function () {
      categoryButtons.forEach((btn) => btn.classList.remove("active"))
      this.classList.add("active")
    })
  })

  const paginationItems = document.querySelectorAll(".pagination-item")

  paginationItems.forEach((item) => {
    item.addEventListener("click", function () {
      if (!this.classList.contains("active") && !this.querySelector(".fa-ellipsis-h")) {
        paginationItems.forEach((btn) => btn.classList.remove("active"))
        this.classList.add("active")

        const blogGrid = document.querySelector(".blog-grid")
        if (blogGrid) {
          blogGrid.scrollIntoView({
            behavior: "smooth",
          })
        }
      }
    })
  })
}

function initLocationFunctionality() {
  function checkIfInView() {
    const items = document.querySelectorAll(".animate-item")
    const windowHeight = window.innerHeight
    const windowTopPosition = window.scrollY
    const windowBottomPosition = windowTopPosition + windowHeight

    items.forEach((item) => {
      const elementHeight = item.offsetHeight
      const elementTopPosition = item.getBoundingClientRect().top + windowTopPosition
      const elementBottomPosition = elementTopPosition + elementHeight

      if (elementBottomPosition >= windowTopPosition && elementTopPosition <= windowBottomPosition) {
        item.style.animationPlayState = "running"
      }
    })
  }

  window.addEventListener("scroll", checkIfInView)
  window.addEventListener("load", checkIfInView)

  const contactForm = document.getElementById("contactForm")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()
      alert("¡Gracias por tu mensaje! Te responderemos a la brevedad.")
      contactForm.reset()
    })
  }
}

function initAboutPageAnimations() {
  const timelineItems = document.querySelectorAll(".timeline-item")
  const galleryItems = document.querySelectorAll(".gallery-item")
  const teamMembers = document.querySelectorAll(".team-member")

  if (timelineItems.length > 0 || galleryItems.length > 0 || teamMembers.length > 0) {
    function animateAboutElements() {
      const windowHeight = window.innerHeight
      const windowTopPosition = window.scrollY
      const windowBottomPosition = windowTopPosition + windowHeight

      timelineItems.forEach((item) => {
        const elementHeight = item.offsetHeight
        const elementTopPosition = item.getBoundingClientRect().top + windowTopPosition
        const elementBottomPosition = elementTopPosition + elementHeight

        if (elementBottomPosition >= windowTopPosition && elementTopPosition <= windowBottomPosition) {
          const delay = item.getAttribute("data-delay") || 0
          setTimeout(() => {
            item.classList.add("animated")
          }, delay)
        }
      })

      galleryItems.forEach((item) => {
        const elementHeight = item.offsetHeight
        const elementTopPosition = item.getBoundingClientRect().top + windowTopPosition
        const elementBottomPosition = elementTopPosition + elementHeight

        if (elementBottomPosition >= windowTopPosition && elementTopPosition <= windowBottomPosition) {
          const delay = item.getAttribute("data-delay") || 0
          setTimeout(() => {
            item.classList.add("animated")
          }, delay)
        }
      })

      teamMembers.forEach((item) => {
        const elementHeight = item.offsetHeight
        const elementTopPosition = item.getBoundingClientRect().top + windowTopPosition
        const elementBottomPosition = elementTopPosition + elementHeight

        if (elementBottomPosition >= windowTopPosition && elementTopPosition <= windowBottomPosition) {
          const delay = item.getAttribute("data-delay") || 0
          setTimeout(() => {
            item.classList.add("animated")
          }, delay)
        }
      })
    }

    window.addEventListener("scroll", animateAboutElements)
    window.addEventListener("resize", animateAboutElements)
    setTimeout(animateAboutElements, 100)
  }
}
