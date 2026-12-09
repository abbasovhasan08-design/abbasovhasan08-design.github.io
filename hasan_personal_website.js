const skills = document.querySelectorAll(".skill");

skills.forEach((skill) => {
  skill.style.setProperty("--bar-level", `${skill.dataset.level}%`);
});

const skillObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.35 }
);

skills.forEach((skill) => skillObserver.observe(skill));

const siteHeader = document.querySelector(".site-header");
const navLinks = Array.from(document.querySelectorAll(".nav-link"));

function setActiveLink(activeLink) {
  navLinks.forEach((link) => {
    const isActive = link === activeLink;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function updateActiveLink(respectHash) {
  const linksForPage = navLinks.filter((link) => {
    const destination = new URL(link.href, window.location.href);
    return destination.pathname === window.location.pathname;
  });

  const hashLink = linksForPage.find((link) => {
    const destination = new URL(link.href, window.location.href);
    return destination.hash === window.location.hash
      && document.getElementById(destination.hash.slice(1));
  });

  if (respectHash && window.location.hash && hashLink) {
    setActiveLink(hashLink);
    return;
  }

  const sectionLinks = linksForPage
    .map((link) => {
      const destination = new URL(link.href, window.location.href);
      const target = destination.hash
        ? document.getElementById(destination.hash.slice(1))
        : null;
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  const headerBottom = siteHeader ? siteHeader.getBoundingClientRect().bottom : 0;
  const currentSection = sectionLinks
    .filter(({ target }) => target.getBoundingClientRect().top <= headerBottom + 1)
    .pop();

  if (currentSection) {
    setActiveLink(currentSection.link);
  } else if (linksForPage.length) {
    setActiveLink(linksForPage[0]);
  }
}

function updateHeaderShadow() {
  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", window.scrollY > 0);
  }
}

window.addEventListener("scroll", () => updateActiveLink(false), { passive: true });
window.addEventListener("scroll", updateHeaderShadow, { passive: true });
window.addEventListener("hashchange", () => updateActiveLink(true));
window.addEventListener("pageshow", () => {
  updateActiveLink(true);
  updateHeaderShadow();
});
navLinks.forEach((link) => link.addEventListener("click", () => setActiveLink(link)));

updateActiveLink(true);
updateHeaderShadow();