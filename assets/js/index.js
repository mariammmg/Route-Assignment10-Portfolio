//todo make the other colors settings work

let indicators = document.querySelectorAll(".carousel-indicator");
const cards = document.querySelectorAll(".testimonial-card");
const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");
const carousel = document.getElementById("testimonials-carousel");
const portfolioFilter = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");
const mobileBtn = document.querySelector(".mobile-menu-btn");
const TopBtn = document.getElementById("scroll-to-top");
const darkBtn = document.getElementById("theme-toggle-button");
const settingsToggle = document.getElementById("settings-toggle");
const settings = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");
const fonts = document.querySelectorAll(".font-option");
const body = document.body;
const reset = document.getElementById("reset-settings");
const colors = document.getElementById("theme-colors-grid");
const colorsOptions = Array.from(colors.children);
const contactName = document.getElementById("full-name");
const contactEmail = document.getElementById("email");
const projectDetails= document.getElementById("project-details");
const message = document.getElementById("congrats-message");
const closeMessage = document.querySelector(".success-popup-close");
const telRegex = /^$|\+20\s(10|11|12|15)\s\d{4}\s\d{4}$/;
const detailsRegex=/^.{6,}$/;
const Phone= document.getElementById("phone");
const p1 = document.createElement("p");
p1.classList.add("text-red-400", "text-sm", "mt-1", "hidden");
contactName.insertAdjacentElement("afterend", p1);

const p2 = document.createElement("p");
p2.classList.add("text-red-400", "text-sm", "mt-1", "hidden");
contactEmail.insertAdjacentElement("afterend", p2);

const p3 = document.createElement("p");
p3.classList.add("text-red-400", "text-sm", "mt-1", "hidden");
Phone.insertAdjacentElement("afterend", p3);

const p4= document.createElement("p");
p4.classList.add("text-red-400", "text-sm", "mt-1", "hidden");
projectDetails.insertAdjacentElement("afterend", p4);

const submitButton = document.querySelector('button[type="submit"]');
let index = 0;
function empty() {
  navLinks[0].classList.add("active");
  body.style.fontFamily = "'Tajawal', sans-serif";
  window.scrollTo(0, 0);
}
empty();
mobileBtn.addEventListener("click", function () {
  document.querySelector(".nav-links").classList.toggle("active");
});
TopBtn.addEventListener("click", function () {
  window.scrollTo(0, 0);
});
darkBtn.addEventListener("click", function () {
  document.documentElement.classList.toggle("dark");
});
settingsToggle.addEventListener("click", function () {
  settings.classList.replace("translate-x-full", "translate-x-0");
});
closeSettings.addEventListener("click", function () {
  settings.classList.replace("translate-x-0", "translate-x-full");
});
reset.addEventListener("click", function () {
  settings.classList.replace("translate-x-0", "translate-x-full");
  body.style.fontFamily = "'Tajawal', sans-serif";
  document.querySelector(".font-option[data-font='tajawal']").click();
  colorsOptions[0].click();
});
fonts.forEach(function (font) {
  font.addEventListener("click", function () {
    fonts.forEach(function (f) {
      f.classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800"
      );
      f.classList.add("border-slate-200", "dark:border-slate-700");
    });
    font.classList.add(
      "active",
      "border-primary",
      "bg-slate-50",
      "dark:bg-slate-800"
    );
    font.classList.remove("border-slate-200", "dark:border-slate-700");
    body.style.fontFamily = font.getAttribute("data-font");
  });
});
colorsOptions.forEach(function (color) {
  color.addEventListener("click", function () {
    colorsOptions.forEach(function (c) {
      c.classList.remove(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900"
      );
    });
    color.classList.add(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900"
    );
    if (color.getAttribute("title") == "Purple Blue") {
      body.style.cssText = `--color-primary: #6366f1; --color-secondary: #8b5cf6; --color-accent: #a855f7;`;
    }
    if (color.getAttribute("title") == "Pink Orange") {
      body.style.cssText = `--color-primary: #ec4899; --color-secondary: #f97316; --color-accent: #fb923c;`;
    }
    if(color.getAttribute("title")=="Green Emerald"){
      body.style.cssText = `--color-primary: #10b981; --color-secondary: #059669; --color-accent: #34d399;`;
    }
    if(color.getAttribute("title")=="Red Rose"){
      body.style.cssText = `--color-primary: #ef4444; --color-secondary: #f43f5e; --color-accent: #fb7185;`;
    }
    if (color.getAttribute("title") == "Blue Cyan") {
      body.style.cssText = `--color-primary: #3b82f6; --color-secondary: #06b6d4; --color-accent: #22d3ee;`;
    }
    if (color.getAttribute("title") == "Amber Orange") {
      body.style.cssText = `--color-primary: #f59e0b; --color-secondary: #ea580c; --color-accent: #fbbf24;`;
    }
  });
});

