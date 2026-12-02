"use strict";

document.documentElement.classList.add("has-js");

const translations = {
  en: {
    home: "Home",
    about: "The chalet",
    gallery: "Photo gallery",
    contact: "Contact",
    headline: "A quiet chalet in the heart of the Giant Mountains",
    intro: "**Birkenhaus** sits among traditional timber chalets in Harta, a quiet part of **Vrchlabí**. Surrounded by forests and hills, it offers peace, privacy and scenic views right from the windows. Walking and cycling trails are close by, with plenty of routes to choose from around **Vrchlabí**.",
    availability: "Check availability",
    activities: "What you can look forward to",
    sauna: "Sauna",
    jacuzzi: "Jacuzzi",
    nature: "Nature",
    hiking: "Hiking",
    cycling: "Cycling",
    about1: "**Birkenhaus** has **four bedrooms** and **three bathrooms**. One bedroom has an **infrared sauna**. The main living area has a **fireplace**, **darts** and a **foosball table**. Next door is a dining room with a fully equipped kitchen and a table big enough for a larger group.",
    about2: "The spacious garden has a **terrace** with seating and a **barbecue**. A **hot tub** is just a few steps from the door, and younger guests have a **playground** with swings and a slide.",
    about3: "Whether you visit in summer or winter, there are plenty of places near the chalet to spend time doing what you enjoy.",
    about4: "The surrounding **hills and mountains** are worth exploring. Set off **cycling** or **skiing** nearby, or visit **Špindlerův Mlýn**. **Vrchlabí** itself has an **aquatic centre**, **football** and **ice hockey stadiums**, winter **cross-country ski trails** and **historic and cultural sites**.",
    about5: "Whatever you choose, **Birkenhaus** welcomes you back with modern comforts and traditional character. Take time to recharge and plan tomorrow’s adventure.",
    wifi: "Wi-Fi",
    tv: "TV",
    parking: "Parking",
    companyId: "Company ID",
    skip: "Skip to content",
    mainNav: "Main navigation",
    footerNav: "Footer navigation",
    language: "Choose language",
    menuOpen: "Open navigation",
    menuClose: "Close navigation",
    close: "Close",
    amenities: "Amenities",
    calendarFallback: "Check Booking.com for the chalet’s current availability.",
    bookOn: "Book on Booking.com",
    photoPreview: "Photo preview",
    mapTitle: "Google Maps – Birkenhaus Wellness",
    directions: "Open the address in Google Maps",
    facebook: "Find Birkenhaus Wellness on Facebook",
    description: "Birkenhaus Wellness is a timber chalet in Vrchlabí in the Giant Mountains, with a private sauna, outdoor hot tub, garden and parking. Explore the chalet and check availability.",
    "about-1": "Lounge with a fireplace and leather chairs",
    "about-2": "Bright loft bedroom",
    "about-3": "Dining room with a long wooden table and kitchen",
    "about-4": "Outdoor hot tub next to the chalet",
    "about-5": "Aerial view of the Giant Mountains",
    "about-6": "Vrchlabí Castle and its park",
    "gallery-1": "Loft bedroom with red curtains",
    "gallery-2": "Aerial view of traditional chalets in Harta",
    "gallery-3": "Living room with a fireplace and foosball table",
    "gallery-4": "Close-up of the outdoor hot tub in the garden",
    "gallery-5": "Bathroom with a walk-in shower",
    "gallery-6": "Loft bedroom with twin beds"
  },
  de: {
    home: "Startseite",
    about: "Das Ferienhaus",
    gallery: "Fotogalerie",
    contact: "Kontakt",
    headline: "Ein ruhiges Ferienhaus im Herzen des Riesengebirges",
    intro: "Das **Birkenhaus** liegt zwischen traditionellen Holzhäusern in Harta, einem ruhigen Ortsteil von **Vrchlabí**. Umgeben von Wäldern und Hügeln bietet das Ferienhaus Ruhe, Privatsphäre und einen malerischen Blick aus den Fenstern. Wander- und Radwege liegen ganz in der Nähe. Rund um **Vrchlabí** stehen viele Routen zur Auswahl.",
    availability: "Verfügbarkeit prüfen",
    activities: "Darauf können Sie sich freuen",
    sauna: "Sauna",
    jacuzzi: "Whirlpool",
    nature: "Natur",
    hiking: "Wandern",
    cycling: "Radfahren",
    about1: "Das **Birkenhaus** hat **vier Schlafzimmer** und **drei Badezimmer**. In einem der Schlafzimmer befindet sich eine **Infrarotsauna**. Im Aufenthaltsraum gibt es einen **Kamin**, **Darts** und einen **Tischkicker**. Gleich nebenan liegt das Esszimmer mit voll ausgestatteter Küche und einem Tisch, an dem auch größere Gruppen Platz finden.",
    about2: "Zum großen Garten gehört eine **geräumige Terrasse** mit Sitzgelegenheiten und **Grill**. Nur wenige Schritte von der Tür entfernt wartet der **Whirlpool**. Für die jüngsten Gäste gibt es einen **Spielplatz** mit Schaukeln und Rutsche.",
    about3: "Ob im Sommer oder im Winter, rund um das Ferienhaus finden Sie viele Möglichkeiten für Ihre Lieblingsaktivitäten.",
    about4: "Die umliegenden **Berge und Hügel** laden zum **Radfahren** und **Skifahren** ein. Auch **Špindlerův Mlýn** liegt ganz in der Nähe. In **Vrchlabí** selbst gibt es ein **Erlebnisbad**, ein **Fußball- und Eishockeystadion**, im Winter **Langlaufloipen** sowie **historische und kulturelle Sehenswürdigkeiten**.",
    about5: "Wie auch immer Sie Ihren Tag verbringen, im **Birkenhaus** warten moderner Komfort und traditionelles Ambiente auf Sie. Hier können Sie Kraft tanken und Ihr nächstes Abenteuer planen.",
    wifi: "WLAN",
    tv: "TV",
    parking: "Parkplatz",
    companyId: "Unternehmens-ID",
    skip: "Zum Inhalt springen",
    mainNav: "Hauptnavigation",
    footerNav: "Navigation in der Fußzeile",
    language: "Sprache wählen",
    menuOpen: "Navigation öffnen",
    menuClose: "Navigation schließen",
    close: "Schließen",
    amenities: "Ausstattung",
    calendarFallback: "Die aktuelle Verfügbarkeit des Ferienhauses finden Sie auf Booking.com.",
    bookOn: "Auf Booking.com buchen",
    photoPreview: "Fotovorschau",
    mapTitle: "Google Maps – Birkenhaus Wellness",
    directions: "Adresse in Google Maps öffnen",
    facebook: "Birkenhaus Wellness auf Facebook suchen",
    description: "Birkenhaus Wellness ist ein Ferienhaus in Vrchlabí im Riesengebirge mit privater Sauna, Außenwhirlpool, Garten und Parkplatz. Entdecken Sie das Haus und prüfen Sie die Verfügbarkeit.",
    "about-1": "Aufenthaltsraum mit Kamin und Ledersesseln",
    "about-2": "Helles Dachschlafzimmer",
    "about-3": "Esszimmer mit langem Holztisch und Küche",
    "about-4": "Außenwhirlpool neben dem Ferienhaus",
    "about-5": "Luftaufnahme des Riesengebirges",
    "about-6": "Schloss und Schlosspark in Vrchlabí",
    "gallery-1": "Dachschlafzimmer mit roten Vorhängen",
    "gallery-2": "Luftaufnahme der Holzhäuser in Harta",
    "gallery-3": "Wohnzimmer mit Kamin und Tischkicker",
    "gallery-4": "Detail des Außenwhirlpools im Garten",
    "gallery-5": "Badezimmer mit begehbarer Dusche",
    "gallery-6": "Dachschlafzimmer mit zwei Einzelbetten"
  }
};

