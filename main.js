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
  /* hero animation: paint the poster first, play once the page is loaded */
  var media = document.querySelector(".hero__media");
  if (media && media.play) {
    var calm = false;
    try {
      calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (err) {
      calm = false;
    }
    if (!calm) {
      var play = function () {
        var attempt = media.play();
        if (attempt && attempt.catch) {
          attempt.catch(function () {
            /* autoplay blocked: the poster stays, which is fine */
          });
        }
      };
      if (document.readyState === "complete") {
        setTimeout(play, 150);
      } else {
        window.addEventListener("load", function () {
          setTimeout(play, 150);
        });
      }
    }
  }
})();
