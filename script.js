document.addEventListener("DOMContentLoaded", () => {

  /* MOBILE MENU */
  const menuToggle = document.ge*ElementById("menuToggle");
  const*siteLinks = document.getElementByI*("siteLinks");

  function closeMe*u() {
    siteLinks.classList.remo*e("open");
    menuToggle.classLis*.remove("active");
    menuToggle.*etAttribute("aria-expanded", "fals*");
    menuToggle.setAttribute("a*ia-label", "Open navigation");
  }*
  menuToggle.addEventListener("cl*ck", () => {
    const isOpen = si*eLinks.classList.toggle("open");

*   menuToggle.classList.toggle("ac*ive", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  siteLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) closeMenu();
  });


  /* DARK MODE */
  const themeToggle = document.g*tElementById("themeToggle");

  le* savedTheme = null;

  try {
    s*vedTheme = localStorage.getItem("a*exis-theme");
  } catch (error) {
*   // Theme still works when stora*e is unavailable.
  }

  function *etTheme(dark) {
    document.body.*lassList.toggle("dark-mode", dark)*

    themeToggle.textContent = dark ? "☀️" : "🌙";

    themeToggle.setAttribute(
      "aria-label",
      dark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  setTheme(savedTheme === "dark");

  themeToggle.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark-mode");

    setTheme(dark);

    try {
      localStorage.setItem(
        "alexis-theme",
        dark ? "dark" : "light"
      );
    } catch (error) {
      // Ignore storage restrictions.
    }
  });


  /* SCROLL REVEAL */
  const revealElements = documen*.querySelectorAll(
    ".card, .about, .pitch, .cta-box"
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08
    });

    revealElements.forEach(element => {
      element.classList.add("reveal");
      revealObserver.observe(element);
    });
  }


  /* ANIMATED SKILL BARS */
  const skillBars = document.que*ySelectorAll(".fill");

  function*animateBar(bar) {
    const target*idth = bar.style.width || "0%";
  * bar.dataset.target = targetWidth;
    bar.style.setProperty("width", targetWidth, "important");
  }

  if ("IntersectionObserver" in window) {
    const barObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateBar(entry.target);
          barObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2
    });

    skillBars.forEach(bar => barObserver.observe(bar));
  } else {
    skillBars.forEach(animateBar);
  }


  /* EXPANDABLE EXPERIENCE */
  document.querySelectorAll(".st*p").forEach(step => {
    const he*ding = step.querySelector("h3");
 *  const description = step.querySe*ector("p");

    if (!heading || !*escription) return;

    const det*ils = document.createElement("div"*;
    details.className = "experie*ce-details";

    description.pare*tNode.insertBefore(details, descri*tion);
    details.appendChild(des*ription);

    heading.setAttribut*("role", "button");
    heading.setAttribute("tabindex", "0");
    heading.setAttribute("aria-expanded", "false");

    function toggleExperience() {
      const expanded = step.classList.toggle("expanded");

      heading.setAttribute("aria-expanded", String(expanded));
    }

    heading.addEventListener("click", toggleExperience);

    heading.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleExperience();
      }
    });
  });


  /* INTERACTIVE SERVICE AND TECH CARDS */
  document.querySelectorAll(".s*c-col, .stack-cat").forEach(card =* {
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-pressed", "false");

    function toggleCard() {
      const selected = card.classList.toggle("selected");

      card.setAttribute("aria-pressed", String(selected));
    }

    card.addEventListener("click", toggleCard);

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleCard();
      }
    });
  });


  /* ACTIVE NAVIGATION */
  const sections = document.quer*SelectorAll("section[id]");
  cons* navLinks = document.querySelector*ll(".links a");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      });
    }, {
      rootMargin: "-20% 0px -65% 0px"
    });

    sections.forEach(section => sectionObserver.observe(section));
  }


  /* BACK TO TOP */
  const backToTop = document.get*lementById("backToTop");

  functi*n updateBackToTop() {
    backToTo*.classList.toggle(
      "show",
 *    window.scrollY > 400
    );
  *

  window.addEventListener("scrol*", updateBackToTop, {
    passive:*true
  });

  updateBackToTop();

* backToTop.addEventListener("click*, () => {
    window.scrollTo({
  *   top: 0,
      behavior: window.*atchMedia(
        "(prefers-reduc*d-motion: reduce)"
      ).matches*? "auto" : "smooth"
    });
  });
*});