const czech = { menuOpen: "Otevřít navigaci", menuClose: "Zavřít navigaci" };
const languages = {
  cs: { bookingSuffix: "cs", locale: "cs_CZ" },
  en: { bookingSuffix: "en-gb", locale: "en_GB" },
  de: { bookingSuffix: "de", locale: "de_DE" }
};

const header = document.querySelector(".site-header");
const siteContent = document.querySelector("main");
const footer = document.querySelector(".site-footer");
const skipLink = document.querySelector(".skip-link");
const desktop = matchMedia("(min-width: 1024px)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const mainNav = document.querySelector(".main-nav");
const navToggle = document.querySelector(".menu-toggle");
const navigationLinks = [...mainNav.querySelectorAll("a")];
const languageToggle = document.querySelector(".language-toggle");
const languageMenu = document.querySelector(".language-options");
const languageButtons = [...languageMenu.querySelectorAll("[data-language]")];
const reserve = document.querySelector("#reserve");
const lightbox = document.querySelector("#lightbox");
const headerReserve = document.querySelector(".reserve-toggle");
const mobileReserveClose = document.querySelector(".mobile-reserve-close");
const reserveLinks = [...document.querySelectorAll("[data-reserve]")];
const lightboxImg = lightbox.querySelector("img");
const map = document.querySelector(".map");

let activeLanguage = "cs";
let activeOverlay = null;
let activePhoto = null;
let opener = null;
let scrollPending = false;

const textAttributes = { i18n: null, i18nLabel: "aria-label", i18nTitle: "title", i18nAlt: "alt" };
const translatedNodes = Object.entries(textAttributes).flatMap(([key, attribute]) => {
  const selector = key.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);
  return [...document.querySelectorAll(`[data-${selector}]`)].map(node => ({
    node,
    attribute,
    key: node.dataset[key],
    initial: attribute ? node.getAttribute(attribute) : node.textContent
  }));
});

