
/* MOBILE MENU */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}


/* PROJECT FILTERS */
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach(card => {
      const category = card.dataset.category;

      if (selectedFilter === "all" || category === selectedFilter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});


/* IMAGE LIGHTBOX */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const zoomIn = document.getElementById("zoomIn");
const zoomOut = document.getElementById("zoomOut");

let currentZoom = 1;

function updateZoom() {
  lightboxImage.style.transform = `scale(${currentZoom})`;
}

function openLightbox(source, altText) {
  if (!lightbox || !lightboxImage || !source) return;

  lightboxImage.src = source;
  lightboxImage.alt = altText || "Project image";

  currentZoom = 1;
  updateZoom();

  lightbox.classList.add("show");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox) return;

  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  currentZoom = 1;
  updateZoom();
}


/* OPEN IMAGE ON CLICK */
document.querySelectorAll(".zoomable").forEach(item => {
  item.addEventListener("click", event => {
    event.preventDefault();

    let source = "";
    let altText = "";

    if (item.tagName === "IMG") {
      source = item.getAttribute("src");
      altText = item.alt;
    } else {
      const image = item.querySelector("img");

      if (image) {
        source = image.getAttribute("src");
        altText = image.alt;
      } else {
        source = item.getAttribute("href");
      }
    }

    if (source) {
      openLightbox(source, altText);
    }
  });
});


/* ZOOM IN */
if (zoomIn) {
  zoomIn.addEventListener("click", () => {
    currentZoom = Math.min(currentZoom + 0.25, 4);
    updateZoom();
  });
}


/* ZOOM OUT */
if (zoomOut) {
  zoomOut.addEventListener("click", () => {
    currentZoom = Math.max(currentZoom - 0.25, 0.5);
    updateZoom();
  });
}


/* MOUSE WHEEL ZOOM */
if (lightbox) {
  lightbox.addEventListener("wheel", event => {
    if (!lightbox.classList.contains("show")) return;

    event.preventDefault();

    if (event.deltaY < 0) {
      currentZoom = Math.min(currentZoom + 0.15, 4);
    } else {
      currentZoom = Math.max(currentZoom - 0.15, 0.5);
    }

    updateZoom();
  }, { passive: false });
}


/* CLOSE IMAGE */
if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});


/* CONTACT FORM */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();
    const email = document.getElementById("visitorEmail").value.trim();
    const message = document.getElementById("visitorMessage").value.trim();

    const subject = encodeURIComponent("Portfolio Contact from " + name);

    const body = encodeURIComponent(
      "Name: " + name +
      "\nEmail: " + email +
      "\n\nMessage:\n" + message
    );

    window.location.href =
      "mailto:mansichauhandesign@gmail.com?subject=" +
      subject + "&body=" + body;
  });
}


/* SHOW MISSING IMAGE NAME IN CONSOLE */
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    console.error("Image file not found: " + img.getAttribute("src"));
    img.alt = "Image not found: " + img.getAttribute("src");
  });
});