window.addEventListener("scroll", function () {
  if (window.scrollY < 300) {
    TopBtn.classList.replace("opacity-100", "opacity-0");
    TopBtn.classList.replace("visible", "invisible");
  }
  if (window.scrollY > 300) {
    console.log("hello");
    TopBtn.classList.replace("opacity-0", "opacity-100");
    TopBtn.classList.replace("invisible", "visible");
  }

  let id = "";
  sections.forEach(function (section) {
    const sectiontop = section.offsetTop - 88;
    const sectionheight = section.offsetHeight;
    if (
      window.scrollY >= sectiontop &&
      window.scrollY < sectiontop + sectionheight
    ) {
      id = section.getAttribute("id");
    }
  });
  navLinks.forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${id}`) {
      link.classList.add("active");
    }
  });
});
portfolioFilter.forEach(function (filter) {
  filter.addEventListener("click", function () {
    portfolioFilter.forEach(function (f) {
      f.classList.add(
        ..."bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700".split(
          " "
        )
      );
      f.classList.remove(
        ..."bg-linear-to-r from-primary to-secondary text-white font-bold transition-all duration-300 hover:shadow-lg hover:shadow-primary/50".split(
          " "
        )
      );
    });

    filter.classList.remove(
      ..."bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700".split(
        " "
      )
    );
    filter.classList.add(
      ..."bg-linear-to-r from-primary to-secondary text-white font-bold transition-all duration-300 hover:shadow-lg hover:shadow-primary/50".split(
        " "
      )
    );
    const filterValue = this.getAttribute("data-filter");

    portfolioItems.forEach(function (item) {
      const category = item.getAttribute("data-category");

      if (filterValue === "all" || category === filterValue) {
        if (item.style.display === "block") {
          item.style.transition = "none";
          item.style.opacity = "0";
          item.style.transform = "scale(0.8)";
          item.offsetHeight;
          item.style.transition = "opacity 0.3s, transform 0.3s";
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "scale(1)";
          }, 10);
        } else {
          item.style.display = "block";
          item.style.opacity = "1";
          item.style.transform = "scale(1)";
        }
      } else {
        if (item.style.display === "block") {
          item.style.opacity = "0";
          item.style.transform = "scale(0.8)";
          setTimeout(() => {
            item.style.display = "none";
          }, 300);
        }
      }
    });
  });
});
document.querySelector(".portfolio-filter.active").click();

indicators.forEach(function (indicator) {
  indicator.addEventListener("click", function () {
    indicators.forEach(function (ind) {
      ind.classList.remove(
        "bg-accent",
        "transition-all",
        "duration-300",
        "hover:scale-125",
        "cursor-pointer",
        "active",
        "scale-125"
      );
      ind.classList.add(
        "bg-slate-400",
        "dark:bg-slate-600",
        "transition-all",
        "duration-300",
        "hover:scale-125",
        "cursor-pointer"
      );
    });
    indicator.classList.add(
      "bg-accent","transition-all", "duration-300", "hover:scale-125", "cursor-pointer", "active", "scale-125"
    );
    indicator.classList.remove("bg-slate-400" ,"dark:bg-slate-600", "transition-all", "duration-300", "hover:scale-125", "cursor-pointer")
    index = parseInt(indicator.getAttribute("data-index"));
    updateCarousel();
  });
});
function cardsPerView() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 676) return 2;
  return 1;
}
function updateCarousel() {
  const cardWidth = cards[0].offsetWidth;
  carousel.style.transform = `translateX(${index * cardWidth}px)`;
}
prevBtn.addEventListener("click", function () {
  const Maxwidth = cards.length - cardsPerView();
  index = index <= 0 ? Maxwidth : index - 1;
  updateCarousel();
});
nextBtn.addEventListener("click", function () {
  const Maxwidth = cards.length - cardsPerView();
  index = index >= Maxwidth ? 0 : index + 1;
  updateCarousel();
});

submitButton.addEventListener("click", addContact);

function addContact(e) {
  e.preventDefault(); 

  const nameVal = contactName.value;
  const emailVal = contactEmail.value;
  const phoneVal = Phone.value;
  const projectVal = projectDetails.value;

  let isValid = true;

  if (nameVal === "") {
    p1.classList.remove("hidden");
    p1.innerText = "ادخل اسمك بالكامل";
    isValid = false;
  } else {
    p1.classList.add("hidden");
  }

  if (emailVal === "") {
    p2.classList.remove("hidden");
    p2.innerText = "ادخل بريدك الالكتروني";
    isValid = false;
  } else {
    p2.classList.add("hidden");
  }

  if (!telRegex.test(phoneVal)) {
    p3.classList.remove("hidden");
    p3.innerText = "ادخل رقم هاتف صحيح";
    isValid = false;
  } else {
    p3.classList.add("hidden");
  }

  if (projectVal === "") {
    p4.classList.remove("hidden");
    p4.innerText = "ادخل تفاصيل المشروع";
    isValid = false;
  } else if (!detailsRegex.test(projectVal)) {
    p4.classList.remove("hidden");
    p4.innerText = "ادخل تفاصيل اكثر";
    isValid = false;
  } else {
    p4.classList.add("hidden");
  }

  if (isValid) {
    message.classList.remove("hidden");
    closeMessage.addEventListener("click", function () {
      message.classList.add("hidden");
    });
  }
}