const richText = [...document.querySelectorAll("[data-i18n-rich]")].map(node => ({
  node,
  initial: [...node.childNodes].map(child => child.cloneNode(true))
}));

const descriptions = [...document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]')];
const defaultDescription = descriptions[0].content;

function message(key) {
  return translations[activeLanguage]?.[key] ?? czech[key];
}

function applyLanguage(language) {
  if (!Object.hasOwn(languages, language)) return;

  activeLanguage = language;
  document.documentElement.lang = language;
  document.querySelector('meta[property="og:locale"]').content = languages[language].locale;

  for (const { node, attribute, key, initial } of translatedNodes) {
    const value = translations[language]?.[key] ?? initial;
    if (attribute) node.setAttribute(attribute, value);
    else node.textContent = value;
  }

  for (const { node, initial } of richText) {
    const localized = translations[language]?.[node.dataset.i18nRich];
    if (!localized) {
      node.replaceChildren(...initial.map(child => child.cloneNode(true)));
      continue;
    }

    const parts = localized.split("**").map((part, index) => {
      if (index % 2 === 0) return document.createTextNode(part);
      const emphasis = document.createElement("strong");
      emphasis.textContent = part;
      return emphasis;
    });
    node.replaceChildren(...parts);
  }

  for (const meta of descriptions) meta.content = translations[language]?.description ?? defaultDescription;
  for (const button of languageButtons) button.setAttribute("aria-pressed", String(button.dataset.language === language));

  document.querySelector("#active-flag").src = `assets/flag-${language}.webp`;
  const bookingUrl = `https://www.booking.com/hotel/cz/villa-harta-iv.${languages[language].bookingSuffix}.html`;
  for (const link of document.querySelectorAll("[data-booking-link]")) link.href = bookingUrl;

  const mapUrl = new URL(map.src);
  if (mapUrl.searchParams.get("hl") !== language) {
    mapUrl.searchParams.set("hl", language);
    map.src = mapUrl.href;
  }

  updateMenuLabel();
  if (activePhoto) lightboxImg.alt = activePhoto.alt;
  updateCurrentSection();
  try { localStorage.setItem("birkenhaus-language", language); } catch { /* Use the current language when storage is unavailable. */ }
}

function updateMenuLabel() {
  navToggle.setAttribute("aria-label", message(navToggle.getAttribute("aria-expanded") === "true" ? "menuClose" : "menuOpen"));
}

function setNavigation(open) {
  mainNav.classList.toggle("is-open", open);
  mainNav.inert = activeOverlay === reserve || (!desktop.matches && !open);
  navToggle.setAttribute("aria-expanded", String(open));
  updateMenuLabel();
}

