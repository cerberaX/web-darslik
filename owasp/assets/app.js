const chapters = ["a01-broken-access-control.html","a02-cryptographic-failures.html","a03-injection.html","a04-insecure-design.html","a05-security-misconfiguration.html","a06-vulnerable-components.html","a07-authentication-failures.html","a08-integrity-failures.html","a09-logging-monitoring.html","a10-ssrf.html"];
const root = document.documentElement;
const savedTheme = localStorage.getItem("owasp-theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
document.querySelector(".theme-toggle")?.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("owasp-theme", next);
  document.querySelector(".theme-toggle span").textContent = next === "dark" ? "Qorong'i" : "Yorug'";
});
const savedProgress = new Set(JSON.parse(localStorage.getItem("owasp-completed") || "[]"));
const updateProgress = () => {
  const percent = (savedProgress.size / chapters.length) * 100;
  document.querySelector("#course-progress-label")?.replaceChildren(`${savedProgress.size} / 10 bob tugallandi`);
  const bar = document.querySelector("#course-progress-bar");
  if (bar) bar.style.width = `${percent}%`;
};
if (document.body.dataset.page === "lesson") {
  const page = location.pathname.split("/").pop();
  if (chapters.includes(page)) {
    savedProgress.add(page);
    localStorage.setItem("owasp-completed", JSON.stringify([...savedProgress]));
  }
}
document.querySelector("[data-reset-progress]")?.addEventListener("click", () => {
  localStorage.removeItem("owasp-completed");
  savedProgress.clear();
  updateProgress();
});
document.querySelectorAll("[data-answer]").forEach((button) => {
  button.addEventListener("click", () => {
    const quiz = button.closest(".quiz");
    const correct = button.dataset.answer === "correct";
    quiz.querySelectorAll("[data-answer]").forEach((item) => item.disabled = true);
    button.classList.add(correct ? "correct" : "wrong");
    const feedback = quiz.querySelector(".quiz-feedback");
    feedback.textContent = correct ? "To'g'ri! Siz xavfsizlikning asosiy fikrini tushundingiz." : `Qayta o'ylab ko'ring: ${quiz.dataset.explanation}`;
  });
});
updateProgress();
