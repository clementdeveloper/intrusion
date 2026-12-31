const evening = document.querySelector(".evening");
const layers = ["gold", "sunset", "dusk", "dark"].map(time => document.querySelectorAll("." + time));
const told = document.querySelectorAll(".told > div");
const title = document.querySelector(".scene h1");
const lit = [[244, 241, 230], [255, 226, 168], [240, 176, 96], [168, 74, 40], [196, 22, 31]];

function passTime() {
  const far = evening.offsetHeight - innerHeight;
  const time = Math.min(1, Math.max(0, scrollY / far));
  const hour = Math.min(4, time * 5);
  layers.forEach((parts, i) => parts.forEach(part => part.style.opacity = Math.min(1, Math.max(0, hour - i))));
  const from = Math.min(3, Math.floor(hour));
  title.style.color = `rgb(${lit[from].map((c, i) => c + (lit[from + 1][i] - c) * (hour - from))})`;
  const now = time < .28 ? 0 : time < .68 ? 1 : 2;
  told.forEach((text, i) => text.classList.toggle("on", i === now));
}

addEventListener("scroll", passTime, { passive: true });
addEventListener("resize", passTime);
passTime();

const photo = document.querySelector(".set .photo");
const screen = document.querySelector(".set .tv img");
const names = document.querySelectorAll(".names button");

names.forEach(button => button.addEventListener("click", () => {
  names.forEach(other => {
    other.setAttribute("aria-expanded", other === button);
    other.nextElementSibling.hidden = other !== button;
  });
  photo.src = `img/monster${button.dataset.channel}.webp`;
  photo.alt = button.dataset.photo;
  screen.src = `img/tv${button.dataset.channel}.webp`;
  screen.alt = `TV warning for ${button.textContent}`;
}));