async function hideAfterExit(element, panel = null) {
  const animatedElements = panel ? [element, panel] : [element];
  for (const target of animatedElements) {
    const { opacity, transform } = getComputedStyle(target);
    target.style.setProperty("--exit-opacity", opacity);
    target.style.setProperty("--exit-transform", transform);
  }
  element.classList.add("is-closing");
  const [animation] = element.getAnimations();
  if (animation) {
    // Reopening the language menu cancels the close animation.
    await Promise.allSettled([animation.finished]);
  }
  for (const target of animatedElements) {
    target.style.removeProperty("--exit-opacity");
    target.style.removeProperty("--exit-transform");
  }
  if (!element.classList.contains("is-closing")) return;
  element.hidden = true;
  element.classList.remove("is-closing");
}

function setLanguageMenu(open, restoreFocus = false) {
  languageToggle.setAttribute("aria-expanded", String(open));
  if (!open && (restoreFocus || languageMenu.contains(document.activeElement))) languageToggle.focus();
  languageMenu.inert = !open;
  if (open) {
    languageMenu.classList.remove("is-closing");
    languageMenu.hidden = false;
  } else if (!languageMenu.hidden && !languageMenu.classList.contains("is-closing")) {
    void hideAfterExit(languageMenu);
  }
}

navToggle.addEventListener("click", () => {
  setLanguageMenu(false);
  setNavigation(navToggle.getAttribute("aria-expanded") !== "true");
});

languageToggle.addEventListener("click", () => {
  setNavigation(false);
  setLanguageMenu(languageToggle.getAttribute("aria-expanded") !== "true");
});

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.language);
    setLanguageMenu(false, true);
  });
}

document.addEventListener("click", event => {
  if (languageToggle.getAttribute("aria-expanded") === "true" && !event.target.closest(".language")) setLanguageMenu(false);
  if (mainNav.classList.contains("is-open") && !event.target.closest(".main-nav, .menu-toggle")) setNavigation(false);
});

for (const link of navigationLinks) {
  link.addEventListener("click", event => {
    if (activeOverlay === reserve) event.preventDefault();
    if (desktop.matches || event.defaultPrevented) return;
    setNavigation(false);
    const section = document.querySelector(link.hash);
    section.querySelector("h1,h2")?.focus({ preventScroll: true });
  });
}

for (const heading of document.querySelectorAll("main h1, main h2")) heading.tabIndex = -1;

