const menuBtn = document.getElementById("menu__btn");
const menu = document.getElementById("menu__container");
const menuIcon = document.querySelectorAll("#menu__img");
const menuArrow = document.querySelectorAll("#menu button");
const solutionMenu = document.getElementById("solution__container");
const smcontent = document.getElementById("solution__menu");
const subMenuBackbtn = document.querySelector("#solution__menu .back__btn");
const menu_li = document.querySelectorAll(".menu li");
const nav__action = document.querySelectorAll(".nav__actions button");

nav__action[0].addEventListener("click", () => {
  nav__action[0].classList.toggle("is-active");
});

nav__action[1].addEventListener("click", () => {
  nav__action[1].classList.toggle("is-active");
});

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("is-open");
  menu.scrollTop = 0;
  const is_menu_open = menu.classList.contains("is-open");

  if (is_menu_open) {
    console.log(menuIcon);
    menuIcon.src = "./pictures/close-fill.svg";
    menuBtn.style.backgroundColor = "var(--secondary-color)";
  } else {
    menuIcon.src = "./pictures/menu-3-line.svg";
    menuBtn.style.backgroundColor = "";

    if (solutionMenu.classList.contains("is-active")) {
      solutionMenu.classList.remove("is-active");
    }
  }
});

menuArrow.forEach((arrow) => {
  arrow.addEventListener("click", (e) => {
    e.stopPropagation();
    solutionMenu.classList.add("is-active");
    smcontent.scrollTop = 0;
  });
});

menu_li.forEach((li) => {
  li.addEventListener("click", (e) => {
    if (e.target.closest("a")) e.preventDefault();

    const alreadyActive = li.classList.contains("is-active");

    menu_li.forEach((x) => x.classList.remove("is-active"));

    if (alreadyActive) {
      solutionMenu.classList.remove("is-active");
    } else {
      li.classList.add("is-active");
      solutionMenu.classList.add("is-active");
      solutionMenu.scrollTop = 0;
    }
  });
});

subMenuBackbtn.addEventListener("click", () => {
  solutionMenu.classList.remove("is-active");
  solutionMenu.scrollTop = 0;
  menu.scrollTop = 0;
});




// const accordions = document.querySelectorAll('.tab__details');accordions.forEach((targetAccordion) => {
//  targetAccordion.addEventListener("toggle", () => {
//    if (targetAccordion.open) {
//      accordions.forEach((accordion) => {
//        if (targetAccordion !== accordion) {
//          accordion.removeAttribute("open"); // Proper way
//        }
//      });
//    }
//  });
// });





const accordions = document.querySelectorAll('.tab__details');

function ensureOneOpen() {
  const isWideScreen = window.innerWidth >= 768;
  const anyOpen = Array.from(accordions).some(acc => acc.open);

  if (isWideScreen && !anyOpen && accordions.length > 0) {
    accordions[0].setAttribute('open', ''); 
  }
}

// Handle toggle event
accordions.forEach(targetAccordion => {
  targetAccordion.addEventListener("toggle", () => {
    if (targetAccordion.open) {
      accordions.forEach(accordion => {
        if (targetAccordion !== accordion) {
          accordion.removeAttribute("open"); 
        }
      });
    } else {
      ensureOneOpen(); 
    }
  });
});

ensureOneOpen();

window.addEventListener('resize', ensureOneOpen);











