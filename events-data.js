/* ========================================
   DOUBLE DRAGON TATTOO
   SHARED EVENTS AND ANNOUNCEMENTS

   Update this file whenever you add an event.

   enabled: true  = display event
   enabled: false = hide event
   booked: true   = display BOOKED stamp
   archive: true  = always show in past events

   Date format: YYYY-MM-DD

   Events automatically move to the archive
   after their end date.
======================================== */

const events = [

  // =====================================
  // DEFAULT DISPLAY - DO NOT DELETE
  // =====================================

  {
    placeholder: true,
    title: "Don't Miss Out!",
    type: "What's Happening",
    date: "",
    endDate: "",
    displayDate: "Stay Tuned",
    image: "Images/events/shoulda.jpeg",
    description: "Flash days, guest artists, special events and more. Follow us on Instagram to see what's happening at Double Dragon.",
    link: "https://www.instagram.com/doubledragontattooomaha/",
    linkText: "Follow Us on Instagram"
  },

  // =====================================
  // NEW EVENT TEMPLATE
  // Copy this section for future events.
  // =====================================

  {
    enabled: false,
    title: "Upcoming Event Title",
    type: "Flash Day",
    date: "",
    endDate: "",
    displayDate: "Event Date and Time",
    image: "Images/events/shoulda.jpeg",
    description: "Event details go here.",
    link: "https://www.instagram.com/doubledragontattooomaha/",
    linkText: "Event Details"
  },

  // =====================================
  // ANNOUNCEMENT TEMPLATE
  // =====================================

  {
    enabled: false,
    title: "Announcement Title",
    type: "Shop Announcement",
    date: "",
    endDate: "",
    displayDate: "Shop News",
    image: "Images/events/shoulda.jpeg",
    description: "Announcement details go here.",
    link: "https://www.instagram.com/doubledragontattooomaha/",
    linkText: "Learn More"
  },

  // =====================================
  // UPCOMING GUEST ARTIST - J. RANNO
  // =====================================

  {
    enabled: true,
    title: "J. Ranno",
    type: "Guest Artist",
    date: "2027-01-17",
    endDate: "2027-01-20",
    displayDate: "January 17–20, 2027",
    image: "Images/events/J-Ranno-Guest-Spot.png",
    description: "Guest tattooer J. Ranno will be visiting Double Dragon Tattoo. His guest spot is fully booked, but you can check out more of his work on Instagram.",
    bio: "J. Ranno is a tattooer and painter based at Absolute Art in Richmond, Virginia, known for blending traditional and Japanese tattoo influences with bold, illustrative twists.",
    instagram: "https://www.instagram.com/j_ranno/",
    linkText: "View @j_ranno on Instagram",
    detailLinkText: "Check out his work on Instagram",
    booked: true
  },

  // =====================================
  // PAST EVENTS
  // =====================================

  {
    enabled: true,
    title: "Welcome Asa Larson!",
    type: "New Tattooer",
    date: "2026-12-01",
    endDate: "2026-12-31",
    displayDate: "Joined December 1, 2026",
    image: "Images/events/Asa_Announcement.png",
    description: "We're excited to welcome Asa Larson to the Double Dragon crew! Check out his work and give him a follow.",
    link: "https://www.instagram.com/asa_tattoos/",
    linkText: "View Asa's Work"
  },

  {
    title: "Steve Gatrost",
    type: "Guest Artist",
    date: "2026-11-20",
    endDate: "2026-11-22",
    displayDate: "November 20–22, 2026",
    image: "Images/events/Steve_Gatrost_Announcement.png",
    description: "Double Dragon Tattoo welcomed guest artist Steve Gatrost for three days of tattooing in November.",
    bio: "Steve Gatrost is a Louisville-based tattooer and the owner of No Division Tattoo. He specializes in \"weird Japanese\" imagery inspired by Japanese folklore, including baku, kappa, nue, Oiwa, Raijin, ōmukade and kitsune. His work includes bright, colorful tattoos, sleeves, cover-ups, flash and paintings.",
    instagram: "https://www.instagram.com/stevegatrost/",
    linkText: "View @stevegatrost on Instagram",
    detailLinkText: "Check out his work on Instagram",
    archive: true
  },

  {
    title: "Friday the 13th",
    type: "Flash Day",
    date: "2026-11-13",
    endDate: "2026-11-13",
    displayDate: "November 13, 2026",
    image: "Images/events/friday13_11-2026.jpeg",
    description: "Friday the 13th flash tattoos starting at $13."
  },

  {
    title: "Annual Halloween Bash",
    type: "Shop Event",
    date: "2026-10-24",
    endDate: "2026-10-24",
    displayDate: "October 24, 2026",
    image: "Images/events/halloween_2026.jpeg",
    description: "Halloween flash, raffles, candy and refreshments."
  },

  {
    title: "Kevin Darting",
    type: "Guest Artist",
    date: "",
    endDate: "",
    displayDate: "September 11–12",
    image: "Images/events/kevinguest_2026.jpeg",
    description: "Guest artist Kevin Darting at Double Dragon Tattoo.",
    bio: "Kevin Darting is an award-winning tattooer based at Arcadia Tattoo in Huntsville, Alabama. He works in a range of styles, including detailed realism, hyperrealistic black and gray, color realism, neo-traditional, new school and American traditional.",
    instagram: "https://www.instagram.com/kevstattoos/",
    linkText: "View @kevstattoos on Instagram",
    detailLinkText: "Check out his work on Instagram",
    archive: true
  }

];


