let links = document.querySelectorAll(".link");
let btn_1 = document.querySelector(".btn1");
let btn_2 = document.querySelector(".btn2");
let currentValue = 1;

function handleClick(link) {
  links.forEach((l) => l.classList.remove("active"));
  link.classList.add("active");

  // 🛠️ Update currentValue si uu la socdo midka la gujiyey
  currentValue = parseInt(link.getAttribute("value"));
}

links.forEach((link) => {
  link.addEventListener("click", () => handleClick(link));
});

btn_1.addEventListener("click", back);
btn_2.addEventListener("click", next);

function back() {
  if (currentValue > 1) {
    links.forEach((l) => l.classList.remove("active"));
    currentValue--;
    links[currentValue - 1].classList.add("active");
  }
}
function next() {
  if (currentValue < 6) {
    links.forEach((l) => l.classList.remove("active"));
    currentValue++;
    links[currentValue - 1].classList.add("active");
  }
}
