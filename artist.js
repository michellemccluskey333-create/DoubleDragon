document.addEventListener("DOMContentLoaded", () => {

  const galleryImages = document.querySelectorAll(
    ".artist-gallery img"
  );

  if (!galleryImages.length) return;

  const lightbox = document.createElement("div");
  lightbox.className = "gallery-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Enlarged tattoo photograph");

  lightbox.innerHTML = `
    <button class="lightbox-close"
            aria-label="Close image">&times;</button>
    <img src="" alt="">
  `;

  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector(".lightbox-close");

  let previousImage = null;

  function openLightbox(image) {
    previousImage = image;
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;

    lightbox.classList.add("active");
    document.body.classList.add("lightbox-open");

    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.classList.remove("lightbox-open");

    if (previousImage) previousImage.focus();
  }

  galleryImages.forEach(image => {

    image.tabIndex = 0;
    image.setAttribute("role", "button");

    image.addEventListener("click", () => {
      openLightbox(image);
    });

    image.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(image);
      }
    });

  });

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "Tab") {
      event.preventDefault();
      closeButton.focus();
    }
  });

});