/* ========================================
   AUTOMATION
   No routine editing required below here.
======================================== */


/* Omaha local date */

function getShopDate() {

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const year = parts.find(p => p.type === "year").value;
  const month = parts.find(p => p.type === "month").value;
  const day = parts.find(p => p.type === "day").value;

  return `${year}-${month}-${day}`;

}


/* Unique event reference */

function getEventKey(event) {

  return event.id ||
    (event.title + "|" + (event.date || ""));

}


/* Select the next current or upcoming event */

function getFeaturedEvent() {

  const today = getShopDate();

  return events

    .filter(event => {

      const end = event.endDate || event.date;

      return !event.placeholder &&
        event.enabled !== false &&
        event.archive !== true &&
        (!end || end >= today);

    })

    .sort((a, b) =>
      (a.date || "9999-12-31").localeCompare(
        b.date || "9999-12-31"
      )
    )[0];

}


/* ========================================
   HOMEPAGE FEATURED EVENT
======================================== */

document.addEventListener("DOMContentLoaded", () => {

  const card = document.getElementById(
    "home-featured-event"
  );

  if (card) {

    const event = getFeaturedEvent();

    if (event) {

      const poster = document.getElementById(
        "home-event-poster"
      );

      const image = document.getElementById(
        "home-event-image"
      );

      const stamp = document.getElementById(
        "home-event-booked"
      );

      document.getElementById(
        "home-event-kicker"
      ).textContent =
        event.type === "Guest Artist"
          ? "Upcoming Guest Artist"
          : event.type || "Upcoming Event";

      document.getElementById(
        "home-event-title"
      ).textContent = event.title;

      document.getElementById(
        "home-event-date"
      ).textContent =
        event.displayDate || event.date || "";

      if (event.image) {

        image.src = event.image;

        image.alt =
          event.title + " event announcement";

        poster.href =
          "events.html?event=" +
          encodeURIComponent(getEventKey(event));

        poster.setAttribute(
          "aria-label",
          "View " + event.title + " event details" +
          (event.booked === true
            ? " (fully booked)"
            : "")
        );

        poster.hidden = false;

        stamp.hidden = event.booked !== true;

      } else {

        poster.hidden = true;

      }

      document.getElementById(
        "home-no-event"
      ).hidden = true;

      card.hidden = false;

    }

  }


  /* Open event details when arriving from homepage */

  const key = new URLSearchParams(
    window.location.search
  ).get("event");

  if (key && typeof openLightbox === "function") {

    const event = events.find(item =>

      item.enabled !== false &&
      !item.placeholder &&
      item.image &&
      getEventKey(item) === key

    );

    if (event) {

      openLightbox(
        event,
        event.title + " event announcement"
      );

    }

  }

});
