export function initMenu() {
  const menu = document.getElementById("menu-lateral");
  const toggle = document.getElementById("toggle-menu");
  if (menu && toggle) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("aberto");
    });
  }
}
