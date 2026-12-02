/* Language toggle. The markup already carries both languages; this only
   flips the document attribute that CSS keys off, and remembers the choice. */
(function () {
  var root = document.documentElement;
  var KEY = "sun-lang";
  var buttons = document.querySelectorAll("[data-lang-btn]");

  function apply(lang, persist) {
    var next = lang === "en" ? "en" : "zh";
    root.setAttribute("data-lang", next);
    root.setAttribute("lang", next === "zh" ? "zh-CN" : "en");

    for (var i = 0; i < buttons.length; i += 1) {
      var on = buttons[i].getAttribute("data-lang-btn") === next;
      buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }

    if (persist) {
      try {
        localStorage.setItem(KEY, next);
      } catch (err) {
        /* private mode: the toggle still works for this page view */
      }
    }
  }

  for (var j = 0; j < buttons.length; j += 1) {
    buttons[j].addEventListener("click", function () {
      apply(this.getAttribute("data-lang-btn"), true);
    });
  }

  var saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (err) {
    saved = null;
  }
  apply(saved || root.getAttribute("data-lang") || "zh", false);

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
  /* the language switch gets a sliding pill instead of a hard background */
  var lang = document.querySelector(".lang");
  if (lang && !lang.querySelector(".lang__pill")) {
    var pill = document.createElement("span");
    pill.className = "lang__pill";
    pill.setAttribute("aria-hidden", "true");
    lang.insertBefore(pill, lang.firstChild);
  }

  /* the top bar gains a shadow once the page starts moving */
  var topbar = document.querySelector(".topbar");
  if (topbar) {
    var onScroll = function () {
      topbar.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* sections settle in the first time they are reached */
  var calm = false;
  try {
    calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (err) {
    calm = false;
  }
  if (!calm && "IntersectionObserver" in window) {
    var sections = document.querySelectorAll(".band");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });

    document.documentElement.classList.add("has-reveal");
    Array.prototype.forEach.call(sections, function (section) {
      section.classList.add("reveal");
      observer.observe(section);
    });
  }

})();
