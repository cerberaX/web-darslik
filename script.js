const root = document.documentElement;
const themeButton = document.getElementById("themeButton");
const savedTheme = localStorage.getItem("web-yoli-theme");

function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-label", theme === "dark" ? "Yorug' rejimni yoqish" : "Qorong'i rejimni yoqish");
  themeButton.innerHTML = theme === "dark" ? "☀ <span>Mavzu</span>" : "☾ <span>Mavzu</span>";
  localStorage.setItem("web-yoli-theme", theme);
}

setTheme(savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeButton.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

const sidebar = document.querySelector(".sidebar");
const menuButton = document.getElementById("menuButton");
menuButton.addEventListener("click", () => {
  const open = sidebar.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".sidebar a").forEach(link => link.addEventListener("click", () => {
  sidebar.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll("[data-tabs]").forEach(tabs => {
  const buttons = tabs.querySelectorAll("[role=tab]");
  const panels = tabs.querySelectorAll("[role=tabpanel]");
  buttons.forEach(button => button.addEventListener("click", () => {
    buttons.forEach(item => item.setAttribute("aria-selected", "false"));
    panels.forEach(panel => panel.hidden = true);
    button.setAttribute("aria-selected", "true");
    document.getElementById(button.getAttribute("aria-controls")).hidden = false;
  }));
});

const accordionButton = document.querySelector(".accordion button");
const accordionContent = document.getElementById("serverDetails");
accordionButton.addEventListener("click", () => {
  const expanded = accordionButton.getAttribute("aria-expanded") === "true";
  accordionButton.setAttribute("aria-expanded", String(!expanded));
  accordionButton.querySelector("span").textContent = expanded ? "+" : "−";
  accordionContent.hidden = expanded;
});

const simulateButton = document.getElementById("simulateButton");
const packet = document.getElementById("packet");
const simDescription = document.getElementById("simDescription");
simulateButton.addEventListener("click", () => {
  simulateButton.disabled = true;
  packet.textContent = "GET";
  packet.classList.remove("moving");
  simDescription.textContent = "Brauzer API serverga HTTPS orqali so'rov yubormoqda...";
  requestAnimationFrame(() => packet.classList.add("moving"));
  setTimeout(() => {
    packet.textContent = "SQL";
    packet.classList.remove("moving");
    simDescription.textContent = "API server ma'lumotni database'dan so'rayapti.";
    requestAnimationFrame(() => packet.classList.add("moving"));
  }, 1250);
  setTimeout(() => {
    packet.textContent = "200";
    packet.classList.remove("moving");
    simDescription.textContent = "Database javob berdi, API esa ma'lumotni brauzerga qaytarmoqda.";
    requestAnimationFrame(() => packet.classList.add("moving"));
  }, 2500);
  setTimeout(() => {
    packet.classList.remove("moving");
    simDescription.textContent = "Tayyor! Brauzer kelgan javobni foydalanuvchiga ko'rsatadi.";
    simulateButton.disabled = false;
  }, 3900);
});

const sections = [...document.querySelectorAll(".lesson-section, .hero")];
const navLinks = [...document.querySelectorAll("#lessonNav a")];
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const viewed = new Set();
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    viewed.add(entry.target.id);
    const active = navLinks.find(link => link.getAttribute("href") === `#${entry.target.id}`);
    if (active) {
      navLinks.forEach(link => link.classList.toggle("active", link === active));
      const progress = Math.round((viewed.size / sections.length) * 100);
      progressBar.style.width = `${progress}%`;
      progressText.textContent = `${progress}%`;
    }
  });
}, { threshold: .45 });
sections.forEach(section => observer.observe(section));

document.getElementById("quiz").addEventListener("submit", event => {
  event.preventDefault();
  const answers = new FormData(event.currentTarget);
  const correct = Number(answers.get("q1") === "b")
    + Number(answers.get("q2") === "a")
    + Number(answers.get("q3") === "c");
  const result = document.getElementById("quizResult");
  result.hidden = false;
  result.className = `quiz-result ${correct === 3 ? "good" : "try"}`;
  const notes = [
    answers.get("q1") === "b" ? "DNS: to'g'ri. " : "DNS domenni IP manzilga moslaydi. ",
    answers.get("q2") === "a" ? "Brauzer: to'g'ri. " : "Brauzer so'rov yuboruvchi mijoz bo'ladi. ",
    answers.get("q3") === "c" ? "Token: to'g'ri." : "Token uchun minimal ruxsat va muddat muhim."
  ];
  result.innerHTML = `<strong>Natija: ${correct}/3.</strong> ${notes.join("")}`;
});
