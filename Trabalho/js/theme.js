export function initTheme() {
  const btn = document.createElement("button");
  btn.innerText = "🌙 Dark Mode";
  document.querySelector(".topbar").appendChild(btn);

  btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const dark = document.body.classList.contains("dark");
    btn.innerText = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
    localStorage.setItem("theme", dark ? "dark" : "light");
  });

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    btn.innerText = "☀️ Light Mode";
  }
}
