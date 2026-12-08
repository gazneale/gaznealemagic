/* Gaz Neale — site behaviour
   1. Smooth scrolling for in-page links
   2. Mobile menu drawer (with scroll lock & Escape close)
   3. Lazy-load YouTube videos on click + thumbnail fallback
   4. Photo gallery lightbox (keyboard + click navigation)
   5. Booking enquiry form (Email, WhatsApp & copy helper)
   6. Active-section highlight in the nav
   7. Current year in the footer
*/

// ---------- Smooth scrolling for in-page links ----------
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || href.length < 2) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    if (history.replaceState) history.replaceState(null, "", href);
  });
});

// ---------- Mobile menu ----------
const toggle = document.getElementById("nav-toggle");
const menu = document.getElementById("nav-menu");

function setMenuOpen(isOpen) {
  if (!toggle || !menu) return;
  menu.classList.toggle("open", isOpen);
  toggle.classList.toggle("open", isOpen);
  document.body.classList.toggle("nav-open", isOpen);
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    setMenuOpen(!menu.classList.contains("open"));
  });

  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenuOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}

// ---------- Showreel thumbnail fallback ----------
document.querySelectorAll(".video-thumb").forEach((img) => {
  const tryFallback = () => {
    const step = Number(img.dataset.fallbackStep || "0");
    if (step === 0 && img.dataset.fallbackYt) {
      img.dataset.fallbackStep = "1";
      img.src = img.dataset.fallbackYt;
    } else if (step <= 1 && img.dataset.fallbackLocal) {
      img.dataset.fallbackStep = "2";
      img.src = img.dataset.fallbackLocal;
    }
  };

  img.addEventListener("error", tryFallback);
  img.addEventListener("load", () => {
    // YouTube returns a 120x90 grey placeholder when maxresdefault doesn't exist
    if (img.naturalWidth <= 120 && Number(img.dataset.fallbackStep || "0") === 0) {
      tryFallback();
    }
  });
});

// ---------- Lazy YouTube loading ----------
document.querySelectorAll(".video-placeholder").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.yt;
    if (!id || id === "VIDEO_ID_1" || id === "VIDEO_ID_2") {
      alert("Paste your YouTube video ID into index.html first (search for VIDEO_ID_).");
      return;
    }
    const iframe = document.createElement("iframe");
    iframe.src =
      "https://www.youtube-nocookie.com/embed/" + id +
      "?autoplay=1&rel=0&modestbranding=1";
    iframe.title = "Gaz Neale video";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    btn.replaceWith(iframe);
  });
});

// ---------- Photo gallery lightbox ----------
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const galleryTriggers = Array.from(document.querySelectorAll(".photo-trigger"));

if (lightbox && lightboxImg && lightboxCaption && galleryTriggers.length) {
  let currentIndex = 0;
  let lastFocused = null;

  function showPhoto(index) {
    currentIndex = (index + galleryTriggers.length) % galleryTriggers.length;
    const img = galleryTriggers[currentIndex].querySelector("img");
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt;
  }

  function openLightbox(index, triggerEl) {
    lastFocused = triggerEl || document.activeElement;
    showPhoto(index);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  galleryTriggers.forEach((btn, idx) => {
    btn.addEventListener("click", () => openLightbox(idx, btn));
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => showPhoto(currentIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => showPhoto(currentIndex + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") showPhoto(currentIndex - 1);
    else if (e.key === "ArrowRight") showPhoto(currentIndex + 1);
  });
}

// ---------- Pre-select act when clicking act CTA buttons ----------
const actSelect = document.getElementById("enquiry-act");
if (actSelect) {
  document.querySelectorAll("[data-enquire-act]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-enquire-act");
      if (value) actSelect.value = value;
    });
  });
}

// ---------- Booking enquiry form ----------
const bookingForm = document.getElementById("booking-form");
const whatsappBtn = document.getElementById("whatsapp-submit");
const formError = document.getElementById("form-error");
const formStatus = document.getElementById("form-status");
const formStatusText = document.getElementById("form-status-text");
const copyBtn = document.getElementById("copy-enquiry");

if (bookingForm) {
  let lastMessageText = "";

  function buildEnquiry() {
    const name = bookingForm.elements.name.value.trim();
    const rawDate = bookingForm.elements.date.value;
    const location = bookingForm.elements.location.value.trim();
    const act = bookingForm.elements.act.value;
    const message = bookingForm.elements.message.value.trim();

    if (!name || !message) {
      if (formError) {
        formError.textContent = "Please add your name and a few details about your event.";
        formError.hidden = false;
      }
      if (!name) bookingForm.elements.name.focus();
      else bookingForm.elements.message.focus();
      return null;
    }

    if (formError) formError.hidden = true;

    let formattedDate = "Not yet confirmed";
    if (rawDate) {
      const parts = rawDate.split("-");
      if (parts.length === 3) {
        const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        formattedDate = d.toLocaleDateString("en-GB", {
          weekday: "short",
          day: "numeric",
          month: "long",
          year: "numeric"
        });
      } else {
        formattedDate = rawDate;
      }
    }

    const subject = `Booking Enquiry — ${act}${rawDate ? " (" + formattedDate + ")" : ""}`;
    const body = [
      `Hi Gaz,`,
      ``,
      `Name: ${name}`,
      `Act: ${act}`,
      `Event Date: ${formattedDate}`,
      `Venue / Location: ${location || "TBC"}`,
      ``,
      `Event Details:`,
      message
    ].join("\n");

    lastMessageText = body;
    return { subject, body };
  }

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const enquiry = buildEnquiry();
    if (!enquiry) return;

    const mailtoUrl =
      `mailto:gazneale@gmail.com?subject=${encodeURIComponent(enquiry.subject)}&body=${encodeURIComponent(enquiry.body)}`;
    window.location.href = mailtoUrl;

    if (formStatus && formStatusText) {
      formStatusText.textContent =
        "Your email app should open with your enquiry pre-filled. Using webmail instead? Copy the message below and email gazneale@gmail.com.";
      formStatus.hidden = false;
    }
  });

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
      const enquiry = buildEnquiry();
      if (!enquiry) return;

      const waUrl = `https://wa.me/447581281326?text=${encodeURIComponent(enquiry.body)}`;
      window.open(waUrl, "_blank", "noopener");

      if (formStatus && formStatusText) {
        formStatusText.textContent =
          "WhatsApp has opened in a new tab with your enquiry ready to send.";
        formStatus.hidden = false;
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!lastMessageText) return;
      try {
        await navigator.clipboard.writeText(lastMessageText);
        copyBtn.textContent = "Copied!";
        setTimeout(() => { copyBtn.textContent = "Copy Enquiry Details"; }, 2000);
      } catch (_) {
        copyBtn.textContent = "Press Ctrl/Cmd+C to copy";
      }
    });
  }
}

// ---------- Active section in nav ----------
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

if (navLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.style.borderBottomColor = active ? "var(--red)" : "transparent";
          link.style.color = active ? "#fff" : "";
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  document.querySelectorAll("main section[id]").forEach((section) => {
    sectionObserver.observe(section);
  });
}

// ---------- Footer year ----------
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
