document.addEventListener("DOMContentLoaded", () => {

  /* ========================================
     TATTOOER PAGE NAVIGATION

     Keep this list in the same order as the
     artist carousel on index.html.
  ======================================== */

  const tattooers = [
    { name: "Scott Pauls", file: "Scott.html" },
    { name: "Eric Saner", file: "Eric.html" },
    { name: "Chris Martini", file: "Chris.html" },
    { name: "Heath Preheim", file: "Heath.html" },
    { name: "Asa Larson", file: "asa.html" },
    { name: "Greg Fountain", file: "Greg.html" },
    { name: "Sunshine Volz", file: "Sunshine.html" }
  ];

  const currentPage = window.location.pathname
    .split("/")
    .pop()
    .toLowerCase();

  const currentIndex = tattooers.findIndex(
    tattooer => tattooer.file.toLowerCase() === currentPage
  );

  if (currentIndex !== -1) {

    const previous = tattooers[
      (currentIndex - 1 + tattooers.length) % tattooers.length
    ];

    const next = tattooers[
      (currentIndex + 1) % tattooers.length
    ];

    function createArtistLink(artist, direction) {

      const isPrevious = direction === "previous";

      const link = document.createElement("a");

      link.className = "artist-traverse-link artist-traverse-" + direction;
      link.href = artist.file;

      link.setAttribute(
        "aria-label",
        (isPrevious ? "Previous tattooer: " : "Next tattooer: ") + artist.name
      );

      const label = document.createElement("span");

      label.className = "artist-traverse-label";

      label.textContent = isPrevious
        ? "← Previous Tattooer"
        : "Next Tattooer →";

      const name = document.createElement("span");

      name.className = "artist-traverse-name";
      name.textContent = artist.name;

      link.append(label, name);

      return link;

    }

    function createArtistNavigation(position) {

      const nav = document.createElement("nav");

      nav.className = "artist-traverse artist-traverse-" + position;

      nav.setAttribute(
        "aria-label",
        "Browse tattooers (" + position + " of artist page)"
      );

      const allArtists = document.createElement("a");

      allArtists.href = "index.html#tattooers";
      allArtists.className = "artist-traverse-all";
      allArtists.textContent = "View All Tattooers";

      nav.append(
        createArtistLink(previous, "previous"),
        allArtists,
        createArtistLink(next, "next")
      );

      return nav;

    }

    const profile = document.querySelector(".artist-profile");

    const gallerySection = document.querySelector(
      ".artist-gallery-section"
    );

    if (profile && !document.querySelector(".artist-traverse-top")) {

      profile.before(createArtistNavigation("top"));

    }

    if (gallerySection && !document.querySelector(".artist-traverse-bottom")) {

      gallerySection.after(createArtistNavigation("bottom"));

    }

  }


  /* ========================================
     GALLERY LIGHTBOX
     Existing clickable photo functionality
  ======================================== */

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