function updateCurrentSection() {
  const offset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--anchor-offset"));
  // Read the resolved scroll margin because the desktop anchor offset uses clamp().
  const anchor = parseFloat(getComputedStyle(document.querySelector("#home")).scrollMarginTop) || offset || header.offsetHeight;
  let current = navigationLinks[0];
  for (const link of navigationLinks.slice(1)) {
    const section = document.querySelector(link.hash);
    // Reveal animations move the heading temporarily. Use the section's layout position.
    const headingTop = section.getBoundingClientRect().top + parseFloat(getComputedStyle(section).paddingTop);
    if (headingTop <= anchor + 14) current = link;
  }
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
    current = navigationLinks.at(-1);
  }
  for (const link of navigationLinks) {
    if (link === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function scheduleScrollUpdate() {
  if (scrollPending) return;
  scrollPending = true;
  requestAnimationFrame(() => {
    scrollPending = false;
    updateCurrentSection();
  });
}

window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate);
window.addEventListener("load", scheduleScrollUpdate);

function openOverlay(overlay, trigger, focusTarget) {
  opener = trigger;
  activeOverlay = overlay;
  setNavigation(false);
  setLanguageMenu(false);

  const booking = overlay === reserve;
  overlay.hidden = false;
  document.body.classList.add("has-overlay");
  document.body.classList.toggle("reserve-open", booking);

  // The reservation view leaves the header's language controls available.
  header.inert = !booking;
  mobileReserveClose.hidden = !booking;
  for (const control of reserveLinks) control.setAttribute("aria-expanded", String(booking));

  focusTarget.focus({ preventScroll: true });
  siteContent.inert = true;
  footer.inert = true;
  skipLink.inert = true;
}

async function closeOverlay() {
  if (!activeOverlay || activeOverlay.classList.contains("is-closing")) return;

  setLanguageMenu(false);
  await hideAfterExit(activeOverlay, activeOverlay.firstElementChild);
  activeOverlay = null;
  document.body.classList.remove("has-overlay", "reserve-open");
  header.inert = false;
  setNavigation(false);
  siteContent.inert = false;
  footer.inert = false;
  skipLink.inert = false;
  mobileReserveClose.hidden = true;
  for (const control of reserveLinks) control.setAttribute("aria-expanded", "false");

  if (activePhoto) {
    lightboxImg.removeAttribute("src");
    lightboxImg.alt = "";
    activePhoto = null;
  }
  setLanguageMenu(false);
  opener?.focus({ preventScroll: true });
  opener = null;
}

function isNormalActivation(event) {
  return !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

for (const link of reserveLinks) {
  link.addEventListener("click", event => {
    if (!isNormalActivation(event)) return;
    event.preventDefault();
    if (activeOverlay === reserve) closeOverlay();
    else openOverlay(reserve, link, document.querySelector("#reserve-title"));
  });
}

for (const photoLink of document.querySelectorAll("[data-photo]")) {
  photoLink.addEventListener("click", event => {
    if (!isNormalActivation(event)) return;
    event.preventDefault();
    activePhoto = photoLink.querySelector("img");
    const aspectRatio = Number(activePhoto.getAttribute("width")) / Number(activePhoto.getAttribute("height"));
    lightboxImg.style.setProperty("--photo-ratio", aspectRatio);
    lightboxImg.src = photoLink.href;
    lightboxImg.alt = activePhoto.alt;
    openOverlay(lightbox, photoLink, lightbox.querySelector(".lightbox-close"));
  });
}

for (const button of document.querySelectorAll("[data-close]")) button.addEventListener("click", closeOverlay);

for (const overlay of [reserve, lightbox]) {
  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeOverlay();
  });
}

function overlayFocusables() {
  const search = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex="0"]';
  const areas = activeOverlay === reserve ? [header, reserve] : [activeOverlay];
  return areas.flatMap(area => [...area.querySelectorAll(search)].filter(node => (
    !node.closest("[inert], [hidden]") && node.getClientRects().length > 0 && getComputedStyle(node).visibility !== "hidden"
  )));
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (languageToggle.getAttribute("aria-expanded") === "true") setLanguageMenu(false, true);
    else if (activeOverlay) closeOverlay();
    else if (mainNav.classList.contains("is-open")) {
      setNavigation(false);
      navToggle.focus();
    } else return;
    event.preventDefault();
    return;
  }

  if (event.key !== "Tab" || !activeOverlay) return;
  if (activeOverlay.classList.contains("is-closing")) {
    event.preventDefault();
    return;
  }
  const controls = overlayFocusables();
  if (!controls.length) return;
  const index = controls.indexOf(document.activeElement);
  if (index < 0 || (event.shiftKey && index === 0) || (!event.shiftKey && index === controls.length - 1)) {
    event.preventDefault();
    (event.shiftKey ? controls.at(-1) : controls[0]).focus();
  }
});

desktop.addEventListener("change", () => {
  if (!desktop.matches && mainNav.contains(document.activeElement)) navToggle.focus();
  setNavigation(false);
  if (activeOverlay === reserve && !document.activeElement?.getClientRects().length) headerReserve.focus();
});

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.remove("will-reveal");
      target.classList.add("revealed");
      observer.unobserve(target);
    }
  }, { rootMargin: "0px 0px -180px 0px" });

  for (const node of document.querySelectorAll("[data-reveal]")) {
    if (node.getBoundingClientRect().top < innerHeight) continue;
    node.classList.add("will-reveal");
    reveal.observe(node);
  }
}

let preferredLanguage = "cs";
try { preferredLanguage = localStorage.getItem("birkenhaus-language") || preferredLanguage; } catch { /* Czech is the default. */ }
setNavigation(false);
applyLanguage(Object.hasOwn(languages, preferredLanguage) ? preferredLanguage : "cs");
